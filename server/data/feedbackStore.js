// server/data/feedbackStore.js
// In-memory store — replace with a real DB (MongoDB/SQLite) for production

const feedbackList = [];

const addFeedback = (entry) => {
  const record = {
    id: Date.now(),
    ...entry,
    createdAt: new Date().toISOString()
  };
  feedbackList.push(record);
  return record;
};

const getAllFeedback = () => [...feedbackList];

module.exports = { addFeedback, getAllFeedback };
