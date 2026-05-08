import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CollegeDetail from "./pages/CollegeDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/college/:id"
          element={<CollegeDetail />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

      