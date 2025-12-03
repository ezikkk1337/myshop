'use client';

import LoginForm  from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <LoginForm onBack={function (): void {
          throw new Error('Function not implemented.');
      } } />
  );
}
