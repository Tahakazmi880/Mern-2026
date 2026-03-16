const express = require("express");
const router = express.Router();
const orderController = require("../controller/order-controller");
const authMiddleware = require("../middlewares/auth-middleware");

router.route("/place").post(authMiddleware, orderController.placeOrder);

module.exports = router;
