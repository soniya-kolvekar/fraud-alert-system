const { users } = require("../data/store");

const createUser = (req, res) => {

  const { user_id, name } = req.body;

  if (!user_id || !name) {
    return res.status(400).json({
      message: "user_id and name are required"
    });
  }

  const existingUser = users.find(
    user => user.user_id === user_id
  );

  if (existingUser) {
    return res.status(400).json({
      message: "User already exists"
    });
  }

  const newUser = {
    user_id,
    name
  };

  users.push(newUser);

  res.status(201).json({
    message: "User created",
    user: newUser
  });
};

module.exports = {
  createUser
};