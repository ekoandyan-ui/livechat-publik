import { api, APIError } from "encore.dev/api";
import db from "../db";

interface PublishMessageRequest {
  messageId: number;
  published: boolean;
}

interface PublishMessageResponse {
  success: boolean;
}

// Toggle message publish status
export const publish = api<PublishMessageRequest, PublishMessageResponse>(
  { expose: true, method: "POST", path: "/message/publish" },
  async (req) => {
    const result = await db.queryRow`
      UPDATE messages
      SET published = ${req.published}
      WHERE id = ${req.messageId}
      RETURNING id
    `;

    if (!result) {
      throw APIError.notFound("message not found");
    }

    return { success: true };
  }
);
