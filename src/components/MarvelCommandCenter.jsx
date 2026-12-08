// import { useState } from "react";
// import {
//   FaShieldAlt,
//   FaBolt,
//   FaSpider,
//   FaEye,
//   FaCode,
//   FaArrowRight,
//   FaTimes,
//   FaMicrochip
// } from "react-icons/fa";

// import {
//   SiReact,
//   SiNodedotjs,
//   SiMongodb
// } from "react-icons/si";

// import "./MarvelCommandCenter.css";

// const characters = [
//   {
//     id: "ironman",
//     name: "IRON MAN",
//     identity: "TONY STARK",
//     title: "THE TECHNOLOGY ARCHITECT",
//     universe: "STARK INDUSTRIES",
//     color: "#ff6b35",
//     secondary: "#ffc857",
//     icon: <FaMicrochip />,
//     symbol: "MK",
//     description:
//       "Genius-level engineering, advanced technology and futuristic systems.",
//     abilities: [
//       "Technology",
//       "Innovation",
//       "Engineering",
//       "Leadership"
//     ],
//     quote: "Sometimes you gotta run before you can walk."
//   },
//   {
//     id: "spiderman",
//     name: "SPIDER-MAN",
//     identity: "PETER PARKER",
//     title: "THE FRIENDLY NEIGHBORHOOD DEVELOPER",
//     universe: "WEB OF INNOVATION",
//     color: "#ef4444",
//     secondary: "#60a5fa",
//     icon: <FaSpider />,
//     symbol: "SP",
//     description:
//       "Agility, adaptability and the ability to solve unexpected challenges.",
//     abilities: [
//       "JavaScript",
//       "React",
//       "Problem Solving",
//       "Adaptability"
//     ],
//     quote: "With great power comes great responsibility."
//   },
//   {
//     id: "doctorstrange",
//     name: "DOCTOR STRANGE",
//     identity: "STEPHEN STRANGE",
//     title: "THE ARCHITECT OF DIGITAL WORLDS",
//     universe: "MULTIVERSE SYSTEMS",
//     color: "#a78bfa",
//     secondary: "#fbbf24",
//     icon: <FaEye />,
//     symbol: "DS",
//     description:
//       "Complex systems, interconnected applications and creative thinking.",
//     abilities: [
//       "System Design",
//       "Architecture",
//       "Full Stack",
//       "Logic"
//     ],
//     quote: "We're in the endgame now."
//   },
//   {
//     id: "blackpanther",
//     name: "BLACK PANTHER",
//     identity: "T'CHALLA",
//     title: "THE PROTECTOR OF WAKANDA",
//     universe: "WAKANDAN TECHNOLOGY",
//     color: "#c084fc",
//     secondary: "#22d3ee",
//     icon: <FaShieldAlt />,
//     symbol: "BP",
//     description:
//       "Precision, discipline, resilience and powerful technology.",
//     abilities: [
//       "MongoDB",
//       "Node.js",
//       "Security",
//       "Backend"
//     ],
//     quote: "Wakanda forever."
//   },
//   {
//     id: "captainamerica",
//     name: "CAPTAIN AMERICA",
//     identity: "STEVE ROGERS",
//     title: "THE SYMBOL OF LEADERSHIP",
//     universe: "AVENGERS INITIATIVE",
//     color: "#38bdf8",
//     secondary: "#f87171",
//     icon: <FaShieldAlt />,
//     symbol: "CA",
//     description:
//       "Consistency, teamwork, responsibility and determination.",
//     abilities: [
//       "Teamwork",
//       "Discipline",
//       "Consistency",
//       "Communication"
//     ],
//     quote: "I can do this all day."
//   }
// ];

// const technologies = [
//   {
//     name: "React",
//     icon: <SiReact />,
//     description: "Interactive frontend development"
//   },
//   {
//     name: "Node.js",
//     icon: <SiNodedotjs />,
//     description: "Backend application development"
//   },
//   {
//     name: "MongoDB",
//     icon: <SiMongodb />,
//     description: "Database management"
//   },
//   {
//     name: "JavaScript",
//     icon: <FaCode />,
//     description: "Application logic"
//   }
// ];

// export default function MarvelCommandCenter() {
//   const [selectedCharacter, setSelectedCharacter] = useState(null);

//   const [activeTab, setActiveTab] = useState("heroes");

//   const selectedHero = characters.find(
//     (character) => character.id === selectedCharacter
//   );

//   function closeCharacter() {
//     setSelectedCharacter(null);
//   }

//   return (
//     <section
//       className="marvel-command-section"
//       id="command-center"
//     >
//       <div className="marvel-background-grid" />
//       <div className="marvel-energy marvel-energy-one" />
//       <div className="marvel-energy marvel-energy-two" />

