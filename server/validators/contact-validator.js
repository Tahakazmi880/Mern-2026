const { z } = require("zod");

const contactSchema = z.object({
    username: z
        .string({ required_error: "Username is Required" })
        .trim()
        .min(3, { message: "Name must be at least 3 characters." })
        .max(255, { message: "Name must not be more than 255 characters." }),
    email: z
        .string({ required_error: "Email is Required" })
        .trim()
        .email({ message: "Invalid Email Address" })
        .min(3, { message: "Email must be at least 3 characters." })
        .max(255, { message: "Email must not be more than 255 characters." }),
    message: z
        .string({ required_error: "Message is Required" })
        .trim()
        .min(10, { message: "Message must be at least 10 characters." })
        .max(5000, { message: "Message must not be more than 5000 characters." }),
});

module.exports = { contactSchema };
