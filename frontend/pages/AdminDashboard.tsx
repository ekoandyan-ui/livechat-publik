import { useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import AdminLogin from "../components/admin/AdminLogin";
import SessionList from "../components/admin/SessionList";
import AdminChatInterface from "../components/admin/AdminChatInterface";
import backend from "~backend/client";
import type { SessionInfo } from "../types";

export default function AdminDashboard() {
  const [hospital, setHospital] = useState<string | null>(null);
  const [sessions, setSessions] = useState<SessionInfo[]>([]);
  const [selectedSession, setSelectedSession] = useState<SessionInfo | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const storedHospital = localStorage.getItem("admin_hospital");
    if (storedHospital) {
      setHospital(storedHospital);
      loadSessions(storedHospital);
    }
  }, []);

  useEffect(() => {
    if (hospital) {
      const interval = setInterval(() => {
        loadSessions(hospital);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [hospital]);

  const loadSessions = async (hospitalName: string) => {
    try {
      const response = await backend.admin.getSessions({
        hospital: hospitalName,
      });
      setSessions(response.sessions);
    } catch (error) {
      console.error("Failed to load sessions:", error);
    }
  };

  const handleLogin = async (hospitalName: string, password: string) => {
    setLoading(true);
    try {
      await backend.admin.login({ hospital: hospitalName, password });
      localStorage.setItem("admin_hospital", hospitalName);
      setHospital(hospitalName);
      await loadSessions(hospitalName);
      toast({
        title: "Login Berhasil",
        description: `Selamat datang, ${hospitalName}`,
      });
    } catch (error) {
      console.error("Login failed:", error);
      toast({
        title: "Login Gagal",
        description: "Username atau password salah",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_hospital");
    setHospital(null);
    setSessions([]);
    setSelectedSession(null);
  };

  const handleDeleteSession = async (sessionId: string) => {
    try {
      await backend.admin.deleteSession({ sessionId });
      setSessions(sessions.filter((s) => s.sessionId !== sessionId));
      if (selectedSession?.sessionId === sessionId) {
        setSelectedSession(null);
      }
      toast({
        title: "Sesi Dihapus",
        description: "Sesi berhasil dihapus",
      });
    } catch (error) {
      console.error("Failed to delete session:", error);
      toast({
        title: "Gagal Menghapus",
        description: "Terjadi kesalahan",
        variant: "destructive",
      });
    }
  };

  const handleTogglePublish = async (sessionId: string, published: boolean) => {
    try {
      await backend.admin.togglePublish({ sessionId, published });
      await loadSessions(hospital!);
      toast({
        title: published ? "Ruang Dipublikasi" : "Publikasi Dibatalkan",
        description: published
          ? "Ruang chat sekarang dapat dilihat publik"
          : "Ruang chat tidak lagi publik",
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

  if (!hospital) {
    return <AdminLogin onLogin={handleLogin} loading={loading} />;
  }

  return (
    <div className="flex h-screen bg-background">
      <SessionList
        hospital={hospital}
        sessions={sessions}
        selectedSession={selectedSession}
        onSelectSession={setSelectedSession}
        onDeleteSession={handleDeleteSession}
        onTogglePublish={handleTogglePublish}
        onLogout={handleLogout}
      />
      <div className="flex-1 flex flex-col">
        {selectedSession ? (
          <AdminChatInterface
            session={selectedSession}
            onMessagesUpdate={() => loadSessions(hospital)}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            <p>Pilih sesi untuk memulai percakapan</p>
          </div>
        )}
      </div>
    </div>
  );
}
