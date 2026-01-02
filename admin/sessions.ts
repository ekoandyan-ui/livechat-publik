import { api } from "encore.dev/api";
import db from "../db";

interface GetSessionsRequest {
  hospital: string;
}

interface SessionInfo {
  sessionId: string;
  patientName: string;
  address: string;
  phone: string;
  hospital: string;
  doctor: string;
  createdAt: Date;
  roomPublished: boolean;
  lastMessage?: string;
  lastMessageTime?: Date;
}

interface GetSessionsResponse {
  sessions: SessionInfo[];
}

// Get all sessions for a hospital
export const getSessions = api<GetSessionsRequest, GetSessionsResponse>(
  { expose: true, method: "GET", path: "/admin/sessions" },
  async (req) => {
    const rows = await db.queryAll<{
      session_id: string;
      patient_name: string;
      address: string;
      phone: string;
      hospital: string;
      doctor: string;
      created_at: Date;
      room_published: boolean;
      last_message: string | null;
      last_message_time: Date | null;
    }>`
      SELECT 
        s.session_id,
        s.patient_name,
        s.address,
        s.phone,
        s.hospital,
        s.doctor,
        s.created_at,
        COALESCE(MAX(m.room_published), false) as room_published,
        (SELECT message FROM messages WHERE session_id = s.session_id ORDER BY created_at DESC LIMIT 1) as last_message,
        (SELECT created_at FROM messages WHERE session_id = s.session_id ORDER BY created_at DESC LIMIT 1) as last_message_time
      FROM sessions s
      LEFT JOIN messages m ON s.session_id = m.session_id
      WHERE s.hospital = ${req.hospital}
      GROUP BY s.session_id, s.patient_name, s.address, s.phone, s.hospital, s.doctor, s.created_at
      ORDER BY last_message_time DESC NULLS LAST, s.created_at DESC
    `;

    const sessions = rows.map((row) => ({
      sessionId: row.session_id,
      patientName: row.patient_name,
      address: row.address,
      phone: row.phone,
      hospital: row.hospital,
      doctor: row.doctor,
      createdAt: row.created_at,
      roomPublished: row.room_published,
      lastMessage: row.last_message || undefined,
      lastMessageTime: row.last_message_time || undefined,
    }));

    return { sessions };
  }
);
