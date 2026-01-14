"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Box,
  Fab,
  Paper,
  Typography,
  IconButton,
  useMediaQuery,
  Tooltip,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import OpenInFullIcon from "@mui/icons-material/OpenInFull";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@mui/material/styles";
import Image from "next/image";
import { useThemeSwitcher } from "../theme/theme-context";

const FloatingChat: React.FC = () => {
  const [open, setOpen] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null); // ✅ ref for detecting outside click

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const chatBoxWidth = isSmallScreen ? "90vw" : "500px";
  const chatBoxHeight = isSmallScreen ? "80vh" : "600px";

  const { currentTheme } = useThemeSwitcher();
  const isNormal = currentTheme === 'normal';
  console.log(isNormal, "isNormal theme check");

  // ✅ Close on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (chatRef.current && !chatRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  console.log(isNormal, "isNormal theme check");
  // If the theme is not normal, do not render the chat component
  if (!isNormal) return null;

  return (
    <>
      {/* Floating Button */}
      <Box
        sx={{
          position: "fixed",
          bottom: 24,
          right: 24,
          zIndex: 9999,
        }}
      >
        {!open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Fab
              onClick={() => setOpen(true)}

              sx={{
                boxShadow: 'none', // remove all shadow
                padding: 1,
                width: 72,
                height: 72,
                color: "transparent", // icon color
                backgroundColor: "transparent", // background
                '&:hover': {
                  backgroundColor: "rgba(0,0,0,0.04)", // optional hover state
                  boxShadow: 'none', // prevent hover shadow
                },
              }}
            >
              <Image
                src="/images/aichatbot.gif"
                alt="Chat Icon"
                width={60}
                height={60}
                style={{ objectFit: "contain" }}
                unoptimized
              />
            </Fab>
          </motion.div>
        )}
      </Box>

      {/* Expandable Chat Box */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={chatRef} // ✅ Assign ref here
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "fixed",
              bottom: 100,
              right: 24,
              zIndex: 10000,
              width: chatBoxWidth,
              height: chatBoxHeight,
              maxHeight: "90vh",
              maxWidth: "95vw",
            }}
          >
            <Paper elevation={8} sx={{ p: 2, borderRadius: 3, height: "100%" }}>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="subtitle1">AI Chat Bot</Typography>
                <Box display="flex" alignItems="center">
                  <Tooltip title="Open Full Screen">
                    <IconButton
                      component="a"
                      href="https://logi.cdd.go.th/cdd_aichatbot"
                      target="_blank"
                      rel="noopener noreferrer"
                      size="small"
                    >
                      <OpenInFullIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <IconButton onClick={() => setOpen(false)} size="small">
                    <CloseIcon />
                  </IconButton>
                </Box>
              </Box>
              <Box mt={2} sx={{ height: "calc(100% - 48px)" }}>
                <iframe
                  src="https://logi.cdd.go.th/cdd_aichatbot"
                  width="100%"
                  height="100%"
                  style={{ border: "none" }}
                  title="CDD AI Chatbot"
                />
              </Box>
            </Paper>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingChat;
