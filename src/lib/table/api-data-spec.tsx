import { GridColDef } from "@mui/x-data-grid";
const editable = false;

export const headerColumns: GridColDef[] = [
  {
    headerClassName: "super-app-theme--header",
    field: "key",
    headerName: "Key",
    type: "string",
    editable: editable,
    align: "center",
    headerAlign: "center",
    filterable: true,
    flex: 1,
  },
  {
    headerClassName: "super-app-theme--header",
    field: "value",
    headerName: "Value",
    type: "string",
    editable: editable,
    align: "center",
    headerAlign: "center",
    filterable: true,
    flex: 1,
  },
  {
    headerClassName: "super-app-theme--header",
    field: "description",
    headerName: "คำอธิบาย",
    type: "string",
    editable: editable,
    align: "center",
    headerAlign: "center",
    filterable: true,
    flex: 1,
  },
];

export const parameterColumns: GridColDef[] = [
  {
    headerClassName: "super-app-theme--header",
    field: "parameter",
    headerName: "Parameter",
    type: "string",
    editable: editable,
    align: "center",
    headerAlign: "center",
    filterable: true,
    flex: 1,
  },
  {
    headerClassName: "super-app-theme--header",
    field: "type",
    headerName: "ประเภทข้อมูล",
    type: "string",
    editable: editable,
    align: "center",
    headerAlign: "center",
    filterable: true,
    flex: 1,
  },
  {
    headerClassName: "super-app-theme--header",
    field: "description",
    headerName: "คำอธิบาย",
    type: "string",
    editable: editable,
    align: "center",
    headerAlign: "center",
    filterable: true,
    flex: 1,
  },
];

export const successColumns: GridColDef[] = [
  {
    headerClassName: "super-app-theme--header",
    field: "field",
    headerName: "ผลลัพธ์",
    type: "string",
    editable: editable,
    align: "center",
    headerAlign: "center",
    filterable: true,
    flex: 1,
  },
  {
    headerClassName: "super-app-theme--header",
    field: "type",
    headerName: "ประเภทข้อมูล",
    type: "string",
    editable: editable,
    align: "center",
    headerAlign: "center",
    filterable: true,
    flex: 1,
  },
  {
    headerClassName: "super-app-theme--header",
    field: "description",
    headerName: "คำอธิบาย",
    type: "string",
    editable: editable,
    align: "center",
    headerAlign: "center",
    filterable: true,
    flex: 1,
  },
];

export const dataColumns: GridColDef[] = [
  {
    field: "field",
    headerName: "ชื่อฟิลด์",
  },
  {
    field: "type",
    headerName: "ประเภทข้อมูล",
  },
  {
    field: "description",
    headerName: "คำอธิบาย",
  },
];

export const errorColumns: GridColDef[] = [
  {
    headerClassName: "super-app-theme--header",
    field: "result",
    headerName: "result",
    type: "string",
    editable: editable,
    align: "center",
    headerAlign: "center",
    filterable: true,
    flex: 1,
  },
  {
    headerClassName: "super-app-theme--header",
    field: "type",
    headerName: "type",
    type: "string",
    editable: editable,
    align: "center",
    headerAlign: "center",
    filterable: true,
    flex: 1,
  },
  {
    headerClassName: "super-app-theme--header",
    field: "description",
    headerName: "description",
    type: "string",
    editable: editable,
    align: "center",
    headerAlign: "center",
    filterable: true,
    flex: 1,
  },
];
