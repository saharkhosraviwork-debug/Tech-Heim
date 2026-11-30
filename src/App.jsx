import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./components/pages/landing/LandingPage";
import Container from "./components/common/container";
import Footer from "./components/layout/footer/Footer";
import ContactUs from "./components/pages/contact/Contact";
import AboutUs from "./components/pages/about/AboutUs";
import Account from "./components/pages/account/Account";
import Products from "./components/pages/product/Product";
import ProductDetails from "./components/pages/product/details/ProductDetails";

export default function App() {
  return (
    <BrowserRouter>
      <Container>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/account" element={<Account />} />
          <Route path="/products" element={<Products />} />
          <Route
            path="/product/:category/:productInfo"
            element={<ProductDetails />}
          />
        </Routes>
      </Container>

      <Footer />
    </BrowserRouter>
  );
}
