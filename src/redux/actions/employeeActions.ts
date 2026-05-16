import * as types from '../actionTypes';

export const fetchEmployeesRequest = () => ({
  type: types.FETCH_EMPLOYEES_REQUEST,
});

export const fetchEmployeesSuccess = (data: any) => ({
  type: types.FETCH_EMPLOYEES_SUCCESS,
  payload: data,
});

export const fetchEmployeesFailure = (error: string) => ({
  type: types.FETCH_EMPLOYEES_FAILURE,
  payload: error,
});

export const updateEmployeeRequest = () => ({
  type: types.UPDATE_EMPLOYEE_REQUEST,
});

export const updateEmployeeSuccess = (data: any) => ({
  type: types.UPDATE_EMPLOYEE_SUCCESS,
  payload: data,
});

export const updateEmployeeFailure = (error: string) => ({
  type: types.UPDATE_EMPLOYEE_FAILURE,
  payload: error,
});
