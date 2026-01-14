import { Typography } from "@mui/material";
import { useTranslations } from "next-intl";

interface PasswordPolicyProps {
    passwordPolicy: {
      length: boolean;
      uppercase: boolean;
      lowercase: boolean;
      number: boolean;
      specialCharacter: boolean;
    };
    isPrimaryColor?: boolean;
  }
  


  export default function PasswordPolicy({ passwordPolicy, isPrimaryColor=true }: PasswordPolicyProps) {
    const t = useTranslations("Register");

    let green = "#4caf50";
    let red = "#f44336";
    if(!isPrimaryColor) {
      green = "#93E4FF"; // Change to a different color if not primary
      red = "#FBA8FF"; // Change to a different color if not primary
    }
  
    return (
      <div>
        <Typography variant="body2_medium" color="custom.typography.primary" sx={{ mt: 2 }}>
          {t("password.passwordPolicy")}:
        </Typography>
        <div>
          <Typography
            variant="body2_medium"
            style={{ color: passwordPolicy.length ? green : red }}
          >
            • {t("password.tooShortText")}
          </Typography>
          <Typography
            variant="body2_medium"
            style={{ color: passwordPolicy.uppercase ? green : red }}
          >
            • {t("password.upperRequired")}
          </Typography>
          <Typography
            variant="body2_medium"
            style={{ color: passwordPolicy.lowercase ? green : red }}
          >
            • {t("password.lowerRequired")}
          </Typography>
          <Typography
            variant="body2_medium"
            style={{ color: passwordPolicy.number ? green : red }}
          >
            • {t("password.numberRequired")}
          </Typography>
          <Typography
            variant="body2_medium"
            style={{ color: passwordPolicy.specialCharacter ? green : red }}
          >
            • {t("password.specialRequired")}
          </Typography>
        </div>
      </div>
    );
  }