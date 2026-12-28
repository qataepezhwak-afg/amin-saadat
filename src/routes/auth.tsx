import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const Route = createFileRoute('/auth')({
  head: () => ({
    meta: [
      { title: 'Admin Login — Amin Saadat Group' },
      { name: 'description', content: 'Secure administration login for Amin Saadat Group.' },
      { name: 'robots', content: 'noindex,nofollow' },
    ],
  }),
  component: Auth,
});

function Auth() {
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signup, setSignup] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) nav({ to: '/board', replace: true });
    });
  }, [nav]);

  async function social() {
    setBusy(true);
    setMessage('');

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin + '/auth',
        },
      });

      if (error) setMessage(error.message);
    } catch {
      setMessage('Google login failed. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  async function submit() {
    setBusy(true);
    setMessage('');

    try {
      const result = signup
        ? await supabase.auth.signUp({
            email,
            password,
            options: {
              emailRedirectTo: window.location.origin + '/auth',
            },
          })
        : await supabase.auth.signInWithPassword({ email, password });

      if (result.error) {
        setMessage(result.error.message);
      } else if (result.data.session) {
        await nav({ to: '/board' });
      } else {
        setMessage('A confirmation link has been sent to your email. Please verify your email and sign in.');
      }
    } catch {
      setMessage('Authentication failed. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <div className="card-soft space-y-5 p-8">
        <h1 className="text-2xl font-black text-primary">
          Admin Login
        </h1>

        <p className="text-sm text-muted-foreground">
          Only an authorized administrator can manage website content.
        </p>

        <Button
          disabled={busy || !ready}
          variant="outline"
          className="h-11 w-full gap-2.5"
          style={{
            background: '#FFFFFF',
            borderColor: '#747775',
            color: '#1F1F1F',
          }}
          onClick={social}
        >
          <svg aria-hidden="true" className="size-[18px]" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
            <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
          </svg>
          Continue with Google
        </Button>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <label className="block text-sm">
            Email address
            <Input
              required
              type="email"
              autoComplete="email"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label className="block text-sm">
            Password
            <Input
              required
              minLength={8}
              type="password"
              autoComplete={signup ? 'new-password' : 'current-password'}
              dir="ltr"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          <Button className="w-full" disabled={busy || !ready}>
            {busy
              ? 'Signing in...'
              : signup
                ? 'Create Account'
                : 'Sign In'}
          </Button>
        </form>

        <Button
          variant="ghost"
          className="w-full"
          disabled={busy}
          onClick={() => {
            setSignup(!signup);
            setMessage('');
          }}
        >
          {signup
            ? 'Already have an account? Sign in'
            : 'Create an account with email'}
        </Button>

        {message && (
          <p role="status" className="text-sm">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}