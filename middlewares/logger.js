export default (req, res, next) => {
    console.log(`${req.method} | ${req.url} | ${new Date().toTimeString()}`)
    console.log(`Request body: ${JSON.stringify(req.body) || 'empty'}`)
    return next()
}