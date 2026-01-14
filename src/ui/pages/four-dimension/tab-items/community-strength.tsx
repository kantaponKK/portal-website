import { Box } from "@mui/material";

export default function CommunityStrength() {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        paddingTop: {
          xs: "100%",
          md: "80%",
          lg: "50%",
        },
      }}
    >
      <iframe
        src="https://app.powerbi.com/view?r=eyJrIjoiNDJlNDFlNjYtZTZkNC00YjUwLWE4MzItODNiZDMyNDQ1NDg4IiwidCI6ImRmOTI3YzU4LTA4ZWQtNDM3Ni04NDIwLWEzOTVhZGEzNWFjZSIsImMiOjEwfQ%3D%3D"
        allowFullScreen
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          borderRadius: "16px",
        }}
      ></iframe>
    </Box>
  );
}
