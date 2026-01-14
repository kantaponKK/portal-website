import {
  governmentAgencies,
  governmentMinistriesAgencies,
  ministries,
} from "@/lib/constants/agency";
import {
  Box,
  Typography,
  Select,
  MenuItem,
  TextField,
  Autocomplete,
  styled,
  Paper,
} from "@mui/material";
import { useTranslations } from "next-intl";

// Custom styled Paper component for dropdown
const StyledPaper = styled(Paper)({
  borderRadius: "16px", // Apply border radius to the dropdown
});

export default function AgencyInformation({
  agencyType,
  ministry,
  governmentAgency,
  privateAgency,
  privateAgencyTaxId,
  setMinistry,
  setGovernmentAgency,
  handlePrivateAgencyChange,
  handlePrivateAgencyTaxIdChange,
}: {
  agencyType: string;
  ministry: string;
  governmentAgency: string;
  privateAgency: string;
  privateAgencyTaxId: string;
  setMinistry: (value: string) => void;
  setGovernmentAgency: (value: string) => void;
  handlePrivateAgencyChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;
  handlePrivateAgencyTaxIdChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;
}) {
  const handleMinistriesChange = (
    _: any,
    newValue: { value: string } | null
  ) => {
    setMinistry(newValue ? newValue.value : "");
    setGovernmentAgency("");
  };
  const t = useTranslations("Register");

  if (agencyType === "government") {
    return (
      <Box sx={{ mt: 2 }}>
        <Typography variant="body1_large">
          {" "}
          {t("information.ministryName")}{" "}
        </Typography>
        <Autocomplete
          options={ministries}
          getOptionLabel={(option) => option.label}
          value={ministries.find((item) => item.value === ministry) || null}
          onChange={handleMinistriesChange}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder={t("information.selectMinistry")}
            /> // Hide label/>
          )}
          slots={{ paper: StyledPaper }} // Use slots.paper instead of PaperComponent
          noOptionsText={t("information.noOptionFound")}
          sx={{ mt: 1 }}
        />
        <Typography variant="body1_large" sx={{ mt: 3 }}>
          {t("information.departmentName")}
        </Typography>
        <Autocomplete
          options={governmentMinistriesAgencies.filter(
            (item) => item.ministry === ministry
          )}
          getOptionLabel={(option) => option.agency}
          value={
            governmentMinistriesAgencies.find(
              (item) => item.agency === governmentAgency
            ) || null
          }
          onChange={(_, newValue) =>
            setGovernmentAgency(newValue ? newValue.agency : "")
          }
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder={t("information.selectDepartment")}
            /> // Hide label/>
          )}
          slots={{ paper: StyledPaper }} // Use slots.paper instead of PaperComponent
          noOptionsText={t("information.noOptionFound")}
          sx={{ mt: 1 }}
        />
      </Box>
    );
  } else if (agencyType === "private") {
    return (
      <Box sx={{ mt: 2 }}>
        <Typography variant="body1_large" sx={{ mt: 2 }}>
          {t("information.agencyName")}
        </Typography>
        <TextField
          fullWidth
          placeholder={t("information.fillAgencyName")}
          value={privateAgency}
          onChange={handlePrivateAgencyChange}
          sx={{ mt: 2 }}
        />
        <Typography variant="body1_large" sx={{ mt: 3 }}>
          {t("information.taxId")}
        </Typography>
        <TextField
          fullWidth
          placeholder={t("information.filltaxId")}
          value={privateAgencyTaxId}
          onChange={handlePrivateAgencyTaxIdChange}
          slotProps={{ htmlInput: { maxLength: 13 } }}
          sx={{ mt: 2 }}
        />
      </Box>
    );
  }
  return null;
}
