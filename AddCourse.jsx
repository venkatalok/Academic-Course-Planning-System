import { useState, useContext } from 'react';
import { CourseContext } from './CourseContext';

function AddCourse() {
  const { addCourse } = useContext(CourseContext);
  const [name, setName] = useState('');
  const [credits, setCredits] = useState('');
  const [semester, setSemester] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addCourse({
      id: Date.now(),
      name,
      credits,
      semester,
      status: 'Pending',
    });
    setName('');
    setCredits('');
    setSemester('');
  };

  return (
    <div className="container mt-4">
      <h2>Add Course</h2>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Course Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="form-control mb-2"
          placeholder="Credits"
          value={credits}
          onChange={(e) => setCredits(e.target.value)}
        />
        <input
          className="form-control mb-2"
          placeholder="Semester"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
        />
        <button className="btn btn-primary">Add Course</button>
      </form>
    </div>
  );
}

export default AddCourse;
