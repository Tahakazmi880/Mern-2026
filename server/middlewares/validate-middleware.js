const validate = (schema) => async (req, res, next) => {
    try {
        const parseBody = await schema.parseAsync(req.body);
        req.body = parseBody;
        next(); // Continue to next middleware/controller
    } catch (error) {
        // Extract validation errors from Zod
        const errorMessages = error.errors.map((err) => ({
            path: err.path.join('.'),
            message: err.message
        }));

        console.log('Validation Error:', errorMessages);

        return res.status(400).json({
            message: "Validation Failed",
            errors: errorMessages
        });
    }
};

module.exports = validate;