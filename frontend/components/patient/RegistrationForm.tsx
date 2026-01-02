import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { hospitals, doctors } from "../../constants";
import { UserPlus } from "lucide-react";

interface Props {
  onRegister: (data: any) => void;
}

export default function RegistrationForm({ onRegister }: Props) {
  const [formData, setFormData] = useState({
    patientName: "",
    address: "",
    phone: "",
    hospital: "",
    doctor: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRegister(formData);
  };

  const isValid =
    formData.patientName &&
    formData.address &&
    formData.phone &&
    formData.hospital &&
    formData.doctor;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-500/10 rounded-full mb-4">
            <UserPlus className="h-8 w-8 text-teal-500" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Registrasi Konsultasi
          </h1>
          <p className="text-muted-foreground">
            Isi data Anda untuk memulai konsultasi
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="patientName">Nama Lengkap</Label>
            <Input
              id="patientName"
              placeholder="Masukkan nama lengkap"
              value={formData.patientName}
              onChange={(e) =>
                setFormData({ ...formData, patientName: e.target.value })
              }
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Alamat</Label>
            <Input
              id="address"
              placeholder="Masukkan alamat lengkap"
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Nomor Telepon</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="Masukkan nomor telepon"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="hospital">Rumah Sakit</Label>
            <Select
              value={formData.hospital}
              onValueChange={(value) =>
                setFormData({ ...formData, hospital: value })
              }
            >
              <SelectTrigger id="hospital">
                <SelectValue placeholder="Pilih rumah sakit" />
              </SelectTrigger>
              <SelectContent>
                {hospitals.map((hospital) => (
                  <SelectItem key={hospital} value={hospital}>
                    {hospital}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="doctor">Spesialis Dokter</Label>
            <Select
              value={formData.doctor}
              onValueChange={(value) =>
                setFormData({ ...formData, doctor: value })
              }
            >
              <SelectTrigger id="doctor">
                <SelectValue placeholder="Pilih spesialis dokter" />
              </SelectTrigger>
              <SelectContent>
                {doctors.map((doctor) => (
                  <SelectItem key={doctor} value={doctor}>
                    {doctor}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full bg-teal-500 hover:bg-teal-600 text-white"
            disabled={!isValid}
          >
            Mulai Konsultasi
          </Button>
        </form>
      </Card>
    </div>
  );
}
