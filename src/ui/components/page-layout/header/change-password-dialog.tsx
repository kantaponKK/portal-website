import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Typography,
  IconButton,
  InputAdornment,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import PasswordPolicy from "../../password/password-policy";
import passwordPolicy from "../../password/password-policy";
import {
  closeDialogAtom,
  dialogAtom,
  setDialogActionButtonDisabledAtom,
} from "@/lib/atoms/dialog-atom";
import { useAtom } from "jotai";
import { showSnackbarAtom } from "@/lib/atoms/snackbar-atom";
import { useChangePassword } from "@/lib/hooks/use-change-password";
import LoadingComponent from "../../common/loading";
import { useProfile } from "@/lib/hooks/use-profile";
import { useTranslations } from "next-intl";

interface Props {}

export default function ChangePasswordDialog({}: Props) {
  const t = useTranslations("ChangePassword");
  const { data, loading, error, changePassword } = useChangePassword({});
  const [, closeDialog] = useAtom(closeDialogAtom);
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
  const [newPasswordError, setNewPasswordError] = useState("");
  const [confirmNewPasswordError, setConfirmNewPasswordError] = useState("");
  const [passwordPolicy, setPasswordPolicy] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    specialCharacter: false,
  });
  const [, showSnackbar] = useAtom(showSnackbarAtom);

  function validateButton() {
    const isValid =
      !password ||
      !newPassword ||
      !confirmNewPassword ||
      newPassword !== confirmNewPassword ||
      password === newPassword ||
      !Object.values(passwordPolicy).every((rule) => rule);
    return isValid;
  }

  const validatePassword = (password: string) => {
    setPasswordPolicy({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      specialCharacter: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    });
  };

  const handleConfirm = async () => {
    const result = await changePassword({
      oldPassword: password,
      newPassword: newPassword,
    });
    if (result) {
      showSnackbar({
        message: t("passwordChangedSuccess"),
        severity: "success",
      });
      closeDialog();
    }
  };

  useEffect(() => {
    if (error) {
      console.log(error);
      showSnackbar({ message: t(error), severity: "error" });
    }
  }, [error]);

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);

    setNewPasswordError(
      event.target.value !== newPassword || password === ""
        ? ""
        : t("passwordMustNotTheSameAsPrevious")
    );
  };

  const handleNewPasswordChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setNewPassword(event.target.value);
    validatePassword(event.target.value);

    setNewPasswordError(
      event.target.value !== password || newPassword === ""
        ? ""
        : t("passwordMustNotTheSameAsPrevious")
    );

    setConfirmNewPasswordError(
      event.target.value === confirmNewPassword ? "" : t("passwordMismatch")
    );
  };

  const handleConfirmNewPasswordChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setConfirmNewPassword(event.target.value);
    setConfirmNewPasswordError(
      event.target.value === newPassword ? "" : t("passwordMismatch")
    );
  };

  return (
    <Box sx={{ p: 2 }}>
      <DialogTitle
        sx={{
          fontSize: { xs: "1.25rem", md: "1.5rem" }, // Responsive font size
          fontWeight: 500,
          color: "white",
        }}
      >
        {t("title")}
      </DialogTitle>
      <DialogContent>
        <Box>
          <Typography variant="body1_large" color="#E0E0E0" gutterBottom>
            {t("currentPassword")}
          </Typography>
          <TextField
            fullWidth
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={handlePasswordChange}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? (
                      <VisibilityOff sx={{ color: "white" }} />
                    ) : (
                      <Visibility sx={{ color: "white" }} />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              input: { color: "white" }, // text color
              "& .MuiInputAdornment-root svg": { color: "white" }, // fallback
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "#2B3674",
                },
                "&:hover fieldset": {
                  borderColor: "#E0E0E0",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#E0E0E0",
                },
              },
            }}
          />
          <Typography
            variant="body1_large"
            color="#E0E0E0"
            sx={{ pt: 1 }}
            gutterBottom
          >
            {t("newPassword")}
          </Typography>
          <TextField
            fullWidth
            type={showNewPassword ? "text" : "password"}
            value={newPassword}
            onChange={handleNewPasswordChange}
            error={!!newPasswordError}
            helperText={newPasswordError}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowNewPassword(!showNewPassword)}
                  >
                    {showNewPassword ? (
                      <VisibilityOff sx={{ color: "white" }} />
                    ) : (
                      <Visibility sx={{ color: "white" }} />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              input: { color: "white" }, // text color
              "& .MuiInputAdornment-root svg": { color: "white" }, // fallback
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "#2B3674",
                },
                "&:hover fieldset": {
                  borderColor: "#E0E0E0",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#E0E0E0",
                },
              },
            }}
          />
          <PasswordPolicy
            passwordPolicy={{
              length: passwordPolicy.length,
              uppercase: passwordPolicy.uppercase,
              lowercase: passwordPolicy.lowercase,
              number: passwordPolicy.number,
              specialCharacter: passwordPolicy.specialCharacter,
            }}
            isPrimaryColor={false}
          />

          <Typography
            variant="body1_large"
            color="#E0E0E0"
            gutterBottom
            sx={{ mt: 1 }}
          >
            {t("confirmNewPassword")}
          </Typography>
          <TextField
            fullWidth
            type={showConfirmNewPassword ? "text" : "password"}
            value={confirmNewPassword}
            onChange={handleConfirmNewPasswordChange}
            error={!!confirmNewPasswordError}
            helperText={confirmNewPasswordError}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() =>
                      setShowConfirmNewPassword(!showConfirmNewPassword)
                    }
                  >
                    {showConfirmNewPassword ? (
                      <VisibilityOff />
                    ) : (
                      <Visibility />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              input: { color: "white" }, // text color
              "& .MuiInputAdornment-root svg": { color: "white" }, // fallback
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "#2B3674",
                },
                "&:hover fieldset": {
                  borderColor: "#E0E0E0",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#E0E0E0",
                },
              },
            }}
          />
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
            variant="outlined"
            onClick={closeDialog}
            color="info"
            sx={{
              width: { xs: "100%", sm: "260px" },
              borderRadius: "16px",
              height: "46px",
            }}
          >
            {t("cancelButton")}
          </Button>
          <Button
            variant="contained"
            onClick={handleConfirm}
            disabled={validateButton() || loading}
            sx={{
              width: { xs: "100%", sm: "260px" },
              borderRadius: "16px",
              height: "46px",
              backgroundColor: "#BD4CEB",
              color: "#ffffff", // normal text color
              "&:hover": {
                backgroundColor: "#A545D1", // optional: hover state
              },
              "&.Mui-disabled": {
                backgroundColor: "#5D4669", // clearly different for disabled
                color: "#C0C0C0", // soft text color when disabled
                opacity: 1, // override MUI default fade
              },
            }}
          >
            {/* CHANGE PASSWORD */}
            {loading ? (
              <LoadingComponent></LoadingComponent>
            ) : (
              t("changePasswordButton")
            )}
          </Button>
        </Box>
      </DialogActions>
    </Box>
  );
}
