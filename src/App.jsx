import React from "react";
import SignIn from "./Components/SignIn";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import SignUp from "./Components/SIgnUp";

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
