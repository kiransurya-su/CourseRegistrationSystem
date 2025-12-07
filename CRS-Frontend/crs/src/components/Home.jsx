import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Course Registration System</h1>

      <Link to="/register"><button>Register a Course</button></Link>
      <Link to="/courses"><button>Available Courses</button></Link>
      <Link to="/enrolled"><button>Enrolled Students</button></Link>
    </div>
  );
}

export default Home;
