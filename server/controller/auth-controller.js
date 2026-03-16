const User = require("../models/user-model");
const Contact = require("../models/contact-model");
const Service = require("../models/service-model");
const bcrypt = require("bcryptjs");
const fs = require('fs');
const path = require('path');

const home = async (req, res) => {


    try {
        res
            .status(200)
            .json({
                message: "Welcome to the Home Page"
            });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error !!"
        });
    }
}

const register = async (req, res, next) => {
    try {
        const { username, email, phone, password } = req.body;

        const userExist = await User.findOne({ email: email });
        if (userExist) {
            return res.status(400).json({
                message: 'User Already Exist'
            });
        }

        // Handle profile image if uploaded
        let profileImage = null;
        if (req.file) {
            // Store path as relative to public folder (/uploads)
            profileImage = `/uploads/profiles/${req.file.filename}`;
        }

        const userCreated = await User.create({
            username,
            email,
            phone,
            password,
            profileImage
        });

        const token = await userCreated.generateToken();

        // Set token in HTTP-only cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 86400 * 1000 // 1 day
        });

        res.status(201).json({
            message: "Registration Successful!!",
            token: token,
            userId: userCreated._id.toString(),
            user: {
                username: userCreated.username,
                email: userCreated.email,
                phone: userCreated.phone,
                profileImage: userCreated.profileImage
            }
        });

    } catch (error) {
        next(error);
    }
}


const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const userExist = await User.findOne({ email });

        if (!userExist) {
            return res.status(401).json({
                message: "User not exist, please go to register the user"
            });
        }

        const isMatch = await userExist.comparePassword(password);

        if (isMatch) {
            const token = await userExist.generateToken();

            // Set token in HTTP-only cookie
            res.cookie('token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 86400 * 1000 // 1 day
            });

            res.status(200).json({
                message: "Login Successfully",
                token: token,
                userId: userExist._id.toString(),
                user: {
                    username: userExist.username,
                    email: userExist.email,
                    phone: userExist.phone,
                    profileImage: userExist.profileImage
                }
            });
        } else {
            res.status(400).json({
                message: "Invalid Password"
            });
        }

    } catch (error) {
        next(error);
    }
}


// PUT - Full user update
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { username, email, phone, password } = req.body;

        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Check if email is being changed and if it already exists
        if (email !== user.email) {
            const emailExists = await User.findOne({ email });
            if (emailExists) {
                return res.status(400).json({
                    message: "Email already in use"
                });
            }
        }

        // Handle profile image update
        let profileImage = user.profileImage;
        if (req.file) {
            // Delete old image if exists
            if (user.profileImage) {
                const oldImagePath = path.join(__dirname, '..', user.profileImage);
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }
            profileImage = `/uploads/profiles/${req.file.filename}`;
        }


        // Update all fields
        user.username = username;
        user.email = email;
        user.phone = phone;
        user.profileImage = profileImage;

        // Only update password if provided
        if (password) {
            user.password = password;
        }

        await user.save();

        res.status(200).json({
            message: "User updated successfully",
            user: {
                username: user.username,
                email: user.email,
                phone: user.phone,
                profileImage: user.profileImage
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

// PATCH - Partial user update
const patchUser = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Check if email is being changed and if it already exists
        if (updates.email && updates.email !== user.email) {
            const emailExists = await User.findOne({ email: updates.email });
            if (emailExists) {
                return res.status(400).json({
                    message: "Email already in use"
                });
            }
        }

        // Handle profile image update
        if (req.file) {
            // Delete old image if exists
            if (user.profileImage) {
                const oldImagePath = path.join(__dirname, '..', user.profileImage);
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }
            user.profileImage = `/uploads/profiles/${req.file.filename}`;
        }


        // Update only provided fields
        if (updates.username) user.username = updates.username;
        if (updates.email) user.email = updates.email;
        if (updates.phone) user.phone = updates.phone;
        if (updates.password) user.password = updates.password;

        await user.save();

        res.status(200).json({
            message: "User updated successfully",
            user: {
                username: user.username,
                email: user.email,
                phone: user.phone,
                profileImage: user.profileImage
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

// DELETE - Remove user
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Delete profile image if exists
        if (user.profileImage) {
            const imagePath = path.join(__dirname, '..', user.profileImage);
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        await User.findByIdAndDelete(id);

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

const about = async (req, res) => {
    try {
        res
            .status(200)
            .json({
                message: "Welcome to the About Page"
            });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error !!"
        });
    }
}

// GET - Get user by ID
const getUserById = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findById(id).select('-password');
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User fetched successfully",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email,
                phone: user.phone,
                profileImage: user.profileImage,
                isAdmin: user.isAdmin
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

// GET - Get all users (Admin only - you can add auth check later)
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');

        res.status(200).json({
            message: "Users fetched successfully",
            count: users.length,
            users: users.map(user => ({
                _id: user._id,
                username: user.username,
                email: user.email,
                phone: user.phone,
                profileImage: user.profileImage,
                isAdmin: user.isAdmin
            }))
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

// GET - Get current logged in user (requires auth middleware)
const getCurrentUser = async (req, res) => {
    try {
        // req.user is set by auth middleware
        const user = req.user;

        res.status(200).json({
            message: "Current user fetched successfully",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email,
                phone: user.phone,
                profileImage: user.profileImage,
                isAdmin: user.isAdmin
            }
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
}

const contact = async (req, res) => {
    try {
        res
            .status(200)
            .json({
                message: "Welcome to the Contact Page"
            });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error !!"
        });
    }
}

const services = async (req, res) => {
    try {
        res
            .status(200)
            .json({
                message: "Welcome to the Services Page"
            });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error !!"
        });
    }
}

// GET - Admin Dashboard Stats
const getAdminStats = async (req, res, next) => {
    try {
        const userCount = await User.countDocuments();
        const contactCount = await Contact.countDocuments();
        const serviceCount = await Service.countDocuments();

        return res.status(200).json({
            users: userCount,
            contacts: contactCount,
            services: serviceCount
        });
    } catch (error) {
        next(error);
    }
};

// POST - Logout user (Clear Cookie)
const logout = async (req, res, next) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
        });
        return res.status(200).json({ message: "Logout Successful" });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    home,
    register,
    login,
    logout,
    updateUser,
    patchUser,
    deleteUser,
    getUserById,
    getAllUsers,
    getCurrentUser,
    about,
    contact,
    services,
    getAdminStats
};


