import { BrowserRouter, Routes, Route } from "react-router-dom";
import PatientView from "./pages/PatientView";
import AdminDashboard from "./pages/AdminDashboard";
import PublicView from "./pages/PublicView";

export default function App() {
  return (
    <div className="dark">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PatientView />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/public" element={<PublicView />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
