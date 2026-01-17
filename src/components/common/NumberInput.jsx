import { TextField } from "@mui/material";

function NumberInput({
  label,
  value,
  onChange,
  required = false,
  error = "",
  placeholder = "",
  disabled = false
}) {
  const handleChange = (e) => {
    const val = e.target.value;
    if (val === "" || /^[0-9]*\.?[0-9]*$/.test(val)) {
      onChange(val);
    }
  };

  return (
    <TextField
      fullWidth
      type="text"
      label={label}
      value={value}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      error={Boolean(error)}
      helperText={error}
      onChange={handleChange}
      margin="normal"
    />
  );
}

export default NumberInput;
