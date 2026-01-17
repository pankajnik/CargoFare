import { FormControl, InputLabel, Select, MenuItem, FormHelperText } from "@mui/material";

function SelectInput({
  label,
  value,
  onChange,
  options = [],
  required = false,
  error = ""
}) {
  return (
    <FormControl
      fullWidth
      required={required}
      error={Boolean(error)}
      margin="normal"
    >
      <InputLabel>{label}</InputLabel>
      <Select
        value={value}
        label={label}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <MenuItem key={opt} value={opt}>
            {opt}
          </MenuItem>
        ))}
      </Select>
      <FormHelperText>{error}</FormHelperText>
    </FormControl>
  );
}

export default SelectInput;
