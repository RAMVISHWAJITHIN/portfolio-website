import { useEffect } from "react";
import { Link } from "react-router-dom";
import { config } from "../config";
import "./MyCareer.css";

type Experience = (typeof config.experiences)[number];

const EDUCATION_POSITIONS = new Set([
  "B.Tech - Information Technology",
  "Intermediate",
  "SSC",
]);

const isEducationEntry = (position: string) => EDUCATION_POSITIONS.has(position);

const isPreJoiningTraining = (company: string, position: string) =>
  /accenture/i.test(company) ||
  /training program/i.test(company) ||
  /trainee/i.test(position);

const CareerCard = ({
  entry,
  index,
}: {
  entry: Experience;
  index: number;
}) => {
  const training = isPreJoiningTraining(entry.company, entry.position);

  return (
    <article className="mycareer-card">
      <div className="mycareer-card-number">
        {String(index + 1).padStart(2, "0")}
      </div>
      <div className="mycareer-card-info">
        <div className="mycareer-card-heading">
          <h3>{entry.position}</h3>
          <p className="mycareer-card-period">{entry.period.trim()}</p>
        </div>
        <p className="mycareer-card-company">{entry.company}</p>
        {training && (
          <p className="mycareer-card-badge">Pre-joining technical training</p>
        )}
        <p className="mycareer-card-location">{entry.location}</p>
        <p className="mycareer-card-description">{entry.description}</p>
        {entry.responsibilities.length > 0 && (
          <ul className="mycareer-card-responsibilities">
            {entry.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {entry.technologies.length > 0 && (
          <p className="mycareer-card-tech">{entry.technologies.join(" · ")}</p>
        )}
      </div>
    </article>
  );
};

const MyCareer = () => {
  const careerEntries = config.experiences.filter(
    (entry) => !isEducationEntry(entry.position)
  );
  const educationEntries = config.experiences.filter((entry) =>
    isEducationEntry(entry.position)
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="mycareer-page">
      <div className="mycareer-header">
        <Link to="/" className="back-button" data-cursor="disable">
          ← Back to Home
        </Link>
        <h1>
          My <span>Career</span>
        </h1>
        <p>Career, training, and education</p>
      </div>

      <section
        className="mycareer-section"
        aria-labelledby="mycareer-experience-heading"
      >
        <h2 id="mycareer-experience-heading">Experience</h2>
        <div className="mycareer-list">
          {careerEntries.map((entry, index) => (
            <CareerCard
              key={`${entry.position}-${entry.company}`}
              entry={entry}
              index={index}
            />
          ))}
        </div>
      </section>

      {educationEntries.length > 0 && (
        <section
          className="mycareer-section"
          aria-labelledby="mycareer-education-heading"
        >
          <h2 id="mycareer-education-heading">Education</h2>
          <div className="mycareer-list">
            {educationEntries.map((entry, index) => (
              <CareerCard
                key={`${entry.position}-${entry.company}`}
                entry={entry}
                index={index}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default MyCareer;