//       <div className="marvel-container">

//         {/* HEADER */}

//         <div className="marvel-header">

//           <div className="marvel-status">
//             <span className="marvel-status-dot" />
//             MULTIVERSE SYSTEM ONLINE
//           </div>

//           <div className="marvel-heading">
//             <span>THE DIGITAL</span>
//             <h2>
//               COMMAND <strong>CENTER</strong>
//             </h2>
//           </div>

//           <p>
//             Explore the heroes behind this futuristic
//             developer experience.
//           </p>

//           <div className="marvel-header-line">
//             <span />
//           </div>

//         </div>


//         {/* SYSTEM NAVIGATION */}

//         <div className="marvel-tabs">

//           <button
//             className={activeTab === "heroes" ? "active" : ""}
//             onClick={() => setActiveTab("heroes")}
//           >
//             <FaShieldAlt />
//             HERO PROFILES
//           </button>

//           <button
//             className={activeTab === "technology" ? "active" : ""}
//             onClick={() => setActiveTab("technology")}
//           >
//             <FaMicrochip />
//             TECHNOLOGY CORE
//           </button>

//         </div>


//         {/* HERO SECTION */}

//         {activeTab === "heroes" && (
//           <div className="marvel-heroes-grid">

//             {characters.map((character, index) => (
//               <article
//                 key={character.id}
//                 className={`marvel-hero-card marvel-${character.id}`}
//                 style={{
//                   "--hero-color": character.color,
//                   "--hero-secondary": character.secondary
//                 }}
//                 onClick={() =>
//                   setSelectedCharacter(character.id)
//                 }
//               >

//                 <div className="marvel-card-top">

//                   <span>
//                     AVENGER / 0{index + 1}
//                   </span>

//                   <span className="marvel-card-icon">
//                     {character.icon}
//                   </span>

//                 </div>

//                 <div className="marvel-character-symbol">
//                   <div className="marvel-symbol-ring">
//                     {character.symbol}
//                   </div>
//                 </div>

//                 <div className="marvel-card-content">

//                   <span className="marvel-identity">
//                     {character.identity}
//                   </span>

//                   <h3>{character.name}</h3>

//                   <p>{character.title}</p>

//                   <div className="marvel-card-footer">

//                     <span>
//                       {character.universe}
//                     </span>

//                     <FaArrowRight />

//                   </div>

//                 </div>

//                 <div className="marvel-card-glow" />

//               </article>
//             ))}

//           </div>
//         )}


//         {/* TECHNOLOGY SECTION */}

//         {activeTab === "technology" && (
//           <div className="marvel-tech-grid">

//             {technologies.map((technology, index) => (
//               <div
//                 className="marvel-tech-card"
//                 key={technology.name}
//               >

//                 <div className="marvel-tech-number">
//                   0{index + 1}
//                 </div>

//                 <div className="marvel-tech-icon">
//                   {technology.icon}
//                 </div>

//                 <h3>{technology.name}</h3>

//                 <p>{technology.description}</p>

//                 <div className="marvel-tech-status">
//                   <span />
//                   CORE SYSTEM ACTIVE
//                 </div>

//               </div>
//             ))}

//           </div>
//         )}


//         {/* FOOTER */}

//         <div className="marvel-footer">

//           <div>
//             <span className="marvel-footer-label">
//               SYSTEM OWNER
//             </span>

//             <strong>DHEERAJ GOLLA</strong>
//           </div>

//           <div>
//             <span className="marvel-footer-label">
//               PRIMARY MISSION
//             </span>

//             <strong>BUILD • INNOVATE • DEPLOY</strong>
//           </div>

//           <div className="marvel-footer-status">
//             <FaBolt />
//             ALL SYSTEMS OPERATIONAL
//           </div>

//         </div>

//       </div>


//       {/* CHARACTER DETAIL MODAL */}

//       {selectedHero && (
//         <div
//           className="marvel-modal-backdrop"
//           onClick={closeCharacter}
//         >

//           <div
//             className="marvel-modal"
//             style={{
//               "--hero-color": selectedHero.color,
//               "--hero-secondary": selectedHero.secondary
//             }}
//             onClick={(event) => event.stopPropagation()}
//           >

//             <button
//               className="marvel-modal-close"
//               onClick={closeCharacter}
//               aria-label="Close character details"
//             >
//               <FaTimes />
//             </button>

//             <div className="marvel-modal-symbol">
//               {selectedHero.symbol}
//             </div>

//             <span className="marvel-modal-identity">
//               {selectedHero.identity}
//             </span>

//             <h2>{selectedHero.name}</h2>

//             <h3>{selectedHero.title}</h3>

