import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Syllabus from "./pages/Syllabus";
import Exam from "./pages/Exam";
import Result from "./pages/Result";
import Circulars from "./pages/Circulars";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import AdminPortal from "./pages/AdminLogin";
import ResultUpload from "./pages/ResultUpload";
import CircularInsert from "./pages/CircularInsert";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academic/syllabus" element={<Syllabus />} />
          <Route path="/academic/exam" element={<Exam />} />
          <Route path="/academic/result" element={<Result />} />
          <Route path="/circulars" element={<Circulars />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/admin" element={<AdminPortal />} />
          <Route path="/admin/upload-result" element={<ResultUpload />} />
          <Route path="/admin/circular" element={<CircularInsert />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
