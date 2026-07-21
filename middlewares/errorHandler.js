export default (err, req, res, next) => {
    console.log(err.stack || err.message)
    let statusCode;
    if (err.statusCode) {
        statusCode = err.statusCode
        
    } else {
        statusCode = 500
        err.message = 'Internal server error'
    }
    res.status(statusCode).json({success: false, data: {msg: err.message}})
    return next()
}