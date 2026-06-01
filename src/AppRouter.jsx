import { Routes, Route } from "react-router-dom";
import App from "./pages/App";
import CloudKitchen from "./pages/CloudKitchen";
import Grocery from "./pages/Grocery";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/cloud-kitchen" element={<CloudKitchen />} />
      <Route path="/grocery" element={<Grocery />} />
    </Routes>
  );
}

export default AppRouter;