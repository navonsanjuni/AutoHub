import { expressjwt } from "express-jwt";
import jwksRsa from "jwks-rsa";

export const authenticateToken = expressjwt({
  secret: jwksRsa.expressJwtSecret({
    cache: true,
    rateLimit: true,
    jwksRequestsPerMinute: 5,
    jwksUri: `https://dev-cqspxi77o88ut6a8.us.auth0.com/.well-known/jwks.json`
  }),
  audience: "https://dev-cqspxi77o88ut6a8.us.auth0.com/api/v2/",
  issuer: `https://dev-cqspxi77o88ut6a8.us.auth0.com/`,
  algorithms: ["RS256"]
});

export function requireRole(role) {
  return (req, res, next) => {
    const roles = req.auth?.['https://dev-cqspxi77o88ut6a8.us.auth0.com/roles'] || [];
    if (roles.includes(role)) return next();
    return res.status(403).json({ error: "Access denied. Admins only." });
  };
}