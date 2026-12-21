import { Link, useParams } from "react-router-dom";
import {projects} from '../data/projects'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

export default function ProjectPage() {
    const { slug } = useParams();
    const project = projects.find((p) => p.slug === slug);
     if (!project) {
    return (
      <div>
        <p>Project not found.</p>
        <Link to="/projects">Back to projects</Link>
      </div>
    );
  }
    return (<div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        margin: "auto",
        marginTop:"1.5rem",
      }}>
        <Link to="/projects" >
          <FontAwesomeIcon icon={faArrowLeft} size="2x"/>
        </Link>

    <div style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        margin: "20px",
        padding:"20px",
        maxWidth:"50%",
      }}>
      <div>
        <h3>{project.title}</h3>
        <a className="highlight cursor-text" href={project.link}>{project.link}</a>
        <br></br>
        <br></br>
        <div className="flex gap-2 my-3">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      
      <p>{project.role}</p>
     <p>{project.desc}</p>
     
     <p>{project.detail}</p>
     </div>
    </div>
    </div>
    );
}