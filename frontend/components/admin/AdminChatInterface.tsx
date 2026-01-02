import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import backend from "~backend/client";
import type { SessionInfo, Message } from "../../types";
import MessageBubble from "../shared/MessageBubble";
import FileUploadButton from "../shared/FileUploadButton";
import { Send } from "lucide-react";

interface Props {
  session: SessionInfo;
  onMessagesUpdate: () => void;
}

export default function AdminChatInterface({
  session,
  onMessagesUpdate,
}: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageText, setMessageText] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{
    url: string;
    type: string;
  } | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadMessages();
    const interval = setInterval(loadMessages, 3000);
    return () => clearInterval(interval);
  }, [session.sessionId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadMessages = async () => {
    try {
      const response = await backend.message.list({
        sessionId: session.sessionId,
      });
      console.log("Admin loaded messages:", response.messages);
      setMessages(response.messages);
    } catch (error) {
      console.error("Failed to load messages:", error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSend = async () => {
    if (!messageText.trim() && !uploadedFile) return;

    setLoading(true);
    try {
      console.log("Admin sending message with file:", uploadedFile);

      const response = await backend.message.send({
        sessionId: session.sessionId,
        sender: "ADMIN",
        message: messageText.trim() || "File attached",
        fileUrl: uploadedFile?.url,
        fileType: uploadedFile?.type,
      });

      console.log("Admin message sent successfully:", response);

      setMessageText("");
      setUploadedFile(null);
      await loadMessages();
      onMessagesUpdate();
    } catch (error) {
      console.error("Failed to send message:", error);
      toast({
        title: "Gagal Mengirim",
        description: "Terjadi kesalahan",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (messageId: number, newText: string) => {
    try {
      await backend.message.edit({ messageId, message: newText });
      await loadMessages();
      toast({
        title: "Pesan Diperbarui",
        description: "Pesan berhasil diubah",
      });
    } catch (error) {
      console.error("Failed to edit message:", error);
      toast({
        title: "Gagal Mengubah",
        description: "Terjadi kesalahan",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (messageId: number) => {
    try {
      await backend.message.deleteMessage({ messageId });
      await loadMessages();
      toast({
        title: "Pesan Dihapus",
        description: "Pesan berhasil dihapus",
      });
    } catch (error) {
      console.error("Failed to delete message:", error);
      toast({
        title: "Gagal Menghapus",
        description: "Terjadi kesalahan",
        variant: "destructive",
      });
    }
  };

  const handleTogglePublish = async (messageId: number, published: boolean) => {
    try {
      await backend.message.publish({ messageId, published });
      await loadMessages();
      toast({
        title: published ? "Dipublikasi" : "Publikasi Dibatalkan",
        description: published
          ? "Pesan sekarang dapat dilihat publik"
          : "Pesan tidak lagi publik",
      });
    } catch (error) {
      console.error("Failed to toggle publish:", error);
      toast({
        title: "Gagal",
        description: "Terjadi kesalahan",
        variant: "destructive",
      });
    }
  };

  const handleFileUploaded = (url: string, type: string) => {
    setUploadedFile({ url, type });
  };

  return (
    <div className="flex flex-col h-full">
      <div className="bg-card border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              {session.patientName}
            </h2>
            <p className="text-sm text-muted-foreground">{session.doctor}</p>
          </div>
          <div className="text-right text-sm text-muted-foreground">
            <p>{session.phone}</p>
            <p>{session.address}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 bg-background">
        <div className="space-y-4">
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              isOwn={message.sender === "ADMIN"}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onTogglePublish={handleTogglePublish}
              showActions={message.sender === "ADMIN"}
              showPublish={session.roomPublished}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="bg-card border-t border-border p-4">
        {uploadedFile && (
          <Card className="p-3 mb-3 bg-teal-500/10 border-teal-500/20">
            <div className="flex items-center justify-between">
              <p className="text-sm text-foreground">File siap dikirim</p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setUploadedFile(null)}
              >
                Hapus
              </Button>
            </div>
          </Card>
        )}
        <div className="flex gap-2">
          <FileUploadButton onFileUploaded={handleFileUploaded} />
          <Input
            placeholder="Ketik pesan..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            className="flex-1"
          />
          <Button
            onClick={handleSend}
            disabled={loading || (!messageText.trim() && !uploadedFile)}
            className="bg-teal-500 hover:bg-teal-600 text-white px-6"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
