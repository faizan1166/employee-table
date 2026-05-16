import { useEffect, useMemo, useState } from "react";
import {
  AllCommunityModule,
  ModuleRegistry,
  type ColDef,
  type CellValueChangedEvent,
} from "ag-grid-community";
import { useDispatch, useSelector } from "react-redux";
import { getAllEmployees, updateEmployee } from "../../apiServices/APIServices";
import type { RootState, AppDispatch } from "../../redux/store";
import GenericTable from "../common/table/GenericTable";
import "./EmployeeTable.css";
import Button from "../common/button/Button";

ModuleRegistry.registerModules([AllCommunityModule]);

export default function EmployeeTable() {
  const {
    data: tableData,
    isLoading,
    error,
  } = useSelector((state: RootState) => state.employees);
  const dispatch = useDispatch<AppDispatch>();
  const [editedRows, setEditedRows] = useState<Record<number, any>>({});
  const [undoRows, setUndoRows] = useState<Record<number, any>>({});
  useEffect(() => {
    getAllEmployees();
  }, []);

  const handleCellValueChanged = (params: CellValueChangedEvent) => {
    const updatedRow = params.data;

    setEditedRows((prev) => ({
      ...prev,
      [updatedRow.id]: updatedRow,
    }));
  };

  const handleSave = async (id: number) => {
    const edited = editedRows[id];
    if (edited) {
      try {
        await updateEmployee(id, edited);
      } catch (err: any) {}
    }
    setEditedRows((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
    setUndoRows((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const onCellClicked = (params: any) => {
    if (params.column.userProvidedColDef?.headerName === "Actions") return;
    console.log(params.column, "params.column");
    if (!undoRows[params.data.id]) {
      setUndoRows((prev) => ({
        ...prev,
        [params.data.id]: { ...params.data },
      }));
    }
  };
  console.log(undoRows);
  const handleCancel = (id: any, params: any) => {
    const originalData = undoRows[id];

    if (originalData) {
      params.api.applyTransaction({ update: [originalData] });

      setEditedRows((prev) => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });

      setUndoRows((prev) => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });
    }
  };

  const columnDefs = useMemo<ColDef[]>(
    () => [
      {
        field: "id",
        minWidth: 90,
        maxWidth: 100,
        flex: 1,
      },
      {
        field: "name",
        editable: true,
        minWidth: 240,
        maxWidth: 360,
        flex: 1,
        cellRenderer: (params: any) => {
          return (
            <div className="name-colum-row">
              <img src={params?.data?.avatar} />
              <p>{params?.value}</p>
            </div>
          );
        },
      },
      {
        field: "email",
        editable: true,
        minWidth: 260,
        maxWidth: 360,
        flex: 1,
      },
      {
        field: "department",
        minWidth: 160,
        maxWidth: 250,
        flex: 1,
        editable: true,
      },
      {
        field: "quantity",
        minWidth: 160,
        maxWidth: 250,
        flex: 1,
        editable: true,
      },
      {
        field: "gender",
        editable: true,
        minWidth: 140,
        maxWidth: 200,
        flex: 1,
        cellEditor: "agSelectCellEditor",
        cellEditorParams: {
          values: ["Male", "Female", "Other"],
        },
        cellRenderer: (params: any) => {
          return <span>{params.value}</span>;
        },
      },
       {
        headerName: "City",
        field: "city",
        editable: true,
        flex: 1,
        minWidth: 160,
        maxWidth: 250,
      },
      {
        headerName: "Salary",
        field: "salary",
        editable: true,
        flex: 1,
        minWidth: 140,
        maxWidth: 200,
        valueFormatter: (params) => `₹${params.value?.toLocaleString()}`,
      },
      {
        field: "status",
        editable: true,
        minWidth: 140,
        maxWidth: 200,
        flex: 1,
        cellEditor: "agSelectCellEditor",
        cellEditorParams: {
          values: ["Active", "Inactive"],
        },
        cellRenderer: (params: any) => {
          const isActive = params.value === "Active";
          return (
            <span
              className={`employee-status ${isActive ? "active" : "inactive"}`}
            >
              {params.value}
            </span>
          );
        },
      },
      {
        headerName: "Actions",
        sortable: false,
        filter: false,
        minWidth: 180,
        maxWidth: 200,
        pinned: window.innerWidth <= 768 ? null : "right",
        flex: 1,
        cellRenderer: (params: any) => {
          const id = params.data.id;
          const isEdited = editedRows[id];
          return (
            <div className="employee-page-main">
              <Button
                label={isLoading ? "..." : "Save"}
                onClick={() => handleSave(id)}
                disabled={!isEdited || isLoading}
                variant="primary"
              />
              <Button
                label="Cancel"
                onClick={() => handleCancel(id, params)}
                disabled={!isEdited || isLoading}
                variant="secondary"
              />
            </div>
          );
        },
      },
    ],
    [editedRows, tableData, isLoading],
  );

  return (
    <div className="employee-table-container">
      <div className="table-card">
        <GenericTable
          columnDefs={columnDefs}
          tableData={tableData}
          showSearch={true}
          exportAble={true}
          onCellValueChanged={handleCellValueChanged}
          editedRows={editedRows}
          isLoading={isLoading}
          onCellClicked={onCellClicked}
        />
      </div>
    </div>
  );
}
