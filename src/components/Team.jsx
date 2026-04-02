import React from "react";


function Team() {
    const members = [
        { name: "Asa Mitaki", role: "Frontend Developer", img: "/asa.jpeg" },
        { name: "AKI", role: "Backend Developer", img: "/aki.jpeg" },
        { name: "Angel Devil", role: "UI/UX Designer", img: "/angel devil.jpeg" },
        { name: "Denji", role: "Project Manager", img: "/denji-1.jpeg" },
        { name: "Makima", role: "Fullstack Developer", img: "/makima1.jpeg" },
        { name: "Power", role: "Designer", img: "/Power.jpeg" },
    ];

    return (
        <div className="team-container">
        <p className="team-subtitle">CAINSAW MAN</p>
        <h2 className="team-title">Meet the Safety Special Division 4 team</h2>
        <p className="team-desc">
        This team, Fullstack Developer working in a dynamic and often chaotic team, 
        collaborating across frontend and backend roles. 
        </p>

        <div className="team-grid">
            {members.map((member, index) => (
            <div className="team-card" key={index}>
                <img src={member.img} alt={member.name} />

                <div className="team-info">
                <div>
                    <h5>{member.name}</h5>
                    <p>{member.role}</p>
                </div>
                <span className="icon">in</span>
                </div>

            </div>
            ))}
        </div>
        </div>
    );
    }

export default Team;