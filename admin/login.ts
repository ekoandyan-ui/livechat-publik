import { api, APIError } from "encore.dev/api";
import db from "../db";
import bcrypt from "bcryptjs";

interface LoginRequest {
  hospital: string;
  password: string;
}

interface LoginResponse {
  success: boolean;
  hospital: string;
}

// Admin login by hospital
export const login = api<LoginRequest, LoginResponse>(
  { expose: true, method: "POST", path: "/admin/login" },
  async (req) => {
    const admin = await db.queryRow<{
      hospital: string;
      password_hash: string;
    }>`
      SELECT hospital, password_hash
      FROM admins
      WHERE hospital = ${req.hospital}
    `;

    if (!admin) {
      throw APIError.unauthenticated("invalid credentials");
    }

    const isValid = await bcrypt.compare(req.password, admin.password_hash);

    if (!isValid) {
      throw APIError.unauthenticated("invalid credentials");
    }

    return {
      success: true,
      hospital: admin.hospital,
    };
  }
);
