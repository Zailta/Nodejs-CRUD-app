const User = require("../models/user.model");
const asyncHandler = require("../utils/asyncHandler");

exports.getAllUsers = asyncHandler(async (req, res) => {
    const users = await User.getAllUsers();
    res.status(200).json(users);
});

exports.getUserById = asyncHandler(async (req, res) => {
    const user = await User.getUserById(req.params.id);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
});

exports.createUser = asyncHandler(async (req, res) => {
    const existingUser = await User.getallUsers().then(users => users.find(u => u.email === req.body.email));
    if (existingUser) {
        return res.status(400).json({ message: "Email already exists" });
    }
    const newUser = await User.createUser(req.body);
    res.status(201).json({
        message: "User created successfully",
        user: newUser
    });
});

exports.updateUser = asyncHandler(async (req, res) => {
    const updatedUser = await User.updateUser(req.params.id, req.body);
    if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({
        message: "User updated successfully",
        user: updatedUser
    });
});

exports.deleteUser = asyncHandler(async (req, res) => {
    const deletedUser = await User.deleteUser(req.params.id);
    if (!deletedUser) {
        return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({
        message: "User deleted successfully"
    });
});
