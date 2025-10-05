import React, { useState } from "react";

export default function Ratings({ token }) {
  const [form, setForm] = useState({
    student_id: "",
    lecturer_id: "",
    course_id: "",
    report_id: "",
    rating: "",
    comments: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await fetch("http://localhost:5000/ratings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || "Submission failed");
        return;
      }

      setMessage("Rating submitted successfully!");
      setForm({
        student_id: "",
        lecturer_id: "",
        course_id: "",
        report_id: "",
        rating: "",
        comments: "",
      });
    } catch (err) {
      setMessage("Server error. Try again.");
    }
  };

  return (
    <div className="full-page">
      <h3>Submit Rating</h3>
      {message && <p className="info">{message}</p>}
      <form onSubmit={handleSubmit} className="full-form">
        <input
          name="student_id"
          placeholder="Student ID"
          value={form.student_id}
          onChange={handleChange}
          required
        />
        <input
          name="lecturer_id"
          placeholder="Lecturer ID"
          value={form.lecturer_id}
          onChange={handleChange}
          required
        />
        <input
          name="course_id"
          placeholder="Course ID"
          value={form.course_id}
          onChange={handleChange}
          required
        />
        <input
          name="report_id"
          placeholder="Report ID"
          value={form.report_id}
          onChange={handleChange}
          required
        />
        <select
          name="rating"
          value={form.rating}
          onChange={handleChange}
          required
        >
          <option value="">Select Rating</option>
          <option value="1">1 - Poor</option>
          <option value="2">2 - Fair</option>
          <option value="3">3 - Good</option>
          <option value="4">4 - Very Good</option>
          <option value="5">5 - Excellent</option>
        </select>
        <textarea
          name="comments"
          placeholder="Feedback"
          value={form.comments}
          onChange={handleChange}
        />
        <button className="btn btn-info">Submit</button>
      </form>
    </div>
  );
}
