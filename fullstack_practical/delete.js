exports.deleteTask = async (req, res) => {
  await Task.deleteOne({
    _id: req.params.id,
    userId: req.user.id
  });

  res.send("Deleted");
};