import { createFileRoute } from '@tanstack/react-router'
import { ForgotPasswordComponent } from '../features/Auth/ForgotPassword'

export const Route = createFileRoute('/forgot-password')({
  component: ForgotPasswordComponent,
})
