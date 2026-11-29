import React from "react";

const AtsTemplate = ({ data = {} }) => {
  const {
    name = "",
    email = "",
    phone = "",
    location = "",
    linkedin = "",
    github = "",
    summary = "",
    skills = "",
    experience = [],
    projects = [],
    education = [],
    achievements = [],
  } = data;

  // Convert string or array into a clean array
  const normalizeToArray = (value) => {
    if (Array.isArray(value)) {
      return value
        .map((item) => String(item).trim())
        .filter(Boolean);
    }

    if (typeof value === "string") {
      return value
        .split(/\n|•/)
        .map((item) => item.trim())
        .filter(Boolean);
    }

    return [];
  };

  // Convert skills string into array
  const skillsArray =
    typeof skills === "string"
      ? skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean)
      : Array.isArray(skills)
      ? skills
      : [];

  const experienceArray = Array.isArray(experience) ? experience : [];
  const projectsArray = Array.isArray(projects) ? projects : [];
  const educationArray = Array.isArray(education) ? education : [];
  const achievementsArray = normalizeToArray(achievements);

  return (
    <div
      className="box-border min-h-[297mm] w-[210mm] bg-white px-[18mm] py-[15mm] text-black"
      style={{
        fontFamily: "'Times New Roman', Times, serif",
      }}
    >
      {/* HEADER */}
      <header className="mb-4 border-b-2 border-black pb-3 text-center">
        <h1 className="mb-1 text-[26px] font-bold uppercase tracking-[0.06em]">
          {name || "YOUR NAME"}
        </h1>

        <div className="flex flex-wrap justify-center text-[10.5px]">
          {[email, phone, location, linkedin, github]
            .filter(Boolean)
            .map((item, index, array) => (
              <React.Fragment key={index}>
                <span>{item}</span>

                {index < array.length - 1 && (
                  <span className="mx-2">|</span>
                )}
              </React.Fragment>
            ))}
        </div>
      </header>

      {/* SUMMARY */}
      {summary && (
        <section className="mb-4">
          <SectionTitle title="Professional Summary" />

          <p className="text-[10.5px] leading-relaxed">
            {summary}
          </p>
        </section>
      )}

      {/* SKILLS */}
      {skillsArray.length > 0 && (
        <section className="mb-4">
          <SectionTitle title="Technical Skills" />

          <p className="text-[10.5px]">
            {skillsArray.join(" • ")}
          </p>
        </section>
      )}

      {/* EXPERIENCE */}
      {experienceArray.length > 0 && (
        <section className="mb-4">
          <SectionTitle title="Experience" />

          {experienceArray.map((exp, index) => {
            const descriptionArray = normalizeToArray(exp.description);

            return (
              <div key={index} className="mb-3">
                <div className="flex justify-between">
                  <div>
                    <h3 className="text-[11px] font-bold">
                      {exp.role}
                    </h3>

                    <p className="text-[10.5px] italic">
                      {exp.company}
                    </p>
                  </div>

                  <p className="text-[10px]">
                    {exp.duration}
                  </p>
                </div>

                {descriptionArray.length > 0 && (
                  <ul className="mt-1 list-disc pl-4 text-[10.5px]">
                    {descriptionArray.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* PROJECTS */}
      {projectsArray.length > 0 && (
        <section className="mb-4">
          <SectionTitle title="Projects" />

          {projectsArray.map((project, index) => {
            const descriptionArray = normalizeToArray(
              project.description
            );

            return (
              <div key={index} className="mb-3">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[11px] font-bold">
                    {project.name}
                  </h3>

                  {project.techStack && (
                    <span className="text-[9.5px] italic">
                      {project.techStack}
                    </span>
                  )}
                </div>

                {descriptionArray.length > 0 && (
                  <ul className="mt-1 list-disc pl-4 text-[10.5px]">
                    {descriptionArray.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}

                {project.github && (
                  <p className="mt-1 text-[9.5px]">
                    GitHub: {project.github}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* EDUCATION */}
      {educationArray.length > 0 && (
        <section className="mb-4">
          <SectionTitle title="Education" />

          {educationArray.map((edu, index) => (
            <div
              key={index}
              className="mb-2 flex justify-between gap-4"
            >
              <div>
                <h3 className="text-[11px] font-bold">
                  {edu.degree}
                  {edu.branch && ` - ${edu.branch}`}
                </h3>

                <p className="text-[10.5px]">
                  {edu.college}
                </p>
              </div>

              <div className="text-right text-[10px]">
                {edu.year && <p>{edu.year}</p>}

                {edu.cgpa && (
                  <p>CGPA: {edu.cgpa}</p>
                )}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* ACHIEVEMENTS */}
      {achievementsArray.length > 0 && (
        <section>
          <SectionTitle title="Achievements" />

          <ul className="list-disc pl-4 text-[10.5px]">
            {achievementsArray.map((achievement, index) => (
              <li key={index}>{achievement}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

const SectionTitle = ({ title }) => {
  return (
    <h2 className="mb-2 border-b border-black pb-[3px] text-[11px] font-bold uppercase tracking-[0.12em]">
      {title}
    </h2>
  );
};

export default AtsTemplate;