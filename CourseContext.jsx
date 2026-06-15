import { createContext, useState } from 'react';

export const CourseContext = createContext();

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([
    {
      id: 1,
      name: 'Data Structures',
      credits: 4,
      semester: 3,
      status: 'Completed',
    },
  ]);

  const addCourse = (course) => {
    setCourses([...courses, course]);
  };

  return (
    <CourseContext.Provider value={{ courses, addCourse }}>
      {children}
    </CourseContext.Provider>
  );
};
