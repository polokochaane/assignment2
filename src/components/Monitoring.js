import React, { useEffect, useState } from "react";

export default function Monitoring({ token }) {
  const [reports, setReports] = useState([]);
  const [ratings, setRatings] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resReports = await fetch("http://localhost:5000/reports", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const reportsData = await resReports.json();
        setReports(Array.isArray(reportsData) ? reportsData : []);

        // Fetch ratings for all reports (example: report_id=1)
        const resRatings = await fetch("http://localhost:5000/ratings/1", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const ratingsData = await resRatings.json();
        setRatings(Array.isArray(ratingsData) ? ratingsData : []);
      } catch (err) {
        console.error(err);
        setReports([]);
        setRatings([]);
      }
    };
    fetchData();
  }, [token]);

  return (
    <div className="full-page">
      <h3>Monitoring Reports & Ratings</h3>
      <div className="report-cards">
        {reports.map((r) => (
          <div key={r.report_id} className="card mb-2 p-2">
            <h5>Topic: {r.topic_taught}</h5>
            <p>
              Date: {r.lecture_date} | Week: {r.week}
            </p>
            <p>Outcomes: {r.learning_outcomes}</p>
            <p>Students Present: {r.actual_students_present}</p>
          </div>
        ))}
      </div>

      <h4>Ratings</h4>
      <ul>
        {ratings.length === 0 ? (
          <li>No ratings found</li>
        ) : (
          ratings.map((ra) => (
            <li key={ra.rating_id}>
              {ra.rating} Stars - {ra.comments}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
