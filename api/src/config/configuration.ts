export default () => ({
  port: parseInt(process.env.PORT ?? "3001", 10),
  database: {
    path: process.env.DB_PATH ?? "./data/attendance.db",
  },
  jwt: {
    secret: process.env.JWT_SECRET ?? "dev-jwt-secret",
    refreshSecret: process.env.JWT_REFRESH_SECRET ?? "dev-jwt-refresh-secret",
    accessExpiry: process.env.JWT_ACCESS_EXPIRY ?? "15m",
    refreshExpiry: process.env.JWT_REFRESH_EXPIRY ?? "7d",
  },
  faceServiceUrl: process.env.FACE_SERVICE_URL ?? "http://localhost:5001",
  allowedOrigins: process.env.ALLOWED_ORIGINS?.split(",").map((o) =>
    o.trim(),
  ) ?? ["http://localhost:3000"],
});
