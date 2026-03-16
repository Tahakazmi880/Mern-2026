const errorMiddleware = (err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || "BACKEND ERROR";
    const extraDetails = err.extraDetails || "Error from Backend";

    console.error(`[SERVER ERROR] ${req.method} ${req.path} >> Status: ${status} >> ${message}`);

    return res.status(status).json({
        message,
        extraDetails,
        // Only show stack trace in development
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
};

module.exports = errorMiddleware;
