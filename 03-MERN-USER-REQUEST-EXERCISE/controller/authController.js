
const { registerUser, loginUser } = require("../service/authServices");
const generateToken = require("../utils/generateToken");

// REGISTER USER
const register = async (req, res, next) => {
    try {
        const { name, email, password, age } = req.body;

        if (!name || !email || !password || age === undefined) {
            return res.status(400).json({
                success: false,
                message: "Please provide name, email, password and age"
            });
        }

        const user = await registerUser({
            name,
            email,
            password,
            age
        });

        generateToken(user._id, res);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                age: user.age,
                role: user.role
            }
        });

    } catch (error) {
        next(error);
    }
};

// LOGIN USER
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password"
            });
        }

        const user = await loginUser({ email, password });

        generateToken(user._id, res);

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                age: user.age,
                role: user.role
            }
        });

    } catch (error) {
        const status = error.statusCode || (/not found/i.test(error.message) ? 404 : 401); res.status(status).json({ success: false, message: error.message });
    }
};

// LOGOUT USER
const logout = (req, res) => {
    res.cookie("token", "", {
        httpOnly: true,
        expires: new Date(0)
    });

    res.status(200).json({
        success: true,
        message: "Logout successful"
    });
};

// GET LOGGED-IN USER
const getMe = (req, res) => {
    res.status(200).json({
        success: true,
        message: "User fetched successfully",
        data: {
            _id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            age: req.user.age,
            role: req.user.role
        }
    });
};

module.exports = {
    register,
    login,
    logout,
    getMe
};


