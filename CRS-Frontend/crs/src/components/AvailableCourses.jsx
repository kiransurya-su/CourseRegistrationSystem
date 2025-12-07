import { useEffect, useState } from "react";

function AvailableCourses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/courses")
      .then((res) => res.json())
      .then((data) => setCourses(data));
  }, []);

  return (
    <div>
      <h1>Available Courses</h1>

      <table>
        <thead>
          <tr>
            <th>Course ID</th>
            <th>Name</th>
            <th>Trainer</th>
            <th>Duration</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((c) => (
            <tr key={c.courseId}>
              <td>{c.courseId}</td>
              <td>{c.courseName}</td>
              <td>{c.trainer}</td>
              <td>{c.durationInWeeks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AvailableCourses;
