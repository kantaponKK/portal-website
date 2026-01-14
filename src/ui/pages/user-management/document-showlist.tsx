"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Button,
  Grid2,
  Paper,
  Divider,
  Menu,
  MenuItem,
} from "@mui/material";
import React, { FC, useEffect, useState } from "react";
import Image from "next/image";
import { DocumentArrayInterface } from "@/lib/interface/user-info-interface";
import ImageIcon from "@mui/icons-material/Image";
import { useTranslations } from "next-intl";

const tableHight = "56px";

const DocumentListTableHead = (
  <TableHead
    sx={{
      bgcolor: "primary.main",
    }}
  >
    <TableRow
      sx={{
        height: "48px",
        bgcolor: "primary.main",
      }}
    >
      <TableCell
        align="center"
        sx={{
          backgroundColor: "primary.main",
          color: "primary.main",
          borderRadius: "8px 0px 0px 8px",
        }}
      >
        <Typography
          variant="body1_medium"
          display="block"
        >
          ชื่อไฟล์
        </Typography>
      </TableCell>
      <TableCell
        align="center"
        sx={{
          backgroundColor: "primary.main",
          color: "primary.main",
          borderRadius: "0px 8px 8px 0px",
        }}
      >
        <Typography
          variant="body1_medium"
          display="block"
        >
          การจัดการ
        </Typography>
      </TableCell>
    </TableRow>
  </TableHead>
);

interface TableCellTitleData {
  cellData: string;
  originalName: string;
}

const TableCellTypographyTitle: FC<TableCellTitleData> = (props) => {
  const { cellData, originalName } = props;

  return (
    <Grid2
      justifyContent={"start"}
      alignItems={"center"}
      container
      gap={2}
      pl={2}
    >
      <TableCellTypographyTitleIcon
        {...{
          cellData: cellData,
          originalName: originalName,
        }}
      />
      <Typography color="custom.typography.greyTable">
        {originalName}
      </Typography>
    </Grid2>
  );
};

const TableCellTypographyTitleIcon: FC<TableCellTitleData> = (props) => {
  const { cellData } = props;
  if (cellData === "pdf") {
    return (
      <Image
        src="/icons/usermanagement/pdf.svg"
        width={26}
        height={32}
        alt="pdf"
      />
    );
  } else {
    return (
      <ImageIcon
        sx={{
          p: 0,
          color: "custom.typography.greyTable",
        }}
        width={26}
        height={32}
      />
    );
  }
};

interface TableCellDataIcon {
  cellData: DocumentArrayInterface;
}

const TableCellActionIcon: FC<TableCellDataIcon> = (props) => {
  const { cellData } = props;

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const t = useTranslations("UserManagement");

  return (
    <>
      <Button onClick={handleClick}>
        <Image
          src="/icons/usermanagement/view_option.svg"
          width={24}
          height={24}
          alt="view"
        />
      </Button>
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        <MenuItem onClick={handleClose}>
          <Grid2
            justifyContent={"space-around"}
            alignItems={"center"}
            container
            gap={2}
          >
            <Image
              src="/icons/usermanagement/visibility.svg"
              width={32}
              height={32}
              alt="visibility"
            />

            <Typography
              variant="h3_medium"
              sx={{
                color: "custom.typography.titleField",
              }}
            >
              {t("viewDocument")}
            </Typography>
          </Grid2>
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <Grid2
            justifyContent={"space-around"}
            alignItems={"center"}
            container
            gap={2}
          >
            <Image
              src="/icons/usermanagement/cloud_download.svg"
              width={32}
              height={32}
              alt="cloud_download"
            />
            <Typography
              variant="h3_medium"
              sx={{
                color: "custom.typography.titleField",
              }}
            >
              {t("download")}
            </Typography>
          </Grid2>
        </MenuItem>
      </Menu>
    </>
  );
};

export interface Docdata {
  data: DocumentArrayInterface[];
  contractor: boolean;
}