//             <p className="marvel-modal-description">
//               {selectedHero.description}
//             </p>

//             <div className="marvel-ability-heading">
//               CAPABILITIES
//             </div>

//             <div className="marvel-abilities">

//               {selectedHero.abilities.map((ability) => (
//                 <span key={ability}>
//                   {ability}
//                 </span>
//               ))}

//             </div>

//             <blockquote>
//               "{selectedHero.quote}"
//             </blockquote>

//             <button
//               className="marvel-modal-button"
//               onClick={closeCharacter}
//             >
//               RETURN TO COMMAND CENTER
//               <FaArrowRight />
//             </button>

//           </div>

//         </div>
//       )}

//     </section>
//   );
// }







import React, { useState } from "react";
import "./MarvelCommandCenter.css";

const heroes = [
  {
    id: 1,
    name: "IRON MAN",
    realName: "Tony Stark",
    symbol: "⚡",
    color: "#ff5c35",
    role: "Genius • Billionaire • Inventor",
    power: "Advanced technology and engineering",
    description:
      "A genius inventor who protects the world using his advanced armor systems, artificial intelligence, and engineering brilliance.",
    abilities: ["Powered Armor", "Arc Reactor", "Flight System", "Advanced AI"],
    quote: "Sometimes you gotta run before you can walk.",
  },
  {
    id: 2,
    name: "SPIDER-MAN",
    realName: "Peter Parker",
    symbol: "🕷️",
    color: "#ef4444",
    role: "Friendly Neighborhood Hero",
    power: "Enhanced abilities and spider-sense",
    description:
      "A young superhero with incredible agility, strength, and spider-sense who believes that great power comes with great responsibility.",
    abilities: ["Spider-Sense", "Web Shooting", "Wall Crawling", "Super Strength"],
    quote: "With great power comes great responsibility.",
  },
  {
    id: 3,
    name: "DOCTOR STRANGE",
    realName: "Stephen Strange",
    symbol: "🔮",
    color: "#a78bfa",
    role: "Master of the Mystic Arts",
    power: "Mystical energy and dimensional travel",
    description:
      "A former surgeon who became the Sorcerer Supreme and protects reality from magical and interdimensional threats.",
    abilities: ["Time Manipulation", "Portals", "Mystic Shields", "Astral Projection"],
    quote: "We never lose our demons. We only learn to live above them.",
  },
  {
    id: 4,
    name: "BLACK PANTHER",
    realName: "T'Challa",
    symbol: "🐾",
    color: "#38bdf8",
    role: "King of Wakanda",
    power: "Vibranium technology and enhanced abilities",
    description:
      "The protector of Wakanda, combining advanced technology, leadership, intelligence, and extraordinary combat skills.",
    abilities: ["Vibranium Suit", "Enhanced Senses", "Combat Mastery", "Wakandan Technology"],
    quote: "Wakanda forever!",
  },
  {
    id: 5,
    name: "CAPTAIN AMERICA",
    realName: "Steve Rogers",
    symbol: "🛡️",
    color: "#60a5fa",
    role: "The First Avenger",
    power: "Super-soldier abilities and leadership",
    description:
      "A symbol of courage and determination who leads through discipline, loyalty, and an unwavering commitment to protecting others.",
    abilities: ["Super Soldier Strength", "Vibranium Shield", "Combat Skills", "Leadership"],
    quote: "I can do this all day.",
  },
];

const technology = [
  {
    name: "REACT",
    category: "Frontend",
    description: "Builds the interactive user interface.",
    icon: "⚛️",
  },
  {
    name: "NODE.JS",
    category: "Backend",
    description: "Handles server-side application logic.",
    icon: "🟢",
  },
  {
    name: "EXPRESS",
    category: "Backend",
    description: "Creates APIs and manages server routes.",
    icon: "🚀",
  },
  {
    name: "MONGODB",
    category: "Database",
    description: "Stores application data in a flexible database.",
    icon: "🍃",
  },
  {
    name: "JAVASCRIPT",
    category: "Language",
    description: "Powers the application's interactive behavior.",
    icon: "🟨",
  },
  {
    name: "GITHUB",
    category: "Tools",
    description: "Manages source code and collaboration.",
    icon: "🐙",
  },
];

