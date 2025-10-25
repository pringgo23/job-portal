import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Login from "./pages/login";


const App: React.FC = () => {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          {/* <Route path="/" element={<PrivateRoute component={Home} />} />
          <Route
            path="/profile"
            element={<PrivateRoute component={Profile} />}
          />
          <Route
            path="/tourist/:id"
            element={<PrivateRoute component={TouristDetail} />}
          />
          <Route path="/login" element={<PublicRoute component={Auth} />} />
          <Route path="/register" element={<PublicRoute component={Auth} />} />
          <Route path="*" element={<Error />} /> */}
        </Routes>
      </Router>
      <ToastContainer />
    </>
    // <QueryClientProvider client={queryClient}>
    // </QueryClientProvider>
  );
};

export default App;
