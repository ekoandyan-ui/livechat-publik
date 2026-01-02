import { api, APIError } from "encore.dev/api";
import db from "../db";

interface CheckSessionRequest {
  sessionId: string;
}

interface SessionInfo {
  sessionId: string;
  patientName: string;
  address: string;
  phone: string;
  hospital: string;
  doctor: string;
  createdAt: Date;
}

// Check if a session exists and return session info
export const checkSession = api<CheckSessionRequest, SessionInfo>(
  { expose: true, method: "POST", path: "/patient/check-session" },
  async (req) => {
    const session = await db.queryRow<{
      session_id: string;
      patient_name: string;
      address: string;
      phone: string;
      hospital: string;
      doctor: string;
      created_at: Date;
    }>`
      SELECT session_id, patient_name, address, phone, hospital, doctor, created_at
      FROM sessions
      WHERE session_id = ${req.sessionId}
    `;

    if (!session) {
      throw APIError.notFound("session not found");
    }

    return {
      sessionId: session.session_id,
      patientName: session.patient_name,
      address: session.address,
      phone: session.phone,
      hospital: session.hospital,
      doctor: session.doctor,
      createdAt: session.created_at,
    };
  }
);
