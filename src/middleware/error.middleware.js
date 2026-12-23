exports.notFound = (req, res) => {
    res.status(404).json({
        status: "error",
        message: "Resource not found",
    });
};

exports.errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        status: "error",
        message: "Internal server error",
    });
};
