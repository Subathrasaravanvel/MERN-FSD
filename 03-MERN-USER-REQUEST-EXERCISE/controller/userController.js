
const mongoose = require("mongoose");
const {
    getAllUsers,
    getUserById,
    getUserRequests,
    deleteUserAndRequests
} = require("../service/userServices");

const allUsers = async (req, res, next) => {
    try {
        const users = await getAllUsers();

        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            count: users.length,
            data: users
        });
    } catch (error) {
        next(error);
    }
};

const oneUser = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const user = await getUserById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

const userRequests = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const user = await getUserById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const requests = await getUserRequests(req.params.id);

        res.status(200).json({
            success: true,
            message: "Requests fetched successfully",
            count: requests.length,
            data: requests
        });
    } catch (error) {
        next(error);
    }
};

const deleteUser = async (req, res, next) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const deletedRequests = await deleteUserAndRequests(req.params.id);

        if (deletedRequests === null) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User and their requests deleted successfully",
            deletedRequests
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    allUsers,
    oneUser,
    userRequests,
    deleteUser
};
