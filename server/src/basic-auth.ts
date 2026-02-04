import {Router} from "express";

const basicAuth = Router();

basicAuth.use((req, res, next) => {
    const {authorization} = req.headers;

    // Check Authorization header prefix correct
    if(authorization && authorization.startsWith('Basic ')) {
        // Get username and password from authorization token
        const [username, password] = atob(authorization.substring(6)).split(':')

        // Match username and password
        if(username === process.env.PCMONIT_USERNAME && password === process.env.PCMONIT_PASSWORD) {
            next();
            return;
        }
    }

    // Respond with 401 if unauthorized
    res.status(401)
        .setHeader('WWW-Authenticate', 'Basic realm="PC Monit"')
        .end();
});

export default basicAuth;