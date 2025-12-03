export const SERVICES = {
  AUTH: process.env.AUTH_URL || "http://auth-service:4001",
  CLINIC: process.env.CLINIC_URL || "http://clinic-service:4002",
  GENOMICS: process.env.GENOMICS_URL || "http://genomics-service:4003",
};
