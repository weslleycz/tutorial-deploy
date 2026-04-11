import { createFileRoute } from '@tanstack/react-router'
import { ProfileComponent } from '../features/Profile'

export const Route = createFileRoute('/profile/$userId')({
  component: ProfileComponent,
})
