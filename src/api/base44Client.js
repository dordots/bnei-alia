// Mock base44 client - replaces the real base44 SDK
import { mockAuth } from './mockAuth';
import { mockVideoPost, mockDailyReport, mockUser } from './mockEntities';
import {
  mockInvokeLLM,
  mockSendEmail,
  mockUploadFile,
  mockGenerateImage,
  mockExtractDataFromUploadedFile,
  mockCreateFileSignedUrl,
  mockUploadPrivateFile,
} from './mockIntegrations';

// Mock base44 client structure
export const base44 = {
  auth: mockAuth,
  entities: {
    VideoPost: mockVideoPost,
    DailyReport: mockDailyReport,
    User: mockUser,
  },
  integrations: {
    Core: {
      InvokeLLM: mockInvokeLLM,
      SendEmail: mockSendEmail,
      UploadFile: mockUploadFile,
      GenerateImage: mockGenerateImage,
      ExtractDataFromUploadedFile: mockExtractDataFromUploadedFile,
      CreateFileSignedUrl: mockCreateFileSignedUrl,
      UploadPrivateFile: mockUploadPrivateFile,
    },
  },
};