const MarvelCommandCenter = () => {
  const [selectedHero, setSelectedHero] = useState(null);
  const [activeTab, setActiveTab] = useState("heroes");

  return (
    <section className="marvel-center" id="command-center">
      <div className="marvel-grid-bg"></div>

      <div className="marvel-container">
        {/* HEADER */}
        <div className="marvel-header">
          <div className="marvel-status">
            <span className="status-dot"></span>
            SYSTEM ONLINE
          </div>

          <p className="marvel-eyebrow">STARK INDUSTRIES PRESENTS</p>

          <h2>
            MARVEL <span>COMMAND CENTER</span>
          </h2>

          <p className="marvel-subtitle">
            Explore the heroes, technology, and systems behind Earth's
            mightiest defenders.
          </p>
        </div>

        {/* SYSTEM INFORMATION */}
        <div className="marvel-system-info">
          <div>
            <span className="info-label">SYSTEM</span>
            <strong>AVENGERS INITIATIVE</strong>
          </div>

          <div>
            <span className="info-label">SECURITY</span>
            <strong className="security-active">ACTIVE</strong>
          </div>

          <div>
            <span className="info-label">ACCESS LEVEL</span>
            <strong>AUTHORIZED</strong>
          </div>

          <div>
            <span className="info-label">HERO DATABASE</span>
            <strong>{heroes.length} RECORDS</strong>
          </div>
        </div>

        {/* TABS */}
        <div className="marvel-tabs">
          <button
            className={activeTab === "heroes" ? "active" : ""}
            onClick={() => setActiveTab("heroes")}
          >
            <span>⚔️</span> HERO DATABASE
          </button>

          <button
            className={activeTab === "technology" ? "active" : ""}
            onClick={() => setActiveTab("technology")}
          >
            <span>⚙️</span> TECHNOLOGY CORE
          </button>
        </div>

        {/* HERO DATABASE */}
        {activeTab === "heroes" && (
          <div className="marvel-hero-grid">
            {heroes.map((hero) => (
              <article
                className="marvel-hero-card"
                key={hero.id}
                style={{ "--hero-color": hero.color }}
              >
                <div className="hero-card-top">
                  <span className="hero-id">
                    AGENT_0{hero.id}
                  </span>

                  <span className="hero-online">
                    <span></span> ACTIVE
                  </span>
                </div>

                <div className="hero-symbol">{hero.symbol}</div>

                <h3>{hero.name}</h3>

                <p className="hero-real-name">{hero.realName}</p>

                <div className="hero-divider"></div>

                <p className="hero-role">{hero.role}</p>

                <p className="hero-power">{hero.power}</p>

                <button
                  className="hero-details-btn"
                  onClick={() => setSelectedHero(hero)}
                >
                  ACCESS PROFILE <span>↗</span>
                </button>
              </article>
            ))}
          </div>
        )}

        {/* TECHNOLOGY CORE */}
        {activeTab === "technology" && (
          <div className="marvel-tech-section">
            <div className="tech-heading">
              <span>◈</span>
              <div>
                <h3>TECHNOLOGY CORE</h3>
                <p>Systems powering this digital command center.</p>
              </div>
            </div>

            <div className="marvel-tech-grid">
              {technology.map((tech, index) => (
                <div className="marvel-tech-card" key={tech.name}>
                  <span className="tech-icon">{tech.icon}</span>

                  <div className="tech-number">
                    MODULE_0{index + 1}
                  </div>

                  <h4>{tech.name}</h4>

                  <span className="tech-category">{tech.category}</span>

                  <p>{tech.description}</p>

                  <div className="tech-progress">
                    <span></span>
                  </div>

                  <small>MODULE OPERATIONAL</small>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FOOTER */}
        <div className="marvel-footer">
          <span>STARK INDUSTRIES © 2026</span>
          <span>POWERED BY INNOVATION</span>
          <span>END OF TRANSMISSION ▪</span>
        </div>
      </div>

      {/* HERO PROFILE MODAL */}
      {selectedHero && (
        <div
          className="marvel-modal-overlay"
          onClick={() => setSelectedHero(null)}
        >
          <div
            className="marvel-modal"
            style={{ "--hero-color": selectedHero.color }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="marvel-modal-close"
              onClick={() => setSelectedHero(null)}
              aria-label="Close hero profile"
            >
              ×
            </button>

            <div className="modal-status">
              <span></span> CLASSIFIED HERO PROFILE
            </div>

            <div className="modal-hero-symbol">
              {selectedHero.symbol}
            </div>

            <h2>{selectedHero.name}</h2>

            <p className="modal-real-name">
              {selectedHero.realName}
            </p>

            <p className="modal-description">
              {selectedHero.description}
            </p>

            <h4>ABILITIES & CAPABILITIES</h4>

            <div className="modal-abilities">
              {selectedHero.abilities.map((ability) => (
                <span key={ability}>{ability}</span>
              ))}
            </div>

            <div className="modal-quote">
              "{selectedHero.quote}"
            </div>

            <button
              className="modal-close-btn"
              onClick={() => setSelectedHero(null)}
            >
              CLOSE PROFILE
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default MarvelCommandCenter;