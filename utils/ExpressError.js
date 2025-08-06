class ExpressError extends Error {
    constructor(statusCode, message) {
        super(); // Pass message to the Error constructor
        this.statusCode = statusCode;
        this.message=message;
    }
}
module.exports = ExpressError;
