"use client";
import { useRouter } from "@/i18n/navigation";
import { showSnackbarAtom } from "@/lib/atoms/snackbar-atom";
import { useRegistration } from "@/lib/hooks/use-registration";
import LoadingComponent from "@/ui/components/common/loading";
import CoordinatorInformation from "@/ui/pages/register/information/coordinator-information";
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  TextField,
  Typography,
} from "@mui/material";
import { useAtom } from "jotai";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

export default function Page() {
  const { data, loading, error, registerSession, postCoordinator } =
    useRegistration({});
  const router = useRouter();
  const [coordinatorType, setCoordinatorType] = useState<string>("");
  const [coordinatorName, setCoordinatorName] = useState("");
  const [coordinatorLastname, setCoordinatorLastname] = useState("");
  const [coordinatorIdCardNo, setCoordinatorIdCardNo] = useState("");
  const [coordinatorEmail, setCoordinatorEmail] = useState("");
  const [coordinatorTel, setCoordinatorTel] = useState("");
  const [emailError, setEmailError] = useState("");
  const [, showSnackbar] = useAtom(showSnackbarAtom);
  const t = useTranslations("Register");

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCoordinatorEmail(event.target.value);
    setEmailError(""); // Clear error while typing
  };

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleEmailBlur = () => {
    if (!isValidEmail(coordinatorEmail)) {
      setEmailError("กรุณากรอกอีเมลที่ถูกต้อง");
    }
  };

  const handleCoordinatorIdCardNoChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value.replace(/\D/g, "");
    setCoordinatorIdCardNo(value);
  };

  const handleCoordinatorTelChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value.replace(/\D/g, "");
    setCoordinatorTel(value);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (coordinatorType === "other") {
      if (!coordinatorEmail || emailError) return; // Stop if email is invalid
    }
    const result = await postCoordinator({
      isUserIsCoordinator: coordinatorType === "same" ? true : false,
      coordinatorName: coordinatorName !== "" ? coordinatorName : undefined,
      coordinatorLastName:
        coordinatorLastname !== "" ? coordinatorLastname : undefined,
      coordinatorId:
        coordinatorIdCardNo !== "" ? coordinatorIdCardNo : undefined,
      coordinatorEmail: coordinatorEmail !== "" ? coordinatorEmail : undefined,
      coordinatorPhoneNumber:
        coordinatorTel !== "" ? coordinatorTel : undefined,
    });
    if (result) {
      router.push("/register/information/document");
    }
  };

  useEffect(() => {
    if (error) {
      showSnackbar({ message: `${t(`error.${error}`)}`, severity: "error" });
    }
  }, [showSnackbar, error]);

  function disabledButton() {
    if (loading) return true;
    if (coordinatorType === "") return true;
    if (coordinatorType === "other" && coordinatorName === "") return true;
    if (coordinatorType === "other" && coordinatorLastname === "") return true;
    if (coordinatorType === "other" && coordinatorIdCardNo === "") return true;
    if (coordinatorType === "other" && coordinatorEmail === "") return true;
    if (coordinatorType === "other" && coordinatorTel === "") return true;
    if (coordinatorType === "other" && coordinatorTel.length !== 10)
      return true;
    if (coordinatorType === "other" && coordinatorIdCardNo.length !== 13)
      return true;
    return false;
  }

  return (
    <form onSubmit={handleSubmit}>
      <Box>
        <Typography variant="h6" textAlign="center" sx={{ mb: 3 }}>
          {t("information.coordinator")}
        </Typography>

        {/* <Typography variant="body1_large" sx={{ mt: 2 }}>
          ผู้ประสานงาน
        </Typography> */}

        <FormControl component="fieldset" sx={{ mt: 1 }}>
          <RadioGroup
            row
            value={coordinatorType}
            onChange={(event) => setCoordinatorType(event.target.value)}
          >
            <FormControlLabel
              value="same"
              control={<Radio />}
              label={t("information.samePerson")}
            />
            <FormControlLabel
              value="other"
              control={<Radio />}
              label={t("information.otherPerson")}
            />
          </RadioGroup>
        </FormControl>

        <CoordinatorInformation
          coordinatorType={coordinatorType}
          coordinatorName={coordinatorName}
          coordinatorLastname={coordinatorLastname}
          coordinatorIdCardNo={coordinatorIdCardNo}
          coordinatorEmail={coordinatorEmail}
          emailOnBlur={handleEmailBlur}
          emailError={emailError}
          coordinatorTel={coordinatorTel}
          handleCoordinatorNameChange={(e) =>
            setCoordinatorName(e.target.value)
          }
          handleCoordinatorLastnameChange={(e) =>
            setCoordinatorLastname(e.target.value)
          }
          handleCoordinatorIdCardNoChange={handleCoordinatorIdCardNoChange}
          handleCoordinatorEmailChange={handleEmailChange}
          handleCoordinatorTelChange={handleCoordinatorTelChange}
        />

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
