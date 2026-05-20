function InteractionForm({ formData, setFormData }) {
  return (
    <div>
      <h2>Interaction Form</h2>

      <input
        type="text"
        placeholder="HCP Name"
        style={inputStyle}
        value={formData.hcpName}
        onChange={(e) => setFormData({ ...formData, hcpName: e.target.value })}
      />

      <input
        type="text"
        placeholder="Specialty"
        style={inputStyle}
        value={formData.specialty}
        onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
      />

      <input
        type="date"
        style={inputStyle}
        value={formData.date}
        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
      />

      <textarea
        placeholder="Discussion Summary"
        style={textareaStyle}
        value={formData.discussion}
        onChange={(e) => setFormData({ ...formData, discussion: e.target.value })}
      ></textarea>

      <button style={buttonStyle}>Save Interaction</button>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const textareaStyle = {
  width: "100%",
  height: "120px",
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  marginBottom: "15px",
};

const buttonStyle = {
  backgroundColor: "#2563eb",
  color: "white",
  padding: "10px 20px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default InteractionForm;