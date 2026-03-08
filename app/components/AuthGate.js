'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AuthGate({ children }) {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('samunnati_auth') === 'true') {
      setAuthenticated(true);
    } else {
      router.replace('/login');
    }
  }, [router]);

  if (!authenticated) return null;

  return children;
}
