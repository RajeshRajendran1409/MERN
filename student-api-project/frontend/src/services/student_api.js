import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/students';

const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
});

export function extractErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }
  if (error?.code === 'ERR_NETWORK') {
    return 'Cannot reach the backend server at http://localhost:3000. Make sure the backend is running.';
  }
  return error?.message || fallback;
}

export function buildStudentFormData({ name, course, year, profileImage, removeImage }) {
  const formData = new FormData();
  formData.append('name', name.trim());
  formData.append('course', course.trim());
  formData.append('year', String(year));

  if (profileImage instanceof File) {
    formData.append('profile_image', profileImage);
  }
  if (removeImage) {
    formData.append('remove_image', 'true');
  }
  return formData;
}

export const getStudents = async (params = {}) => {
  const cleanParams = {};
  if (params.search?.trim()) cleanParams.search = params.search.trim();
  if (params.year) cleanParams.year = params.year;
  const response = await api.get('/', { params: cleanParams });
  return response.data;
};

export const getStudentById = async (id) => {
  const response = await api.get(`/${id}`);
  return response.data;
};

export const createStudent = async (payload) => {
  const formData = payload instanceof FormData ? payload : buildStudentFormData(payload);
  const response = await api.post('/', formData);
  return response.data;
};

export const updateStudent = async (id, payload) => {
  const formData = payload instanceof FormData ? payload : buildStudentFormData(payload);
  const response = await api.put(`/${id}`, formData);
  return response.data;
};

export const patchStudent = async (id, payload) => {
  const response = await api.patch(`/${id}`, payload);
  return response.data;
};

export const deleteStudent = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};
