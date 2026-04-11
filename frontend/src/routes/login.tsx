import { createFileRoute } from '@tanstack/react-router'
import { LoginComponent } from '../features/Auth/Login'

export const Route = createFileRoute('/login')({
  component: LoginComponent,
})
