// ---Custom wrapAsync---
// Utility function to handle errors in asynchronous route handlers.
// It catches rejected promises and passes the error to Express's next() middleware.

module.exports = (fn) => {
    return (req, res, next) => {
        fn(req, res, next).catch(next);
    };
};

