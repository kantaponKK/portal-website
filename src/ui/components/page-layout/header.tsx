"use client";
import { openDialogAtom } from "@/lib/atoms/dialog-atom";
import { appBarList, comparePathnames } from "@/lib/header";
import federatedLogout from "@/lib/utils/federated-logout";
import { isDeveloper } from "@/lib/utils/role-utils";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import {
  MenuItem,
  AppBar,
  Container,
  Toolbar,
  Box,
  Typography,
  IconButton,
  Menu,
  Collapse,
  List,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import { useSetAtom } from "jotai";
import { useSession } from "next-auth/react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState, useEffect, useRef } from "react";
import ChangePasswordDialog from "./header/change-password-dialog";
import CustomMenu from "./header/custom-menu";
import ProfileButton from "./header/profile-button";
import Image from "next/image";
import EastIcon from "@mui/icons-material/East";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useRouter } from "@/i18n/navigation";
import AdditionalMenu from "./header/additional-menu/additional-menu";
import { useThemeSwitcher } from "../theme/theme-context";

export default function Header() {
  const MotionMenuItem = motion(MenuItem);
  const t = useTranslations("Header");
  const [item, setItem] = React.useState(appBarList);
  const [username, setUsername] = React.useState("");
  const { data: session } = useSession();
  const [isFormValid, setIsFormValid] = useState(false); // Track form validity
  const [disabled, setDisabled] = useState(true); // Track button disabled state
  const openDialog = useSetAtom(openDialogAtom);
  const [isClient, setIsClient] = useState(false);

  const settings = [
    t(`${"profile"}`),
    t(`${"changePassword"}`),
    t(`${"developer"}`),
    t(`${"logout"}`),
  ];

  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(
    null
  );
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(
    null
  );

  const [openSubmenuIndex, setOpenSubmenuIndex] = useState<number | null>(null);

  const router = useRouter();

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseSubMenu = () => {
    setAnchorElSubMenu(null);
    setCurrentSubMenu(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleProfileMenu = async () => {
    setAnchorElUser(null);
    router.push("/profile");
  };

  const handleLogoutMenu = async () => {
    setAnchorElUser(null);
    federatedLogout();
  };

  const handleChangePasswordMenu = () => {
    setAnchorElUser(null);
    openDialog({
      content: <ChangePasswordDialog />,
      maxWidth: "sm",
    });
  };

  const handleDeveloperMenu = () => {
    setAnchorElUser(null);
    window.open(
      "https://portal-bigdata.cdd.go.th/apps/developer/account/token",
      "_blank"
    );
  };

  useEffect(() => {
    setIsClient(true); // Mark that we are on the client side now
  }, []);

  const pathname = usePathname();
  const locale = useLocale();

  const handleClick = async (index: number) => {
    const temp = [...item];
    setItem(temp);

    if (
      appBarList[index].pathname != undefined &&
      appBarList[index].submenu === undefined
    ) {
      // navigate(appBarList[index].pathnameList!);
      const pathname = appBarList[index].pathname!;
      if (locale === "en") {
        router.push(pathname.en);
      } else {
        router.push(pathname.th);
      }
    }
  };

  //new appbar

  const [anchorElSubMenu, setAnchorElSubMenu] = useState<null | HTMLElement>(
    null
  );
  const [currentSubMenu, setCurrentSubMenu] = useState<any[] | null>(null);

  // Add a ref to detect clicks outside
  const wrapperRef = React.useRef<HTMLDivElement>(null);

  const handleSubmenuToggle = (index: number) => {
    setOpenSubmenuIndex(openSubmenuIndex === index ? null : index);
  };

  // Handle mouse hover for submenu
  const [isHoveringMenu, setIsHoveringMenu] = useState(false);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const theme = useTheme();
  const isLgUp = useMediaQuery(theme.breakpoints.up("lg"));
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));

  const size = isLgUp ? 40 : isMdUp ? 32 : 24;

  const { currentTheme } = useThemeSwitcher(); // 'normal' | 'dark' | 'light'

  const isDark = currentTheme === 'dark';
  const isLight = currentTheme === 'light';
  const isNormal = currentTheme === 'normal';

  function isPageSelected(pathname: string, locale: string, page: { pathname?: { en?: string; th?: string } }) {
    return comparePathnames(
      pathname,
      locale === "en" ? page?.pathname?.en ?? "" : page?.pathname?.th ?? ""
    );
  }

  function ResponsiveLogo({
    onClick,
  }: {
    onClick?: () => void;
  }) {
    return (
      <Box
        sx={{
          position: "relative",
          // Responsive box size controlled by CSS, not React props:
          width: { xs: 24, md: 32, lg: 40 },
          height: { xs: 24, md: 32, lg: 40 },
        }}
        onClick={onClick}
      >
        <Image
          src="/images/cdd_logo.svg"
          alt="cdd_logo"
          fill                     // <-- responsive image fills the Box
          priority
          style={{ objectFit: "contain" }}
          // Tell the browser what size the image will be at each breakpoint:
          sizes="(min-width:1200px) 40px, (min-width:900px) 32px, 24px"
        />
      </Box>
    );
  }

  return (
    <AppBar
      position="absolute"
      sx={{
        backgroundColor: "transparent",
        backdropFilter: "blur(10px)", // optional: gives a frosted-glass effect
        boxShadow: "none", // removes shadow>
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ py: { xs: 1, lg: 2 } }}>
          <Box sx={{ display: { xs: "none", md: "flex" }, mr: { xs: 0, lg: 1 }, }}>
            <Image
              src="/images/cdd_logo.svg"
              width={size}
              height={size}
              alt="cdd_logo"
              style={{ objectFit: "contain" }}
            />
          </Box>
          <Box
            component={Link}
            href="/home"
            sx={{
              mr: 2,
              display: { xs: "none", lg: "flex" },
              color: "inherit",
              textDecoration: "none",
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography
                variant="h6"
                sx={[
                  {
                    typography: { xl: "header_title", lg: "h6" },
                    mb: 0.2,
                    lineHeight: "0.9 !important",
                  },
                ]}
              >
                BIG DATA
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{
                  typography: { xl: "body1", lg: "body2" },
                  lineHeight: "0.9 !important",
                }}
              >
                กรมการพัฒนาชุมชน
              </Typography>
            </Box>
          </Box>

          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: "block", md: "none" } }}
              slotProps={{
                paper: {
                  sx: {
                    bgcolor: "#150C44",
                    border: "2px solid #B703FE",
                    borderRadius: "12px", // optional: to make it look smoother
                  },
                },
              }}
            >
              {appBarList.map((page, index) => (
                <Box key={`${page.name}_${index}`}>
                  <MenuItem
                    onClick={() =>
                      page.submenu
                        ? handleSubmenuToggle(index)
                        : handleClick(index)
                    }
                    selected={comparePathnames(
                      pathname ?? "",
                      locale === "en"
                        ? page.pathname?.en ?? ""
                        : page.pathname?.th ?? ""
                    )}
                  >
                    <Image
                      src={page.icon}
                      width={18}
                      height={18}
                      alt={`${page.name}_logo`}
                    />
                    <Typography sx={{ ml: 1, flexGrow: 1 }} color="white">
                      {`${t(page.name)}`}
                    </Typography>
                    {page.submenu &&
                      (openSubmenuIndex === index ? (
                        <ExpandLess sx={{ color: "white" }} />
                      ) : (
                        <ExpandMore sx={{ color: "white" }} />
                      ))}
                  </MenuItem>

                  {/* Submenu if exists */}
                  {page.submenu && (
                    <Collapse
                      in={openSubmenuIndex === index}
                      timeout="auto"
                      unmountOnExit
                    >
                      <List component="div" disablePadding sx={{ pl: 4 }}>
                        {page.submenu.map((sub, subIndex) => (
                          <ListItemButton
                            key={sub.name}
                            sx={{ color: "white" }}
                            onClick={() => {
                              router.push(
                                locale === "en"
                                  ? sub.pathname?.en ?? ""
                                  : sub.pathname?.th ?? ""
                              );
                              setAnchorElNav(null);
                              setOpenSubmenuIndex(null);
                            }}
                          >
                            <ListItemText primary={t(sub.name)} primaryTypographyProps={{ color: "white" }}/>
                          </ListItemButton>
                        ))}
                      </List>
                    </Collapse>
                  )}
                </Box>
              ))}
            </Menu>
          </Box>
          <Box
            sx={{
              display: { xs: "none", sm: "flex", md: "none" },
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >

            <Image
              src="/images/cdd_logo.svg"
              width={40}
              height={40}
              alt="cdd_logo"
              onClick={() => router.push("/home")}
            />
          </Box>
          {/* <Divider
            orientation="vertical"
            flexItem
            sx={{
              mr: 2,
              backgroundColor: "white",
              display: { xs: "none", md: "flex" },
            }}
          /> */}
          <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" }, pl: 8 }}>
            {appBarList.map((page, index) => {
              const isSubMenuOpenForThis =
                anchorElSubMenu !== null && currentSubMenu === page.submenu;
              return (
                <Box
                  key={`${page.name}_${index}`}
                  onMouseEnter={(e) => {
                    console.log("Mouse entered:", page.name);
                    if (hoverTimeoutRef.current)
                      clearTimeout(hoverTimeoutRef.current);
                    if (page.submenu) {
                      setAnchorElSubMenu(e.currentTarget);
                      setCurrentSubMenu(page.submenu);
                      setIsHoveringMenu(true);
                    }
                  }}
                  onClick={() => {
                    if (!page.submenu) handleClick(index);
                  }}
                  sx={{ cursor: page.submenu ? "pointer" : "default" }}
                >
                  <MotionMenuItem
                    onClick={() => handleClick(index)}
                    selected={isPageSelected(pathname ?? "", locale, page)}
                    whileHover={{
                      borderColor: "#B703FE80",
                      borderRadius: "50%",
                      transition: {
                        borderColor: { duration: 0.2 },
                        scale: { duration: 0.5 },
                      },
                    }}
                    animate={
                      isSubMenuOpenForThis ||
                        isPageSelected(pathname ?? "", locale, page)
                        ? {
                          borderColor: "#B703FE80",
                          borderRadius: "50%",
                        }
                        : {
                          borderColor: "transparent",
                          borderRadius: "25%",
                          scale: 1,
                        }
                    }
                    sx={{
                      height: 68,
                      color: isPageSelected(pathname ?? "", locale, page)
                        ? isNormal ? "#E094FF" : theme.palette.custom.typography.primary // <-- selected color
                        : theme.palette.custom.typography.primary, // <-- default color
                      mx: 0.5,
                      backgroundColor: "transparent", // ✅ Ensure no background
                      '&.Mui-selected': {
                        backgroundColor: 'transparent', // ✅ Force remove selected background
                      },
                      '&.Mui-selected:hover': {
                        backgroundColor: 'transparent', // optional hover effect
                      },
                      '&::after': {
                        content: '""',
                        position: "absolute",
                        bottom: 12,
                        left: "10%",
                        width: "80%",
                        height: "2px",
                        backgroundColor: isPageSelected(pathname ?? "", locale, page)
                          ? isNormal ? "transparent " : theme.palette.custom.typography.primary
                          : "transparent",
                        transition: "background-color 0.3s ease",
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        color: "inherit",
                        typography: { xl: "h3_medium", lg: "body1_large" },
                      }}
                    >
                      {t(page.name)}
                    </Typography>
                    {page.submenu && <ExpandMoreIcon fontSize="small" />}
                  </MotionMenuItem>
                </Box>
              );
            })}

            {anchorElSubMenu && currentSubMenu && (
              <Menu
                disableScrollLock
                anchorEl={anchorElSubMenu}
                open={isHoveringMenu}
                onClose={handleCloseSubMenu}
                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                transformOrigin={{ vertical: "top", horizontal: "left" }}
                PaperProps={{
                  onMouseEnter: () => {
                    if (hoverTimeoutRef.current)
                      clearTimeout(hoverTimeoutRef.current);
                    setIsHoveringMenu(true);
                  },
                  onMouseLeave: () => {
                    hoverTimeoutRef.current = setTimeout(() => {
                      setIsHoveringMenu(false);
                      setAnchorElSubMenu(null);
                      setCurrentSubMenu(null);
                    }, 200);
                  },
                  sx: {
                    bgcolor: isNormal ? "#150C44" : theme.palette.background.paper,
                    boxShadow: 3,
                    borderRadius: "24px",
                    border: "2px solid #CD62FF",
                    p: 0.5,
                  },
                }}
              >
                {currentSubMenu?.map((sub, idx) => (
                  <MenuItem
                    key={`submenu_${idx}`}
                    onClick={() => {
                      setAnchorElSubMenu(null);
                      router.push(
                        locale === "en" ? sub.pathname.en : sub.pathname.th
                      );
                    }}
                    sx={{
                      color: theme.palette.custom.typography.primary,
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      svg: {
                        // hide arrow by default
                        opacity: 0,
                        transition: "opacity 0.3s",
                        color: "white",
                      },
                      "&:hover": {
                        bgcolor: "transparent",
                        color: isNormal ? "#CD62FF" : theme.palette.custom.typography.primary,
                        svg: {
                          opacity: 1, // ensure icon is visible on hover
                          color: isNormal ? "#CD62FF" : theme.palette.custom.typography.primary,
                        }, // color arrow icon on hover
                      },
                    }}
                  >
                    <EastIcon fontSize="small" />
                    {t(sub.name)}
                  </MenuItem>
                ))}
              </Menu>
            )}
          </Box>
          <Box
            sx={{ flexGrow: 0 }}
            display="flex"
            alignItems="center"
            justifyContent="center"
            flexDirection={"row"}
            gap={1}
          >
            <AdditionalMenu />
            {/* <DeveloperButton /> */}
            {/* <Tooltip title="Open settings"> */}

            {isClient ? (
              <IconButton
                onClick={(event) => {
                  setAnchorElUser(event.currentTarget);
                }}
                sx={{ p: 0 }}
                aria-haspopup="true"
                aria-expanded={Boolean(anchorElUser) ? "true" : undefined}
                aria-controls="menu-appbar"
              >
                <ProfileButton session={session} />
              </IconButton>
            ) : (
              <></>
            )}

            {/* </Tooltip> */}
            <CustomMenu
              session={session}
              anchorElUser={anchorElUser}
              handleCloseUserMenu={handleCloseUserMenu}
              items={[
                {
                  label: settings[0],
                  defaultIcon: "/images/menu/profile.png",
                  hoverIcon: "/images/menu/profile_hover.png",
                  onClick: handleProfileMenu,
                },
                {
                  label: settings[1],
                  defaultIcon: "/images/menu/change_password.png",
                  hoverIcon: "/images/menu/change_password_hover.png",
                  onClick: handleChangePasswordMenu,
                },
                {
                  label: settings[2],
                  defaultIcon: "/images/menu/developer.png",
                  hoverIcon: "/images/menu/developer_hover.png",
                  onClick: handleDeveloperMenu,
                  visible: isDeveloper(session?.user?.roles || []),
                },
                {
                  label: settings[3],
                  defaultIcon: "/images/menu/signout.png",
                  hoverIcon: "/images/menu/signout_hover.png",
                  onClick: handleLogoutMenu,
                },
              ]}
            />
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
