
const basicAuth = require("express-basic-auth");

function adminAuth(req, res, next) {
    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;

    if (!username || !password) {
        return res.status(503).json({
            message: "Administrator access is not configured."
        });
    }

    const users = {};
    users[username] = password;

    const authenticate = basicAuth({
        users: users,
        challenge: true,
        realm: "TripCare Admin"
    });

    authenticate(req, res, next);
}

module.exports = adminAuth;
