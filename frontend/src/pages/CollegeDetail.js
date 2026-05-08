import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../App.css";

function CollegeDetail() {
  const { id } = useParams();

  const [college, setCollege] = useState(null);

  useEffect(() => {
    fetch(`https://college-discovery-platform-07ho.onrender.com/college/${id}`)
      .then((res) => res.json())
      .then((data) => setCollege(data));
  }, [id]);

  if (!college) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="container">
      <Link to="/">
        <button>⬅ Back</button>
      </Link>

      <div className="card" style={{ marginTop: "20px" }}>
        <h1>{college.name}</h1>

        <p>📍 Location: {college.location}</p>
        <p>💰 Fees: ₹{college.fees}</p>
        <p>⭐ Rating: {college.rating}</p>
        <p>🎓 Courses: {college.courses.join(", ")}</p>
        <p>📈 Placements: {college.placements}</p>
      </div>
    </div>
  );
}

export default CollegeDetail;