import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Register from "./components/Register";
import AvailableCourses from "./components/AvailableCourses";
import EnrolledStudents from "./components/EnrolledStudents";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/courses" element={<AvailableCourses />} />
        <Route path="/enrolled" element={<EnrolledStudents />} />
      </Routes>
    </Router>
  );
}

export default App;
