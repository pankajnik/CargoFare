import { Card, CardContent, Typography } from "@mui/material";

function UploadFarePage() {
  return (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Upload Fare
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Rate card upload sections will be added here.
        </Typography>
      </CardContent>
    </Card>
  );
}

export default UploadFarePage;
