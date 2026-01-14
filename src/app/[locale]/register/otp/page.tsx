"use client";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { showSnackbarAtom } from "@/lib/atoms/snackbar-atom";
import { useRegistration } from "@/lib/hooks/use-registration";
import LoadingComponent from "@/ui/components/common/loading";
import OTPForm from "@/ui/pages/register/otp-form";
import {
  Box,
  Button,
  CircularProgress,
  TextField,
  Typography,
} from "@mui/material";
import { useAtom } from "jotai";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

export default function Page() {
  const { data, loading, error, registerSession, postOtp, resendOtp } =
    useRegistration({});
  const [otp, setOtp] = useState(["", "", "", "", "", ""]); // State to track 6 OTP digits
  const [isResending, setIsResending] = useState(false); // Track if OTP is being resent
  const [timer, setTimer] = useState(30); // Timer for resend OTP button (in seconds)
  const [ref, setRef] = useState(registerSession?.ref);
  const [, showSnackbar] = useAtom(showSnackbarAtom);
  const router = useRouter();
  const t = useTranslations("Register");
  // Start the timer when the component mounts
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (timer > 0 && !isResending) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [timer, isResending]);

  // Resend OTP button handler
  const handleResendOTP = async () => {
    const result = await resendOtp();
    if (result) {
      setRef(result.ref);
      setIsResending(true); // Simulate OTP resend
      setOtp(["", "", "", "", "", ""]); // Clear the OTP inputs

      // Simulate the resend OTP action
      setTimeout(() => {
        setIsResending(false); // Reset the resend state
        setTimer(30); // Reset the timer
        console.log("OTP Resent");
      }, 2000); // Simulate a 2-second delay for OTP resend
    }
  };

  const handleSubmit = async () => {
    const otpValue = otp.join("");
    if (otpValue.length === 6) {
      // Process the OTP value, e.g., send to the server
      console.log("OTP Submitted: ", otpValue);
      const result = await postOtp({ pin: otpValue });
      if (result) {
        if (result.userIsInternalCommunity) {
          router.push("/register/password");
        } else {
          router.push("/register/information/agency");
        }
      }
    }
  };

  useEffect(() => {
    if (error) {
      showSnackbar({ message: t(`OTP.${error}`), severity: "error" });
    }
  }, [showSnackbar, error]);
  return (
    <Box
      sx={{
        maxWidth: {
          xs: "100%", // Full width on small screens
          sm: "400px", // 300px max width on small screens (sm)
        },
        width: "100%", // Ensures it takes the full width available within maxWidth constraint
        margin: "10 auto", // Center the Box
        px: {
          xs: 2, // Padding on small screens
          sm: 0, // Padding on medium screens
        },
      }}
    >
      <Typography
        variant="h1_large"
        color="custom.typography.blue"
        gutterBottom
      >
        {t("OTP.inputOTP")}
      </Typography>
      <Typography
        variant="body1_medium"
        gutterBottom
      >
        {t("OTP.messageOTP")}
        {t("OTP.within5MinsText")}
      </Typography>
      <Typography
        variant="body1_medium"
        color="custom.typography.primary"
        display={"inline"}
        gutterBottom
        sx={{ mr: 1 }}
      >
        {t("OTP.referenceNumber")}:
      </Typography>
      <Typography
        variant="body1_large"
        color="custom.typography.primary"
        display={"inline"}
        gutterBottom
      >
        {ref}
      </Typography>
      <OTPForm otp={otp} setOtp={setOtp} />
      {/* <Link href="/register/personal-information"> */}
      {/* Resend OTP button */}
      <Button
        variant="text"
        color="primary"
        sx={{
          mt: 0, '&.Mui-disabled': {
            backgroundColor: 'transparent',
          },
        }}
        onClick={handleResendOTP}
        disabled={isResending || timer > 0} // Disable if OTP is being resent or timer is active
      >
        {isResending ? (
          <CircularProgress size={24} sx={{ color: "primary.main" }} />
        ) : (
          `${t("OTP.resendOTP")} ${timer > 0 ? `(${timer}s)` : ""}`
        )}
      </Button>
      <Button
        variant="contained"
        color="primary"
        disabled={otp.some((digit) => digit === "")} // Disable if OTP is incomplete
        onClick={handleSubmit}
        fullWidth
        sx={{ mt: 4, height: "50px" }}
      >
        {loading ? <LoadingComponent></LoadingComponent> : t("confirm")}
      </Button>
      {/* </Link> */}
      <Button
        component={Link}
        variant="outlined"
        href="/login"
        fullWidth
        sx={{
          mt: 2,
          height: "50px",
          color: (theme) => theme.palette.neutral.main, // Text color for contrast }}
          borderColor: (theme) => theme.palette.neutral.main, // Border color for contrast }}
        }}
      >
        {t("cancel")}
      </Button>
    </Box>
  );
}
