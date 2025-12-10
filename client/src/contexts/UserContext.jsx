import React, { createContext, useContext } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './AuthContext';
import toast from 'react-hot-toast';

const UserContext = createContext({});

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const queryClient = useQueryClient();

  // Get user profile
  const { data: userProfile, isLoading: loadingProfile } = useQuery({
    queryKey: ['userProfile'],
    queryFn: async () => {
      const response = await api.get('/users/me');
      return response.data.user;
    },
    enabled: !!localStorage.getItem('token'),
  });

  // Get user stats
  const { data: userStats, isLoading: loadingStats } = useQuery({
    queryKey: ['userStats'],
    queryFn: async () => {
      const response = await api.get('/users/me/stats');
      return response.data.stats;
    },
    enabled: !!localStorage.getItem('token'),
  });

  // Get user albums
  const getUserAlbums = async (params = {}) => {
    const response = await api.get('/users/me/albums', { params });
    return response.data;
  };

  // Get user activity
  const getUserActivity = async (params = {}) => {
    const response = await api.get('/users/me/activity', { params });
    return response.data;
  };

  // Get dashboard data
  const { data: dashboardData, isLoading: loadingDashboard } = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const response = await api.get('/users/me/dashboard');
      return response.data.dashboard;
    },
    enabled: !!localStorage.getItem('token'),
  });

  // Update profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: async (data) => {
      const response = await api.put('/users/me', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['userProfile']);
      toast.success('Profile updated successfully');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Failed to update profile');
    },
  });

  // Update preferences mutation
  const updatePreferencesMutation = useMutation({
    mutationFn: async (preferences) => {
      const response = await api.put('/users/me/preferences', preferences);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['userProfile']);
      toast.success('Preferences updated successfully');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Failed to update preferences');
    },
  });

  // Update subscription mutation
  const updateSubscriptionMutation = useMutation({
    mutationFn: async (plan) => {
      const response = await api.put('/users/me/subscription', { plan });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['userProfile']);
      toast.success('Subscription updated successfully');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Failed to update subscription');
    },
  });

  // Upload avatar mutation
  const uploadAvatarMutation = useMutation({
    mutationFn: async (file) => {
      const formData = new FormData();
      formData.append('avatar', file);
      const response = await api.post('/users/me/avatar', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['userProfile']);
      toast.success('Avatar uploaded successfully');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Failed to upload avatar');
    },
  });

  const value = {
    userProfile,
    loadingProfile,
    userStats,
    loadingStats,
    dashboardData,
    loadingDashboard,
    getUserAlbums,
    getUserActivity,
    updateProfile: updateProfileMutation.mutate,
    updatePreferences: updatePreferencesMutation.mutate,
    updateSubscription: updateSubscriptionMutation.mutate,
    uploadAvatar: uploadAvatarMutation.mutate,
    isUpdatingProfile: updateProfileMutation.isLoading,
    isUpdatingPreferences: updatePreferencesMutation.isLoading,
    isUpdatingSubscription: updateSubscriptionMutation.isLoading,
    isUploadingAvatar: uploadAvatarMutation.isLoading,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};