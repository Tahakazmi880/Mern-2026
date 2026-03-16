const { z } = require("zod");

// Signup Schema - for user registration
const signupSchema = z.object({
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
    phone: z
        .string({ required_error: "Phone Number is Required" })
        .trim()
        .min(11, { message: "Phone number must be at least 11 digits." })
        .max(14, { message: "Phone number must not be more than 14 digits." }),
    password: z
        .string({ required_error: "Password is Required" })
        .trim()
        .min(7, { message: "Password must be at least 7 characters." })
        .max(255, { message: "Password must not be more than 255 characters." }),
});

// Login Schema - only email and password required
const loginSchema = z.object({
    email: z
        .string({ required_error: "Email is Required" })
        .trim()
        .email({ message: "Invalid Email Address" })
        .min(3, { message: "Email must be at least 3 characters." })
        .max(255, { message: "Email must not be more than 255 characters." }),
    password: z
        .string({ required_error: "Password is Required" })
        .trim()
        .min(7, { message: "Password must be at least 7 characters." })
        .max(255, { message: "Password must not be more than 255 characters." }),
});

module.exports = { signupSchema, loginSchema };