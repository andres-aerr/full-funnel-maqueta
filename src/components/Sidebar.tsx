'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Search, ClipboardList, Satellite, Bell, MessageSquare, Settings, UsersRound, type LucideIcon } from 'lucide-react';
import { users } from '@/lib/mockData';

const navItems: { href: string; label: string; icon: LucideIcon }[] = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/prospectos', label: 'Buscar', icon: Search },
  { href: '/pipeline', label: 'Pipeline', icon: ClipboardList },
  { href: '/intel', label: 'Intel', icon: Satellite },
  { href: '/seguimientos', label: 'Seguimientos', icon: Bell },
  { href: '/contactos', label: 'Contactos', icon: UsersRound },
  { href: '/mensajes', label: 'Mensajes', icon: MessageSquare },
];

const secondaryItems: { href: string; label: string; icon: LucideIcon }[] = [
  { href: '/settings', label: 'Configuración', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const user = users[0];

  return (
    <aside className="w-64 bg-bg-secondary border-r border-border p-6 flex flex-col shrink-0">
      <div className="mb-8">
        <img src="/fullfunnel-logo.svg" alt="Full Funnel" className="h-8 w-auto mb-3" />
        <div className="flex items-center gap-2">
          <span className="status-dot status-running" />
          <span className="text-sm text-text-secondary">Radar</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`sidebar-item ${pathname === item.href ? 'active' : ''}`}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </Link>
        ))}

        <div className="my-3 border-t border-border" />

        {secondaryItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`sidebar-item ${pathname === item.href ? 'active' : ''}`}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="pt-6 border-t border-border">
        <div className="p-3 bg-bg-elevated rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent-blue rounded-full flex items-center justify-center font-bold text-white">
              {user.initials}
            </div>
            <div>
              <div className="font-medium text-sm text-text-primary">{user.name}</div>
              <div className="text-xs text-text-secondary">{user.role}</div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
