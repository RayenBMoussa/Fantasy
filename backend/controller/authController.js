const User = require("../model/user");
const validator = require("validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")

const createDefaultAdmin = async (req, res) => {
    const adminExists = await User.findOne({ email: process.env.ADMIN_EMAIL })
    if (adminExists) {
        return res.status(200).json({message : "admin already exists"});
    }
    if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PWD) {
        return res.status(400).send("email and password are required");
    }
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(process.env.ADMIN_PWD, salt);
    try {
        const admin = await User.create({
            email: process.env.ADMIN_EMAIL,
            password: hash,
            role: "admin"
        })
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}



//Create normal player-user account

const createUserAccount = async (req, res) => {
    //getting the values from the request body
    const { username, email, password, role } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({ error: "all fields must be filled" });
    }
    //validate the email with express-validator
    if (!validator.isEmail(email)) {
        return res.status(400).json({ error: "Email not valid" })
    }
    //same for the pwd, check if it is valid and strong
    if (!validator.isStrongPassword(password)) {
        return res.status(400).json({ error: "Password is weak" })
    }
    try {
        //check if email and username already exit(must be unique)
        const exists = await User.findOne({ email });
        if (exists) {
            return res.status(400).json({ error: "Email already in use" });
        }
        const nameExist = await User.findOne({ username });
        if (nameExist) {
            return res.status(400).json({ error: "Username already in use" })
        }
        //hashing the password
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);
        //query for creating the user in the DB
        const user = await User.create({ username, email, password: hash, role })
        res.status(200).json({ user });
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}


const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: "User not found !" });
        }
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(400).json({ error: "Invalid credentials" })
        }
        const accessToken = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_ACCESS_SECRET,
            { expiresIn: '1h' });

        const refreshToken = jwt.sign(
            { userId: user._id },
            process.env.JWT_REFRESH_SECRET,
            { expiresIn: '7d' });
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: "strict"
        })
        res.json({
            accessToken, user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        })

    } catch (error) {
        res.status(500).json({ error: "Server error" })
    }
}

const refreshToken = (req, res) => {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
        return res.status(401).json({ error: "access denied. no token" })
    }
    const verifyToken = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    if (!verifyToken) {
        return res.status(403).json({ error: "invalid token" });
    }
    const accessToken = jwt.sign(
        {
            id: verifyToken.id,
            role: verifyToken.role
        },
        process.env.JWT_ACCESS_SECRET,
        { expiresIn: "15m" }
    );

    res.json({ accessToken });

}

module.exports = { createDefaultAdmin, createUserAccount, loginUser, refreshToken };