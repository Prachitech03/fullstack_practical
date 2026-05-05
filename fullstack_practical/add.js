exports.createTask = async (req, res) => {
  const { title, description, dueDate } = req.body;

  const exists = await Task.findOne({
    userId: req.user.id,
    title
  });

  if (exists) return res.status(400).send("Duplicate task");

  const task = await Task.create({
    userId: req.user.id,
    title,
    description,
    dueDate
  });

  res.json(task);
};