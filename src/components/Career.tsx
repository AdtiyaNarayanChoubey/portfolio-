import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Startup Operations & Customer Handling</h4>
                <h5>Live Startup</h5>
              </div>
              <h3>2025 - Present</h3>
            </div>
            <p>
              Managing day-to-day startup operations and ensuring smooth coordination of tasks and services. Contributing to lead handling, follow-ups, and customer conversions, resulting in ₹40,000 revenue generated within 3 months.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Analyst Intern</h4>
                <h5>IIT Kharagpur</h5>
              </div>
              <h3>Apr'25 - May'25</h3>
            </div>
            <p>
              Cleaned and preprocessed raw datasets to improve accuracy and visibility. Updated datasets to ensure consistency and reliability, identifying errors and missing values using Excel, Python, and data cleaning techniques.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science</h4>
                <h5>Lovely Professional University</h5>
              </div>
              <h3>2023 - Present</h3>
            </div>
            <p>
              Pursuing a Bachelor of Technology in Computer Science and Engineering. Maintaining a CGPA of 6.59 and actively participating in technical projects and development.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
