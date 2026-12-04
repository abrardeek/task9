const { rateLimit } = require('express-rate-limit')

const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, 
	limit: 50, 
	standardHeaders: 'draft-8', 
	legacyHeaders: false, 
	ipv6Subnet: 56, 
    message: {
        success: false,
        message: " Too Many Requests, Try Again Later",
        data: null,
        time: new Date()
    }
})
module.exports ={
    limiter}