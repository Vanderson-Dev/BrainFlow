import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Dashboard } from "./components/Dashboard";
import { Sidebar } from "./components/SideBar";
import { SoftwareEngineering } from "./components/SoftwareEngineering";


export default function App() {
  return (
    <BrowserRouter>
      <div className="flex">

        {/* SIDEBAR */}
        <Sidebar />

        {/* CONTEÚDO */}
        <div className="ml-64 w-full">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/software" element={<SoftwareEngineering />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
