import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateEmployee from "./pages/CreateEmployee";
import SearchEmployee from "./pages/SearchEmployee";
import AddDepartment from "./pages/AddDepartment";
import Layout from "./components/Layout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create" element={<CreateEmployee />} />
          <Route path="/search" element={<SearchEmployee />} />
          <Route path="/department" element={<AddDepartment />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}