const DocumentShowlist: FC<Docdata> = (props) => {
  const { data, contractor } = props;

  const [_id, set_ID] = useState<string>("");
  const [documentAllList, setDocumentAllList] = useState<
    DocumentArrayInterface[]
  >([]);
  const [doctype, setLastDoctype] = useState<string[]>([]);

  interface TableCellTitleType {
    index: number;
    type: string;
  }

  const TableCellRowSpan: FC<TableCellTitleType> = (props) => {
    const { type } = props;
    return (
      <TableCell
        scope="type"
        colSpan={2}
        sx={{
          backgroundColor: "#F5F5F5",
          height: tableHight,
          py: 0,
          borderTop: 1,
          borderLeft: 1,
          borderRight: 1,
          borderBottom: 1,
          borderColor: `#E8ECEE`,
        }}
      >
        <Typography color="custom.typography.greyTable">{`${docType.get(
          type
        )}`}</Typography>
      </TableCell>
    );
  };

  useEffect(() => {
    setDocumentAllList(data);
    const buildArr = data.map((item) => item.type);
    const uniqueArray = buildArr.filter(function (item, pos) {
      return buildArr.indexOf(item) == pos;
    });
    setLastDoctype(uniqueArray);
  }, [data]);

  const t = useTranslations("UserManagement");

  return (
    <Grid2
      container
      direction={"column"}
      justifyContent={"space-between"}
      alignItems={"stretch"}
      gap={1}
    >
      <Grid2 container justifyContent={"left"}>
        <Typography
          variant="h2_large"
          display="block"
        >
          {t("documentList")}
        </Typography>
      </Grid2>
      <Divider />
      <Grid2 container justifyContent={"left"} py={0}>
        <Paper variant="outlined" sx={{ width: "100%", overflow: "hidden" }}>
          <TableContainer
            sx={{
              maxHeight: {
                xs: "44ch",
                md: "44ch",
                xl: contractor ? "720px" : "552px",
              },
            }}
          >
            <Table stickyHeader aria-label="sticky table">
              {DocumentListTableHead}
              {doctype.map((titleRow, title_index) => {
                return (
                  <TableBody key={`${titleRow}_${title_index}`}>
                    <TableRow key={`${titleRow}_${title_index}_row`} sx={{ height: tableHight }}>
                      <TableCellRowSpan
                        {...{
                          type: titleRow,
                          index: title_index,
                        }}
                      />
                    </TableRow>
                    {documentAllList.map((row, index) => {
                      if (titleRow === row.type) {
                        return (
                          <TableRow
                            key={`${index}_${title_index}_row`}
                            sx={{ height: tableHight }}
                          >
                            <TableCell
                              key={`${index}_${title_index}_cell`}
                              sx={{
                                height: tableHight,
                                py: 0,
                                borderTop: 1,
                                borderLeft: 1,
                                borderRight: 1,
                                borderBottom: 1,
                                borderColor: `#E8ECEE`,
                              }}
                            >
                              <TableCellTypographyTitle
                                {...{
                                  cellData: row.type,
                                  originalName: row.original_name,
                                }}
                              />
                            </TableCell>
                            <TableCell
                              key={`${index}_${title_index}_cell_action`}
                              align="center"
                              sx={{ height: tableHight, py: 0 }}
                            >
                              <TableCellActionIcon
                                {...{
                                  cellData: row,
                                }}
                              />
                            </TableCell>
                          </TableRow>
                        );
                      } else {
                        return <></>;
                      }
                    })}
                  </TableBody>
                );
              })}
            </Table>
          </TableContainer>
        </Paper>
      </Grid2>
    </Grid2>
  );
};

export default DocumentShowlist;

const docType = new Map([
  [
    "governmentEmployeeCard",
    "บัตรประจำตัวข้าราชการ/บัตรพนักงานรัฐวิสาหกิจ (ที่ยังไม่หมดอายุ) [รัฐ]",
  ],

  [
    "authorizationCertificate",
    "หนังสือรับรองการมอบหมายให้ขอข้อมูลจากหน่วยงานราชการ [รัฐ]",
  ],

  [
    "appointmentOrder",
    "สำเนาคำสั่งแต่งตั้งหรือเอกสารราชการที่ยืนยันสถานะการทำงาน [รัฐ]",
  ],

  ["idCardCopy", "สำเนาบัตรประชาชน (บางกรณีอาจต้องใช้ร่วมกับเอกสารอื่น) [รัฐ]"],

  ["companyRegistrationForm20", "เอกสารจดทะเบียนบริษัท ภพ.20* [เอกชน]"],

  [
    "companyRegistrationCertificateSignedAndStamped",
    "หนังสือรับรองการจดทะเบียนบริษัท (ลงนามโดยผู้มีอำนาจและประทับตราบริษัท)* [เอกชน]",
  ],

  [
    "companyRepresentativeCertificatePowerOfAttorney",
    "หนังสือรับรองการเป็นตัวแทนของบริษัท (หนังสือมอบอำนาจ)* [เอกชน]",
  ],

  [
    "approvalByDcpForApiUsage",
    "เอกสารที่กรมการพัฒนาชุมชนให้การอนุมัติเข้าใช้ API* [รัฐ] [เอกชน]",
  ],

  ["apiAccessRequest", "เอกสารขอเข้าใช้ระบบเพื่อเข้าใช้ API* [เอกชน] "],
]);
