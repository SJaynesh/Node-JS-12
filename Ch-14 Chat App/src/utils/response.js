module.exports.successResponse = (status, message, error = false, data) => {
    return { status, message, error, data }
}

module.exports.errorResponse = (status = 500, message, error = true) => {
    return { status, message, error }
}