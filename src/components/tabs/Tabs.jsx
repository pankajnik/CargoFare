import { Tabs as MuiTabs, Tab, Box } from "@mui/material";

function Tabs({ activeTab, onTabChange }) {
  const handleChange = (_, newValue) => {
    onTabChange(newValue);
  };

  return (
    <Box sx={{ borderBottom: 1, borderColor: "divider", mt: 2 }}>
      <MuiTabs value={activeTab} onChange={handleChange} variant="fullWidth">
        <Tab label="Shipment Requirements" />
        <Tab label="Upload Fare" />
      </MuiTabs>
    </Box>
  );
}

export default Tabs;
