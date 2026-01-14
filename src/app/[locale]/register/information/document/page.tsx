"use client";
import { Link, useRouter } from "@/i18n/navigation";
import { openDialogAtom } from "@/lib/atoms/dialog-atom";
import { showSnackbarAtom } from "@/lib/atoms/snackbar-atom";
import { governmentAgencies } from "@/lib/constants/agency";
import { useRegistration } from "@/lib/hooks/use-registration";
import { DocumentFiles } from "@/lib/models/document-files";
import LoadingComponent from "@/ui/components/common/loading";
import DocumentComponent from "@/ui/pages/register/information/document-component";
import SessionExpiredDialog from "@/ui/pages/register/session-expired-dialog";
import StepperComponent from "@/ui/pages/register/stepper-component";
import { Box, Button, TextField, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import { useAtom, useSetAtom } from "jotai";
import { useEffect, useState } from "react";

export default function Page() {
  const { loading, error, postDocument, session } = useRegistration({
    autoFetch: true,
  });
  const router = useRouter();
  const [files1, setFiles1] = useState<File[]>([]);
  const [files2, setFiles2] = useState<File[]>([]);
  const [files3, setFiles3] = useState<File[]>([]);
  const [files4, setFiles4] = useState<File[]>([]);
  const [files5, setFiles5] = useState<File[]>([]);
  const [, showSnackbar] = useAtom(showSnackbarAtom);
  const openDialog = useSetAtom(openDialogAtom);
  const t = useTranslations("Register");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Prevent page reload
    const files: DocumentFiles = {};
    if (!session) return;
    if (session?.agencyType == "government_external_community") {
      files.governmentEmployeeCard1 = files1[0];
      files.governmentEmployeeCard2 = files1[1];
      files.governmentEmployeeCard3 = files1[2];
      files.governmentEmployeeCard4 = files1[3];
      files.governmentEmployeeCard5 = files1[4];
      files.authorizationCertificate1 = files2[0];
      files.authorizationCertificate2 = files2[1];
      files.authorizationCertificate3 = files2[2];
      files.authorizationCertificate4 = files2[3];
      files.authorizationCertificate5 = files2[4];
      files.appointmentOrder1 = files3[0];
      files.appointmentOrder2 = files3[1];
      files.appointmentOrder3 = files3[2];
      files.appointmentOrder4 = files3[3];
      files.appointmentOrder5 = files3[4];
      files.idCardCopy1 = files4[0];
      files.idCardCopy2 = files4[1];
      files.idCardCopy3 = files4[2];
      files.idCardCopy4 = files4[3];
      files.idCardCopy5 = files4[4];
      files.approvalByDcpForApiUsage1 = files5[0];
      files.approvalByDcpForApiUsage2 = files5[1];
      files.approvalByDcpForApiUsage3 = files5[2];
      files.approvalByDcpForApiUsage4 = files5[3];
      files.approvalByDcpForApiUsage5 = files5[4];
    } else {
      files.companyRegistrationForm201 = files5[0];
      files.companyRegistrationForm202 = files5[1];
      files.companyRegistrationForm203 = files5[2];
      files.companyRegistrationForm204 = files5[3];
      files.companyRegistrationForm205 = files5[4];
      files.companyRegistrationCertificateSignedAndStamped1 = files5[0];
      files.companyRegistrationCertificateSignedAndStamped2 = files5[1];
      files.companyRegistrationCertificateSignedAndStamped3 = files5[2];
      files.companyRegistrationCertificateSignedAndStamped4 = files5[3];
      files.companyRegistrationCertificateSignedAndStamped5 = files5[4];
      files.companyRepresentativeCertificatePowerOfAttorney1 = files5[0];
      files.companyRepresentativeCertificatePowerOfAttorney2 = files5[1];
      files.companyRepresentativeCertificatePowerOfAttorney3 = files5[2];
      files.companyRepresentativeCertificatePowerOfAttorney4 = files5[3];
      files.companyRepresentativeCertificatePowerOfAttorney5 = files5[4];
      files.approvalByDcpForApiUsage1 = files5[0];
      files.approvalByDcpForApiUsage2 = files5[1];
      files.approvalByDcpForApiUsage3 = files5[2];
      files.approvalByDcpForApiUsage4 = files5[3];
      files.approvalByDcpForApiUsage5 = files5[4];
      files.apiAccessRequest1 = files5[0];
      files.apiAccessRequest2 = files5[1];
      files.apiAccessRequest3 = files5[2];
      files.apiAccessRequest4 = files5[3];
      files.apiAccessRequest5 = files5[4];
    }

    const result = await postDocument({
      files: files,
    });
    if (result) {
      router.push("/register/request-complete");
    }
  };

  useEffect(() => {
    if (error) {
      showSnackbar({ message: `${t(`error.${error}`)}`, severity: "error" });
      if (error === "timeouted") {
        openDialog({
          content: <SessionExpiredDialog />,
          maxWidth: "xs",
        });
      }
    }
  }, [showSnackbar, error]);

  function disabledButton() {
    if (loading) return true;
    if (!session) return true;
    if (session?.agencyType == "government_external_community") {
      if (files1.length == 0) return true;
      if (files2.length == 0) return true;
      if (files5.length == 0) return true;
    } else {
      if (files1.length == 0) return true;
      if (files2.length == 0) return true;
      if (files3.length == 0) return true;
      if (files4.length == 0) return true;
      if (files5.length == 0) return true;
    }
  }

  function Content() {
    console.log("session", session);
    if (!session) {
      return (
        <Box justifyContent={"center"} alignItems={"center"} display={"flex"}>
          <LoadingComponent></LoadingComponent>
        </Box>
      );
    }
    if (session?.agencyType == "government_external_community") {
      return (
        <>
          <DocumentComponent
            category={t("information.officialIdCard")}
            files={files1}
            setFiles={setFiles1}
          />
          <DocumentComponent
            category={t(
              "information.certificateofAuthorizationtoRequestInformationFromGovernmentAgencies"
            )}
            files={files2}
            setFiles={setFiles2}
          />
          <DocumentComponent
            category={t("information.documentConfirmingEmploymentStatus")}
            files={files3}
            setFiles={setFiles3}
          />
          <DocumentComponent
            category={t("information.copyofIDcard")}
            files={files4}
            setFiles={setFiles4}
          />
          <DocumentComponent
            category={t("information.APIDocument")}
            files={files5}
            setFiles={setFiles5}
          />
        </>
      );
    } else {
      return (
        <>
          <DocumentComponent
            category={t("information.gp20")}
            files={files1}
            setFiles={setFiles1}
          />
          <DocumentComponent
            category={t("information.certificatedDocument")}
            files={files2}
            setFiles={setFiles2}
          />
          <DocumentComponent
            category={t("information.representativeDocument")}
            files={files3}
            setFiles={setFiles3}
          />
          <DocumentComponent
            category={t("information.loginAPIDocument")}
            files={files4}
            setFiles={setFiles4}
          />
          <DocumentComponent
            category={t("information.APIDocument")}
            files={files5}
            setFiles={setFiles5}
          />
        </>
      );
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Box>
        <Typography variant="h6" textAlign="center" sx={{ mb: 2 }}>
          {t("information.uploadDocument")}
        </Typography>
        <Typography
          variant="body1_medium"
          color="custom.typography.primary"
          textAlign="center"
          sx={{ mb: 0.3 }}
        >
          {t("information.limitFileSize")}
        </Typography>
        <Box
          sx={{
            gap: 2,
            display: "flex",
            flexDirection: "column",
            maxHeight: "500px", // Set max height before scrolling
            overflowY: "auto", // Enable vertical scrolling
            border: "1px solid #606060", // Optional: adds a border for visual clarity
            p: 2, // Padding inside the container
            px: 4,
          }}
        >
          <Content />
        </Box>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          disabled={disabledButton()}
          sx={{ mt: 4, height: "50px" }}
        >
          {loading ? <LoadingComponent></LoadingComponent> : t("nextButton")}
        </Button>
      </Box>
    </form>
  );
}
