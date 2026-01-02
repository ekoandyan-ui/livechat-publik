import { useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";
import RegistrationForm from "../components/patient/RegistrationForm";
import ChatInterface from "../components/patient/ChatInterface";
import backend from "~backend/client";

export default function PatientView() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [sessionInfo, setSessionInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const storedSessionId = localStorage.getItem("patient_session_id");
    if (storedSessionId) {
      checkSession(storedSessionId);
    } else {
      setLoading(false);
    }
  }, []);

  const checkSession = async (id: string) => {
    try {
      const response = await backend.patient.checkSession({ sessionId: id });
      setSessionId(id);
      setSessionInfo(response);
    } catch (error) {
      console.error("Session check failed:", error);
      localStorage.removeItem("patient_session_id");
    } finally {
      setLoading(false);
    }
  };

  const handleRegistration = async (data: any) => {
    try {
      const response = await backend.patient.register(data);
      localStorage.setItem("patient_session_id", response.sessionId);
      setSessionId(response.sessionId);
      setSessionInfo({
        sessionId: response.sessionId,
        patientName: data.patientName,
        hospital: data.hospital,
        doctor: data.doctor,
        address: data.address,
        phone: data.phone,
      });
      toast({
        title: "Registrasi Berhasil",
        description: "Anda dapat mulai berkonsultasi sekarang",
      });
    } catch (error) {
      console.error("Registration failed:", error);
      toast({
        title: "Registrasi Gagal",
        description: "Silakan coba lagi",
        variant: "destructive",
      });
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
    <div className="min-h-screen bg-background">
      {!sessionId ? (
        <RegistrationForm onRegister={handleRegistration} />
      ) : (
        <ChatInterface sessionId={sessionId} sessionInfo={sessionInfo} />
      )}
    </div>
  );
}
