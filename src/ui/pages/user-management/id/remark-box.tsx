import {
  Box,
  Divider,
  FormControl,
  Grid2,
  TextField,
  Typography,
} from "@mui/material";
import { useTranslations } from "next-intl";
import { Dispatch, FC, SetStateAction } from "react";

export interface remarkblog {
  remarkValue: string;
  setFunction: Dispatch<SetStateAction<string>>;
}

export const RemarkBox: FC<remarkblog> = (props) => {
  const { remarkValue, setFunction } = props;
  const t = useTranslations("UserManagement");

  const handleChangeRemark = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFunction(event.target.value);
  };

  return (
    <>
      <Grid2 container direction={"row"} gap={1}>
        <Typography
          variant="h2_large"
          color="custom.typography.blackTitle"
          display="block"
          gutterBottom
        >
          {t("remark")}
        </Typography>
        <Typography
          variant="h2_large"
          color="custom.typography.grey"
          display="block"
          gutterBottom
        >
          {t("remarkNotice")}:
        </Typography>
      </Grid2>
      <Divider />
      <Box component="form">
        <FormControl
          margin="none"
          fullWidth
          sx={{ borderColor: "rgba(0, 0, 0, 0)" }}
        >
          <TextField
            required
            rows={4}
            multiline
            hiddenLabel
            onChange={handleChangeRemark}
            value={remarkValue}
            id="filled-hidden-label-normal"
            sx={{
              "& .MuiInputBase-root": {
                height: "120px"
              },
              my: 2,
            }}
          />
        </FormControl>
      </Box>
    </>
  );
};
