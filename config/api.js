import { Platform } from 'react-native';

// API Configuration
export const API_CONFIG = {
  BASE_URL: "http://192.168.100.44:8080",
  // BASE_URL: "http://163.61.183.46:8080",

  // API Endpoints
  ENDPOINTS: {
    // Authentication
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",

    // News
    NEWS: "/api/news",
    NEWS_BY_ID: (id) => `/api/news/${id}`,
    NEWS_BY_CATEGORY: (category) => `/api/news?category=${category}`,

    // Images
    IMAGES_UPLOAD: "/api/images/upload",

    // User Management
    USERS: "/api/users",

    // Military Management
    COMPANIES: "/api/military/companies",
    COMPANY_BY_ID: (id) => `/api/military/companies/${id}`,
    COMPANY_SOLDIERS: (id) => `/api/military/companies/${id}/soldiers`,
    SOLDIERS: "/api/military/soldiers",
    SOLDIER_BY_ID: (id) => `/api/military/soldiers/${id}`,
    SOLDIERS_STATISTICS: "/api/military/soldiers/statistics",

    // AI Chat
    AI_CHAT: "/api/ai/chat",

    // News Tu Tuong
    NEWS_TU_TUONG_MONTHS: "/api/news-tutuong/news-months",
    NEWS_TU_TUONG_MONTH_BY_ID: (id) => `/api/news-tutuong/news-months/${id}`,
    NEWS_TU_TUONG_DANH_SACH_QUAN_NHAN: (id) => `/api/news-tutuong/news-months/${id}/danh_sach_quan_nhan`,
    NEWS_TU_TUONG_KET_QUA_PHAN_LOAI: (id) => `/api/news-tutuong/news-months/${id}/ket_qua_phan_loai`,
    DANH_SACH_QUAN_NHAN: "/api/news-tutuong/danh-sach-quan-nhan",
    KET_QUA_PHAN_LOAI: "/api/news-tutuong/ket-qua-phan-loai",

    // Other endpoints can be added here
  }
};

// Helper function to build full URL
export const buildApiUrl = (endpoint) => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Common fetch wrapper with error handling
export const apiRequest = async (endpoint, options = {}) => {
  const url = buildApiUrl(endpoint);

  // For GET requests, don't set Content-Type
  const defaultHeaders = options.method === 'GET' || !options.method
    ? {}
    : { 'Content-Type': 'application/json' };

  const defaultOptions = {
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, defaultOptions);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || errorData.message || `HTTP Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Request Error:', error);
    throw error;
  }
};

// Specialized function for image upload
export const uploadImage = async (imageUri) => {
  const formData = new FormData();

  // Extract filename from URI
  const filename = imageUri.split('/').pop() || 'image.jpg';

  // Detect file type from URI or use JPEG as default
  let mimeType = 'image/jpeg';
  if (filename.toLowerCase().includes('.png')) {
    mimeType = 'image/png';
  } else if (filename.toLowerCase().includes('.gif')) {
    mimeType = 'image/gif';
  } else if (filename.toLowerCase().includes('.webp')) {
    mimeType = 'image/webp';
  }

  if (Platform.OS === 'web') {
    // For Web: fetch the blob from the URI
    const response = await fetch(imageUri);
    const blob = await response.blob();

    // Fix: Blob URIs don't have extensions, so we must add one based on mime type
    let name = filename;
    if (!name.includes('.')) {
      const ext = blob.type.split('/')[1] || 'jpg';
      name = `${name}.${ext === 'jpeg' ? 'jpg' : ext}`;
    }

    formData.append('image', blob, name);
  } else {
    // For Native (iOS/Android): append object
    formData.append('image', {
      uri: imageUri,
      type: mimeType,
      name: filename,
    });
  }

  try {
    const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.IMAGES_UPLOAD), {
      method: 'POST',
      // DON'T set Content-Type header - let browser/React Native handle it automatically
      // headers: {}, // Empty headers or no headers property
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Upload response:', errorText);
      throw new Error(`Upload failed: ${response.status} - ${errorText}`);
    }

    const result = await response.json();
    // Construct URL using Django image serve endpoint
    return `${API_CONFIG.BASE_URL}/api/images/${result.id}_${filename}`;
  } catch (error) {
    console.error('Image upload error:', error);
    throw error;
  }
};

export default API_CONFIG; 