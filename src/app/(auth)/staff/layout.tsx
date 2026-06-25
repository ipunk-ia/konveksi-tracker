'use client';

import { useAuth } from '@/lib/auth-context';
import NavHeader from '@/components/nav-header';

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavHeader />
      {children}
    </>
  );
}