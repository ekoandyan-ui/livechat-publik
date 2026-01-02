import { api } from "encore.dev/api";
import db from "../db";

interface ListMessagesRequest {
  sessionId: string;
}

interface Message {
  id: number;
  sessionId: string;
  sender: string;
  message: string;
  fileUrl?: string;
  fileType?: string;
  published: boolean;
  roomPublished: boolean;
  createdAt: Date;
}

interface ListMessagesResponse {
  messages: Message[];
}

// Get all messages for a session
export const list = api<ListMessagesRequest, ListMessagesResponse>(
  { expose: true, method: "GET", path: "/message/list" },
  async (req) => {
    const rows = await db.queryAll<{
      id: number;
      session_id: string;
      sender: string;
      message: string;
      file_url: string | null;
      file_type: string | null;
      published: boolean;
      room_published: boolean;
      created_at: Date;
    }>`
      SELECT id, session_id, sender, message, file_url, file_type, published, room_published, created_at
      FROM messages
      WHERE session_id = ${req.sessionId}
      ORDER BY created_at ASC
    `;

    const messages = rows.map((row) => ({
      id: row.id,
      sessionId: row.session_id,
      sender: row.sender,
      message: row.message,
      fileUrl: row.file_url || undefined,
      fileType: row.file_type || undefined,
      published: row.published,
      roomPublished: row.room_published,
      createdAt: row.created_at,
    }));

    return { messages };
  }
);
