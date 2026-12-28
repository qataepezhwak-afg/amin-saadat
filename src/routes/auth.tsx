import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const ACCESS_KEY = 'amin-saadat-dashboard-unlocked';
const ACCESS_PASSCODE = '202727';

export const Route = createFileRoute('/auth')({
  head: () => ({
    meta: [
      { title: 'Admin Login - Amin Saadat Group' },
      { name: 'description', content: 'Administrator access for Amin Saadat Group.' },
      { name: 'robots', content: 'noindex,nofollow' },
    ],
  }),
  component: Auth,
});

function Auth() {
  const nav = useNavigate();
  const [passcode, setPasscode] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (sessionStorage.getItem(ACCESS_KEY) === 'true') {
      nav({ to: '/board', replace: true });
    }
  }, [nav]);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage('');

    if (passcode !== ACCESS_PASSCODE) {
      setMessage('Incorrect passcode. Please try again.');
      setPasscode('');
      return;
    }

    sessionStorage.setItem(ACCESS_KEY, 'true');
    nav({ to: '/board', replace: true });
  }

  return (
    <main className="mx-auto max-w-md px-4 py-16">
      <div className="card-soft space-y-5 p-8">
        <h1 className="text-2xl font-black text-primary">
          Admin Login
        </h1>

        <p className="text-sm text-muted-foreground">
          Enter the administrator passcode to access the dashboard.
        </p>

        <form className="space-y-4" onSubmit={submit}>
          <label className="block text-sm">
            Passcode
            <Input
              required
              type="password"
              inputMode="numeric"
              autoComplete="current-password"
              dir="ltr"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter passcode"
            />
          </label>

          <Button className="w-full" type="submit">
            Enter Dashboard
          </Button>
        </form>

        {message && (
          <p role="alert" className="text-sm text-destructive">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}