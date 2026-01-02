import { useState, useEffect } from "react";
import backend from "~backend/client";
import type { PublishedRoom } from "../types";
import { Card } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";
import MessageBubble from "../components/shared/MessageBubble";

export default function PublicView() {
  const [rooms, setRooms] = useState<PublishedRoom[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPublishedRooms();
    const interval = setInterval(loadPublishedRooms, 10000);
    return () => clearInterval(interval);
  }, []);

  const loadPublishedRooms = async () => {
    try {
      const response = await backend.publicview.getPublishedMessages();
      setRooms(response.rooms);
    } catch (error) {
      console.error("Failed to load published rooms:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Ruang Konsultasi Publik
          </h1>
          <p className="text-muted-foreground">
            Lihat percakapan konsultasi yang telah dipublikasi
          </p>
        </div>

        {rooms.length === 0 ? (
          <Card className="p-12 text-center">
            <MessageSquare className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              Belum ada ruang konsultasi yang dipublikasi
            </p>
          </Card>
        ) : (
          <div className="space-y-8">
            {rooms.map((room) => (
              <Card key={room.sessionId} className="p-6">
                <div className="mb-6 border-b border-border pb-4">
                  <h2 className="text-xl font-semibold text-foreground mb-2">
                    Konsultasi dengan {room.doctor}
                  </h2>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div>
                      <span className="font-medium">Pasien:</span>{" "}
                      {room.patientName}
                    </div>
                    <div>
                      <span className="font-medium">Rumah Sakit:</span>{" "}
                      {room.hospital}
                    </div>
                    <div>
                      <span className="font-medium">Tanggal:</span>{" "}
                      {new Date(room.createdAt).toLocaleDateString("id-ID", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {room.messages.map((message) => (
                    <MessageBubble
                      key={message.id}
                      message={message}
                      isOwn={false}
                      showActions={false}
                    />
                  ))}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
