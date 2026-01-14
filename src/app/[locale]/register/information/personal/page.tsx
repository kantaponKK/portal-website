"use client";
import { useRouter } from "@/i18n/navigation";
import { showSnackbarAtom } from "@/lib/atoms/snackbar-atom";
import { useRegistration } from "@/lib/hooks/use-registration";
import LoadingComponent from "@/ui/components/common/loading";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";
import AgencyInformation from "@/ui/pages/register/information/agency-information";
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { useAtom } from "jotai";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

export default function Page() {
  const { session, loading, error, postPersonal, getSession } = useRegistration(
    {}
  );
  const router = useRouter();
  const [tel, setTel] = useState("");
  const [agencyTel, setAgencyTel] = useState("");
  const [internalTel, setInternalTel] = useState("");
  const [name, setName] = useState("");
  const [lastname, setLastname] = useState("");
  const [idCardNo, setIdCardNo] = useState("");
  const [email, setEmail] = useState("");
  const [telError, setTelError] = useState("");
  const [agencyTelError, setAgencyTelError] = useState("");
  const [, showSnackbar] = useAtom(showSnackbarAtom);
  const t = useTranslations("Register");

  const themeContext = useThemeSwitcher();
  const currentTheme = themeContext.currentTheme;
  const isLight = currentTheme === 'light';

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = await postPersonal({
      phoneNumber: tel,
      agencyPhoneNumber: agencyTel,
      internalContactNumber: internalTel !== "" ? internalTel : undefined,
      isDeveloper: true,
    });
    if (result) {
      router.push("/register/information/coordinator");
    }
  };

  const handleTelChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.replace(/\D/g, "");
    setTel(value);
    setTelError(""); // Clear error while typing
  };

  const handleAgencyTelChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value.replace(/\D/g, "");
    setAgencyTel(value);
    setAgencyTelError(""); // Clear error while typing
  };

  const handleInternalContactChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.replace(/\D/g, "");
    setInternalTel(value);
  };


  useEffect(() => {
    console.log("use effect session");
    const fetchSession = async () => {
      const sessionData = await getSession();
      if (sessionData) {
        setName(sessionData.firstName);
        setLastname(sessionData.lastName);
        setIdCardNo(sessionData.citizenId);
        setEmail(sessionData.email);
      }
    };
    fetchSession();
  }, [getSession]);

  useEffect(() => {
    if (error) {
      showSnackbar({ message: `error.${error}`, severity: "error" });
    }
  }, [showSnackbar, error]);

  function disabledButton() {
    if (loading) return true;
    if (tel.length !== 10) return true;
    if (agencyTel.length < 9) return true;
    return false;
  }

  function DisplayField() {
    return (
      <Box sx={{ backgroundColor: isLight ? "transparent" : "#12082E", borderRadius: "10px", p: 2 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            mt: 0,
          }}
        >
          <Typography variant="body1_medium" color="custom.typography.grey">
            {" "}
            {t("information.name")}:{" "}
          </Typography>
          <Typography variant="body1_medium" align="right">
            {name}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            mt: 1,
          }}
        >
          <Typography variant="body1_medium" color="custom.typography.grey">
            {" "}
            {t("information.surname")}:{" "}
          </Typography>
          <Typography variant="body1_medium" align="right">
            {lastname}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            mt: 1,
          }}
        >
          <Typography variant="body1_medium" color="custom.typography.grey">
            {" "}
            {t("information.idCard")}:{" "}
          </Typography>
          <Typography variant="body1_medium" align="right">
            {idCardNo.replace(
              /(\d{1})(\d{4})(\d{5})(\d{2})(\d{1})/,
              "$1-$2-$3-$4-$5"
            )}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            mt: 1,
          }}
        >
          <Typography variant="body1_medium" color="custom.typography.grey">
            {" "}
            {t("email")}:{" "}
          </Typography>
          <Typography variant="body1_medium" align="right">
            {email}
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <Box>
        <Typography variant="h6" textAlign="center" sx={{ mb: 3 }}>
          {t("information.personalInformation")}
        </Typography>
        <Typography variant="body1_large" sx={{ mb: 2 }}>
          {" "}
          {t("information.userDetail")}{" "}
        </Typography>
        <DisplayField />

        <Typography variant="body1_large" sx={{ mt: 2 }}>
          {t("information.mobilePhoneNumber")}*
        </Typography>
        <TextField
          fullWidth
          placeholder={t("information.mobilePhoneNumber")}
          value={tel}
          onChange={handleTelChange}
          slotProps={{
            htmlInput: {
              maxLength: 10,
            },
          }}
          error={!!telError}
          helperText={telError}
          sx={{ mt: 2 }}
        />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            flexDirection: { xs: "column", sm: "row" },
            gap: { xs: 0, sm: 3 },
          }}
        >
          <Box sx={{ flex: 3 }}>
            <Typography variant="body1_large" sx={{ mt: 2 }}>
              {" "}
              {t("information.agencyPhoneNumber")}*{" "}
            </Typography>
            <TextField
              fullWidth
              placeholder={t("information.agencyPhoneNumber")}
              value={agencyTel}
              onChange={handleAgencyTelChange}
              slotProps={{
                htmlInput: {
                  maxLength: 10,
                },
              }}
              error={!!agencyTelError}
              helperText={agencyTelError}
              sx={{ mt: 2 }}
            />
          </Box>
          <Box sx={{ flex: 2 }}>
            <Typography variant="body1_large" sx={{ mt: 2 }}>
              {" "}
              {t("information.internalContact")}{" "}
            </Typography>
            <TextField
              fullWidth
              placeholder={t("information.internalContact")}
              value={internalTel}
              onChange={handleInternalContactChange}
              slotProps={{
                htmlInput: {
                  maxLength: 5,
                },
              }}
              sx={{ mt: 2 }}
            />
          </Box>
        </Box>

        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 4, height: "50px" }}
          disabled={disabledButton()}
        >
          {loading ? <LoadingComponent></LoadingComponent> : t("nextButton")}
        </Button>
      </Box>
    </form>
  );
}
