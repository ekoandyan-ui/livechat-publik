import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import type { SessionInfo } from "../../types";
import { MessageSquare, Trash2, Eye, EyeOff, LogOut } from "lucide-react";

interface Props {
  hospital: string;
  sessions: SessionInfo[];
  selectedSession: SessionInfo | null;
  onSelectSession: (session: SessionInfo) => void;
  onDeleteSession: (sessionId: string) => void;
  onTogglePublish: (sessionId: string, published: boolean) => void;
  onLogout: () => void;
}

export default function SessionList({
  hospital,
  sessions,
  selectedSession,
  onSelectSession,
  onDeleteSession,
  onTogglePublish,
  onLogout,
}: Props) {
  return (
    <div className="w-80 border-r border-border bg-card flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold text-foreground">{hospital}</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onLogout}
            className="text-muted-foreground hover:text-foreground"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          {sessions.length} Sesi Aktif
        </p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2 space-y-2">
          {sessions.map((session) => (
            <Card
              key={session.sessionId}
              className={`p-3 cursor-pointer hover:bg-accent transition-colors ${
                selectedSession?.sessionId === session.sessionId
                  ? "bg-accent border-teal-500"
                  : ""
              }`}
              onClick={() => onSelectSession(session)}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  <MessageSquare className="h-5 w-5 text-teal-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-foreground truncate">
                    {session.patientName}
                  </h3>
                  <p className="text-xs text-muted-foreground truncate">
                    {session.doctor}
                  </p>
                  {session.lastMessage && (
                    <p className="text-xs text-muted-foreground truncate mt-1">
                      {session.lastMessage}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex gap-1 mt-3">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1 h-8 text-xs"
                  onClick={(e) => {
                    e.stopPropagation();
                    onTogglePublish(session.sessionId, !session.roomPublished);
                  }}
                >
                  {session.roomPublished ? (
                    <>
                      <EyeOff className="h-3 w-3 mr-1" />
                      Unpublish
                    </>
                  ) : (
                    <>
                      <Eye className="h-3 w-3 mr-1" />
                      Publish
                    </>
                  )}
                </Button>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 px-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Hapus Sesi?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Semua pesan dalam sesi ini akan dihapus permanen.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Batal</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => onDeleteSession(session.sessionId)}
                        className="bg-destructive hover:bg-destructive/90"
                      >
                        Hapus
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
