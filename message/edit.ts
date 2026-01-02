import { api, APIError } from "encore.dev/api";
import db from "../db";

interface EditMessageRequest {
  messageId: number;
  message: string;
}

interface EditMessageResponse {
  success: boolean;
}

// Edit a message
export const edit = api<EditMessageRequest, EditMessageResponse>(
  { expose: true, method: "POST", path: "/message/edit" },
  async (req) => {
    const result = await db.queryRow`
      UPDATE messages
      SET message = ${req.message}
      WHERE id = ${req.messageId}
      RETURNING id
    `;

    if (!result) {
      throw APIError.notFound("message not found");
    }

    return { success: true };
  }
);
