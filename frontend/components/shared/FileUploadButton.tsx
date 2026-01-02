import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import backend from "~backend/client";
import { Paperclip } from "lucide-react";

interface Props {
  onFileUploaded: (url: string, type: string) => void;
}

export default function FileUploadButton({ onFileUploaded }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File Terlalu Besar",
        description: "Maksimal ukuran file 10MB",
        variant: "destructive",
      });
      return;
    }

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const base64 = reader.result?.toString().split(",")[1];
          if (!base64) {
            throw new Error("Failed to read file as base64");
          }

          console.log(
            "Uploading file:",
            file.name,
            "Type:",
            file.type,
            "Size:",
            file.size
          );

          const response = await backend.upload.uploadFile({
            fileName: file.name,
            fileData: base64,
            contentType: file.type || "application/octet-stream",
          });

          console.log("File upload response:", response);

          if (!response.url) {
            throw new Error("No URL returned from upload");
          }

          onFileUploaded(response.url, file.type || "application/octet-stream");
          toast({
            title: "File Berhasil Diunggah",
            description: file.name,
          });
        } catch (uploadError) {
          console.error("Upload error:", uploadError);
          toast({
            title: "Gagal Mengunggah",
            description:
              uploadError instanceof Error
                ? uploadError.message
                : "Terjadi kesalahan",
            variant: "destructive",
          });
        }
      };
      reader.onerror = () => {
        console.error("FileReader error");
        toast({
          title: "Gagal Membaca File",
          description: "Tidak dapat membaca file",
          variant: "destructive",
        });
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("File upload failed:", error);
      toast({
        title: "Gagal Mengunggah",
        description: "Terjadi kesalahan",
        variant: "destructive",
      });
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*,.pdf,.doc,.docx"
        onChange={handleFileSelect}
        className="hidden"
      />
      <Button
        variant="outline"
        size="icon"
        onClick={() => fileInputRef.current?.click()}
      >
        <Paperclip className="h-4 w-4" />
      </Button>
    </>
  );
}
