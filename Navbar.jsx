import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark p-3">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Academic Planner
        </Link>
        <div>
          <Link className="btn btn-light me-2" to="/">
            Dashboard
          </Link>
          <Link className="btn btn-light me-2" to="/courses">
            Courses
          </Link>
          <Link className="btn btn-success" to="/add-course">
            Add Course
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
