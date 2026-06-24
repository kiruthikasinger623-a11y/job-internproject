import { useState } from "react";
import Header from "./components/header";
import Footer from "./components/footer";
import Registration from "./components/registration";
import "./App.css";

function App() {
  const jobsData = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "TechNova",
      location: "Chennai",
      role: "Developer",
      salary: "₹6 LPA",
      description: "React developer with JavaScript knowledge."
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "Infosys",
      location: "Bangalore",
      role: "Developer",
      salary: "₹7 LPA",
      description: "Node.js and Express experience required."
    },
    {
      id: 3,
      title: "UI/UX Designer",
      company: "Zoho",
      location: "Coimbatore",
      role: "Designer",
      salary: "₹5.5 LPA",
      description: "Design user-friendly web interfaces."
    },
    {
      id: 4,
      title: "Data Analyst",
      company: "TCS",
      location: "Hyderabad",
      role: "Analyst",
      salary: "₹8 LPA",
      description: "SQL, Power BI, Excel skills."
    },
    {
      id: 5,
      title: "Software Engineer",
      company: "Wipro",
      location: "Delhi",
      role: "Engineer",
      salary: "₹7.5 LPA",
      description: "Java Full Stack Development."
    },
    {
      id: 6,
      title: "Cloud Engineer",
      company: "Accenture",
      location: "Chennai",
      role: "Engineer",
      salary: "₹10 LPA",
      description: "AWS and Azure knowledge."
    },
    {
      id: 7,
      title: "QA Tester",
      company: "Capgemini",
      location: "Delhi",
      role: "Tester",
      salary: "₹5 LPA",
      description: "Manual & Automation Testing."
    },
    {
      id: 8,
      title: "Cyber Security Analyst",
      company: "HCL",
      location: "Coimbatore",
      role: "Security",
      salary: "₹9 LPA",
      description: "Security monitoring and threat detection."
    },
    {
      id: 9,
      title: "DevOps Engineer",
      company: "Cognizant",
      location: "Hyderabad",
      role: "Engineer",
      salary: "₹11 LPA",
      description: "CI/CD and Docker expertise."
    },
    {
      id: 10,
      title: "Mobile App Developer",
      company: "Freshworks",
      location: "Madurai",
      role: "Developer",
      salary: "₹8 LPA",
      description: "Flutter or React Native experience."
    },
    {
      id: 11,
      title: "Machine Learning Engineer",
      company: "Amazon",
      location: "Bangalore",
      role: "AI",
      salary: "₹15 LPA",
      description: "Python, TensorFlow, AI Models."
    },
    {
      id: 12,
      title: "Business Analyst",
      company: "Deloitte",
      location: "Coimbatore",
      role: "Analyst",
      salary: "₹9 LPA",
      description: "Business process and requirement analysis."
    }
  ];

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [bookmarks, setBookmarks] = useState([]);

  const filteredJobs = jobsData.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) &&
      (city === "" || job.location === city)
  );

  const saveJob = (job) => {
    if (!bookmarks.find((item) => item.id === job.id)) {
      setBookmarks([...bookmarks, job]);
    }
  };

  return (
    <>
      <Header />

      <div className="container">

        <h2>Find Your Dream Job</h2>

        <div className="filters">
          <input
            type="text"
            placeholder="Search Job Role..."
            onChange={(e) => setSearch(e.target.value)}
          />

          <select onChange={(e) => setCity(e.target.value)}>
            <option value="">All Cities</option>
            <option>Chennai</option>
            <option>Bangalore</option>
            <option>Coimbatore</option>
            <option>Hyderabad</option>
            <option>Pune</option>
            <option>Mumbai</option>
            <option>Delhi</option>
            <option>Kolkata</option>
            <option>Ahmedabad</option>
            <option>Madurai</option>
            <option>Trichy</option>
          </select>
        </div>

        <div className="job-grid">
          {filteredJobs.map((job) => (
            <div className="job-card" key={job.id}>
              <h3>{job.title}</h3>
              <p><strong>Company:</strong> {job.company}</p>
              <p><strong>Location:</strong> {job.location}</p>
              <p><strong>Salary:</strong> {job.salary}</p>
              <p>{job.description}</p>

              <button onClick={() => saveJob(job)}>
                Save Job
              </button>
            </div>
          ))}
        </div>

        <div className="bookmark-section">
          <h2>Saved Jobs ({bookmarks.length})</h2>

          {bookmarks.map((job) => (
            <div key={job.id} className="saved-job">
              {job.title} - {job.location}
            </div>
          ))}
        </div>

        <Registration />

      </div>

      <Footer />
    </>
  );
}

export default App;