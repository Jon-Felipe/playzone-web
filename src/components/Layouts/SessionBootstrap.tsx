import { useEffect } from 'react';
import { Outlet } from 'react-router';

import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { useGetCurrentUserQuery } from '../../features/auth/authApi';
import { setUser } from '../../features/user/userSlice';

function SessionBootstrap() {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector((state) => state.user.currentUser);
  const hasAccessToken = Boolean(
    localStorage.getItem('playzone-access-token'),
  );
  const { data: user } = useGetCurrentUserQuery(undefined, {
    skip: !hasAccessToken || Boolean(currentUser),
  });

  useEffect(() => {
    if (user) {
      dispatch(setUser(user));
    }
  }, [dispatch, user]);

  return <Outlet />;
}

export default SessionBootstrap;
