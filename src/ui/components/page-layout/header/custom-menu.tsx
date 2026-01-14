import React, { useState } from "react";
import Image from "next/image";
import {
  Menu,
  MenuItem,
  Typography,
  ListItemIcon,
} from "@mui/material";

// Props for a menu item
interface MenuItemProps {
  label: string;
  defaultIcon: string;
  hoverIcon: string;
  onClick: () => void;
  visible?: boolean;
}

interface CustomMenuProps {
  session: any;
  anchorElUser: HTMLElement | null;
  handleCloseUserMenu: () => void;
  items: MenuItemProps[];
}

export default function CustomMenu({
  session,
  anchorElUser,
  handleCloseUserMenu,
  items,
}: CustomMenuProps) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  return (
    <Menu
      sx={{ mt: "45px", display: session ? "block" : "none" }}
      id="menu-appbar"
      anchorEl={anchorElUser}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      transformOrigin={{ vertical: "top", horizontal: "right" }}
      open={Boolean(anchorElUser)}
      onClose={handleCloseUserMenu}
      disableScrollLock
      slotProps={{
        paper: {
          sx: {
            bgcolor: "#150C44",
            boxShadow: 3,
            borderRadius: "24px",
            color: "white",
            border: "2px solid #CD62FF",
            p: 0.5,
          },
        },
      }}
    >
      {items.map((item, index) => {
        if (item.visible === false) return null;

        const isHovered = hoverIndex === index;
        const iconSrc = isHovered ? item.hoverIcon : item.defaultIcon;

        return (
          <MenuItem
            key={item.label}
            onClick={item.onClick}
            onMouseEnter={() => setHoverIndex(index)}
            onMouseLeave={() => setHoverIndex(null)}
            sx={{
              "&:hover .MuiTypography-root": {
                color: "#CD62FF",
              },
            }}
          >
            <ListItemIcon>
              <Image
                src={iconSrc}
                alt={`${item.label} Icon`}
                width={24}
                height={24}
                style={{ objectFit: "contain" }}
              />
            </ListItemIcon>
            <Typography sx={{ textAlign: "center", color: "white" }}>
              {item.label}
            </Typography>
          </MenuItem>
        );
      })}
    </Menu>
  );
}
