import { Card, CardContent } from "@mui/material";
import ShipmentForm from "../components/shipment/ShipmentForm";

function Shipment() {
  return (
    <Card sx={{ mt: 2 }}>
      <CardContent>
        <h2>Shipment Requirements</h2>
        <ShipmentForm />
      </CardContent>
    </Card>
  );
}

export default Shipment;
