import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Search from "./pages/Search";
import ReportFound from "./pages/ReportFound";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import FoundItems from "./pages/FoundItems";
import FoundDetails from "./pages/FoundDetails";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/report-found" element={<ReportFound />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/found-items" element={<FoundItems />} />
        <Route path="/found/:id" element={<FoundDetails />} />

        {/* 원본 분실물(Lost) 화면은 BILIO 글쓰기·목록으로 합쳐서, 예전 주소는 새 화면으로 보냄 */}
        <Route path="/report-lost" element={<Navigate to="/report-found?type=borrow" replace />} />
        <Route path="/lost-items" element={<Navigate to="/found-items" replace />} />
        <Route path="/lost/:id" element={<Navigate to="/found-items" replace />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
