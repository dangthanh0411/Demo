import api from './api';

export const getMyCourses = async (studentId) => {
  const response = await api.get(`/student/${studentId}/courses`);
  return response.data;
};

export const joinCourse = async (studentId, classCode) => {
  const response = await api.post(`/student/${studentId}/courses/join`, { classCode });
  return response.data;
};

export const getCourseTopics = async (studentId, classSlug) => {
  const response = await api.get(`/student/${studentId}/courses/${classSlug}/topics`);
  return response.data;
};

export const joinTopicGroup = async (studentId, topicId) => {
  const response = await api.post(`/student/${studentId}/topics/${topicId}/join`);
  return response.data;
};
