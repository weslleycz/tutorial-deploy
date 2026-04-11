import { useNavigate } from '@tanstack/react-router';
import './style.css';
import type { AuthLinkProps } from './types';

export function AuthLink({ to, children }: AuthLinkProps) {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate({ to })}
      className="auth-link-button"
    >
      {children}
    </button>
  );
}
