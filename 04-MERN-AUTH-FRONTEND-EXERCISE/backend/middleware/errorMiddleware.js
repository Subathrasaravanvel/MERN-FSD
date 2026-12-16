
const notFound = (req, res, next) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.originalUrl}`
    });
};

const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || (res.statusCode === 200 ? 500 : res.statusCode);
    let message = err.message || "Server Error";

    if (err.name === "ValidationError") {
        statusCode = 400;
        const errors = Object.values(err.errors).map(item => item.message);

        return res.status(statusCode).json({
            success: false,
            message: "Validation failed",
            errors
        });
    }

    if (err.code === 11000) {
        statusCode = 400;
        message = "Email already exists";
    }

    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid ID";
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = { notFound, errorHandler };
