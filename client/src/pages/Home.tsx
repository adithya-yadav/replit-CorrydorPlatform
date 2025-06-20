import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Plus, Users, MessageSquare, ShoppingCart } from 'lucide-react';
import { Link } from 'wouter';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/button';

interface Community {
  id: number;
  name: string;
  description: string;
  imageUrl?: string;
  createdBy: string;
}

interface Notification {
  id: number;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
}

export default function Home() {
  const { user } = useAuth();

  const { data: communities = [] } = useQuery<Community[]>({
    queryKey: ['/api/communities'],
    queryFn: async () => {
      const response = await fetch('/api/communities');
      if (!response.ok) throw new Error('Failed to fetch communities');
      return response.json();
    },
  });

  const { data: notifications = [] } = useQuery<Notification[]>({
    queryKey: ['/api/notifications'],
    queryFn: async () => {
      const response = await fetch('/api/notifications');
      if (!response.ok) throw new Error('Failed to fetch notifications');
      return response.json();
    },
  });

  const unreadNotifications = notifications.filter(n => !n.isRead);

  return (
    <div className="space-y-6 py-4">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-4">
        <h2 className="text-xl font-bold mb-2">
          Welcome back, {user?.firstName || 'User'}!
        </h2>
        <p className="text-muted-foreground text-sm">
          {user?.role === 'influencer' 
            ? 'Manage your communities and engage with your followers'
            : user?.role === 'admin'
            ? 'Monitor platform activity and manage users'
            : 'Discover communities and connect with influencers'
          }
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        {user?.role === 'influencer' && (
          <Link href="/communities">
            <div className="bg-card border rounded-lg p-4 text-center hover:bg-accent transition-colors">
              <Plus className="h-8 w-8 mx-auto mb-2 text-primary" />
              <p className="font-medium">Create Community</p>
            </div>
          </Link>
        )}
        
        <Link href="/communities">
          <div className="bg-card border rounded-lg p-4 text-center hover:bg-accent transition-colors">
            <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
            <p className="font-medium">Browse Communities</p>
          </div>
        </Link>
        
        <Link href="/messages">
          <div className="bg-card border rounded-lg p-4 text-center hover:bg-accent transition-colors">
            <MessageSquare className="h-8 w-8 mx-auto mb-2 text-primary" />
            <p className="font-medium">Messages</p>
          </div>
        </Link>

        {user?.role === 'influencer' && (
          <div className="bg-card border rounded-lg p-4 text-center hover:bg-accent transition-colors">
            <ShoppingCart className="h-8 w-8 mx-auto mb-2 text-primary" />
            <p className="font-medium">Orders</p>
          </div>
        )}
      </div>

      {/* Notifications */}
      {unreadNotifications.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-semibold text-lg">Recent Notifications</h3>
          {unreadNotifications.slice(0, 3).map((notification) => (
            <div key={notification.id} className="bg-card border rounded-lg p-3">
              <h4 className="font-medium text-sm">{notification.title}</h4>
              <p className="text-muted-foreground text-xs mt-1">{notification.message}</p>
              <div className="flex justify-between items-center mt-2">
                <span className={`text-xs px-2 py-1 rounded ${
                  notification.type === 'referral' ? 'bg-primary/10 text-primary' :
                  notification.type === 'message' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {notification.type}
                </span>
                <span className="text-xs text-muted-foreground">
                  {new Date(notification.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recent Communities */}
      <div className="space-y-2">
        <h3 className="font-semibold text-lg">Popular Communities</h3>
        {communities.slice(0, 3).map((community) => (
          <Link key={community.id} href={`/communities`}>
            <div className="community-card bg-card border rounded-lg p-3 hover:bg-accent transition-colors">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{community.name}</h4>
                  <p className="text-muted-foreground text-sm line-clamp-1">
                    {community.description}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Role-specific sections */}
      {user?.role === 'admin' && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
          <h3 className="font-semibold text-destructive mb-2">Admin Actions</h3>
          <Link href="/admin">
            <Button variant="outline" size="sm">
              Access Admin Panel
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}