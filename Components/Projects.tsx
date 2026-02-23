import { ArrowUpRight, Clock } from "lucide-react";

const projectDate = "2005-05-14";
const formattedDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
  year: "numeric",
}).format(new Date(projectDate));

function Projects() {
  return (
    <section className="projects">
      <div className="section-inner">
        <div className="section-head">
          <div className="copy">
            <h2>Projects</h2>
            <p>Your latest work and community projects, all in one place</p>
          </div>
        </div>
        <div className="projects-grid">
          <article className="project-card group">
            <div className="preview">
              <img
                src="../Photos/Bullet.jpg"
                alt="Project IndraPrasth preview"
                loading="lazy"
                decoding="async"
              />
              <div className="badge">
                <span>Community</span>
              </div>
            </div>
            <div className="card-body">
              <div>
                <h3>Project IndraPrasth</h3>
                <div className="meta">
                  <Clock size={12} />
                  <time dateTime={projectDate}>{formattedDate}</time>
                  <span>By Het Patel</span>
                </div>
              </div>
              <div className="arrow" aria-hidden="true">
                <ArrowUpRight size={18} />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Projects;
