import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import ServiceDetail from "./pages/ServiceDetail";
import TourPackages from "./pages/TourPackages";
import DoDham from "./pages/DoDham";
import CharDham from "./pages/CharDham";
import NotFound from "./pages/NotFound";
import ScrollToHash from "./components/sections/ScrollToHash";

const App = () => {
  return (
    <BrowserRouter>

      {/* Handles scrolling to #contact, #services etc */}
      <ScrollToHash />

      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/services/:serviceId" element={<ServiceDetail />} />
        <Route path="/tour-packages" element={<TourPackages />} />
        <Route path="/tour-packages/do-dham" element={<DoDham />} />
        <Route path="/tour-packages/char-dham" element={<CharDham />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

    </BrowserRouter>
  );
};

export default App;