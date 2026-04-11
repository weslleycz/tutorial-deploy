import { ArrowLeftOutlined, ColumnWidthOutlined, DeleteOutlined, EditOutlined, EyeOutlined, UserOutlined } from '@ant-design/icons'
import { Link, useParams } from '@tanstack/react-router'
import MDEditor from '@uiw/react-md-editor'
import { Avatar, Button, Divider, Layout, Popconfirm, Segmented, Skeleton, Typography } from 'antd'
import { useState } from 'react'
import { Navbar } from '../../components/Navbar'
import { PostCard } from '../../components/PostCard'
import { MarkdownRenderer } from '../../components/MarkdownRenderer'
import { useSession, usePost } from '../../hooks'
import { useComments, useCreateComment, useDeleteComment } from './hooks/useComments'
import type { EditorMode } from '../../types'
import './style.css'

export function PostDetailComponent() {
  const { postId } = useParams({ from: '/post/$postId' })
  const { data: post, isLoading } = usePost(postId)
  const { data: comments, isLoading: commentsLoading } = useComments(postId)
  const { user } = useSession()

  const createComment = useCreateComment()
  const deleteComment = useDeleteComment()

  const [replyText, setReplyText] = useState('')
  const [replyMode, setReplyMode] = useState<EditorMode>('edit')

  const handleReply = () => {
    createComment.mutate(
      { content: replyText, postId },
      {
        onSuccess: () => setReplyText('')
      }
    )
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Navbar />

      <Layout.Content className="post-detail-container">
        <div className="post-back-bar">
          <Link to="/">
            <Button type="text" icon={<ArrowLeftOutlined />} style={{ fontWeight: 600 }}>Voltar ao feed</Button>
          </Link>
        </div>

        {isLoading ? (
          <div style={{ padding: 24, background: '#fff', borderRadius: 16, marginTop: 16 }}>
            <Skeleton avatar active paragraph={{ rows: 6 }} />
          </div>
        ) : post ? (
          <div style={{ background: '#fff', borderRadius: '0 0 16px 16px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <PostCard post={post} singlePage />

            <Divider style={{ margin: '0' }} />

            {/* Reply Area */}
            <div className="post-reply-area">
              <div style={{ display: 'flex', gap: 16 }}>
                <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#8c8c8c' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
                    <Segmented
                      size="small"
                      value={replyMode}
                      onChange={(val) => setReplyMode(val as EditorMode)}
                      options={[
                        { value: 'edit', icon: <EditOutlined /> },
                        { value: 'live', icon: <ColumnWidthOutlined /> },
                        { value: 'preview', icon: <EyeOutlined /> },
                      ]}
                    />
                  </div>
                  <MDEditor
                    value={replyText}
                    onChange={(val) => setReplyText(val || '')}
                    height={150}
                    preview={replyMode}
                    visibleDragbar={false}
                    hideToolbar={replyMode === 'preview'}
                    data-color-mode="light"
                  />
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
                    <Button
                      type="primary"
                      onClick={handleReply}
                      loading={createComment.isPending}
                      disabled={!replyText.trim()}
                      style={{ borderRadius: 20, fontWeight: 600, padding: '0 32px' }}
                    >
                      Responder
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <Divider style={{ margin: '0' }} />

            {commentsLoading ? (
              <div style={{ padding: 24 }}><Skeleton avatar active paragraph={{ rows: 2 }} /></div>
            ) : (
              (comments || []).map((comment) => {
                const isCommentAuthor = user?.id === comment.author?.id
                return (
                  <div key={comment.id} className="comment-item">
                    <div style={{ flexShrink: 0 }}>
                      <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#a0aec0' }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                          <Typography.Text strong className="comment-author-name">{comment.author?.name || 'Anônimo'}</Typography.Text>
                          <Typography.Text type="secondary" style={{ fontSize: 13 }}>
                            @{comment.author?.name?.toLowerCase().replace(/\s/g, '') || 'anonimo'}
                          </Typography.Text>
                          <Typography.Text type="secondary" style={{ fontSize: 13 }}>·</Typography.Text>
                          <Typography.Text type="secondary" style={{ fontSize: 13 }}>
                            {new Date(comment.createdAt).toLocaleString('pt-BR', { day: '2-digit', month: 'short' })}
                          </Typography.Text>
                        </div>
                        {isCommentAuthor && (
                          <Popconfirm
                            title="Remover resposta?"
                            onConfirm={() => deleteComment.mutate({ id: comment.id, postId })}
                            okText="Sim" cancelText="Não" okButtonProps={{ danger: true }}
                          >
                            <Button type="text" danger icon={<DeleteOutlined />} size="small" />
                          </Popconfirm>
                        )}
                      </div>
                      <div className="comment-content">
                        <MarkdownRenderer content={comment.content} />
                      </div>
                    </div>
                  </div>
                )
              })
            )}

            {(comments || []).length === 0 && !commentsLoading && (
              <div style={{ padding: '60px 20px', textAlign: 'center' }}>
                <Typography.Text type="secondary" style={{ fontStyle: 'italic' }}>
                  Nenhuma resposta ainda. Comece a conversa!
                </Typography.Text>
              </div>
            )}
          </div>
        ) : (
          <div style={{ textAlign: 'center', marginTop: 80, padding: 40, background: '#fff', borderRadius: 16 }}>
            <Typography.Title level={4} type="secondary">Esta postagem não parece mais existir.</Typography.Title>
            <Link to="/"><Button type="primary" style={{ marginTop: 20 }}>Voltar ao início</Button></Link>
          </div>
        )}
      </Layout.Content>
    </Layout>
  )
}
