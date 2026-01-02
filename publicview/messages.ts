import { api } from "encore.dev/api";
import db from "../db";

interface PublishedRoom {
  sessionId: string;
  patientName: string;
  hospital: string;
  doctor: string;
  createdAt: Date;
  messages: PublishedMessage[];
}

interface PublishedMessage {
  id: number;
  sender: string;
  message: string;
  fileUrl?: string;
  fileType?: string;
  createdAt: Date;
}

interface GetPublishedMessagesResponse {
  rooms: PublishedRoom[];
}

// Get all published rooms with their published messages
export const getPublishedMessages = api<void, GetPublishedMessagesResponse>(
  { expose: true, method: "GET", path: "/public/messages" },
  async () => {
    const sessions = await db.queryAll<{
      session_id: string;
      patient_name: string;
      hospital: string;
      doctor: string;
      created_at: Date;
    }>`
      SELECT DISTINCT s.session_id, s.patient_name, s.hospital, s.doctor, s.created_at
      FROM sessions s
      INNER JOIN messages m ON s.session_id = m.session_id
      WHERE m.room_published = true
      ORDER BY s.created_at DESC
    `;

    const rooms: PublishedRoom[] = [];

    for (const session of sessions) {
      const messages = await db.queryAll<{
        id: number;
        sender: string;
        message: string;
        file_url: string | null;
        file_type: string | null;
        created_at: Date;
      }>`
        SELECT id, sender, message, file_url, file_type, created_at
        FROM messages
        WHERE session_id = ${session.session_id}
          AND room_published = true
          AND published = true
        ORDER BY created_at ASC
      `;

      if (messages.length > 0) {
        rooms.push({
          sessionId: session.session_id,
          patientName: session.patient_name,
          hospital: session.hospital,
          doctor: session.doctor,
          createdAt: session.created_at,
          messages: messages.map((msg) => ({
            id: msg.id,
            sender: msg.sender,
            message: msg.message,
            fileUrl: msg.file_url || undefined,
            fileType: msg.file_type || undefined,
            createdAt: msg.created_at,
          })),
        });
      }
    }

    return { rooms };
  }
);
