import { useContext } from 'react';
import { CourseContext } from './CourseContext';

function Dashboard() {
  const { courses } = useContext(CourseContext);
  const completed = courses.filter((c) => c.status === 'Completed').length;

  return (
    <div className="container mt-4">
      <h2>Dashboard</h2>
      <div className="row">
        <div className="col-md-4">
          <div className="card p-3">
            <h4>Total Courses</h4>
            <h3>{courses.length}</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3">
            <h4>Completed</h4>
            <h3>{completed}</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
