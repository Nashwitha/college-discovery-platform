import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  const [colleges, setColleges] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://college-discovery-platform-07ho.onrender.com/colleges")
      .then((res) => res.json())
      .then((data) => setColleges(data));
  }, []);

  const filteredColleges = colleges.filter((college) =>
    college.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">College Discovery Platform</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search college..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="card-grid">
        {filteredColleges.map((college) => (
          <div key={college.id} className="card">
            <h2>{college.name}</h2>

            <p>📍 {college.location}</p>
            <p>💰 Fees: ₹{college.fees}</p>
            <p>⭐ Rating: {college.rating}</p>

            <Link to={`/college/${college.id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;