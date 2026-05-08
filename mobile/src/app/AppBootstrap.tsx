import React, { useEffect } from 'react';

import { bootstrapAuth } from '@/features/auth/store/authSlice';
import { useAppDispatch } from '@/store/hooks';

type Props = { children: React.ReactNode };

export const AppBootstrap = ({ children }: Props): React.JSX.Element => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Single bootstrap side-effect kept outside navigation to avoid
    // re-triggering on navigator re-mounts.
    void dispatch(bootstrapAuth());
  }, [dispatch]);

  return <>{children}</>;
};
