import React, {  } from "react";
import {
  Box,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import { closeDialogAtom } from "@/lib/atoms/dialog-atom";
import { useAtom } from "jotai";
import { useRouter } from "@/i18n/navigation";


export default function SessionExpiredDialog() {
  const [, closeDialog] = useAtom(closeDialogAtom);
  const router = useRouter();

  const handleConfirm = async () => {
    // Perform any action you want here
    // For example, navigate to a different page or show a message
    closeDialog(); // Close the dialog
    router.push("/login"); // Redirect to the home page
  }

  return (
    <Box>
      <DialogTitle
        sx={{
          fontSize: { xs: "1.25rem", md: "1.5rem" }, // Responsive font size
          fontWeight: 500,
          color: "primary.main",
        }}
      >
        เซสชันของคุณหมดอายุแล้ว
      </DialogTitle>
      <DialogContent>
        <Box>
          <Typography variant="body1_large" gutterBottom>
            กรุณากลับไปที่หน้าแรกเพื่อเข้าสู่ระบบอีกครั้ง
          </Typography>
         
        </Box>
      </DialogContent>
      <DialogActions sx={{ padding: 2 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-evenly",
            width: "100%",
            flexDirection: { xs: "column", sm: "row" },
            gap: 1,
          }}
        >
          <Button
          variant="contained"
          onClick={handleConfirm}
          color="primary"

          sx={{
            width: { xs: "100%" },
            borderRadius: "16px",
            height: "46px",
          }}
        >
          กลับไปที่หน้าแรก
        </Button>
        </Box>
      </DialogActions>
    </Box>
  );
}
