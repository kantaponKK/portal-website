"use client";

import { Box, Typography, Paper, Button, FormControlLabel, Checkbox } from "@mui/material";
import { useState } from "react";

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

export default function ScrollableContent() {
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (consent) {
      setSubmitted(true);
    } else {
      alert("You must agree to continue.");
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh"
    >
      <Paper elevation={3} sx={{ padding: 2, width: 400 }}>
        <Typography variant="h5" gutterBottom>
          เอกสารแสดงความยินยอม
        </Typography>
        <Box
          sx={{
            height: 400,
            overflowY: "auto", // Enable vertical scroll
            marginTop: 2,
            transition: "height 0.5s ease",
            // height: showContent ? "200px" : "0px", // Toggle height for sliding effect
          }}
        >
          <Box sx={{ padding: 1 }}>
            <Typography variant="body1">{consentText}</Typography>
          </Box>
        </Box>
        <FormControlLabel
          control={
            <Checkbox checked={consent} onChange={() => setConsent(!consent)} />
          }
          label="I agree to the terms and conditions"
        />
        <Box mt={2}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            fullWidth
          >
            Submit
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
