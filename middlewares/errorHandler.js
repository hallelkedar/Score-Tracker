export default (err, req, res, next) => {
    if (err.statusCode) {
        const statusCode = err.statusCode
        
    } else {
        const statusCode = 500
        err.message = 'Internal server error'
    }
    res.status(statusCode).json({success: false, data: {msg: err.message}})
    return next()
}