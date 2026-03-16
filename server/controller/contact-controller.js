const Contact = require("../models/contact-model");

const contactForm = async (req, res, next) => {
    try {
        const response = req.body;
        await Contact.create(response);
        return res.status(200).json({
            message: "Thank You for Contacting Us"
        });
    } catch (error) {
        next(error);
    }
};

// GET - Get all contact messages (Admin Only)
const getAllContacts = async (req, res, next) => {
    try {
        const contacts = await Contact.find();
        if (!contacts || contacts.length === 0) {
            return res.status(404).json({ message: "No contact messages found" });
        }
        return res.status(200).json(contacts);
    } catch (error) {
        next(error);
    }
};

// DELETE - Delete contact message by ID (Admin Only)
const deleteContactById = async (req, res, next) => {
    try {
        const { id } = req.params;
        await Contact.deleteOne({ _id: id });
        return res.status(200).json({ message: "Contact Message Deleted Successfully" });
    } catch (error) {
        next(error);
    }
};

module.exports = { contactForm, getAllContacts, deleteContactById };

