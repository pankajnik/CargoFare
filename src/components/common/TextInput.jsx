import { TextField } from "@mui/material";

function TextInput({
  label,
  value,
  onChange,
  required = false,
  error = "",
  placeholder = "",
  disabled = false
}) {
  return (
    <TextField
      fullWidth
      label={label}
      value={value}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      error={Boolean(error)}
      helperText={error}
      onChange={(e) => onChange(e.target.value)}
      margin="normal"
    />
  );
}

export default TextInput;
