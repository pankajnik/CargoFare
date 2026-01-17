import { useState } from "react";
import { Container } from "@mui/material";
import Tabs from "../components/tabs/Tabs";
import Shipment from "./Shipment";
import UploadFare from "./UploadFare";

function Home() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <Container maxWidth="md">
      <h1>Freight Shipment</h1>

      <Tabs activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 0 && <Shipment />}
      {activeTab === 1 && <UploadFare />}
    </Container>
  );
}

export default Home;
