import { Link } from "react-router-dom";
import {projects} from '../data/projects'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import ProjectCard from '../components/projectcard'
export default function Projects() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        margin: "auto",
        marginTop:"1.5rem",
      }}>
    
    <div>
      <Link to="/" ><FontAwesomeIcon icon={faArrowLeft} size="2x"/></Link>
          {/* <h2> projects </h2> */}
             </div>
      
      <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr)",
            maxWidth: "80%",
            marginTop: "1rem",
        }}>

          {projects.map((proj) => (<ProjectCard key={proj.slug} project={proj}/>
        ))}
  
    </div>
    </div>
  );
}
