import { createStore, combineReducers } from 'redux';
import employeeReducer from './reducers/employeeReducer';

const rootReducer = combineReducers({
  employees: employeeReducer,
});

export const store = createStore(rootReducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
