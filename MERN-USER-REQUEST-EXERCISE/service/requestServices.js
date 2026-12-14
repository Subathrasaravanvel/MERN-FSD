
const mongoose = require("mongoose");
const Request = require("../model/requestSchema");

const safePopulate = [
    { path: "user", select: "name email role" },
    { path: "reviewedBy", select: "name email" }
];

const createRequest = async (data) => {
    return Request.create(data);
};

const getMyRequests = async (userId) => {
    return Request.find({ user: userId }).sort({ createdAt: -1 });
};

const getAllRequests = async () => {
    return Request.find()
        .populate(safePopulate[0])
        .populate(safePopulate[1])
        .sort({ createdAt: -1 });
};

const getRequestById = async (id) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        const error = new Error("Invalid request ID");
        error.statusCode = 400;
        throw error;
    }

    return Request.findById(id)
        .populate(safePopulate[0])
        .populate(safePopulate[1]);
};

const updateRequest = async (request, updates) => {
    Object.assign(request, updates);
    return request.save();
};

module.exports = {
    createRequest,
    getMyRequests,
    getAllRequests,
    getRequestById,
    updateRequest
};
