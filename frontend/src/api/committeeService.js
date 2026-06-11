import api from './api';

export const getCommitteeEvaluations = async (committeeId) => {
  const response = await api.get(`/committee/evaluations/${committeeId}`);
  return response.data;
};

export const getCommitteeEvaluationStats = async (committeeId) => {
  const response = await api.get(`/committee/evaluations/${committeeId}/stats`);
  return response.data;
};

export const submitCommitteeEvaluation = async (committeeId, payload) => {
  const response = await api.post(`/committee/evaluations/${committeeId}`, payload);
  return response.data;
};

export const recommendations = ['Pass', 'Conditional Pass', 'Fail'];

export const recommendationStyle = {
  Pass: 'success',
  'Conditional Pass': 'warning',
  Fail: 'danger',
};
