import { api, APIError } from "encore.dev/api";
import db from "../db";

interface SendMessageRequest {
  sessionId: string;
  sender: "PASIEN" | "ADMIN";
  message: string;
  fileUrl?: string;
  fileType?: string;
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

// Send a message in a chat session
export const send = api<SendMessageRequest, Message>(
  { expose: true, method: "POST", path: "/message/send" },
  async (req) => {
    const session = await db.queryRow`
      SELECT id FROM sessions WHERE session_id = ${req.sessionId}
    `;

    if (!session) {
      throw APIError.notFound("session not found");
    }

    const message = await db.queryRow<{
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
      INSERT INTO messages (session_id, sender, message, file_url, file_type)
      VALUES (${req.sessionId}, ${req.sender}, ${req.message}, ${
      req.fileUrl || null
    }, ${req.fileType || null})
      RETURNING id, session_id, sender, message, file_url, file_type, published, room_published, created_at
    `;

    if (!message) {
      throw APIError.internal("failed to create message");
    }

    return {
      id: message.id,
      sessionId: message.session_id,
      sender: message.sender,
      message: message.message,
      fileUrl: message.file_url || undefined,
      fileType: message.file_type || undefined,
      published: message.published,
      roomPublished: message.room_published,
      createdAt: message.created_at,
    };
  }
);
