import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Users, Heart, MessageCircle } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/button';
import { useToast } from '../hooks/use-toast';

interface Community {
  id: number;
  name: string;
  description: string;
  imageUrl?: string;
  createdBy: string;
  createdAt: string;
}

export default function Communities() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    imageUrl: '',
  });

  const { data: communities = [], isLoading } = useQuery<Community[]>({
    queryKey: ['/api/communities'],
    queryFn: async () => {
      const response = await fetch('/api/communities');
      if (!response.ok) throw new Error('Failed to fetch communities');
      return response.json();
    },
  });

  const createCommunityMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await fetch('/api/communities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to create community');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/communities'] });
      setShowCreateForm(false);
      setFormData({ name: '', description: '', imageUrl: '' });
      toast({
        title: 'Success',
        description: 'Community created successfully',
      });
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to create community',
        variant: 'destructive',
      });
    },
  });

  const joinCommunityMutation = useMutation({
    mutationFn: async (communityId: number) => {
      const response = await fetch(`/api/communities/${communityId}/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      if (!response.ok) throw new Error('Failed to join community');
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: 'Success',
        description: 'Joined community successfully',
      });
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to join community',
        variant: 'destructive',
      });
    },
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createCommunityMutation.mutate(formData);
  };

  const handleJoinCommunity = (communityId: number) => {
    joinCommunityMutation.mutate(communityId);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 py-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Communities</h1>
        {user?.role === 'influencer' && (
          <Button onClick={() => setShowCreateForm(true)} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Create
          </Button>
        )}
      </div>

      {showCreateForm && (
        <div className="bg-card border rounded-lg p-4">
          <h3 className="font-semibold mb-4">Create New Community</h3>
          <form onSubmit={handleCreateSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Community Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Enter community name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Describe your community"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Image URL (optional)</label>
              <input
                type="url"
                value={formData.imageUrl}
                onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
                className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div className="flex space-x-2">
              <Button type="submit" disabled={createCommunityMutation.isPending}>
                {createCommunityMutation.isPending ? 'Creating...' : 'Create Community'}
              </Button>
              <Button type="button" variant="outline" onClick={() => setShowCreateForm(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      <div className="grid gap-4">
        {communities.map((community) => (
          <div key={community.id} className="community-card bg-card border rounded-lg p-4">
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                {community.imageUrl ? (
                  <img 
                    src={community.imageUrl} 
                    alt={community.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <Users className="h-8 w-8 text-primary" />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-lg truncate">{community.name}</h3>
                <p className="text-muted-foreground text-sm mt-1 line-clamp-2">
                  {community.description}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Created {new Date(community.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>Members</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MessageCircle className="h-4 w-4" />
                  <span>Posts</span>
                </div>
              </div>
              
              {user?.id !== community.createdBy && (
                <Button 
                  size="sm" 
                  onClick={() => handleJoinCommunity(community.id)}
                  disabled={joinCommunityMutation.isPending}
                >
                  {joinCommunityMutation.isPending ? 'Joining...' : 'Join'}
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {communities.length === 0 && (
        <div className="text-center py-8">
          <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="font-semibold text-lg mb-2">No communities yet</h3>
          <p className="text-muted-foreground mb-4">
            {user?.role === 'influencer' 
              ? 'Create your first community to start building your audience'
              : 'Be the first to discover amazing communities'
            }
          </p>
          {user?.role === 'influencer' && (
            <Button onClick={() => setShowCreateForm(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Community
            </Button>
          )}
        </div>
      )}
    </div>
  );
}