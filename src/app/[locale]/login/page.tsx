"use client";
import {
  Box,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
} from "@mui/material";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Link, useRouter } from "@/i18n/navigation";
import { signIn } from "next-auth/react";
import { useTranslations } from "next-intl";

export default function Page() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isClient, setIsClient] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const t = useTranslations("Login");

  // This ensures that email and password are initialized only on the client side
  useEffect(() => {
    setIsClient(true); // Mark that we are on the client side now
  }, []);

  const handleUsernameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(event.target.value);
  };

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await signIn("keycloak", { callbackUrl: "/th/home" });
    // const result = await signIn('credentials', {
    //   redirect: false,
    //   username,
    //   password,
    // });

    if (result?.error) {
      alert("Login failed");
    } else {
      // Redirect to the protected page
      // router.push('/cdd-big-data');
    }
  };

  if (!isClient) {
    return null; // Avoid rendering the form on the server-side
  }

  return (
    <form onSubmit={handleSubmit}>
      <Box sx={{ width: "400px", px: 2 }}>
        <Box
          sx={{
            display: { xs: "flex", lg: "none" },
            my: 2, // Margin at the bottom of the image
            alignItems: "center",
            textAlign: "center",
            // display: "flex", // Ensure the Box uses flex to center content
            flexDirection: "column", // Stack the image and typography vertically
            justifyContent: "center", // Center content vertically
          }}
        >
          <Image
            src="/images/cdd_logo_large.png"
            alt="Login Image"
            width={112}
            height={112}
            priority // This will prioritize loading the image
          />
        </Box>
        <Box sx={{ alignItems: "left", textAlign: "left" }}>
          <Typography
            variant="h1_large"
            color="custom.typography.blue"
            gutterBottom
          >
            เข้าสู่ระบบ
          </Typography>
          <Typography
            variant="body1_medium"
            color="custom.typography.grey"
            gutterBottom
          >
            กรอกอีเมลและรหัสผ่านของคุณเพื่อเข้าสู่ระบบ
          </Typography>
          <Typography
            variant="body1_large"
            color="custom.typography.black"
            gutterBottom
            sx={{ mt: 3 }}
          >
            อีเมล
          </Typography>
          <TextField
            fullWidth
            type="email"
            value={username}
            onChange={handleUsernameChange}
          />
          <Typography
            variant="body1_large"
            color="custom.typography.black"
            gutterBottom
            sx={{ mt: 2 }}
          >
            รหัสผ่าน
          </Typography>
          <TextField
            fullWidth
            type={showPassword ? "text" : "password"} // Toggle between password and text input
            value={password}
            onChange={handlePasswordChange}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleClickShowPassword}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
          <Link href="/register/consent">
            <Typography
              variant="body1_medium"
              align="right"
              color="custom.typography.blue"
              sx={{ mt: 2 }}
            >
              ลืมรหัสผ่าน?
            </Typography>
          </Link>
          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 2, height: "50px" }}
            type="submit"
          >
            เข้าสู่ระบบ
          </Button>
          <Button fullWidth variant="outlined" sx={{ mt: 2, height: "50px" }}>
            <Image
              src="/icons/thaid.png" // Replace with your image path
              alt="Login Image"
              width={32}
              height={32}
              style={{ marginRight: "8px", borderRadius: "6px" }}
            />
            เข้าสู่ระบบด้วย ThaID
          </Button>
          <Typography
            variant="body1_medium"
            align="center"
            color="custom.typography.grey"
            sx={{ mt: 2 }}
          >
            ยังไม่ได้ลงทะเบียน?
            <Link href="/register/consent">
              <Typography color="custom.typography.blue" display={"inline"}>
                ลงทะเบียน
              </Typography>
            </Link>
          </Typography>
        </Box>
      </Box>
    </form>
  );
}
