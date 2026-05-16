import toast from "react-hot-toast";
import {
  fetchEmployeesFailure,
  fetchEmployeesRequest,
  fetchEmployeesSuccess,
  updateEmployeeFailure,
  updateEmployeeRequest,
  updateEmployeeSuccess,
} from "../redux/actions/employeeActions";
import { store } from "../redux/store";

const API_URL =
  "https://6a07068bc83ba8ad9b3e526d.mockapi.io/employees";

export const updateEmployee = async (id: number, data: any) => {
  store.dispatch(updateEmployeeRequest());
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const res = await response.json();
    store.dispatch(updateEmployeeSuccess(res));
    toast.success("Employee updated successfully");
    return res;
  } catch (error: any) {
    store.dispatch(
      updateEmployeeFailure(error.message || "Failed to update employee"),
    );
    toast.error(error.message || "Failed to update employee");
    return error;
  }
};

export const getAllEmployees = async () => {
  store.dispatch(fetchEmployeesRequest());
  try {
    const response = await fetch(`${API_URL}`, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    const totalCount = 100;
    const json = await response.json();
    store.dispatch(fetchEmployeesSuccess(json));

    return { data: json, total: totalCount };
  } catch (error: any) {
    store.dispatch(
      fetchEmployeesFailure(error.message || "Failed to fetch employees"),
    );
    return error;
  }
};
