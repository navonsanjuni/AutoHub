import "dotenv/config";

export const config = {
  port: process.env.PORT || 4000,
  mongoUri: process.env.MONGO_URI,
  corsOrigin: process.env.CORS_ORIGIN?.split(",") || ["http://localhost:5173"],
  devJwtSecret: process.env.DEV_JWT_SECRET,
  oidc: {
    issuer: process.env.OIDC_ISSUER,
    audience: process.env.OIDC_AUDIENCE,
    jwksUri: process.env.JWKS_URI,
  },
};
