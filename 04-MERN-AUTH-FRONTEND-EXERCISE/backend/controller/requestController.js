
const mongoose = require("mongoose");
const Request = require("../model/requestSchema");
const {
    createRequest,
    getMyRequests,
    getAllRequests,
    getRequestById
} = require("../service/requestServices");

const create = async (req, res, next) => {
    try {
        const { loanType, amount, tenureMonths, purpose } = req.body;

        const request = await createRequest({
            user: req.user._id,
            loanType,
            amount,
            tenureMonths,
            purpose
        });

        res.status(201).json({
            success: true,
            message: "Request created successfully",
            data: request
        });
    } catch (error) {
        next(error);
    }
};

const myRequests = async (req, res, next) => {
    try {
        const requests = await getMyRequests(req.user._id);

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

const allRequests = async (req, res, next) => {
    try {
        const requests = await getAllRequests();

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

const getOne = async (req, res, next) => {
    try {
        const request = await getRequestById(req.params.id);

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Request not found"
            });
        }

        const ownerId = request.user._id.toString();
        const isOwner = ownerId === req.user._id.toString();
        const isAdmin = req.user.role === "ADMIN";

        if (!isOwner && !isAdmin) {
            return res.status(403).json({
                success: false,
                message: "Access denied: you can only access your own requests"
            });
        }

        res.status(200).json({
            success: true,
            message: "Request fetched successfully",
            data: request
        });
    } catch (error) {
        next(error);
    }
};

const update = async (req, res, next) => {
    try {
        const allowedFields = ["loanType", "amount", "tenureMonths", "purpose"];
        const keys = Object.keys(req.body);

        if (keys.length === 0 || keys.some(key => !allowedFields.includes(key))) {
            return res.status(400).json({
                success: false,
                message: "Only loanType, amount, tenureMonths and purpose can be updated"
            });
        }

        const request = await Request.findById(req.params.id);

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Request not found"
            });
        }

        if (!request.user.equals(req.user._id)) {
            return res.status(403).json({
                success: false,
                message: "Access denied: only the owner can update this request"
            });
        }

        if (request.status !== "PENDING") {
            return res.status(409).json({
                success: false,
                message: `Request is already ${request.status} and cannot be changed`
            });
        }

        allowedFields.forEach(field => {
            if (req.body[field] !== undefined) {
                request[field] = req.body[field];
            }
        });

        await request.save();

        res.status(200).json({
            success: true,
            message: "Request updated successfully",
            data: request
        });
    } catch (error) {
        next(error);
    }
};

const cancel = async (req, res, next) => {
    try {
        const request = await Request.findById(req.params.id);

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Request not found"
            });
        }

        if (!request.user.equals(req.user._id)) {
            return res.status(403).json({
                success: false,
                message: "Access denied: only the owner can cancel this request"
            });
        }

        if (request.status !== "PENDING") {
            return res.status(409).json({
                success: false,
                message: `Request is already ${request.status} and cannot be changed`
            });
        }

        request.status = "CANCELLED";
        await request.save();

        res.status(200).json({
            success: true,
            message: "Request cancelled successfully",
            data: request
        });
    } catch (error) {
        next(error);
    }
};

const decide = async (req, res, next) => {
    try {
        const { status, remarks } = req.body;

        if (!["APPROVED", "REJECTED"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Status must be APPROVED or REJECTED"
            });
        }

        if (status === "REJECTED" && (!remarks || !remarks.trim())) {
            return res.status(400).json({
                success: false,
                message: "Remarks are required when rejecting a request"
            });
        }

        const request = await Request.findById(req.params.id);

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Request not found"
            });
        }

        if (request.status !== "PENDING") {
            return res.status(409).json({
                success: false,
                message: `Request is already ${request.status} and cannot be changed`
            });
        }

        request.status = status;
        request.remarks = remarks ? remarks.trim() : undefined;
        request.reviewedBy = req.user._id;
        request.reviewedAt = new Date();

        await request.save();

        res.status(200).json({
            success: true,
            message: status === "APPROVED"
                ? "Request approved successfully"
                : "Request rejected successfully",
            data: request
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    create,
    myRequests,
    allRequests,
    getOne,
    update,
    cancel,
    decide
};
