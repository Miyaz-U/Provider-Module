import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import "./App.css";

import ProviderDashboard from "./features/provider/pages/ProviderDashboard";
import ProviderBookings from "./features/provider/pages/ProviderBookings";
import ProviderServices from "./features/provider/pages/ProviderServices";
import AddService from "./features/provider/pages/AddService";
import EditService from "./features/provider/pages/EditService";
import Availability from "./features/provider/pages/Availability";
import ProviderProfile from "./features/provider/pages/ProviderProfile";

function App() {
  return (
    <BrowserRouter>
      <header className="app-navbar">
        <div className="navbar-brand">🛠️ Provider Panel</div>
        <nav className="navbar-links">
          <NavLink to="/" end className="navbar-link">Dashboard</NavLink>
          <NavLink to="/bookings" className="navbar-link">Bookings</NavLink>
          <NavLink to="/services" className="navbar-link">Services</NavLink>
          <NavLink to="/availability" className="navbar-link">Availability</NavLink>
          <NavLink to="/profile" className="navbar-link">Profile</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<ProviderDashboard />} />
          <Route path="/bookings" element={<ProviderBookings />} />
          <Route path="/services" element={<ProviderServices />} />
          <Route path="/services/add" element={<AddService />} />
          <Route path="/services/edit/:serviceId" element={<EditService />} />
          <Route path="/availability" element={<Availability />} />
          <Route path="/profile" element={<ProviderProfile />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;