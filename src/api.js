import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://petlove.b.goit.study/api',
});

// --- AUTH (Giriş & Kayıt) ---
export const registerUser = async (userData) => {
  const response = await instance.post('/users/signup', userData);
  return response.data;
};

export const loginUser = async (userData) => {
  const response = await instance.post('/users/signin', userData);
  if (response.data.token) {
    instance.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
    localStorage.setItem('token', response.data.token);
  }
  return response.data;
};

// --- KULLANICI (Hata buradaydı, düzeltildi) ---
export const fetchCurrentUser = async () => {
  const token = localStorage.getItem('token');
  if (!token) return null;
  // DÜZELTME: /user/current -> /users/current (çoğul takısı eklendi)
  const response = await instance.get('/users/current', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

// --- İLANLAR & HABERLER ---
export const fetchNotices = async (params = {}) => {
  const { category, ...queryParams } = params;
  let url = '/notices';
  if (category && ['sell', 'lost-found', 'in-good-hands'].includes(category)) {
    url = `/notices/${category}`;
  }
  const response = await instance.get(url, { params: queryParams });
  return response.data;
};

export const fetchNews = async () => {
  const response = await instance.get('/news');
  return response.data;
};

// --- İLAN EKLEME & ŞEHİRLER ---
export const addNotice = async (category, formData) => {
  const token = localStorage.getItem('token');
  // DÜZELTME: "GET /notices" çalışıyor, "GET /notices/sell" 404 veriyor.
  // Bu yüzden ana endpoint "/notices" olmalı. 
  // POST isteği için category verisi zaten formData içinde mevcut.
  const response = await instance.post('/notices', formData, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};

export const fetchCities = async (keyword) => {
  if (!keyword || keyword.length < 3) return [];
  const response = await instance.get(`/cities?keyword=${keyword}`);
  return response.data;
};

// --- RESTORED FUNCTIONS (Lütfen bunları silmeyin) ---

export const fetchFriends = async () => {
  const response = await instance.get('/friends');
  return response.data;
};

export const toggleFavorite = async (noticeId, isCurrentlyFav) => {
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };
  if (isCurrentlyFav) {
    const response = await instance.delete(`/notices/favorites/remove/${noticeId}`, { headers });
    return response.data;
  } else {
    const response = await instance.post(`/notices/favorites/add/${noticeId}`, {}, { headers });
    return response.data;
  }
};

export const fetchNoticeById = async (id) => {
  const response = await instance.get(`/notices/${id}`);
  return response.data;
};

export const deleteNotice = async (noticeId) => {
  const token = localStorage.getItem('token');
  const response = await instance.delete(`/notices/${noticeId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const getUserNotices = async () => {
  const token = localStorage.getItem('token');
  const response = await instance.get('/notices/my', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};

export const getUserFullInfo = async () => {
  return await fetchCurrentUser();
};

export const updateUserInfo = async (formData) => {
  const token = localStorage.getItem('token');
  const response = await instance.patch('/user/update', formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data'
    }
  });
  return response.data;
};

export default instance;