
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../model/userSchema");

const allowedFields = ["name", "email", "password", "age", "role"];

const validatePassword = (password) => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/;

  if (typeof password !== "string" || !regex.test(password)) {
    const error = new Error("Validation failed");
    error.statusCode = 400;
    error.errors = [
      "Password must be at least 8 characters and contain uppercase, lowercase, and special characters",
    ];
    throw error;
  }
};

const validateUserId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error("Invalid user ID");
    error.statusCode = 400;
    throw error;
  }
};

const createUser = async (data) => {
  validatePassword(data.password);

  const userData = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      userData[field] = data[field];
    }
  }

  userData.password = await bcrypt.hash(userData.password, 10);

  const user = await User.create(userData);
  const userObject = user.toObject();

  delete userObject.password;

  return userObject;
};

const getAllUsers = async () => {
  return await User.find();
};

const getUserById = async (id) => {
  validateUserId(id);

  const user = await User.findById(id);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

const updateUser = async (id, data) => {
  validateUserId(id);

  if (!data || Object.keys(data).length === 0) {
    const error = new Error("Request body cannot be empty");
    error.statusCode = 400;
    throw error;
  }

  const updateData = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updateData[field] = data[field];
    }
  }

  if (Object.keys(updateData).length === 0) {
    const error = new Error("No valid fields provided");
    error.statusCode = 400;
    throw error;
  }

  if (updateData.password !== undefined) {
    validatePassword(updateData.password);
    updateData.password = await bcrypt.hash(updateData.password, 10);
  }

  const user = await User.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

const deleteUser = async (id) => {
  validateUserId(id);

  const user = await User.findByIdAndDelete(id);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
