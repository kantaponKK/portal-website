"use client";
import { useRouter } from "@/i18n/navigation";
import { showSnackbarAtom } from "@/lib/atoms/snackbar-atom";
import { AgencyData, useRegistration } from "@/lib/hooks/use-registration";
import LoadingComponent from "@/ui/components/common/loading";
import AgencyInformation from "@/ui/pages/register/information/agency-information";
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography,
} from "@mui/material";
import { useAtom } from "jotai";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

export default function Page() {
  const { data, loading, error, postAgency } = useRegistration({});
  const [agencyType, setAgencyType] = useState<string>("");
  const [ministry, setMinistry] = useState<string>("");
  const [governmentAgency, setGovernmentAgency] = useState<string>("");
  const [privateAgency, setPrivateAgency] = useState<string>("");
  const [privateAgencyTaxId, setPrivateAgencyTaxId] = useState<string>("");
  const [, showSnackbar] = useAtom(showSnackbarAtom);
  const router = useRouter();
  const t = useTranslations("Register");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const request: AgencyData = {
      agencyType: "",
    };
    if (agencyType === "government") {
      request.agencyType = "หน่วยงานภาครัฐ";
      request.ministry = ministry;
      request.agencyName = governmentAgency;
    } else if (agencyType === "private") {
      request.agencyType = "หน่วยงานเอกชน";
      request.agencyName = privateAgency;
      request.companyTaxId = privateAgencyTaxId;
    } else {
      throw new Error("Invalid agency type");
    }
    const result = await postAgency(request);
    if (result) {
      router.push("/register/information/personal");
    }
  };

  useEffect(() => {
    if (error) {
      showSnackbar({ message: `${t(`error.${error}`)}`, severity: "error" });
    }
  }, [showSnackbar, error]);

  function disabledButton() {
    if (loading) return true;
    if (agencyType === "") return true;
    if (agencyType === "government" && ministry === "") return true;
    if (agencyType === "government" && governmentAgency === "") return true;
    if (agencyType === "private" && privateAgency === "") return true;
    if (agencyType === "private" && privateAgencyTaxId === "") return true;
    if (agencyType === "private" && privateAgencyTaxId.length < 13) return true;
    return false;
  }

  return (
    <form onSubmit={handleSubmit}>
      <Box>
        <Typography variant="h6" textAlign="center" sx={{ mb: 3 }}>
          {t("information.agencyInformation")}
        </Typography>
        <Typography variant="body1_large">
          {" "}
          {t("information.agencyType")}{" "}
        </Typography>

        <FormControl component="fieldset" sx={{ mt: 2 }}>
          <RadioGroup
            row
            value={agencyType}
            onChange={(event) => setAgencyType(event.target.value)}
          >
            <FormControlLabel
              value="government"
              control={<Radio />}
              label={t("information.publicAgency")}
            />
            <FormControlLabel
              value="private"
              control={<Radio />}
              label={t("information.privateAgency")}
            />
          </RadioGroup>
        </FormControl>

        <AgencyInformation
          agencyType={agencyType}
          ministry={ministry}
          governmentAgency={governmentAgency}
          privateAgency={privateAgency}
          privateAgencyTaxId={privateAgencyTaxId}
          setMinistry={setMinistry}
          setGovernmentAgency={setGovernmentAgency}
          handlePrivateAgencyChange={(e) => setPrivateAgency(e.target.value)}
          handlePrivateAgencyTaxIdChange={(e) => {
            const onlyNumbers = e.target.value.replace(/\D/g, ""); // Remove non-numeric characters
            setPrivateAgencyTaxId(onlyNumbers);
          }}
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
