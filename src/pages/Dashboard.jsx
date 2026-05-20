import { useState } from "react";
import Header from "../components/Header";
import ChatBox from "../components/ChatBox";
import InteractionForm from "../components/InteractionForm";

function Dashboard() {
  // ✅ State lives here, shared between both components
  const [formData, setFormData] = useState({
    hcpName: "",
    specialty: "",
    date: "",
    discussion: "",
  });

  return (
    <div style={{ padding: "20px", fontFamily: "Inter" }}>
      <Header />

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={{ flex: 1, border: "1px solid #ddd", padding: "20px", borderRadius: "10px" }}>
          {/* ✅ Pass formData down so AI result fills this form */}
          <InteractionForm formData={formData} setFormData={setFormData} />
        </div>

        <div style={{ flex: 1, border: "1px solid #ddd", padding: "20px", borderRadius: "10px" }}>
          {/* ✅ Pass setFormData so ChatBox can update the left form */}
          <ChatBox setFormData={setFormData} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;