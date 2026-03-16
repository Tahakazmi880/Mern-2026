const Service = require("../models/service-model");

const services = async (req, res, next) => {
    try {
        const response = await Service.find();
        if (!response) {
            return res.status(404).json({ message: "No services found" });
        }
        return res.status(200).json({ data: response });
    } catch (error) {
        next(error);
    }
};

module.exports = services;
