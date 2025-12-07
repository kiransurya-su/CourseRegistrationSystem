import { useEffect, useState } from "react";

function EnrolledStudents() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/courses/enrolled")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  return (
    <div>
      <h1>Enrolled Students</h1>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email ID</th>
            <th>Course</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s, i) => (
            <tr key={i}>
              <td>{s.name}</td>
              <td>{s.emailId}</td>
              <td>{s.courseName}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EnrolledStudents;
