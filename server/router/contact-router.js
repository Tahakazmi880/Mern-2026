const express = require("express");
const router = express.Router();
const contactControllers = require("../controller/contact-controller");
const validate = require("../middlewares/validate-middleware");
const { contactSchema } = require("../validators/contact-validator");
const authMiddleware = require("../middlewares/auth-middleware");
const adminMiddleware = require("../middlewares/admin-middleware");

router.route("/contact").post(validate(contactSchema), contactControllers.contactForm);

// Admin Routes
router.route("/contact/admin").get(authMiddleware, adminMiddleware, contactControllers.getAllContacts);
router.route("/contact/admin/delete/:id").delete(authMiddleware, adminMiddleware, contactControllers.deleteContactById);

module.exports = router;

