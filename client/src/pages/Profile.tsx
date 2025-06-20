import React from 'react';
import { LogOut, User, Settings, Crown, Users } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/button';
import { useToast } from '../hooks/use-toast';

export default function Profile() {
  const { user } = useAuth();
  const { toast } = useToast();

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/logout', { method: 'POST' });
      if (response.ok) {
        window.location.reload();
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to logout',
        variant: 'destructive',
      });
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin': return <Crown className="h-5 w-5 text-yellow-500" />;
      case 'influencer': return <Users className="h-5 w-5 text-primary" />;
      default: return <User className="h-5 w-5 text-blue-500" />;
    }
  };

  const getRoleDescription = (role: string) => {
    switch (role) {
      case 'admin': return 'Full platform access and user management';
      case 'influencer': return 'Create communities and engage with followers';
      default: return 'Join communities and follow influencers';
    }
  };

  return (
    <div className="space-y-6 py-4">
      <h1 className="text-2xl font-bold">Profile</h1>

      {/* Profile Header */}
      <div className="bg-card border rounded-lg p-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
            {user?.profileImageUrl ? (
              <img 
                src={user.profileImageUrl} 
                alt="Profile"
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <User className="h-8 w-8 text-primary" />
            )}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold">
              {user?.firstName} {user?.lastName}
            </h2>
            <p className="text-muted-foreground">{user?.email}</p>
            <div className="flex items-center space-x-2 mt-2">
              {getRoleIcon(user?.role || '')}
              <span className="text-sm font-medium capitalize">{user?.role}</span>
            </div>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-4">
          {getRoleDescription(user?.role || '')}
        </p>
      </div>

      {/* Role-specific Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card border rounded-lg p-4 text-center">
          <h3 className="text-2xl font-bold text-primary">0</h3>
          <p className="text-sm text-muted-foreground">
            {user?.role === 'influencer' ? 'Communities Created' : 'Communities Joined'}
          </p>
        </div>
        <div className="bg-card border rounded-lg p-4 text-center">
          <h3 className="text-2xl font-bold text-primary">0</h3>
          <p className="text-sm text-muted-foreground">
            {user?.role === 'influencer' ? 'Total Followers' : 'Following'}
          </p>
        </div>
      </div>

      {/* Account Settings */}
      <div className="space-y-2">
        <h3 className="font-semibold text-lg">Account Settings</h3>
        
        <div className="bg-card border rounded-lg divide-y">
          <button className="w-full flex items-center space-x-3 p-4 hover:bg-accent transition-colors">
            <Settings className="h-5 w-5 text-muted-foreground" />
            <span>Edit Profile</span>
          </button>
          
          <button className="w-full flex items-center space-x-3 p-4 hover:bg-accent transition-colors">
            <User className="h-5 w-5 text-muted-foreground" />
            <span>Privacy Settings</span>
          </button>
          
          {user?.role === 'influencer' && (
            <button className="w-full flex items-center space-x-3 p-4 hover:bg-accent transition-colors">
              <Users className="h-5 w-5 text-muted-foreground" />
              <span>Community Management</span>
            </button>
          )}
        </div>
      </div>

      {/* Logout */}
      <div className="pt-4">
        <Button 
          variant="destructive" 
          onClick={handleLogout}
          className="w-full"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>

      {/* App Info */}
      <div className="text-center text-sm text-muted-foreground pt-4 border-t">
        <p>Corrydor v1.0</p>
        <p>Mobile-first influencer community platform</p>
      </div>
    </div>
  );
}