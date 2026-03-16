const { Schema, model } = require("mongoose");

const serviceSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: String, required: true },
    category: { type: String, required: true },
    image: { type: String, required: true },
    badge: { type: String },
    provider: { type: String, default: "EducationHub Elite" }
});

const Service = new model("Service", serviceSchema);
module.exports = Service;
