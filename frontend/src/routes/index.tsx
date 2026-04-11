import { createFileRoute } from '@tanstack/react-router'
import { FeedComponent } from '../features/Feed'

export const Route = createFileRoute('/')({
  component: FeedComponent,
})
