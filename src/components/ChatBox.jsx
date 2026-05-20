import { useState } from "react";
import axios from "axios";

function ChatBox({ setFormData }) {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState(null);

  const handleSend = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", { message });
      let clean = res.data.response || res.data.error || "";
      clean = clean.replace(/```json/g, "").replace(/```/g, "").trim();

      const parsed = JSON.parse(clean);
      console.log(parsed);
      setResponse(parsed);

      // ✅ Fills the LEFT InteractionForm
      setFormData({
        hcpName:    parsed.hcp_name           || "",
        specialty:  parsed.specialty          || "",
        date:       new Date().toISOString().split("T")[0],
        discussion: parsed.discussion_summary || parsed.summary || "",
      });

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>AI CRM - HCP Interaction Logger</h2>

      <textarea
        placeholder="Type interaction with HCP..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{
          width: "100%",
          height: "120px",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      <button
        onClick={handleSend}
        style={{
          backgroundColor: "#16a34a",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Send Interaction
      </button>

      {response && (
        <div style={{
          marginTop: "20px",
          padding: "15px",
          borderRadius: "10px",
          backgroundColor: "#f8fafc",
          border: "1px solid #d1d5db",
        }}>
          <h3>AI CRM Result</h3>
          <p><b>HCP Name:</b> {response.hcp_name}</p>
          <p><b>Summary:</b> {response.summary}</p>
          <p><b>Sentiment:</b> {response.sentiment}</p>
          <p><b>Follow Up:</b> {response.follow_up_required ? "Yes" : "No"}</p>
        </div>
      )}
    </div>
  );
}

export default ChatBox;