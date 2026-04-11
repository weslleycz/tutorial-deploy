import { createFileRoute } from '@tanstack/react-router'
import { PostDetailComponent } from '../features/PostDetail'

export const Route = createFileRoute('/post/$postId')({
  component: PostDetailComponent,
})
