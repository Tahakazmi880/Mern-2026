const express = require("express");
const router = express.Router();
const authControllers = require("../controller/auth-controller");
const { signupSchema, loginSchema } = require("../validators/auth-validator");
const validate = require("../middlewares/validate-middleware");
const upload = require("../middlewares/upload-middleware");
const authMiddleware = require("../middlewares/auth-middleware");
const adminMiddleware = require("../middlewares/admin-middleware");

// Home route
router.route("/").get(authControllers.home);

// Register route - with image upload
router.route("/register").post(
    upload.single('profileImage'),
    validate(signupSchema),
    authControllers.register
);

// Login route - uses loginSchema (only email and password)
router.route("/login").post(
    validate(loginSchema),
    authControllers.login
);

// Logout route
router.route("/logout").post(authControllers.logout);

// Get current logged in user (protected route)

router.route("/me").get(
    authMiddleware,
    authControllers.getCurrentUser
);

// Get all users (Admin only)
router.route("/users").get(authMiddleware, adminMiddleware, authControllers.getAllUsers);

// Admin Stats
router.route("/admin/stats").get(authMiddleware, adminMiddleware, authControllers.getAdminStats);


// Get user by ID (Admin only or self - kept simple as admin only for now)
router.route("/users/:id").get(authMiddleware, adminMiddleware, authControllers.getUserById);

// Update user routes (PUT, PATCH, DELETE)
router.route("/register/:id")
    .put(
        authMiddleware,
        upload.single('profileImage'),
        validate(signupSchema),
        authControllers.updateUser
    )
    .patch(
        authMiddleware,
        upload.single('profileImage'),
        authControllers.patchUser
    )
    .delete(authMiddleware, adminMiddleware, authControllers.deleteUser);


// Other routes
router.route("/about").get(authControllers.about);
router.route("/contact").get(authControllers.contact);
router.route("/services").get(authControllers.services);

module.exports = router;