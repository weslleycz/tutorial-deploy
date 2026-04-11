import { DeleteOutlined, LikeFilled, LikeOutlined, MessageOutlined, UserOutlined } from '@ant-design/icons';
import { Link, useNavigate } from '@tanstack/react-router';
import { Avatar, Button, message, Popconfirm, Typography } from 'antd';
import { useComments } from '../../features/PostDetail/hooks/useComments';
import { useDeletePost, useSession, useToggleLike } from '../../hooks';
import './style.css';

import { MarkdownRenderer } from '../MarkdownRenderer';
import type { PostCardProps } from './types';

export function PostCard({ post, singlePage = false }: PostCardProps) {
  const navigate = useNavigate();
  const { user } = useSession();
  const { data: comments } = useComments(post.id);
  const deletePost = useDeletePost();
  const toggleLike = useToggleLike();

  const isPostAuthor = user?.id === post.author?.id;
  const isLiked = user && post.likedByIds?.includes(user.id);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) return message.warning('Faça login para curtir postagens');
    toggleLike.mutate(post.id);
  };

  const handleNavigate = () => {
    if (!singlePage) {
      navigate({ to: '/post/$postId', params: { postId: post.id } });
    }
  };

  return (
    <div 
      onClick={handleNavigate}
      className={`post-card ${singlePage ? '' : 'post-card-clickable'}`}
    >
      <div className="post-avatar-container">
        <Avatar 
          icon={<UserOutlined />} 
          size={singlePage ? 48 : 40} 
          style={{ backgroundColor: '#32A041' }} 
        />
      </div>

      <div className="post-content-container">
        <div className="post-header">
          <div className="post-author-info">
            <Link 
              to="/profile/$userId" 
              params={{ userId: post.author?.id || '' }}
              onClick={(e) => e.stopPropagation()}
              style={{ display: 'flex', gap: '4px', alignItems: 'baseline' }}
            >
              <Typography.Text strong style={{ fontSize: 15, cursor: 'pointer' }} className="hover-link">
                {post.author?.name || 'Anônimo'}
              </Typography.Text>
              <Typography.Text type="secondary" style={{ fontSize: 14, cursor: 'pointer' }}>
                @{post.author?.name?.toLowerCase().replace(/\s/g, '') || 'anonimo'}
              </Typography.Text>
            </Link>
            <Typography.Text type="secondary" style={{ fontSize: 14 }}>·</Typography.Text>
            <Typography.Text type="secondary" style={{ fontSize: 14 }}>
              {new Date(post.createdAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
            </Typography.Text>
          </div>
          
          {isPostAuthor && (
            <Popconfirm
              title="Apagar esta postagem?"
              onConfirm={() => deletePost.mutate(post.id)}
              okText="Sim" cancelText="Não" 
              okButtonProps={{ danger: true }}
            >
              <Button 
                type="text" 
                danger 
                icon={<DeleteOutlined />} 
                size="small" 
                onClick={(e) => e.stopPropagation()} 
              />
            </Popconfirm>
          )}
        </div>

        <div className="post-body">
          <Typography.Title 
            level={5} 
            className={`post-title ${singlePage ? 'post-title-single' : 'post-title-feed'}`}
          >
            {post.title}
          </Typography.Title>
          <div style={{ marginTop: 8 }}>
            <MarkdownRenderer content={post.content} />
          </div>
        </div>

        <div className="post-actions" onClick={(e) => e.stopPropagation()}>
          <Button 
            type="text" 
            icon={<MessageOutlined style={{ fontSize: 16 }} />} 
            className="post-action-btn comment-btn"
            onClick={handleNavigate}
          >
            <span style={{ fontSize: 13 }}>{comments?.length || 0}</span>
          </Button>

          <Button 
            type="text" 
            icon={isLiked ? <LikeFilled /> : <LikeOutlined style={{ fontSize: 16 }} />} 
            loading={toggleLike.isPending}
            onClick={handleLike}
            className={`post-action-btn like-btn ${isLiked ? 'like-btn-active' : ''}`}
          >
            <span style={{ fontSize: 13 }}>{post.likesCount || 0}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
