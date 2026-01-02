import { api } from "encore.dev/api";
import db from "../db";
import { randomBytes } from "crypto";

interface RegisterRequest {
  patientName: string;
  address: string;
  phone: string;
  hospital: string;
  doctor: string;
}

interface RegisterResponse {
  sessionId: string;
}

// Register a new patient and create a session
export const register = api<RegisterRequest, RegisterResponse>(
  { expose: true, method: "POST", path: "/patient/register" },
  async (req) => {
    const sessionId = randomBytes(16).toString("hex");

    await db.exec`
      INSERT INTO sessions (session_id, patient_name, address, phone, hospital, doctor)
      VALUES (${sessionId}, ${req.patientName}, ${req.address}, ${req.phone}, ${req.hospital}, ${req.doctor})
    `;

    return { sessionId };
  }
);
