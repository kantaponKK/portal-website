import { Box, Typography, TextField } from "@mui/material";
import { useTranslations } from "next-intl";

interface CoordinatorInformationProps {
  coordinatorType: string;
  coordinatorName: string;
  coordinatorLastname: string;
  coordinatorIdCardNo: string;
  coordinatorEmail: string;
  coordinatorTel: string;
  emailError: string;
  emailOnBlur: () => void;
  handleCoordinatorNameChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;
  handleCoordinatorLastnameChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;
  handleCoordinatorIdCardNoChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;
  handleCoordinatorEmailChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;
  handleCoordinatorTelChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;
}

export default function CoordinatorInformation({
  coordinatorType,
  coordinatorName,
  coordinatorLastname,
  coordinatorIdCardNo,
  coordinatorEmail,
  coordinatorTel,
  emailError,
  emailOnBlur,
  handleCoordinatorNameChange,
  handleCoordinatorLastnameChange,
  handleCoordinatorIdCardNoChange,
  handleCoordinatorEmailChange,
  handleCoordinatorTelChange,
}: CoordinatorInformationProps) {
  const t = useTranslations("Register");

  if (coordinatorType === "same") {
    return <Box></Box>;
  } else if (coordinatorType === "other") {
    const spacingMT = 1.2;
    return (
      <Box sx={{ mt: 0.2 }}>
        <Typography variant="body1_large" sx={{ mt: spacingMT }}>
          {t(`information.name`)}
        </Typography>
        <TextField
          fullWidth
          placeholder={t(`information.coordinatorFirstName`)}
          value={coordinatorName}
          onChange={handleCoordinatorNameChange}
          sx={{ mt: 1 }}
        />

        <Typography variant="body1_large" sx={{ mt: spacingMT }}>
          {t(`information.surname`)}
        </Typography>
        <TextField
          fullWidth
          placeholder={t(`information.coordinatorLastName`)}
          value={coordinatorLastname}
          onChange={handleCoordinatorLastnameChange}
          sx={{ mt: 1 }}
        />

        <Typography variant="body1_large" sx={{ mt: spacingMT }}>
          {t(`information.idCard`)}
        </Typography>
        <TextField
          fullWidth
          placeholder={t(`information.coordinatorID`)}
          value={coordinatorIdCardNo}
          onChange={handleCoordinatorIdCardNoChange}
          slotProps={{ htmlInput: { maxLength: 13 } }}
          sx={{ mt: 1 }}
        />

        <Typography variant="body1_large" sx={{ mt: spacingMT }}>
          {t(`information.email`)}
        </Typography>
        <TextField
          fullWidth
          type="email"
          placeholder={t(`information.coordinatorEmail`)}
          value={coordinatorEmail}
          onChange={handleCoordinatorEmailChange}
          error={!!emailError}
          onBlur={emailOnBlur}
          sx={{ mt: 1 }}
        />

        <Typography variant="body1_large" sx={{ mt: spacingMT }}>
          {t(`information.mobilePhoneNumber`)}
        </Typography>
        <TextField
          fullWidth
          placeholder={t(`information.coordinatorPhoneNumber`)}
          value={coordinatorTel}
          onChange={handleCoordinatorTelChange}
          slotProps={{ htmlInput: { maxLength: 10 } }}
          sx={{ mt: 1 }}
        />
      </Box>
    );
  }
  return null;
}
