function TabHeader({ label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        padding: "12px",
        cursor: "pointer",
        borderBottom: isActive ? "3px solid #1976d2" : "1px solid #ccc",
        background: "none",
        fontWeight: isActive ? "bold" : "normal"
      }}
    >
      {label}
    </button>
  );
}

export default TabHeader;
