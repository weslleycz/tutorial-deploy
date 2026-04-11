import React from 'react'
import { Button, Card, Form, Input, Layout, Segmented } from 'antd'
import { EditOutlined, EyeOutlined, ColumnWidthOutlined } from '@ant-design/icons'
import MDEditor from '@uiw/react-md-editor'
import { youtubeCommand } from '../../lib/mdCommands'
import { Navbar } from '../../components/Navbar'
import { PostCard } from '../../components/PostCard'
import { useCreatePost, usePosts } from '../../hooks'
import type { CreatePostFormValues } from './schemas/post.schema'
import type { EditorMode } from '../../types'
import './style.css'

export function FeedComponent() {
  const [form] = Form.useForm()
  const [contentValue, setContentValue] = React.useState<string>('')
  const [editorMode, setEditorMode] = React.useState<EditorMode>('edit')
  
  const { data: posts, isLoading } = usePosts()
  const createPost = useCreatePost()

  const onFinish = (values: CreatePostFormValues) => {
    createPost.mutate(
      { ...values, content: contentValue },
      {
        onSuccess: () => {
          form.resetFields()
          setContentValue('')
        }
      }
    )
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Navbar />
      
      <Layout.Content className="feed-container">
        <Card 
          className="create-post-card"
          title={<span style={{ fontSize: 18, fontWeight: 700, color: '#32A041' }}>Compartilhe algo novo</span>}
        >
          <Form form={form} onFinish={onFinish} layout="vertical" autoComplete="off">
            <Form.Item 
              name="title" 
              rules={[{ required: true, message: 'O título é necessário' }]} 
            >
              <Input placeholder="Qual o título do seu post?" size="large" />
            </Form.Item>

            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
                <Segmented
                  size="small"
                  value={editorMode}
                  onChange={(val) => setEditorMode(val as EditorMode)}
                  options={[
                    { value: 'edit', icon: <EditOutlined />, label: 'Escrever' },
                    { value: 'live', icon: <ColumnWidthOutlined />, label: 'Lado a lado' },
                    { value: 'preview', icon: <EyeOutlined />, label: 'Ver' },
                  ]}
                />
              </div>
              <MDEditor
                value={contentValue}
                onChange={(val) => setContentValue(val || '')}
                height={220}
                preview={editorMode}
                visibleDragbar={false}
                hideToolbar={editorMode === 'preview'}
                extraCommands={[youtubeCommand]}
                data-color-mode="light"
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button 
                type="primary" 
                htmlType="submit" 
                size="large" 
                loading={createPost.isPending} 
                style={{ borderRadius: 20, padding: '0 32px' }}
              >
                Publicar
              </Button>
            </div>
          </Form>
        </Card>

        {isLoading ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#536471' }}>
            Buscando as conversas mais recentes...
          </div>
        ) : (
          <div className="feed-list">
            {posts?.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
            
            {posts?.length === 0 && (
              <div className="empty-feed">
                Ainda não há postagens por aqui. Que tal ser o primeiro?
              </div>
            )}
          </div>
        )}
      </Layout.Content>
    </Layout>
  )
}
