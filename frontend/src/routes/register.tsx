import { createFileRoute } from '@tanstack/react-router'
import { RegisterComponent } from '../features/Auth/Register'

export const Route = createFileRoute('/register')({
  component: RegisterComponent,
})
