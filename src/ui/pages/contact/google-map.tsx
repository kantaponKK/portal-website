import React from "react";
import { Box } from "@mui/material";

const GoogleMap = () => {
  return (
    <Box
      sx={{
        width: {xs: "100%", md: "90%"},
        height: {xs: 200, md: 400},
        borderRadius: "16px",
        overflow: "hidden",
        border: 0,
      }}
    >
      <iframe
        title="Google Map"
        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d495781.3943290173!2d100.56447200000001!3d13.881472!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e28320fba75e2b%3A0x17586d03fe7ea809!2z4LiB4Lij4Lih4LiB4Liy4Lij4Lie4Lix4LiS4LiZ4Liy4LiK4Li44Lih4LiK4LiZ!5e0!3m2!1sth!2sus!4v1749924437287!5m2!1sth!2sus"
        width="100%"
        height="100%"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        style={{ border: 0 }}
        allowFullScreen
      ></iframe>
    </Box>
  );
};

export default GoogleMap;

