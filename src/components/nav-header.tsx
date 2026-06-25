'use client';

import { useAuth } from '@/lib/auth-context';
import { Factory, LogOut, User } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NavHeader() {
  const { user, logout } = useAuth();

  const roleLabels: Record<string, string> = {
    admin: 'Administrator',
    desain: 'Desainer',
    potong: 'Pemotong',
    sablon: 'Penyablon',
    jahit: 'Penjahit',
  };

  return (
    <header className="sticky top-0 z-50 bg-zinc-950 border-b border-zinc-800">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-zinc-100 hover:text-white">
          <Factory className="h-5 w-5 text-amber-500" />
          <span className="font-semibold text-sm tracking-wide">Konveksi Tracker</span>
        </Link>

        {user && (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-zinc-400">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">{user.name}</span>
              <span className="text-xs bg-zinc-800 px-2 py-0.5 rounded text-zinc-300">
                {roleLabels[user.role] ?? user.role}
              </span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="text-zinc-400 hover:text-red-400 hover:bg-zinc-900"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline ml-1">Logout</span>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}