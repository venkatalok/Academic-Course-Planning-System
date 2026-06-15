import { useContext } from 'react';
import { CourseContext } from './CourseContext';

function Courses() {
  const { courses } = useContext(CourseContext);

  return (
    <div className="container mt-4">
      <h2>Courses</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Credits</th>
            <th>Semester</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.id}>
              <td>{course.name}</td>
              <td>{course.credits}</td>
              <td>{course.semester}</td>
              <td>{course.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Courses;
