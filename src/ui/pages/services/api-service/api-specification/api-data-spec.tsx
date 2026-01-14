"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useApiDataLog } from "@/lib/hooks/use-user-api-data";
import {
  headerColumns,
  parameterColumns,
  successColumns,
  dataColumns,
} from "@/lib/table/api-data-spec";
import {
  apiOpenInterface,
  openApiSpecInterface,
  headerInterface,
  parameterInterface,
  bodyInterface,
} from "@/lib/utils/open-api-spec-document";
import { createDynamicFilter } from "@/lib/utils/create-filter";
import {
  bodyConvertOpenApiData,
  mockResponseResult,
} from "@/lib/utils/open-api-spec-document";

import ApiDataDropDownTable from "./api-data-dropdown-table";
import ApiDetail from "./api-detail";
import TableTabs from "./table-tabs";
import ApiDocumentlist from "@/ui/components/table/api-document";
import { Box, Grid2, Skeleton, Typography, useTheme } from "@mui/material";
import LinearButton from "@/ui/pages/landing-page/linear-button";
import ApiDataTable from "./api-data-table";
import {
  scaleClamp,
} from "@/lib/utils/typography-utils";
import { useThemeSwitcher } from "@/ui/components/theme/theme-context";

export default function ApiDataSpec() {
  const pathname = usePathname();
  const { loading, fetchApiDocumentOpenApiData } = useApiDataLog({
    autoFetch: false,
  });
  const [subtitleValue, setSubtitle] = useState<string>("");
  const [resDataValue, setResData] = useState<apiOpenInterface[]>([]);
  const [selectTableDataValue, setSelectTableData] =
    useState<openApiSpecInterface>();
  const [methodValue, setMethod] = useState<string>("");
  const [endpointValue, setEndPoint] = useState<string>("");
  const [dropdown, setDropDown] = useState<string>("");
  const [dropdownOption, setDropDownOption] = useState<string[]>([]);
  const [tabValue, setTab] = useState<string>("getAll");
  const [headerDataValue, setHeaderData] = useState<headerInterface[]>([]);
  const [parameterValue, setParameterData] = useState<parameterInterface[]>([]);
  const [bodyValue, setBodyData] = useState<bodyInterface[]>([]);
  const [description, setDescription] = useState<string>("");

  const { currentTheme, accessibilitySettings } = useThemeSwitcher();
  const isNormal = currentTheme === 'normal';
  const theme = useTheme();

  useEffect(() => {
    async function getRequestDataDocument() {
      let path = pathname;
      if (path) {
        path = decodeURIComponent(path.slice(path.lastIndexOf("/") + 1));
      }
      const res = await fetchApiDocumentOpenApiData({
        req: createDynamicFilter({
          filter: { sourceName: path, method: "GET" },
          sort: null,
        }),
      });

      setResData(res);
      const option = [
        ...new Set(res.map((v: { schemaName: any }) => v.schemaName)),
      ] as string[];
      setDropDownOption(option);
      setDropDown(option[0]);
      setSubtitle(res[0]?.source ?? "");
      setDataSpecFunction({
        responseResult: res,
        tableValue: option[0],
        tabValue: tabValue,
      });
    }

    getRequestDataDocument();
  }, [pathname]);

  const setDataSpecFunction = ({
    responseResult,
    tableValue,
    tabValue,
  }: {
    responseResult: apiOpenInterface[];
    tableValue: string;
    tabValue: string;
  }) => {
    const selectedArray = responseResult.filter(
      (value) =>
        value.schemaName.includes(tableValue) && value.apiPropose === tabValue
    );
    const selectedGetAllArray = responseResult.filter(
      (value) =>
        // value.schemaName.includes(tableValue) && value.apiPropose === "getAll"
      value.schemaName.includes(tableValue) && value.apiPropose === "getAll" //todo
    );

    if (selectedArray.length === 0) return;

    const selectedDataTable = selectedArray[0];
    const dataApiSpec = selectedDataTable.apiSpec;

    const dataMethod = dataApiSpec.method;
    const dataEndpoint = dataApiSpec.endpoint;
    const dataBody = dataApiSpec.response[0];
    const resSuccess = dataApiSpec.response.filter(
      (value) =>
        Number(value.responseCode) >= 200 && Number(value.responseCode) < 300
    );
    const resFail = dataApiSpec.response.filter(
      (value) =>
        Number(value.responseCode) >= 400 && Number(value.responseCode) < 500
    );
    const resServerError = dataApiSpec.response.filter(
      (value) =>
        Number(value.responseCode) >= 500 && Number(value.responseCode) < 600
    );
    const dataDescription = selectedDataTable.description;

    const dataGetAll =
      selectedGetAllArray[0].apiSpec.response[0].responseSchema;
    const dataHeader: headerInterface[] = dataApiSpec.headers;

    setHeaderData(dataHeader);

    const dataParameter: parameterInterface[] = checkParemeterMeter(tabValue);
    setParameterData(dataParameter);

    function checkParemeterMeter(input: string) {
      return input === "getAll"
        ? dataApiSpec.queryParameter.parameterArray.map((item, index) => ({
            id: `${index + 1}`,
            parameter: item.name,
            type: item.type,
            description: item.description,
          }))
        : dataApiSpec.pathParameter.parameterArray.map((item, index) => ({
            id: `${index + 1}`,
            parameter: item.name,
            type: item.type,
            description: item.description,
          }));
    }

    const convertedBody = bodyConvertOpenApiData(tabValue);
    setBodyData(convertedBody);
    setMethod(dataMethod);
    setEndPoint(dataEndpoint);
    setDescription(dataDescription);
    setSelectTableData({
      Header: dataHeader,
      Parameter: dataParameter,
      Success: dataGetAll,
      Body: dataBody.responseSchema,
      Entry: dataBody.entry,
    });
  };

  const handleTabChange = (
    event: React.SyntheticEvent,
    newTabValue: string
  ) => {
    setTab(newTabValue);
    setDataSpecFunction({
      responseResult: resDataValue,
      tableValue: dropdown,
      tabValue: newTabValue,
    });
  };

  const handleDropDownExtract = (inputDropdown: string) => {
    setDropDown(inputDropdown);
    setDataSpecFunction({
      responseResult: resDataValue,
      tableValue: inputDropdown,
      tabValue,
    });
  };

  return (
    <Grid2
      container
      gap={2}
      direction="column"
      justifyContent="center"
      alignItems="center"
      p={0}
      sx={{ px: { xs: 2, sm: 4, md: 8, lg: 12, xl: 24 } }}
    >
      {loading ? (
        <>
          <Skeleton variant="rectangular" height={40} width="30%" />
          <Skeleton variant="rectangular" height={60} width="100%" />
          <Skeleton variant="rounded" height={40} width="100%" />
          <Skeleton variant="rounded" height={50} width="100%" />
          <Skeleton variant="rounded" height={50} width="100%" />
          <Skeleton variant="rounded" height={500} width="100%" />
        </>
      ) : (
        <>
          <LinearButton
            label={subtitleValue}
            disabledIcon={true}
            fullWidth={false}
          />

          <Box
            sx={{
              width: "100%",
              backgroundColor: isNormal ? "#030D22" : theme.palette.background.paper,
              my: 2,
              px: 2,
              py: 2,
              borderRadius: "16px",
            }}
          >
            <Typography
              variant="body1_medium"
              gutterBottom
              sx={{
                fontSize: scaleClamp("clamp(14px, 2vw, 20px)", accessibilitySettings),
                alignItems: "flex-start",
                width: "100%",
                textAlign: "left",
              }}
            >
              {description}
            </Typography>
          </Box>

          <ApiDataDropDownTable
            selectedValue={dropdown}
            extractionFunction={handleDropDownExtract}
            selectOption={dropdownOption}
          />
          <TableTabs tabValue={tabValue} extractionFunction={handleTabChange} accessibilitySettings={accessibilitySettings} theme={theme} isNormal={isNormal}/>
          <ApiDetail title="END POINT" value={endpointValue} />
          <ApiDetail title="METHOD" value={methodValue} isUppercase={true} />

          <Grid2
            container
            direction="column"
            justifyContent="start"
            alignItems="start"
            spacing={2}
            sx={{ width: "100%" }}
          >
            <ApiDataTable
              title="HEADERS"
              dataTable={headerDataValue}
              columns={headerColumns}
            />
            <ApiDataTable
              title={checkParaType(tabValue)}
              dataTable={parameterValue}
              columns={parameterColumns}
            />
            <ApiDataTable
              title="SUCCESS:200"
              dataTable={selectTableDataValue?.Body ?? []}
              columns={successColumns}
            />
            {selectTableDataValue?.Entry != undefined && selectTableDataValue?.Entry.length > 0  ? <ApiDataTable
              title="Entry"
              dataTable={selectTableDataValue?.Entry ?? []}
              columns={dataColumns}
            />: <></>}
          </Grid2>
        </>
      )}
    </Grid2>
  );
}

function checkParaType(input: string) {
  if (input === "getAll") {
    return "QUERY PARAMETER";
  } else {
    return "PATH PARAMETER";
  }
}
