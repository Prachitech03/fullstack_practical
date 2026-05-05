const getPendingTasks = async (userId) => {
  return await Task.find({
    userId,
    status: "pending"
  });
};