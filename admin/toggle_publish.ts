import { api, APIError } from "encore.dev/api";
import db from "../db";

interface TogglePublishRequest {
  sessionId: string;
  published: boolean;
}

interface TogglePublishResponse {
  success: boolean;
}

// Toggle room publish status for all messages in a session
export const togglePublish = api<TogglePublishRequest, TogglePublishResponse>(
  { expose: true, method: "POST", path: "/session/toggle-publish" },
  async (req) => {
    const session = await db.queryRow`
      SELECT id FROM sessions WHERE session_id = ${req.sessionId}
    `;

    if (!session) {
      throw APIError.notFound("session not found");
    }

    await db.exec`
      UPDATE messages
      SET room_published = ${req.published}
      WHERE session_id = ${req.sessionId}
    `;

    return { success: true };
  }
);
