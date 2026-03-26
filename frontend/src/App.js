import "@/App.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "@/pages/HomePage";
import PropertyListingPage from "@/pages/PropertyListingPage";
import PropertyDetailPage from "@/pages/PropertyDetailPage";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/listings" element={<PropertyListingPage />} />
        <Route path="/listings/:propertyId" element={<PropertyDetailPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
