
const bcrypt = require("bcryptjs");
const User = require("../model/userSchema");

const registerUser = async ({ name, email, password, age }) => {
    const cleanEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({ email: cleanEmail });

    if (existingUser) {
        throw new Error("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    return User.create({
        name,
        email: cleanEmail,
        password: hashedPassword,
        age,
        role: "USER"
    });
};

const loginUser = async ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();

    const user = await User.findOne({
        email: cleanEmail
    }).select("+password");

    if (!user) {
        const e = new Error("User not found"); e.statusCode = 404; throw e;
    }

    const isPasswordCorrect = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordCorrect) {
        const e = new Error("User not found"); e.statusCode = 404; throw e;
    }

    return user;
};

module.exports = {
    registerUser,
    loginUser
};

