import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";

import RestaurantLogin from "./pages/RestaurantLogin";
import NGOLogin from "./pages/NGOLogin";
import RestaurantRegister from "./pages/RestaurantRegister";
import NGORegister from "./pages/NGORegister";

import Home from "./pages/Home";
import AddFood from "./pages/AddFood";
import AvailableFood from "./pages/AvailableFood";
import NGOHome from "./pages/NGOHome";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/restaurant-login" element={<RestaurantLogin />} />
          <Route path="/ngo-login" element={<NGOLogin />} />
          <Route path="/restaurant-register" element={<RestaurantRegister />} />
          <Route path="/ngo-register" element={<NGORegister />} />

          {/* Protected Routes (after login) */}
          <Route path="/home" element={<Home />} />
          <Route path="/add-food" element={<AddFood />} />
          <Route path="/available-food" element={<AvailableFood />} />
          <Route path="/ngo-home" element={<NGOHome />} />
          <Route path="/home" element={<Home/>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
