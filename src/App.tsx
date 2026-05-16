import EmployeeTable from "./components/employees/EmployeeTable";
import { Toaster } from "react-hot-toast";

function App() {
  return <>
  <EmployeeTable />
  <Toaster
  position="top-center"
  reverseOrder={false}
/>
  </>;
}

export default App;
