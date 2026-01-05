import { mockStorage } from './mockStorage';

// Mock authentication service
export const mockAuth = {
  me: async () => {
    const user = mockStorage.getCurrentUser();
    if (!user) {
      // Create a default user if none exists
      const defaultUser = {
        email: 'user@example.com',
        full_name: 'משתמש דמו',
        rank: 'warrior',
        referral_code: 'DEMO123',
        referred_by: null,
      };
      mockStorage.setCurrentUser(defaultUser);
      // Add to users list if not exists
      const existingUser = mockStorage.getUserByEmail(defaultUser.email);
      if (!existingUser) {
        mockStorage.addUser({
          ...defaultUser,
          id: `user_${Date.now()}`,
          created_date: new Date().toISOString(),
        });
      }
      return defaultUser;
    }
    return user;
  },

  redirectToLogin: (redirectUrl) => {
    // In a real app, this would redirect to login
    // For mock, we'll just create a default user
    const refCode = new URLSearchParams(window.location.search).get('ref');
    const defaultUser = {
      email: 'user@example.com',
      full_name: 'משתמש דמו',
      rank: 'warrior',
      referral_code: 'DEMO123',
      referred_by: refCode || null,
    };
    mockStorage.setCurrentUser(defaultUser);
    
    // Add to users list if not exists
    const existingUser = mockStorage.getUserByEmail(defaultUser.email);
    if (!existingUser) {
      mockStorage.addUser({
        ...defaultUser,
        id: `user_${Date.now()}`,
        created_date: new Date().toISOString(),
      });
    } else {
      // Update existing user with referral code if provided
      if (refCode) {
        mockStorage.updateUser(defaultUser.email, { referred_by: refCode });
      }
    }
    
    // Reload the page to reflect the login
    window.location.href = redirectUrl || window.location.href;
  },

  logout: () => {
    mockStorage.setCurrentUser(null);
    window.location.href = '/';
  },

  updateMe: async (updates) => {
    const currentUser = mockStorage.getCurrentUser();
    if (!currentUser) {
      throw new Error('No user logged in');
    }
    
    const updatedUser = { ...currentUser, ...updates };
    mockStorage.setCurrentUser(updatedUser);
    
    // Also update in users list
    mockStorage.updateUser(currentUser.email, updates);
    
    return updatedUser;
  },
};

