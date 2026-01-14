"use client";
import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import {
  GridColDef,
  GridRowsProp,
  DataGrid,
  GridRowId,
  GridSortModel,
  GridSlots,
  GridPaginationModel,
  GridValidRowModel,
} from "@mui/x-data-grid";
// import theme from "@/lib/theme";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LinearProgress } from "@mui/material";
import CustomNoRowsOverlay from "./custom-no-rows-overlay";
import { stringDateConverter } from "@/lib/utils/iso-date-converter";
import { useTranslations } from "next-intl";

interface SelectedCellParams {
  id: GridRowId;
  field: string;
}

interface PaginationModel {
  page: number;
  pageSize: number;
  totalRows: number;
}

interface Props {
  columns: GridColDef[];
  rows: GridRowsProp;
  hideFooter?: boolean;
  editable?: boolean;
  isLoading?: boolean;
  fixPageSize?: boolean;
  onSubmitted?: (rows: any) => void;
  onRowClick?: (params: any) => void;
  paginationModel?: PaginationModel;
  onPaginationModelChange?: (model: GridPaginationModel) => void;
  sortModel?: GridSortModel;
  onSortModelChange?: (model: GridSortModel) => void;
}

export default function CommonTable(props: Props) {
  const {
    columns,
    editable = false,
    isLoading = false,
    hideFooter = false,
    fixPageSize,
    onSubmitted,
    onRowClick,
    paginationModel,
    onPaginationModelChange,
    sortModel,
    onSortModelChange,
  } = props;
  const [selectedCellParams, setSelectedCellParams] =
    useState<SelectedCellParams | null>(null);
  const [newRows, setNewRows] = React.useState(
    props.rows.map((item) => ({ ...item }))
  );
  const [rows, setRows] = useState(props.rows);
  const [isNotEdited, setIsNotEdited] = React.useState(true);
  const [keyGrid, setKeyGrid] = React.useState<string>(`key-data-grid`);
  const t = useTranslations("UserManagement");

  const editableHandler = (columns: GridColDef[]) => {
    if (editable) {
      return columns;
    }
    return columns.map((column) => {
      column.editable = false;

      return {
        ...column,
      };
    });
  };

  const assignedStyleColumns = (columns: any[]) => {
    return columns.map((column, index) => {
      let headerClassName = "table--header";

      if (index === 0) {
        headerClassName = "table--header-left";
      } else if (index === columns.length - 1) {
        headerClassName = "table--header-right";
      }

      if (column.headerName.indexOf("UserManagement") == -1) {
          column.headerName = t(`${column.field}`)
      }

      return {
        ...column,
        headerClassName,
      };
    });
  };

  const handleReset = () => {
    setKeyGrid(`key-data-grid-${Date.now()}`);
    setRows(rows);
    setNewRows(props.rows.map((item) => ({ ...item })));
    setIsNotEdited(true);
  };

  function deepEqual(object1: any, object2: any) {
    try {
      const keys1 = Object.keys(object1);
      const keys2 = Object.keys(object2);

      if (keys1.length !== keys2.length) {
        return false;
      }

      for (const key of keys1) {
        const val1 = object1[key];
        const val2 = tryParseToNumber(object2[key]);
        const areObjects = isObject(val1) && isObject(val2);
        if (
          (areObjects && !deepEqual(val1, val2)) ||
          (!areObjects && val1 !== val2)
        ) {
          return false;
        }
      }

      return true;
    } catch (e) {
      return true;
    }
  }

  function isObject(object: any) {
    return object != null && typeof object === "object";
  }

  const tryParseToNumber = (value: string): number | string => {
    const parsedValue = +value;
    return isNaN(parsedValue) ? value : parsedValue;
  };

  const parseObjectProperties = (obj: any): any => {
    const parsedObject: Partial<any> = {};

    Object.keys(obj).forEach((key) => {
      if (key === "fieldName" || key === "subject" || key === "unit") {
        parsedObject[key] = obj[key];
        return;
      }
      parsedObject[key] = tryParseToNumber(obj[key]);
    });

    return parsedObject;
  };

  const processRowUpdate = (params: GridValidRowModel): any => {
    if (deepEqual(newRows, rows)) {
      setIsNotEdited(true);
    }

    if (deepEqual(newRows[params.id - 1], params)) {
      return params;
    } else {
      setIsNotEdited(false);
      const editRow = parseObjectProperties(params);
      newRows[params.id - 1] = editRow;
      setNewRows(newRows);
    }

    return params;
  };

  const handleCellFocus = React.useCallback(
    (event: React.FocusEvent<HTMLDivElement>) => {
      const row = event.currentTarget.parentElement;
      const id = row!.dataset.id!;
      const field = event.currentTarget.dataset.field!;
      setSelectedCellParams({ id, field });
    },
    []
  );

  const handleRowClick = (params: any) => {
    if (!onRowClick) return;
    onRowClick(params);
  };

  const handleProcessRowUpdateError = (error: Error) => {};

  const headerStyle = (position: string) => {
    let border = "0px 0px 0px 0px";
    if (position === "left") {
      border = "8px 0px 0px 8px";
    }
    if (position === "right") {
      border = "0px 8px 8px 0px";
    }

    return {
      borderRadius: border,
      "& .MuiDataGrid-sortIcon": {},
      "& .MuiDataGrid-menuIconButton": {
        display: "none",
      },
      "& .MuiDataGrid-columnSeparator": {
        display: "none",
      },
    };
  };

  useEffect(() => {}, [keyGrid]);
  function createPaginationModel() {
    if (fixPageSize === true) {
      return {
        pageSize: paginationModel?.pageSize,
        page: paginationModel?.page,
      };
    } else {
      return {
        pageSize: paginationModel?.pageSize,
        page: paginationModel?.page,
      };
    }
  }
  function createPaginationSizeModel() {
    if (fixPageSize === true) {
      return [{ value: -1, label: 'All' }];
    } else {
      return [5, 10, 15];
    }
  }

  return (
    <Box sx={{ width: "100%" }} key={"prop"}>
      <Box
        sx={{
          width: "100%",
          "& .table--header": headerStyle("center"),
          "& .table--header-left": headerStyle("left"),
          "& .table--header-right": headerStyle("right"),
          "& .MuiDataGrid-columnHeaderTitle": {
            whiteSpace: "normal",
            lineHeight: "normal",
          },
          "& .super-app-theme--header": {
            backgroundColor: "rgba(0, 0, 0, 100)",
          },
          "& .MuiDataGrid-columnHeader": {
            minHeight: "60px !important",
            height: "unset !important",
          },
          "& .MuiDataGrid-columnHeaders": {
            maxHeight: "168px !important",
          },
        }}
      >
        <DataGrid
          key={keyGrid}
          rows={props.rows}
          columns={editableHandler(assignedStyleColumns(columns))}
          sortModel={sortModel}
          onSortModelChange={onSortModelChange}
          sortingMode="server"
          processRowUpdate={processRowUpdate}
          onProcessRowUpdateError={handleProcessRowUpdateError}
          onRowClick={handleRowClick}
          hideFooter={hideFooter}
          rowHeight={56}
          columnHeaderHeight={60}
          pageSizeOptions={createPaginationSizeModel()}
          pagination
          paginationMode="server" 
          onPaginationModelChange={onPaginationModelChange}
          rowCount={paginationModel?.totalRows}
          disableRowSelectionOnClick // Prevent selection
          checkboxSelection={false} // Prevent selection
          isRowSelectable={() => false} // Prevent selection
          initialState={{
            pagination: {
              paginationModel:
                {
                  pageSize: paginationModel?.pageSize,
                  page: paginationModel?.page,
                },
                // createPaginationModel(),
            },
          }}
          slots={{
            loadingOverlay: LinearProgress as GridSlots["loadingOverlay"],
            // noRowsOverlay: CustomNoRowsOverlay,
          }}
          loading={isLoading}
          slotProps={{
            cell: {
              onFocus: handleCellFocus,
            },
          }}
          sx={{
            backgroundColor: "#f5f5f5",
            borderRadius: "24px", // Rounded corners
            overflow: "hidden", // Prevents child elements from overflowing the border radius
            ".MuiDataGrid-row:hover": {},
            ".MuiDataGrid-row": {
              px: "4px",
            },
            ".MuiDataGrid-cell:focus": {
              outline: "none",
            },
            ".MuiDataGrid-columnHeaderTitle": {
              textAlign: "center",
              fontSize: "16px",
            },
            ".MuiDataGrid-columnHeader": {
              paddingLeft: "30px",
            },
            ".MuiDataGrid-columnHeader:focus": {
              outline: "none", // Remove outline on focus
              backgroundColor: "transparent", // Prevent background highlight
            },
            "& .MuiDataGrid-row:hover": {
              backgroundColor: "transparent",
            },
          }}
        />
      </Box>
      {editable && <FooterToolbar editable={editable} rows={rows} />}
    </Box>
  );

  interface FooterProps {
    editable: boolean;
    rows: GridRowsProp;
  }

  function FooterToolbar(props: FooterProps) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        margin="32px"
      >
        <Button
          onClick={() => {
            if (onSubmitted) {
              onSubmitted(newRows);
            }
          }}
          disabled={isNotEdited}
          variant="contained"
          color="primary"
          sx={{ mx: 2 }}
        >
          Submit
        </Button>
        <Button
          onClick={handleReset}
          disabled={isNotEdited}
          variant="contained"
          color="info"
          sx={{ mx: 2 }}
        >
          Cancel
        </Button>
      </Box>
    );
  }
}
interface PaginationModelCreate {
  fixPageSize: boolean;
  paginationModel?: PaginationModel;
}
