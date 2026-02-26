const fs = require('fs');
const path = require('path');

// Load JSON files
const loadJSON = (filename) => {
    const filePath = path.join(__dirname, filename);
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
};

const sessions = loadJSON('session.json');
const permissions = loadJSON('permission.json');
const roles = loadJSON('role.json');
const users = loadJSON('users.json');
const rbac = loadJSON('rbac.json');

const rbacMiddleware = (req, res, next) => {
    try {
        // Step 1: Extract session token from headers
        const sessionToken = req.headers['authorization'] || req.headers['session-token'];
        
        if (!sessionToken) {
            return res.status(401).json({ 
                success: false, 
                message: 'Session token required' 
            });
        }

        // Step 2: Find session and get userId
        const session = sessions.sessions.find(s => s.sessionToken === sessionToken);
        
        if (!session) {
            return res.status(401).json({ 
                success: false, 
                message: 'Invalid session token' 
            });
        }

        const userId = session.userId;

        // Step 3: Get user details
        const user = users.find(u => u.userId === userId);
        
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: 'User not found' 
            });
        }

        // Step 4: Get user's roleId from permissions
        const permission = permissions.find(p => p.userId === userId);
        
        if (!permission) {
            return res.status(403).json({ 
                success: false, 
                message: 'No permission assigned to user' 
            });
        }

        const roleId = permission.roleId;

        // Step 5: Get role name from roles
        const roleObj = roles.roles.find(r => r.roleId === roleId);
        
        if (!roleObj) {
            return res.status(404).json({ 
                success: false, 
                message: 'Role not found' 
            });
        }

        const roleName = roleObj.role;

        // Step 6: Get request path and method
        const requestPath = req.path;
        const requestMethod = req.method;

        // Step 7: Check RBAC permissions
        const rbacRule = rbac[requestPath];
        
        if (!rbacRule) {
            return res.status(404).json({ 
                success: false, 
                message: 'Route not found in RBAC configuration' 
            });
        }

        const allowedRoles = rbacRule[requestMethod];
        
        if (!allowedRoles) {
            return res.status(405).json({ 
                success: false, 
                message: `Method ${requestMethod} not allowed for this route` 
            });
        }

        // Step 8: Check if user's role is allowed
        if (!allowedRoles.includes(roleName)) {
            return res.status(403).json({ 
                success: false, 
                message: `Access denied. Role '${roleName}' does not have permission for ${requestMethod} ${requestPath}` 
            });
        }

        // Step 9: Attach user info to request for use in controllers
        req.user = {
            userId: userId,
            username: user.username,
            roleId: roleId,
            roleName: roleName
        };

        // Step 10: Allow request to proceed
        next();

    } catch (error) {
        return res.status(500).json({ 
            success: false, 
            message: 'Internal server error',
            error: error.message 
        });
    }
};

module.exports = rbacMiddleware;
