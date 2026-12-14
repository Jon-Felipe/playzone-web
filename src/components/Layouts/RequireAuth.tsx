import { Navigate, Outlet, useLocation } from 'react-router';

import { useAppSelector } from '../../app/hooks';
import { useGetCurrentUserQuery } from '../../features/auth/authApi';

function RequireAuth() {
  const location = useLocation();
  const isLoggedIn = useAppSelector((state) => state.user.isLoggedIn);
  const hasAccessToken = Boolean(
    localStorage.getItem('playzone-access-token'),
  );
  const { data: user, error, isFetching } = useGetCurrentUserQuery(undefined, {
    skip: !hasAccessToken || isLoggedIn,
  });

  if (!hasAccessToken || (!isLoggedIn && error)) {
    const returnTo = `${location.pathname}${location.search}${location.hash}`;
    const searchParams = new URLSearchParams({ returnTo });

    return (
      <Navigate to={`/login?${searchParams.toString()}`} replace />
    );
  }

  if (!isLoggedIn && (isFetching || user)) {
    return <div role='status'>Restoring your session...</div>;
  }

  return <Outlet />;
}

export default RequireAuth;
