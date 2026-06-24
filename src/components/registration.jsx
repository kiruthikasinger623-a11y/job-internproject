import { useState } from "react";

function Registration() {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    college: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registration Successful!");
  };

  return (
    <div className="registration">
      <h2>Student Registration</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Student Name"
          required
          onChange={(e) =>
            setStudent({ ...student, name: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email"
          required
          onChange={(e) =>
            setStudent({ ...student, email: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="College Name"
          required
          onChange={(e) =>
            setStudent({ ...student, college: e.target.value })
          }
        />

        <button type="submit">
          Register
        </button>

      </form>
    </div>
  );
}

export default Registration;