import { Layout, Typography, Card, Avatar, Divider } from 'antd'
import { UserOutlined } from '@ant-design/icons'
import { usePosts, useSession } from '../../hooks'
import { Navbar } from '../../components/Navbar'
import { PostCard } from '../../components/PostCard'
import { useParams } from '@tanstack/react-router'
import { useProfile } from './hooks/useProfile'
import './style.css'

export function ProfileComponent() {
  const { userId } = useParams({ from: '/profile/$userId' })
  const { user: sessionUser } = useSession()
  const { user, isLoading: userLoading } = useProfile(userId)
  const { data: posts, isLoading: postsLoading } = usePosts()

  const myPosts = posts?.filter(post => post?.author?.id === user?.id) || []
  const isLoading = userLoading || postsLoading
  const isOwnProfile = user?.id === sessionUser?.id

  return (
    <Layout style={{ minHeight: '100vh', backgroundColor: '#f5f7fa' }}>
      <Navbar />
      
      <Layout.Content className="profile-container">
        {user && (
          <Card className="profile-card">
            <Avatar size={100} icon={<UserOutlined />} className="profile-avatar" />
            <Typography.Title level={2} style={{ margin: 0 }}>{user.name}</Typography.Title>
            <Typography.Text type="secondary" style={{ fontSize: 16 }}>{user.email}</Typography.Text>
            
            <Divider />
            <div className="profile-stats">
              <div>
                <Typography.Title level={3} style={{ margin: 0 }}>{myPosts.length}</Typography.Title>
                <Typography.Text type="secondary">Postagens</Typography.Text>
              </div>
            </div>
          </Card>
        )}

        <Typography.Title level={4} className="profile-posts-title">
          {isOwnProfile ? 'Minhas Postagens' : `Postagens de ${user?.name}`}
        </Typography.Title>
        
        {isLoading ? (
          <div className="profile-empty-state">Carregando suas postagens...</div>
        ) : myPosts.length === 0 ? (
          <div className="profile-empty-state">Você ainda não fez nenhuma postagem.</div>
        ) : (
          <div>
            {myPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </Layout.Content>
    </Layout>
  )
}
