import * as types from '../actionTypes';

interface EmployeeState {
  data: any[];
  isLoading: boolean;
  error: string | null;
}

const initialState: EmployeeState = {
  data: [],
  isLoading: false,
  error: null,
};

const employeeReducer = (state = initialState, action: any): EmployeeState => {
  switch (action.type) {
    case types.FETCH_EMPLOYEES_REQUEST:
    case types.UPDATE_EMPLOYEE_REQUEST:
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case types.FETCH_EMPLOYEES_SUCCESS:
      return {
        ...state,
        isLoading: false,
        data: action.payload,
      };
    case types.UPDATE_EMPLOYEE_SUCCESS:
      return {
        ...state,
        isLoading: false,
        data: state.data.map((emp) =>
          emp.id === action.payload.id ? action.payload : emp
        ),
      };
    case types.FETCH_EMPLOYEES_FAILURE:
    case types.UPDATE_EMPLOYEE_FAILURE:
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default employeeReducer;
