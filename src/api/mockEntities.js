import { mockStorage } from './mockStorage';

// Helper to sort array
const sortArray = (array, sortBy) => {
  if (!sortBy) return array;
  
  const isDesc = sortBy.startsWith('-');
  const field = isDesc ? sortBy.substring(1) : sortBy;
  
  return [...array].sort((a, b) => {
    const aVal = a[field];
    const bVal = b[field];
    
    if (aVal === bVal) return 0;
    
    if (typeof aVal === 'string') {
      return isDesc 
        ? bVal.localeCompare(aVal)
        : aVal.localeCompare(bVal);
    }
    
    return isDesc ? bVal - aVal : aVal - bVal;
  });
};

// Mock VideoPost entity
export const mockVideoPost = {
  list: async (sortBy = '-created_date', limit = 50) => {
    const posts = mockStorage.getVideoPosts();
    const sorted = sortArray(posts, sortBy);
    return sorted.slice(0, limit);
  },

  create: async (data) => {
    const currentUser = mockStorage.getCurrentUser();
    return mockStorage.addVideoPost({
      ...data,
      created_by: currentUser?.email || 'anonymous',
    });
  },

  update: async (id, data) => {
    return mockStorage.updateVideoPost(id, data);
  },

  filter: async (filters, sortBy = '-created_date', limit = 50) => {
    let posts = mockStorage.getVideoPosts();
    
    // Apply filters
    Object.keys(filters).forEach(key => {
      posts = posts.filter(p => p[key] === filters[key]);
    });
    
    const sorted = sortArray(posts, sortBy);
    return sorted.slice(0, limit);
  },
};

// Mock DailyReport entity
export const mockDailyReport = {
  list: async (sortBy = '-created_date', limit = 500) => {
    const reports = mockStorage.getDailyReports();
    const sorted = sortArray(reports, sortBy);
    return sorted.slice(0, limit);
  },

  create: async (data) => {
    const currentUser = mockStorage.getCurrentUser();
    return mockStorage.addDailyReport({
      ...data,
      created_by: currentUser?.email || 'anonymous',
    });
  },

  update: async (id, data) => {
    return mockStorage.updateDailyReport(id, data);
  },

  filter: async (filters, sortBy = '-created_date', limit = 100) => {
    let reports = mockStorage.getDailyReports();
    
    // Apply filters
    Object.keys(filters).forEach(key => {
      reports = reports.filter(r => r[key] === filters[key]);
    });
    
    const sorted = sortArray(reports, sortBy);
    return sorted.slice(0, limit);
  },
};

// Mock User entity (using auth for user management)
export const mockUser = {
  list: async (sortBy = 'created_date', limit = 100) => {
    const users = mockStorage.getUsers();
    const sorted = sortArray(users, sortBy);
    return sorted.slice(0, limit);
  },
};


