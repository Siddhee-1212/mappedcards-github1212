
import React from "react";
import "./Home.css";
import { Building2,Mail,Venus,Mars} from "lucide-react";
import { STUDENT_DATA} from "../configs/students.js";
import imgGirl from "./woman.png";
import imgBoy from "./worker.png";



function Home() {
return (
    <div>
        <h1>Students</h1>
        <div className="student-container">
            {STUDENT_DATA.map((student, idx) => {
                const {name, gender, email, city} = student;
                return (
                    <div className="student-card" key={idx}>
                        <h1 className="student-name">{name}</h1>
                        <p className="student-info"><Mail className="student-info-icon" /> {email}</p>
                        <p className="student-info"><Building2 className="student-info-icon" />{city}</p>
                    
                            <img src={gender === "female" ? imgGirl : imgBoy} className="student-img" alt={gender} />
                        
                    </div>
                );
            })}
        </div>
    </div>
    );
}

export default Home;
