import { useState } from "react";
import { Grid, Button, Stack } from "@mui/material";
import TextInput from "../common/TextInput";
import NumberInput from "../common/NumberInput";
import SelectInput from "../common/SelectInput";
import LocationAutocomplete from "../common/LocationAutocomplete";
import dayjs from "dayjs";
import { DateTimePicker } from "@mui/x-date-pickers";
import { TextField } from "@mui/material";


const GOODS_OPTIONS = [
  "General Cargo",
  "Electronics / Batteries",
  "Liquids",
  "Hazardous Materials",
  "Fragile Items",
  "Perishables",
  "Documents",
  "Automotive Parts",
  "Textiles",
  "Medical Supplies"
];

function ShipmentForm() {
  const [form, setForm] = useState({
    origin: "",
    destination: "",
    weight: "",
    weightUnit: "kg",
    dimensions: "",
    quantity: "",
    goodsType: "",
    pickupDateTime: null,
    deliveryDateTime: null
  });

  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.origin) {
      newErrors.origin = "Please select origin from suggestions";
    }

    if (!form.destination) {
      newErrors.destination = "Please select destination from suggestions";
    }

    if (!form.weight || Number(form.weight) <= 0) {
      newErrors.weight = "Weight must be a positive number";
    }

    if (!form.dimensions || !/^\d+×\d+×\d+$/.test(form.dimensions)) {
      newErrors.dimensions = "Format must be L×W×H (e.g. 100×50×30)";
    }

    if (!form.quantity || Number(form.quantity) <= 0) {
      newErrors.quantity = "Quantity must be a positive integer";
    }

    if (!form.goodsType) newErrors.goodsType = "Type of goods is required";

    if (!form.pickupDateTime) {
  newErrors.pickupDateTime = "Pickup date & time is required";
}

if (!form.deliveryDateTime) {
  newErrors.deliveryDateTime = "Delivery date & time is required";
}

if (
  form.pickupDateTime &&
  form.deliveryDateTime &&
  dayjs(form.deliveryDateTime).isBefore(dayjs(form.pickupDateTime))
) {
  newErrors.deliveryDateTime =
    "Delivery date must be after pickup date";
}


    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    console.log("Shipment data valid:", form);
    alert("Shipment details saved successfully");
  };

  return (
  <Stack spacing={3}>
    {/* ROW 1: Origin & Destination */}
    <Grid container spacing={2}>
      <Grid item xs={12} md={6}>
        <LocationAutocomplete
          label="From / Origin"
          value={form.origin}
          onChange={(val) => updateField("origin", val)}
          required
          error={errors.origin}
        />
      </Grid>

      <Grid item xs={12} md={6}>
        <LocationAutocomplete
          label="To / Destination"
          value={form.destination}
          onChange={(val) => updateField("destination", val)}
          required
          error={errors.destination}
        />
      </Grid>
    </Grid>

    {/* ROW 2: Weight, Unit, Dimensions */}
    <Grid container spacing={2}>
      <Grid item xs={12} md={3}>
        <NumberInput
          label="Weight"
          value={form.weight}
          onChange={(val) => updateField("weight", val)}
          required
          error={errors.weight}
        />
      </Grid>

      <Grid item xs={12} md={2}>
        <SelectInput
          label="Unit"
          value={form.weightUnit}
          onChange={(val) => updateField("weightUnit", val)}
          options={["kg", "lb"]}
        />
      </Grid>

      <Grid item xs={12} md={7}>
        <TextInput
          label="Dimensions (L×W×H)"
          value={form.dimensions}
          onChange={(val) => updateField("dimensions", val)}
          required
          error={errors.dimensions}
          placeholder="100×50×30"
        />
      </Grid>
    </Grid>

    {/* ROW 3: Quantity & Goods Type */}
    <Grid container spacing={2}>
      <Grid item xs={12} md={4}>
        <NumberInput
          label="Number of Units"
          value={form.quantity}
          onChange={(val) => updateField("quantity", val)}
          required
          error={errors.quantity}
        />
      </Grid>

      <Grid item xs={12} md={8}>
        <SelectInput
          label="Type of Goods"
          value={form.goodsType}
          onChange={(val) => updateField("goodsType", val)}
          options={GOODS_OPTIONS}
          required
          error={errors.goodsType}
        />
      </Grid>
    </Grid>

    {/* ROW 4: Pickup & Delivery */}
    {/* ROW 4: Pickup & Delivery */}
<Grid container spacing={2}>
  <Grid item xs={12} md={6}>
    <DateTimePicker
      label="Pickup Date & Time"
      value={form.pickupDateTime}
      minDateTime={dayjs()}
      onChange={(newValue) =>
        updateField("pickupDateTime", newValue)
      }
      slotProps={{
        textField: {
          fullWidth: true,
          required: true,
          error: Boolean(errors.pickupDateTime),
          helperText: errors.pickupDateTime
        }
      }}
    />
  </Grid>

  <Grid item xs={12} md={6}>
    <DateTimePicker
      label="Delivery Date & Time"
      value={form.deliveryDateTime}
      minDateTime={
        form.pickupDateTime
          ? dayjs(form.pickupDateTime)
          : dayjs()
      }
      onChange={(newValue) =>
        updateField("deliveryDateTime", newValue)
      }
      slotProps={{
        textField: {
          fullWidth: true,
          required: true,
          error: Boolean(errors.deliveryDateTime),
          helperText: errors.deliveryDateTime
        }
      }}
    />
  </Grid>
</Grid>


    {/* FOOTER ROW: ACTION */}
    <Grid container justifyContent="flex-end">
      <Grid item xs={12} md={4}>
        <Button
          fullWidth
          variant="contained"
          size="large"
          onClick={handleSubmit}
        >
          Continue
        </Button>
      </Grid>
    </Grid>
  </Stack>
);

}

export default ShipmentForm;
