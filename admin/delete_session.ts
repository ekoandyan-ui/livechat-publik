import { api, APIError } from "encore.dev/api";
import db from "../db";

interface DeleteSessionRequest {
  sessionId: string;
}

interface DeleteSessionResponse {
  success: boolean;
}

// Delete a session and all its messages
export const deleteSession = api<DeleteSessionRequest, DeleteSessionResponse>(
  { expose: true, method: "POST", path: "/session/delete" },
  async (req) => {
    await db.exec`DELETE FROM messages WHERE session_id = ${req.sessionId}`;

    const result = await db.queryRow`
      DELETE FROM sessions
      WHERE session_id = ${req.sessionId}
      RETURNING id
    `;

    if (!result) {
      throw APIError.notFound("session not found");
    }

    return { success: true };
  }
);
