// Mock integrations service

// Mock LLM invocation - returns a simple response
export const mockInvokeLLM = async ({ prompt }) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // For the Quiz page, return a response based on the prompt
  if (prompt.includes('שומר הסף')) {
    // Initial system prompt response
    if (!prompt.includes('המועמד:')) {
      return `בוקר טוב. אני כאן כדי לוודא שאתה לא עוד אחד שמתלהב ומתייבש אחרי שבוע.

אז תגיד לי בכנות: למה אתה חושב שאתה תקום ב-04:30 בבוקר כשקר בחוץ, הילדים ישנים, והכל בחוץ מושך אותך להישאר במיטה?`;
    }
    
    // Check if user seems serious (simple heuristic)
    const userMessage = prompt.split('המועמד:').pop() || '';
    const seriousKeywords = ['מוכן', 'רציני', 'מחויב', 'אני אקום', 'בוא נתחיל', 'אני רוצה', 'אני צריך'];
    const excuseKeywords = ['אני לא בטוח', 'אולי', 'אנסה', 'אני חושב', 'לא יודע', 'קשה לי'];
    
    const hasSerious = seriousKeywords.some(kw => userMessage.includes(kw));
    const hasExcuses = excuseKeywords.some(kw => userMessage.includes(kw));
    
    if (hasSerious && !hasExcuses && userMessage.length > 20) {
      return `אוקיי, אריה. אתה נשמע רציני. ברוך הבא לבני עליה. 🦁

{"passed": true}`;
    } else {
      return `תשמע, אני לא חושב שאתה מוכן. זה בסדר. תחזור כשתהיה אמיתי עם עצמך. בהצלחה.

{"passed": false}`;
    }
  }
  
  // Default response
  return 'תגובה מהמערכת';
};

// Mock email sending - just logs to console
export const mockSendEmail = async ({ to, subject, body }) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  console.log('📧 Mock Email Sent:', { to, subject, body });
  return { success: true };
};

// Mock file upload - creates a blob URL
export const mockUploadFile = async ({ file }) => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Create a blob URL for the file
  const blobUrl = URL.createObjectURL(file);
  
  return {
    file_url: blobUrl,
    success: true,
  };
};

// Mock other integrations (not used but keeping for compatibility)
export const mockGenerateImage = async () => {
  return { image_url: '' };
};

export const mockExtractDataFromUploadedFile = async () => {
  return { data: {} };
};

export const mockCreateFileSignedUrl = async () => {
  return { url: '' };
};

export const mockUploadPrivateFile = async () => {
  return { file_url: '' };
};


