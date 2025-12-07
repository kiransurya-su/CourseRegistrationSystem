import { useState } from "react";

function Register() {
  const [form, setForm] = useState({
    name: "",
    emailId: "",
    courseName: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    fetch("http://localhost:8080/courses/register", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(form),
    })
      .then((res) => res.text())
      .then((msg) => alert(msg));
  }

  return (
    <div>
      <h1>Kickstart with an exciting course</h1>

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" name="name" onChange={handleChange} required />

        <label>Email</label>
        <input type="email" name="emailId" onChange={handleChange} required />

        <label>Choose a Course</label>
        <select name="courseName" onChange={handleChange} required>
          <option value="">Select a Course</option>
          <option value="10 Rules of Filmmaking">10 Rules of Filmmaking</option>
          <option value="Programming in Java">Programming in Java</option>
          <option value="Data Structures using JavaScript">DS using JavaScript</option>
        </select>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Register;
