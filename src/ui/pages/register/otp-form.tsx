import { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import  Grid  from "@mui/material/Grid2";

// Define the types for props
interface OTPFormProps {
  otp: string[];
  setOtp: React.Dispatch<React.SetStateAction<string[]>>;
}

export default function OTPForm({ otp, setOtp }: OTPFormProps) {// State to track 6 OTP digits

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number) => {
    const value = e.target.value;
    if (/[^0-9]/.test(value)) return; // Only allow numbers

    // Update OTP state with the entered value
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Focus on the next input field if current value is entered
    if (value && index < otp.length - 1) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) {
        (nextInput as HTMLInputElement).focus();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    // Handle Backspace/Delete keypress to move focus backward when deleting
    if (e.key === "Backspace" && otp[index] === "") {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      if (prevInput) {
        (prevInput as HTMLInputElement).focus();
      }
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", py: 4 }}>
      <Grid container spacing={{ xs: 1, sm: 2 }} justifyContent="center">
        {otp.map((digit, index) => (
          <Grid key={index}>
            <TextField
              autoComplete="one-time-code"
              inputMode="numeric"
              id={`otp-input-${index}`}
              value={digit}
              onChange={(e) => handleChange(e, index)}
              onInput={(e) => e.preventDefault()} // Prevent non-numeric input
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => handleKeyDown(e, index)} // Handle backspace key press
              inputProps={{
                maxLength: 1,
                style: { textAlign: "center", width: "50px" },
              }}
              variant="outlined"
              type="text"
              sx={{
                "& .MuiInputBase-root": {
                  borderRadius: "8px",
                  height: {xs: "45px", sm: "50px"},
                  width: {xs: "40px", sm: "50px"},
                  fontSize: {xs: "1.2rem", sm: "1.5rem"},
                },
              }}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
