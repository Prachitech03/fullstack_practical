exports.getTasks = async (req, res) => {
  if (req.user.role === "admin") {
    const tasks = await Task.find();
    return res.json(tasks);
  }

  const tasks = await Task.find({ userId: req.user.id });
  res.json(tasks);
};