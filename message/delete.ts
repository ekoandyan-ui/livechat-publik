import { api, APIError } from "encore.dev/api";
import db from "../db";

interface DeleteMessageRequest {
  messageId: number;
}

interface DeleteMessageResponse {
  success: boolean;
}

// Delete a message
export const deleteMessage = api<DeleteMessageRequest, DeleteMessageResponse>(
  { expose: true, method: "POST", path: "/message/delete" },
  async (req) => {
    const result = await db.queryRow`
      DELETE FROM messages
      WHERE id = ${req.messageId}
      RETURNING id
    `;

    if (!result) {
      throw APIError.notFound("message not found");
    }

    return { success: true };
  }
);
