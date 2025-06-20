import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Users, Shield, BarChart3, Settings } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: string;
  createdAt: string;
}

interface ReferralData {
  id: number;
  communityName: string;
  userName: string;
  userEmail: string;
  joinedAt: string;
}

export default function Admin() {
  const { user } = useAuth();

  const { data: users = [] } = useQuery<User[]>({
    queryKey: ['/api/admin/users'],
    queryFn: async () => {
      const response = await fetch('/api/admin/users');
      if (!response.ok) throw new Error('Failed to fetch users');
      return response.json();
    },
    enabled: user?.role === 'admin',
  });

  const { data: referrals = [] } = useQuery<ReferralData[]>({
    queryKey: ['/api/admin/referrals'],
    queryFn: async () => {
      const response = await fetch('/api/admin/referrals');
      if (!response.ok) throw new Error('Failed to fetch referrals');
      return response.json();
    },
    enabled: user?.role === 'admin',
  });

  if (user?.role !== 'admin') {
    return (
      <div className="text-center py-8">
        <Shield className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <h3 className="font-semibold text-lg mb-2">Access Denied</h3>
        <p className="text-muted-foreground">Admin privileges required</p>
      </div>
    );
  }

  const stats = {
    totalUsers: users.length,
    totalInfluencers: users.filter(u => u.role === 'influencer').length,
    totalCustomers: users.filter(u => u.role === 'user').length,
    totalReferrals: referrals.length,
  };

  return (
    <div className="space-y-6 py-4">
      <div className="flex items-center space-x-2">
        <Shield className="h-6 w-6 text-yellow-500" />
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card border rounded-lg p-4 text-center">
          <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
          <h3 className="text-2xl font-bold text-primary">{stats.totalUsers}</h3>
          <p className="text-sm text-muted-foreground">Total Users</p>
        </div>
        <div className="bg-card border rounded-lg p-4 text-center">
          <Users className="h-6 w-6 mx-auto mb-2 text-green-500" />
          <h3 className="text-2xl font-bold text-green-500">{stats.totalInfluencers}</h3>
          <p className="text-sm text-muted-foreground">Influencers</p>
        </div>
        <div className="bg-card border rounded-lg p-4 text-center">
          <Users className="h-6 w-6 mx-auto mb-2 text-blue-500" />
          <h3 className="text-2xl font-bold text-blue-500">{stats.totalCustomers}</h3>
          <p className="text-sm text-muted-foreground">Customers</p>
        </div>
        <div className="bg-card border rounded-lg p-4 text-center">
          <BarChart3 className="h-6 w-6 mx-auto mb-2 text-orange-500" />
          <h3 className="text-2xl font-bold text-orange-500">{stats.totalReferrals}</h3>
          <p className="text-sm text-muted-foreground">Referrals</p>
        </div>
      </div>

      {/* Recent Users */}
      <div className="space-y-2">
        <h3 className="font-semibold text-lg">Recent Users</h3>
        <div className="bg-card border rounded-lg">
          {users.slice(0, 5).map((user, index) => (
            <div key={user.id} className={`p-4 ${index !== 0 ? 'border-t' : ''}`}>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">
                    {user.firstName} {user.lastName}
                  </h4>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-1 rounded ${
                    user.role === 'admin' ? 'bg-yellow-100 text-yellow-700' :
                    user.role === 'influencer' ? 'bg-primary/10 text-primary' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {user.role}
                  </span>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Referral Activity */}
      <div className="space-y-2">
        <h3 className="font-semibold text-lg">Referral Activity</h3>
        <div className="bg-card border rounded-lg">
          {referrals.slice(0, 5).map((referral, index) => (
            <div key={referral.id} className={`p-4 ${index !== 0 ? 'border-t' : ''}`}>
              <div className="space-y-1">
                <h4 className="font-medium">{referral.userName}</h4>
                <p className="text-sm text-muted-foreground">
                  Joined <strong>{referral.communityName}</strong>
                </p>
                <p className="text-xs text-muted-foreground">
                  {new Date(referral.joinedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Admin Tools */}
      <div className="space-y-2">
        <h3 className="font-semibold text-lg">Admin Tools</h3>
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-card border rounded-lg p-4 text-center hover:bg-accent transition-colors">
            <Users className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="font-medium">User Management</p>
          </button>
          <button className="bg-card border rounded-lg p-4 text-center hover:bg-accent transition-colors">
            <Settings className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="font-medium">Platform Settings</p>
          </button>
        </div>
      </div>
    </div>
  );
}