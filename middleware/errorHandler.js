class ErrorHandler {
    static handle(error, req, res, next) {
        if (res.headersSent) {
            return next(error);
        }

        const status = error.name === 'ValidationError' || error.name === 'CastError'
            ? 400
            : error.code === 11000
                ? 409
                : error.status || 500;
        res.status(status).json({
            message: status === 500 ? 'Internal server error' : error.message,
        });
    }
}

module.exports = ErrorHandler;