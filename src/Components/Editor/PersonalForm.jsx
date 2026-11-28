import React from "react";

const toTitleCase = (str) => {
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
};

export default function PersonalForm({ personal = {}, onChange }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    const formattedValue = name === "fullName" ? toTitleCase(value) : value;
    onChange(name, formattedValue);
  };

  return (
    <div className="card">
      <h3>Personal Information</h3>
      <div className="grid-2">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={personal.fullName || ""}
          onChange={handleChange}
        />
        <input
          type="text"
          name="role"
          placeholder="Professional Title (e.g., Software Engineer)"
          value={personal.role || ""}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={personal.email || ""}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={personal.phone || ""}
          onChange={handleChange}
        />
        <input
          type="text"
          name="location"
          placeholder="City, Country"
          value={personal.location || ""}
          onChange={handleChange}
        />
        <input
          type="text"
          name="github"
          placeholder="GitHub (e.g., github.com/username)"
          value={personal.github || ""}
          onChange={handleChange}
        />
        <input
          type="text"
          name="linkedin"
          placeholder="LinkedIn (e.g., linkedin.com/in/username)"
          value={personal.linkedin || ""}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}
