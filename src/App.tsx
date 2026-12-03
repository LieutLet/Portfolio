import Nav from "./Components/Nav.tsx";

import headShot from "../public/Headshot.jpg";
import Github from "../imports/GitHub.png";
import Handshake from "../imports/Handshake.png";
import MiHubTicketPage from "../imports/MiHubTicketsPage.png";
import MiHubEditPage from "../imports/MiHubedit.png";
import PQDiagram from "../imports/PriorityQueueDiagram.png";
import SZ_SS from "../imports/SZScrnSht.png";
import LinkedIn from "../imports/LinkedIn.png";
import "./App.css";
import LangGrid from "./Components/LangGrid.tsx";
import ProjectCard from "./Components/ProjectCard.tsx";

function App() {
  const MIHUBIMGS = [
    { url: MiHubTicketPage, alt: "MiHub Main Quality Ticket Page" },
    { url: MiHubEditPage, alt: "MiHub edit ticket popup menu" },
  ];

  const PQ_IMGS = [
    { url: PQDiagram, alt: "Diagram for a Priority-Based CPU Scheduler" },
  ];

  const SZ_IMGS = [
    { url: SZ_SS, alt: "Screenshot of the Study-Zone Browser Extension" },
  ];

  const GH_URL: string = "https://github.com/LieutLet";
  const HANDSHAKE_URL: string =
    "https://app.joinhandshake.com/profiles/alextstockford";
  const LINKEDIN_URL: string = "https://www.linkedin.com/in/alextstockford/";

  const MIHUB_GH: string =
    "https://github.com/brendtaylor/CapstoneMillerProject";

  const PQ_GH: string = "https://github.com/LieutLet/priorityCPUScheduler";
  const SZ_GH: string = "https://github.com/LieutLet/Study-Zone";
  return (
    <>
      <header className="fixed top-0 z-3 w-[100%]">
        <Nav />
      </header>
      <div className="mt-[6rem] z-0">
        <section
          id="home"
          className="flex flex-col lg:flex-row flex-wrap lg:items-center"
        >
          <div className="pr-[1rem] lg:pr-[0rem] 2xl:pr-[15rem] flex flex-col">
            <div className="flex flex-row">
              <div className="w-1/32" />
              <div className="px-4 py-3 rounded-t-md max-w-80 bg-[#555] drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] text-xl sm:text-2xl md:text-3xl 2xl:text-4xl z-1">
                Hi I'm
              </div>
            </div>
            <div className="px-5 py-2 sm:mr-[4rem] md:mr-[0rem] rounded-r-md md:max-w-145 lg:max-w-150 xl:max-w-200 bg-[#d33100] drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] text-6xl sm:text-7xl md:text-8xl 2xl:text-9xl text-shadow-lg font-bold z-2">
              ALEX STOCKFORD
            </div>
            <div className="flex flex-row">
              <div className="w-1/32" />
              <div className="px-4 py-3 rounded-b-md max-w-80 bg-[#555] drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] text-xl sm:text-2xl md:text-3xl 2xl:text-4xl z-1">
                Aspiring Software Developer
              </div>
            </div>
          </div>
          <LangGrid />
        </section>

        <div className="bg-[#d33100] text-7xl xl:text-9xl font-bold text-shadow-lg text-center py-50 mt-20 drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
          ABOUT ME
        </div>

        <section id="aboutme">
          <div className="flex flex-col items-center lg:items-stretch lg:flex-row">
            <img
              src={headShot}
              alt="Head Shot"
              className="max-h-[370px] max-w-[256px] rounded-b-md md:ml-[2rem] lg:mt-0"
            />
            <div className="flex flex-col items-center ">
              <div className="flex flex-row lg:flex-col xl:grid gap-2 mb-15 mt-[1rem] lg:mt-0">
                <div className="col-span-1 col-start-1 ml-5 pt-8 lg:pt-25 pb-8 px-2 lg:max-w-[11rem] rounded-md lg:rounded-t-none text-shadow-md text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold bg-[#555]">
                  I'M
                </div>
                <p className="col-span-2 col-start-2 p-2 xl:pt-28 xl:pr-100 lg:text-xl">
                  a passionate Graduate from the University of Michigan with a
                  Bachelors of Science in Computer Science. I have 4+ years of
                  experience applying my skills throughout various school and
                  personal projects. I am currently looking for a full-time
                  position as a Software Developer, I am also open to other
                  positions in similar fields like Web Development and Game
                  Development.
                </p>
              </div>
              <div className="flex flex-row lg:self-start h-20 gap-4">
                <a
                  className="block h-20 w-20 shrink-0"
                  href={GH_URL}
                  referrerPolicy="no-referrer"
                >
                  <img
                    src={Github}
                    alt="GitHub"
                    className=" drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] object-contain hover:scale-110 duration-100 ease-in-out"
                  />
                </a>
                <a
                  className="block h-20 w-20 shrink-0"
                  href={HANDSHAKE_URL}
                  referrerPolicy="no-referrer"
                >
                  <img
                    src={Handshake}
                    alt="Handshake"
                    className=" drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] object-contain hover:scale-110 duration-100 ease-in-out"
                  />
                </a>
                <a
                  className="block h-20 w-20 shrink-0"
                  href={LINKEDIN_URL}
                  referrerPolicy="no-referrer"
                >
                  <img
                    src={LinkedIn}
                    alt="LinkedIn"
                    className=" drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] object-contain hover:scale-110 duration-100 ease-in-out"
                  />
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-row flex-wrap gap-10 justify-evenly p-10">
            <div className="text-center bg-[#555] rounded-md drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] hover:scale-105 duration-100 ease-in-out">
              <p className="text-5xl font-semibold bg-[#d33100] p-2 rounded-t-md text-shadow-lg drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
                LANGUAGES
              </p>
              <ul className="p-2 text-lg">
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
                <li>TypeScript</li>
                <li>C++</li>
                <li>Python</li>
                <li>Java</li>
                <li>SQL</li>
              </ul>
            </div>
            <div className="text-center bg-[#555] rounded-md drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] hover:scale-105 duration-100 ease-in-out">
              <p className="text-5xl font-semibold bg-[#d33100] p-2 rounded-t-md text-shadow-lg drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
                TECHNOLOGY
              </p>
              <div className="flex flex-col justify-evenly p-2 text-lg">
                <div>RESTful API</div>
                <div>React</div>
                <div>Node.js</div>
                <div>TailwindCSS</div>
                <div>Git</div>
                <div>GitHub</div>
              </div>
            </div>
            <div className="text-center bg-[#555] rounded-md drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] hover:scale-105 duration-100 ease-in-out">
              <p className="text-5xl font-semibold bg-[#d33100] p-2 rounded-t-md text-shadow-lg drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
                SOFT SKILLS
              </p>
              <ul className="p-2 text-lg">
                <li>Leadership</li>
                <li>Attention to Detail</li>
                <li>Problem-Solving</li>
                <li>Written and Verbal Communication</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="bg-[#d33100] text-7xl xl:text-9xl font-bold text-shadow-lg text-center py-50 mt-20 drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
          PORTFOLIO
        </div>

        <section id="portfolio">
          <div className="flex flex-col xl:mx-100 m-10">
            <ProjectCard
              picture={Object.values(MIHUBIMGS)[0]}
              title="Quality Ticket System for Miller Industries"
              description={
                <p>
                  Served as Product Owner for a RESTful API and relational
                  database supporting a quality ticket workflow, built with
                  Node.js and Microsoft SQL Server.
                </p>
              }
              GithubLink={MIHUB_GH}
            />

            <ProjectCard
              picture={Object.values(PQ_IMGS)[0]}
              title="CPU Scheduler"
              description={
                <p>
                  Implemented a priority-based CPU scheduler demonstration.
                  Written in C++. Utilized CMake in order to run the code in a
                  linux environment. Github for sharing code. Git for version
                  control. Visual Studio for my IDE.
                </p>
              }
              GithubLink={PQ_GH}
            />

            <ProjectCard
              picture={Object.values(SZ_IMGS)[0]}
              title="Study-Zone"
              description={
                <p>
                  An extension that helps you focus. The extension lets users
                  add allowed websites to a black list. When the extension is
                  enabled, unlisted websites remain accessible. Built with:
                  HTML, CSS, Typescript, React, and Tailwindcss
                </p>
              }
              GithubLink={SZ_GH}
            />
          </div>
        </section>
        {/* <div className="xl:mx-100">
        <ImageSlider images={MIHUBIMGS} />
      </div> */}
      </div>
    </>
  );
}

export default App;
