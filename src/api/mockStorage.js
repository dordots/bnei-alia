// Local storage wrapper for mock data persistence
const STORAGE_KEYS = {
  USERS: 'bnei_alia_users',
  DAILY_REPORTS: 'bnei_alia_daily_reports',
  VIDEO_POSTS: 'bnei_alia_video_posts',
  CURRENT_USER: 'bnei_alia_current_user',
};

export const mockStorage = {
  // Users
  getUsers: () => {
    const data = localStorage.getItem(STORAGE_KEYS.USERS);
    return data ? JSON.parse(data) : [];
  },
  saveUsers: (users) => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },
  addUser: (user) => {
    const users = mockStorage.getUsers();
    users.push(user);
    mockStorage.saveUsers(users);
    return user;
  },
  updateUser: (email, updates) => {
    const users = mockStorage.getUsers();
    const index = users.findIndex(u => u.email === email);
    if (index !== -1) {
      users[index] = { ...users[index], ...updates };
      mockStorage.saveUsers(users);
      return users[index];
    }
    return null;
  },
  getUserByEmail: (email) => {
    const users = mockStorage.getUsers();
    return users.find(u => u.email === email) || null;
  },

  // Daily Reports
  getDailyReports: () => {
    const data = localStorage.getItem(STORAGE_KEYS.DAILY_REPORTS);
    return data ? JSON.parse(data) : [];
  },
  saveDailyReports: (reports) => {
    localStorage.setItem(STORAGE_KEYS.DAILY_REPORTS, JSON.stringify(reports));
  },
  addDailyReport: (report) => {
    const reports = mockStorage.getDailyReports();
    const newReport = {
      ...report,
      id: `report_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      created_date: new Date().toISOString(),
      created_by: report.created_by || 'current_user@example.com',
    };
    reports.push(newReport);
    mockStorage.saveDailyReports(reports);
    return newReport;
  },
  updateDailyReport: (id, updates) => {
    const reports = mockStorage.getDailyReports();
    const index = reports.findIndex(r => r.id === id);
    if (index !== -1) {
      reports[index] = { ...reports[index], ...updates };
      mockStorage.saveDailyReports(reports);
      return reports[index];
    }
    return null;
  },

  // Video Posts
  getVideoPosts: () => {
    const data = localStorage.getItem(STORAGE_KEYS.VIDEO_POSTS);
    return data ? JSON.parse(data) : [];
  },
  saveVideoPosts: (posts) => {
    localStorage.setItem(STORAGE_KEYS.VIDEO_POSTS, JSON.stringify(posts));
  },
  addVideoPost: (post) => {
    const posts = mockStorage.getVideoPosts();
    const newPost = {
      ...post,
      id: `video_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      created_date: new Date().toISOString(),
      created_by: post.created_by || 'current_user@example.com',
      likes: post.likes || 0,
      shares: post.shares || 0,
      views: post.views || 0,
    };
    posts.push(newPost);
    mockStorage.saveVideoPosts(posts);
    return newPost;
  },
  updateVideoPost: (id, updates) => {
    const posts = mockStorage.getVideoPosts();
    const index = posts.findIndex(p => p.id === id);
    if (index !== -1) {
      posts[index] = { ...posts[index], ...updates };
      mockStorage.saveVideoPosts(posts);
      return posts[index];
    }
    return null;
  },

  // Current User
  getCurrentUser: () => {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  },
  setCurrentUser: (user) => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },
};


