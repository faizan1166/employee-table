import React, { useState, useCallback } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import "./GenericTable.css";
import type {
  CellValueChangedEvent,
  ColDef,
  PaginationChangedEvent,
  GridApi,
  GridReadyEvent,
  CellClickedEvent,
} from "ag-grid-community";
import CustomLoader from "../loader/CustomLoader";

import Button from "../button/Button";

interface GenericTableProps {
  columnDefs: ColDef[];
  tableData: any[] | undefined;
  showSearch?: boolean;
  exportAble?: boolean;
  onCellValueChanged?: (params: CellValueChangedEvent) => void;
  onPaginationChanged?: (params: PaginationChangedEvent) => void;
  onCellClicked: (params: CellClickedEvent) => void;
  paginationPageSize?: number;
  pagination?: boolean;
  editedRows?: Record<number, any>;
  isLoading?: boolean;
}

const GenericTable: React.FC<GenericTableProps> = ({
  columnDefs,
  tableData,
  showSearch,
  exportAble,
  onCellValueChanged,
  onPaginationChanged,
  onCellClicked,
  paginationPageSize = 20,
  pagination = true,
  editedRows,
  isLoading,
}) => {
  const [searchText, setSearchText] = useState<string>("");
  const [gridApi, setGridApi] = useState<GridApi | null>(null);

  const onGridReady = useCallback((params: GridReadyEvent) => {
    setGridApi(params.api);
  }, []);

  const onExportClick = useCallback(() => {
    if (gridApi) {
      gridApi.exportDataAsCsv({
        fileName: "employees-data.csv",
        columnKeys: [
          "id",
          "name",
          "email",
          "department",
          "quantity",
          "gender",
          "city",
          "salary",
          "status",
        ],
      });
    }
  }, [gridApi]);

  return (
    <div>
      <div className="employee-table-header">
        <h1 className="employee-table-title">Employee Table</h1>
        <div className="table-header-actions">
          {showSearch && (
            <input
              type="text"
              placeholder="Search employees..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="employee-table-search"
            />
          )}
          {exportAble && (
            <Button
              label="Export CSV"
              onClick={onExportClick}
              disabled={tableData?.length === 0}
              icon={
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              }
            />
          )}
        </div>
      </div>
      <div
        className="ag-theme-quartz employee-table-ag-theme"
        style={{ position: "relative" }}
      >
        <AgGridReact
          onGridReady={onGridReady}
          getRowId={(params) => params.data.id.toString()}
          domLayout="autoHeight"
          rowData={tableData}
          columnDefs={columnDefs}
          quickFilterText={searchText}
          onCellValueChanged={onCellValueChanged}
          onPaginationChanged={onPaginationChanged}
          rowHeight={38}
          headerHeight={38}
          pagination={pagination}
          paginationPageSize={paginationPageSize}
          animateRows={true}
          undoRedoCellEditing={true}
          onCellClicked={onCellClicked}
          defaultColDef={{
            sortable: true,
            resizable: true,
          }}
          getRowStyle={(params) => {
            if (editedRows && params.data && editedRows[params.data.id]) {
              return {
                background: "#fef3c7",
              };
            }
            return undefined;
          }}
        />
        {isLoading && <CustomLoader />}
      </div>
    </div>
  );
};

export default GenericTable;
