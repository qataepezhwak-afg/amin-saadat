import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated')({
  ssr: false,
  beforeLoad: () => {
    const unlocked =
      typeof window !== 'undefined' &&
      window.sessionStorage.getItem('amin-saadat-dashboard-unlocked') === 'true';

    if (!unlocked) {
      throw redirect({ to: '/auth' });
    }
  },
  component: () => <Outlet />,
});