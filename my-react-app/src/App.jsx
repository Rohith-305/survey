import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    role: "",
    recommend: "",
    feedback: "",
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Survey Submitted:", formData);
    alert("Survey submitted successfully!");
  };

  return (
    <div style={styles.container}>
      <h1>Survey Form</h1>
      <p>Please fill out this survey</p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label>
          Name
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
          />
        </label>

        <label>
          Age
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
          />
        </label>

        <label>
          Which option best describes you?
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="">Select role</option>
            <option value="student">Student</option>
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
          </select>
        </label>

        <fieldset>
          <legend>Would you recommend us?</legend>
          <label>
            <input
              type="radio"
              name="recommend"
              value="yes"
              checked={formData.recommend === "yes"}
              onChange={handleChange}
            />
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="recommend"
              value="no"
              checked={formData.recommend === "no"}
              onChange={handleChange}
            />
            No
          </label>
        </fieldset>

        <label>
          Feedback
          <textarea
            name="feedback"
            rows="4"
            value={formData.feedback}
            onChange={handleChange}
          />
        </label>

        <label style={styles.checkbox}>
          <input
            type="checkbox"
            name="terms"
            checked={formData.terms}
            onChange={handleChange}
          />
          I accept the terms and conditions
        </label>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    fontFamily: "Arial, sans-serif",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  checkbox: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
};

export default App;
