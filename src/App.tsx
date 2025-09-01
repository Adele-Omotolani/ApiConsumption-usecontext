import React from "react";
// import MainContent from './Component/MainContent'
import { Route, Routes } from "react-router-dom";
import MainContent from "./Component/MainContent";
import Signup from "./Component/SignUp"

const App: React.FC = () => {
  return (
    <>
      {/* <MainContent/> */}
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/usersInfo" element={<MainContent />} />
      </Routes>
    </>
  );
};

export default App;
