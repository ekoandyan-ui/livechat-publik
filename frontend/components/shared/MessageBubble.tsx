import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Message, PublishedMessage } from "../../types";
import {
  MoreVertical,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Download,
} from "lucide-react";

interface Props {
  message: Message | PublishedMessage;
  isOwn: boolean;
  onEdit?: (messageId: number, newText: string) => void;
  onDelete?: (messageId: number) => void;
  onTogglePublish?: (messageId: number, published: boolean) => void;
  showActions?: boolean;
  showPublish?: boolean;
}

export default function MessageBubble({
  message,
  isOwn,
  onEdit,
  onDelete,
  onTogglePublish,
  showActions = false,
  showPublish = false,
}: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(message.message);

  const handleSaveEdit = () => {
    if (onEdit && editText.trim()) {
      onEdit(message.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditText(message.message);
    setIsEditing(false);
  };

  const renderFilePreview = () => {
    if (!message.fileUrl) return null;

    if (message.fileType?.startsWith("image/")) {
      return (
        <img
          src={message.fileUrl}
          alt="Attachment"
          className="max-w-xs max-h-96 rounded-lg mt-2 cursor-pointer hover:opacity-90 transition-opacity"
          onClick={() => window.open(message.fileUrl, "_blank")}
          onError={(e) => {
            console.error("Image failed to load:", message.fileUrl);
            e.currentTarget.style.display = "none";
            const errorDiv = document.createElement("div");
            errorDiv.className =
              "mt-2 p-2 bg-destructive/10 text-destructive rounded text-sm";
            errorDiv.textContent = "Gagal memuat gambar";
            e.currentTarget.parentNode?.appendChild(errorDiv);
          }}
          loading="lazy"
        />
      );
    }

    if (message.fileType?.startsWith("video/")) {
      return (
        <video
          src={message.fileUrl}
          controls
          className="max-w-xs max-h-96 rounded-lg mt-2"
          onError={(e) => {
            console.error("Video failed to load:", message.fileUrl);
          }}
        >
          <p className="text-sm text-destructive">
            Browser Anda tidak mendukung video atau video gagal dimuat.
          </p>
        </video>
      );
    }

    return (
      <a
        href={message.fileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 mt-2 text-teal-500 hover:text-teal-400"
      >
        <Download className="h-4 w-4" />
        Download File
      </a>
    );
  };

  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
      <Card
        className={`max-w-md p-3 ${
          isOwn
            ? "bg-teal-500 text-white border-teal-500"
            : "bg-card border-border"
        }`}
      >
        <div className="flex items-start gap-2">
          <div className="flex-1">
            {!isOwn && (
              <p className="text-xs font-medium text-muted-foreground mb-1">
                {message.sender}
              </p>
            )}
            {isEditing ? (
              <div className="space-y-2">
                <Input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="bg-background text-foreground"
                  autoFocus
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleSaveEdit}>
                    Simpan
                  </Button>
                  <Button size="sm" variant="ghost" onClick={handleCancelEdit}>
                    Batal
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <p className={isOwn ? "text-white" : "text-foreground"}>
                  {message.message}
                </p>
                {renderFilePreview()}
              </>
            )}
            <p
              className={`text-xs mt-1 ${
                isOwn ? "text-teal-100" : "text-muted-foreground"
              }`}
            >
              {new Date(message.createdAt).toLocaleTimeString("id-ID", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>

          {showActions && !isEditing && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`h-6 w-6 p-0 ${
                    isOwn
                      ? "text-white hover:bg-teal-600"
                      : "text-foreground hover:bg-accent"
                  }`}
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setIsEditing(true)}>
                  <Edit2 className="h-4 w-4 mr-2" />
                  Edit
                </DropdownMenuItem>
                {showPublish && onTogglePublish && "published" in message && (
                  <DropdownMenuItem
                    onClick={() =>
                      onTogglePublish(message.id, !message.published)
                    }
                  >
                    {message.published ? (
                      <>
                        <EyeOff className="h-4 w-4 mr-2" />
                        Unpublish
                      </>
                    ) : (
                      <>
                        <Eye className="h-4 w-4 mr-2" />
                        Publish
                      </>
                    )}
                  </DropdownMenuItem>
                )}
                {onDelete && (
                  <DropdownMenuItem
                    onClick={() => onDelete(message.id)}
                    className="text-destructive"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Hapus
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        {showPublish && "published" in message && message.published && (
          <div className="mt-2 pt-2 border-t border-teal-400/20">
            <p className="text-xs text-teal-100">
              <Eye className="h-3 w-3 inline mr-1" />
              Dipublikasi
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
