import { api } from "encore.dev/api";
import { Bucket } from "encore.dev/storage/objects";

const chatFiles = new Bucket("chat-files", {
  public: true,
});

interface UploadFileRequest {
  fileName: string;
  fileData: string;
  contentType: string;
}

interface UploadFileResponse {
  url: string;
}

// Upload a file to object storage
export const uploadFile = api<UploadFileRequest, UploadFileResponse>(
  { expose: true, method: "POST", path: "/upload/file" },
  async (req) => {
    try {
      const buffer = Buffer.from(req.fileData, "base64");
      const timestamp = Date.now();

      // Sanitize filename to remove special characters
      const sanitizedName = req.fileName.replace(/[^a-zA-Z0-9.-]/g, "_");
      const fileName = `${timestamp}-${sanitizedName}`;

      await chatFiles.upload(fileName, buffer, {
        contentType: req.contentType,
      });

      const url = chatFiles.publicUrl(fileName);

      console.log("File uploaded successfully:", {
        fileName,
        url,
        contentType: req.contentType,
      });

      return { url };
    } catch (error) {
      console.error("File upload error:", error);
      throw error;
    }
  }
);
