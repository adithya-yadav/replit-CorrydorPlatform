import React from 'react';
import { Link, useLocation } from 'wouter';
import { Home, Users, MessageCircle, User, Shield } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function MobileNav() {
  const [location] = useLocation();
  const { user } = useAuth();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/communities', icon: Users, label: 'Communities' },
    { path: '/messages', icon: MessageCircle, label: 'Messages' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  // Add admin link if user is admin
  if (user?.role === 'admin') {
    navItems.push({ path: '/admin', icon: Shield, label: 'Admin' });
  }

  return (
    <nav className="mobile-nav flex justify-around items-center h-16 px-2">
      {navItems.map(({ path, icon: Icon, label }) => (
        <Link
          key={path}
          href={path}
          className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
            location === path 
              ? 'text-primary bg-primary/10' 
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          <Icon className="h-5 w-5" />
          <span className="text-xs font-medium">{label}</span>
        </Link>
      ))}
    </nav>
  );
}