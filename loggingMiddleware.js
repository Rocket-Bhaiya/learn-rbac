const loggingMiddleware = (req, res, next) => {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const path = req.path;
    const baseUrl = req.baseUrl;
    const fullUrl = req.protocol + '://' + req.get('host') + req.originalUrl;
    
    console.log('===== Request Log =====');
    console.log(`Timestamp: ${timestamp}`);
    console.log(`Method: ${method}`);
    console.log(`Path: ${path}`);
    console.log(`Base URL: ${baseUrl}`);
    console.log(`Full URL: ${fullUrl}`);
    console.log('=======================\n');
    
    next();
};

module.exports = loggingMiddleware;
