import React from 'react';
import { Bell, Search } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Button } from './ui/button';

export default function Header() {
  const { user } = useAuth();

  return (
    <header className="mobile-header h-16 flex items-center justify-between px-4 bg-background border-b">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-sm">
            {user?.firstName?.[0] || 'U'}
          </span>
        </div>
        <div>
          <h1 className="text-lg font-bold text-primary">Corrydor</h1>
          <p className="text-xs text-muted-foreground capitalize">
            {user?.role} Dashboard
          </p>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="icon">
          <Search className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}