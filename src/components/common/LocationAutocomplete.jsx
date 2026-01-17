import { useState, useEffect } from "react";
import {
  Autocomplete,
  TextField,
  CircularProgress
} from "@mui/material";
import { fetchLocations } from "../../services/locationService";

function LocationAutocomplete({
  label,
  value,
  onChange,
  required = false,
  error = ""
}) {
  const [inputValue, setInputValue] = useState("");
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;

    if (inputValue.length < 3) {
      setOptions([]);
      return;
    }

    setLoading(true);

    fetchLocations(inputValue).then((results) => {
      if (active) {
        setOptions(results);
        setLoading(false);
      }
    });

    return () => {
      active = false;
    };
  }, [inputValue]);

  return (
    <Autocomplete
      fullWidth
      size="medium"
      options={options}
      value={value}
      inputValue={inputValue}
      onChange={(_, newValue) => onChange(newValue)}
      onInputChange={(_, newInputValue) => setInputValue(newInputValue)}
      loading={loading}
      noOptionsText={
        inputValue.length >= 3
          ? "No results found"
          : "Type at least 3 characters"
      }
      renderInput={(params) => (
        <TextField
          {...params}
          fullWidth
          size="medium"
          label={label}
          required={required}
          error={Boolean(error)}
          helperText={error}
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {loading && <CircularProgress size={18} />}
                {params.InputProps.endAdornment}
              </>
            )
          }}
        />
      )}
    />
  );
}

export default LocationAutocomplete;
