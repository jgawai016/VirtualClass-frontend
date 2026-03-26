import CourseDetail from "../../../Database/CourseDetail";
import "../../../style/CourseCard.css";
import { useState } from "react";

const CourseCard = () => {

    const [categoryFilter, setCategoryFilter] = useState("All");
  const [levelFilter, setLevelFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCourses = CourseDetail.filter((course) => {

    const matchesCategory =
      categoryFilter === "All" || course.category === categoryFilter;

    const matchesLevel =
      levelFilter === "All" || course.level === levelFilter;

    const matchesSearch =
      course.courseName.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesLevel && matchesSearch;
  });

  return (
    <>
    <div className="filter-section">

        <input
          type="text"
          placeholder="Search course..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="IT">IT</option>
          <option value="Non-IT">Non-IT</option>
          <option value="Commerce">Commerce</option>
          <option value="Creative">Creative</option>
        </select>

        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
        >
          <option value="All">All Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

      </div>

    <div className="course-container">
        {filteredCourses.map((course) => (
         <div key={course.courseId} className="course-card">
          <div className="image-wrapper">
            <img
              src={course.image}
              alt={course.courseName}
              className="course-image"
            />
          </div>

          <div className="course-content">
            <h4>{course.courseName}</h4>
            <p className="description">
              {course.category} • {course.level}
            </p>
            <button className="view-btn">Learn more</button>
          </div>

        </div>
        ))}
      </div>
     </>
  );
};

export default CourseCard;