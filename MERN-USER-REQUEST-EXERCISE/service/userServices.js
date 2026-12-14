
const User = require("../model/userSchema");
const Request = require("../model/requestSchema");

const getAllUsers = async () => {
    return User.find().select("-password").sort({ createdAt: -1 });
};

const getUserById = async (id) => {
    return User.findById(id).select("-password");
};

const getUserRequests = async (userId) => {
    return Request.find({ user: userId }).sort({ createdAt: -1 });
};

const deleteUserAndRequests = async (id) => {
    const user = await User.findById(id);

    if (!user) {
        return null;
    }

    if (user.role === "ADMIN") {
        const error = new Error("Admin account cannot be deleted");
        error.statusCode = 403;
        throw error;
    }

    const result = await Request.deleteMany({ user: id });
    await User.findByIdAndDelete(id);

    return result.deletedCount;
};

module.exports = {
    getAllUsers,
    getUserById,
    getUserRequests,
    deleteUserAndRequests
};
