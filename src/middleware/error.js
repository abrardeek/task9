const error = (err, req, res, next) => {
    const message = message.err;
    res.status(500).json({
        message: "server error",
        data: message
    })
}
module.exports = error