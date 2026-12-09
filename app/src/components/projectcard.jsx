import { Link } from "react-router-dom";
export default function ProjectCard({project}) {
return(
<div className="boxcard">
        <Link to={`/projects/${project.slug}`}>
            <b>{project.title}</b></Link>
        <p>{project.desc}</p>
        <div className="flex gap-2 my-3">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
        </div>
);
}