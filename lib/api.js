import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const getCourses = async () => {
  const { data } = await api.get('/courses');
  return data;
};

export const getCourse = async (id) => {
  const { data } = await api.get(`/courses/${id}`);
  return data;
};

export const getLesson = async (id) => {
  const { data } = await api.get(`/lessons/${id}`);
  return data;
};

export const runCode = async (code) => {
  const { data } = await api.post('/code/run', { code });
  return data;
};

export const submitCode = async (code, testCases) => {
  const { data } = await api.post('/code/submit', { code, testCases });
  return data;
};

export const getProgress = async (userId, courseId) => {
  const { data } = await api.get(`/progress/${userId}/${courseId}`);
  return data;
};

export const updateProgress = async (progressData) => {
  const { data } = await api.post('/progress/update', progressData);
  return data;
};
