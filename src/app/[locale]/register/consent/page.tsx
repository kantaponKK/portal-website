"use client";
import { Link, useRouter } from "@/i18n/navigation";
import { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Typography,
} from "@mui/material";
import { useTranslations } from "next-intl";

const consentText =
  "ข้าพเจ้าให้ความยินยอมเปิดเผยข้อมูลส่วนบุคคลให้คู่ค้าและ/หรือพันธมิตรทางธุรกิจ เพื่อการวิเคราะห์ คัดสรรและนำเสนอผลิตภัณฑ์" +
  "หรือบริการ สิทธิประโยชน์ รายการส่งเสริมการขาย หรือข้อเสนอต่าง ๆ ของคู่ค้าและ/หรือพันธมิตร " +
  "ทั้งนี้ ก่อนการแสดงเจตนา ข้าพเจ้าได้อ่านรายละเอียดจากเอกสารชี้แจงข้อมูล หรือได้รับคำอธิบายจากสำนักงานพัฒนารัฐบาลดิจิทัล " +
  "(องค์การมหาชน) ถึงวัตถุประสงค์ในการเก็บรวบรวม ใช้หรือเปิดเผย (“ประมวลผล”) ข้อมูลส่วนบุคคล และมีความเข้าใจดีแล้ว ข้าพเจ้าให้" +
  "ความยินยอมหรือปฏิเสธไม่ให้ความยินยอมในเอกสารนี้ด้วยความสมัครใจ ปราศจากการบังคับหรือชักจูง และข้าพเจ้าทราบว่าข้าพเจ้า" +
  "สามารถถอนความยินยอมนี้เสียเมื่อใดก็ได้เว้นแต่ในกรณีมีข้อจำกัดสิทธิตามกฎหมายหรือยังมีสัญญาระหว่างข้าพเจ้ากับสำนักงานพัฒนา" +
  "รัฐบาลดิจิทัล (องค์การมหาชน) ที่ให้ประโยชน์แก่ข้าพเจ้าอยู่" +
  "กรณีที่ข้าพเจ้าประสงค์จะขอถอนความยินยอม ข้าพเจ้าทราบว่าการถอนความยินยอมจะมีผลทำให้.....(ระบุผลกระทบจากการถอน" +
  "ความยินยอม เช่น ข้าพเจ้าอาจได้รับความสะดวกในการใช้บริการน้อยลง หรือ ไม่สามารถเข้าถึงฟังก์ชันการใช้งานบางอย่างได้ เป็นต้น)..... " +
  "และข้าพเจ้าทราบว่าการถอนความยินยอม ดังกล่าว ไม่มีผลกระทบต่อการประมวลผลข้อมูลส่วนบุคคลที่ได้ดำเนินการเสร็จสิ้นไปแล้ว" +
  "ก่อนการถอนความยินยอม";

export default function Page() {
  const [consent, setConsent] = useState(false);
  const [isScrolledToBottom, setIsScrolledToBottom] = useState(false);
  const router = useRouter();
  const t = useTranslations("Register");

  const handleScroll = (event: React.UIEvent<HTMLElement>) => {
    const content = event.target as HTMLElement;
    if (content.scrollHeight === content.scrollTop + content.clientHeight) {
      setIsScrolledToBottom(true);
    } else {
      setIsScrolledToBottom(false);
    }
  };

  const handleCheckboxChange = () => {
    setConsent((prevConsent) => !prevConsent); // Toggle the consent checkbox
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Prevent page reload
    if (!consent) return;
    router.push("/register/thaid"); // Navigate to OTP page
  };

  return (
    <Box
      sx={{
        maxWidth: {
          xs: "100%", // Full width on small screens
          sm: "400px", // 300px max width on small screens (sm)
        },
        width: "400px", // Ensures it takes the full width available within maxWidth constraint
        margin: "10 auto", // Center the Box
        px: {
          xs: 2, // Padding on small screens
          sm: 0, // Padding on medium screens
        },
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <form onSubmit={handleSubmit}>
        <Typography variant="h5" gutterBottom>
          {t("consentForm")}
        </Typography>

        <Box
          sx={{
            height: 400,
            overflowY: "auto", // Enable vertical scroll
            marginTop: 2,
            transition: "height 0.5s ease",
          }}
          onScroll={handleScroll}
        >
          <Box sx={{ padding: 1 }}>
            <Typography variant="body1_medium">{consentText}</Typography>
          </Box>
        </Box>

        <FormControlLabel
          sx={{
            mt: 2,
          }}
          control={
            <Checkbox
              checked={consent}
              onChange={handleCheckboxChange}
              disabled={!isScrolledToBottom && !consent}
              sx={{
                color: "custom.typography.primary", // default color (unchecked)
                '&.Mui-checked': {
                  color: "text.primary", // when checked
                },
                '&.Mui-disabled': {
                  color: "text.disabled", // when disabled
                },
              }}
            />
          }
          label={t("confirmTermsAndPolicy")}
        />

        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={!consent}
          fullWidth
          sx={{ mt: 2, height: "50px" }}
        >
          {t("confirmButton")}
        </Button>
        <Button
          onClick={() => router.push("/login")}
          variant="outlined"
          fullWidth
          sx={{ mt: 2, height: "50px", }}
        >
          {t("cancel")}
        </Button>
      </form>
    </Box>
  );
}
