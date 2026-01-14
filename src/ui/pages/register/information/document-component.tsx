"use client";

import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { Box, IconButton, Typography } from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import CloseIcon from "@mui/icons-material/Close";
import { useTranslations } from "next-intl";

interface Props {
  category: string;
  files: File[];
  setFiles: (files: File[]) => void;
}

export default function DocumentComponent({
  category,
  files,
  setFiles,
}: Props) {
  // const [files, setFiles] = useState<File[]>([]);
  const maxFileSize = 2 * 1024 * 1024; // 2MB limit
  const t = useTranslations("Register");

  const handleRemoveFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    // accept: { "image/*": [], "application/pdf": [] }, // Accept images and PDFs
    accept: { "application/pdf": [] }, // Accept only PDFs
    onDrop: (acceptedFiles) => {
      const filteredFiles = acceptedFiles.filter((file) => {
        if (file.size > maxFileSize) {
          alert(`"${file.name}" ${t("fileComponent.fileLimitExceeded")}`);
          return false;
        }
        return true;
      });

      setFiles([...files, ...filteredFiles]);
    },
  });

  return (
    <Box>
      <Typography variant="body1_large" textAlign="left" sx={{ mb: 1 }}>
        {category}
      </Typography>
      <Box
        sx={{
          border: "2px dashed #ccc",
          p: 2,
          textAlign: "center",
          borderRadius: 2,
          cursor: "pointer",
          transition: "0.2s",
          "&:hover": { borderColor: "#1976d2" },
          ...(isDragActive && { borderColor: "#1976d2", bgcolor: "#f0f0f0" }),
        }}
        {...getRootProps()}
      >
        <input {...getInputProps()} />
        <Typography variant="body2" color="custom.typography.primary">
          {isDragActive ? t("fileComponent.dropFileHere") : t("fileComponent.filePlaceHolder")}
        </Typography>

        {/* Display files in a compact row */}
        {files.length > 0 && (
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1,
              justifyContent: "center",
              mt: 2,
            }}
          >
            {files.map((file, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                  p: "5px",
                  width: "90px",
                  position: "relative",
                }}
              >
                <IconButton
                  size="small"
                  sx={{ position: "absolute", top: 0, right: 0, color: "red" }}
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent triggering dropzone
                    handleRemoveFile(index);
                  }}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
                <UploadFileIcon fontSize="small" />
                <Typography
                  variant="caption"
                  sx={{ textAlign: "center", wordBreak: "break-word" }}
                >
                  {file.name}
                </Typography>
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
}
