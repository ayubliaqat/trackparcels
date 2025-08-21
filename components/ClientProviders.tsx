'use client';

import { SessionProvider } from 'next-auth/react';
import type { ReactNode, FC } from 'react';

interface ClientProvidersProps {
  children: ReactNode;
}

const ClientProviders: FC<ClientProvidersProps> = ({ children }) => {
  return <SessionProvider>{children}</SessionProvider>;
};

export default ClientProviders;
