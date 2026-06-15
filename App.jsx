import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard';
import Courses from './Courses';
import AddCourse from './AddCourse';
import Navbar from './Navbar';
import { CourseProvider } from './CourseContext';

function App() {
  return (
    <CourseProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/add-course" element={<AddCourse />} />
        </Routes>
      </BrowserRouter>
    </CourseProvider>
  );
}

export default App;
