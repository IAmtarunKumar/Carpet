import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import CottonYogaMats from "./pages/CottonYogaMats";
import BedsideRunners from "./pages/BedsideRunners";
import MatsCollection from "./pages/MatsCollection";
import BathMats from "./pages/BathMats";
import AreaRugs from "./pages/AreaRugs";
import NotFoundPage from "./pages/NotFoundPage";
import AccountPage from "./pages/AccountPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/cotton-yoga-mats" replace />} />
        <Route path="/cotton-yoga-mats" element={<CottonYogaMats />} />
        <Route path="/bedside-runners" element={<BedsideRunners />} />
        <Route path="/mats-collection" element={<MatsCollection />} />
        <Route path="/bath-mats" element={<BathMats />} />
        <Route path="/area-rugs" element={<AreaRugs />} />
       <Route path="/account" element={<AccountPage />} />
  <Route path="/cart" element={<CartPage />} />
  <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </>
  );
}
