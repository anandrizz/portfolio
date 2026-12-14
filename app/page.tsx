import Navbar from "@/components/Navbar";
import GitHubActivity from "@/components/GitHubActivity";

export default function Home() {
  return (
    <div className="min-h-screen flex justify-center">
      <div className="flex w-full max-w-4xl">
        {/* Left dot-grid rail */}
        <div className="hidden md:block w-14 border-style bg-dot-grid" />

        {/* Center content column */}
        <div className="flex-1 w-full md:max-w-3xl flex flex-col">
          <Navbar />

          <div className="flex flex-col">
            <main className="px-4 md:px-8 pt-10 pb-4 flex flex-col gap-4 min-h-screen">
              {/* ==================== HERO SECTION ==================== */}
              <div className="flex flex-col sm:flex-row justify-start gap-6 md:gap-8 items-start md:items-start border-b border-style pb-6">
                <div className="rounded-full h-24 w-24 md:h-34 md:w-34 shrink-0 relative overflow-hidden">
                  <img
                    alt="Profile picture of Anand Jolly"
                    loading="lazy"
                    decoding="async"
                    className="object-cover absolute inset-0 w-full h-full"
                    src="/silver_surfer.jpg"
                  />
                </div>

                <div className="flex items-center justify-center h-full">
                  <div className="flex flex-col gap-2">
                    <h1 className="font-heading text-heading text-2xl md:text-4xl italic">
                      Anand Jolly
                    </h1>
                    <div className="font-body text-body text-sm md:text-md">
                      23 · Full-Stack Engineer · AI &amp; Web Developer
                    </div>
                    <div className="font-body text-foreground text-sm">
                      <a
                        href="https://drive.google.com/file/d/1vnlBVL4cbb8BIcDUGly4Lnm-XE5ew2Jo/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-8 w-30 button-border shadow-md rounded-sm flex flex-row justify-center items-center gap-2"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18"
                          height="18"
                          fill="currentColor"
                          viewBox="0 0 256 256"
                        >
                          <path d="M210.78,39.25l-130.25-23A16,16,0,0,0,62,29.23l-29.75,169a16,16,0,0,0,13,18.53l130.25,23h0a16,16,0,0,0,18.54-13l29.75-169A16,16,0,0,0,210.78,39.25ZM178.26,224h0L48,201,77.75,32,208,55ZM89.34,58.42a8,8,0,0,1,9.27-6.48l83,14.65a8,8,0,0,1-1.39,15.88,8.36,8.36,0,0,1-1.4-.12l-83-14.66A8,8,0,0,1,89.34,58.42ZM83.8,89.94a8,8,0,0,1,9.27-6.49l83,14.66A8,8,0,0,1,174.67,114a7.55,7.55,0,0,1-1.41-.13l-83-14.65A8,8,0,0,1,83.8,89.94Zm-5.55,31.51A8,8,0,0,1,87.52,115L129,122.29a8,8,0,0,1-1.38,15.88,8.27,8.27,0,0,1-1.4-.12l-41.5-7.33A8,8,0,0,1,78.25,121.45Z" />
                        </svg>
                        Resume / CV
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* ==================== TLDR SECTION ==================== */}
              <div
                id="tldr"
                className="scroll-mt-20 flex flex-col gap-2 justify-start pb-5.5 border-b border-style"
              >
                <h1 className="font-heading text-heading text-3xl pb-2">
                  tldr.
                </h1>
                <span className="text-body text-md">
                  I&apos;m a{" "}
                  <span className="text-heading">Full-Stack Engineer</span>{" "}
                  based in{" "}
                  <span className="text-heading">
                    Bareilly, Uttar Pradesh
                  </span>
                  , building{" "}
                  <span className="text-heading">AI-powered apps</span> and{" "}
                  <span className="text-heading">real-time web products</span>.
                </span>
                <span className="font-body text-body text-md">
                  I work across <span className="text-heading">Next.js</span>,{" "}
                  <span className="text-heading">React</span>,{" "}
                  <span className="text-heading">TypeScript</span>, and{" "}
                  <span className="text-heading">Python</span> — from monorepo
                  SaaS platforms and collaborative canvases to visual agent
                  workflows.
                </span>
              </div>

              {/* ==================== GITHUB ACTIVITIES ==================== */}
              <div className="flex flex-col gap-2 justify-start pb-5.5 border-b border-style">
                <h1 className="font-heading text-heading text-3xl pb-4">
                  GitHub Activities
                </h1>
                <GitHubActivity />
              </div>

              {/* ==================== EXPERIENCE SECTION ==================== */}
              <div className="flex flex-col gap-4 justify-start pb-5.5 border-b border-style">
                <h1 className="font-heading text-heading text-3xl pb-2">
                  Experience
                </h1>
                {[
                  {
                    company: "TalentXmind",
                    url: "https://www.talentxminds.com/jobs",
                    role: "Intern",
                    period: "Aug 2026 - Sept 2026",
                    duration: "2 months",
                    logo: "/talentxmind-logo.png",
                  },
                  {
                    company: "Definable AI",
                    url: "https://definable.ai/",
                    role: "Campus Ambassador (Part-time)",
                    period: "2 months",
                    duration: "",
                    logo: "/definable-logo.png",
                  },
                ].map((exp) => (
                  <div
                    key={exp.company}
                    className="flex flex-col sm:flex-row gap-4 justify-between sm:items-start sm:justify-between"
                  >
                    <div className="p-2 pl-0 flex flex-row gap-4 items-center">
                      <div className="w-12 h-12 rounded-xl border flex items-center justify-center bg-muted/30 border-[#2d2b2b] overflow-hidden p-1.5">
                        <img
                          src={exp.logo}
                          alt={`${exp.company} Logo`}
                          width={40}
                          height={40}
                          className="object-contain w-full h-full"
                        />
                      </div>
                      <div className="flex flex-col">
                        <div className="text-heading hover:text-blue-500 flex flex-row items-center gap-1">
                          <a
                            href={exp.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {exp.company}
                          </a>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-move-up-right text-info"
                            aria-hidden="true"
                          >
                            <path d="M13 5H19V11" />
                            <path d="M19 5L5 19" />
                          </svg>
                        </div>
                        <div className="text-sm">{exp.role}</div>
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <div className="text-sm">{exp.period}</div>
                      {exp.duration ? (
                        <div className="text-sm text-left md:text-right">
                          {exp.duration}
                        </div>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>

              {/* ==================== PROOF OF WORK (PROJECTS) ==================== */}
              <div
                id="projects"
                className="scroll-mt-20 flex flex-col gap-2 justify-start pb-5.5 border-b border-style"
              >
                <h1 className="font-heading text-heading text-3xl pb-4">
                  Proof of Work
                </h1>
                <div className="py-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                    {[
                      {
                        title: "SketchDraw",
                        stack: "Next.js · Express · WebSockets · Turborepo",
                        cover: "/sketchdraw-cover.png",
                        repoUrl: "https://github.com/anandrizz/sketchdraw",
                        liveUrl: "",
                        building: false,
                      },
                      {
                        title: "Echo Customer Support",
                        stack: "Next.js · Turborepo · shadcn/ui · TypeScript",
                        cover: "/echo-cover.jpg",
                        repoUrl:
                          "https://github.com/anandrizz/Echo-customer-support-using-monorepo",
                        liveUrl:
                          "https://echo-customer-support-using-monorep-five.vercel.app/",
                        building: false,
                      },
                      {
                        title: "AI-Teamates",
                        stack: "Next.js · AI SDK · TypeScript · Drizzle",
                        cover: "/ai-teamates-cover.jpg",
                        repoUrl: "https://github.com/anandrizz/AI-teamates",
                        liveUrl: "",
                        building: true,
                      },
                      {
                        title: "AI Agent Builder",
                        stack: "Next.js · LangGraph · React Flow · Prisma",
                        cover: "/agent-builder-cover.png",
                        repoUrl:
                          "https://github.com/anandrizz/AI-agent-builder",
                        liveUrl: "",
                        building: false,
                      },
                    ].map((project) => (
                      <div
                        key={project.title}
                        className="bg-tile group w-full rounded-md p-2 border transition-all duration-300 hover:-translate-y-1 shadow-md"
                        style={{ borderColor: "var(--border-strong)" }}
                      >
                        <div className="w-full h-60 md:h-52 rounded-lg p-2 relative overflow-hidden">
                          <img
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            className="object-cover transition-transform duration-300 group-hover:scale-102 rounded-md absolute inset-0 w-full h-full"
                            src={project.cover}
                          />
                          <div
                            className="absolute inset-0 transition duration-300 rounded-md"
                            style={{ backgroundColor: "var(--hover-overlay)" }}
                          />
                        </div>
                        <div className="w-full rounded-lg flex flex-col gap-1">
                          <h1 className="text-heading text-md font-medium pt-2">
                            {project.title}
                          </h1>
                          <span className="text-info text-xs">
                            {project.stack}
                          </span>
                          <div className="flex flex-row gap-3 pt-5">
                            {project.liveUrl ? (
                              <a
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-16 h-7 border-2 rounded-2xl text-xs text-green-500 flex items-center justify-center transition shadow-md"
                                style={{ borderColor: "var(--border-strong)" }}
                                href={project.liveUrl}
                              >
                                <span className="dot-live" />
                                Visit
                              </a>
                            ) : project.building ? (
                              <span
                                className="px-3 h-7 border-2 rounded-2xl text-xs text-info flex items-center justify-center shadow-md"
                                style={{ borderColor: "var(--border-strong)" }}
                              >
                                In Building
                              </span>
                            ) : null}
                            <a
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-28 h-7 border-2 rounded-2xl text-xs text-info flex gap-2 items-center justify-center transition duration-300 hover:scale-105 shadow-md"
                              style={{ borderColor: "var(--border-strong)" }}
                              href={project.repoUrl}
                            >
                              GitHub Repo
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="12"
                                height="12"
                                fill="currentColor"
                                viewBox="0 0 256 256"
                              >
                                <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" />
                              </svg>
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ==================== SKILLS SECTION ==================== */}
              <div
                id="skills"
                className="scroll-mt-20 flex flex-col gap-2 justify-start pb-5.5 border-b border-style"
              >
                <h1 className="font-heading text-heading text-3xl pb-4">
                  Tech I Work With
                </h1>
                <div className="flex flex-wrap gap-3 items-center justify-between">
                  {[
                    {
                      name: "React",
                      path: "M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z",
                    },
                    {
                      name: "Next.js",
                      path: "M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z",
                    },
                    {
                      name: "Tailwind CSS",
                      path: "M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z",
                    },
                    {
                      name: "Redis",
                      path: "M22.976 14.374c-1.258.65-7.79 3.368-9.19 4.087-1.404.718-2.18.707-3.297.18-1.116-.534-8.046-3.322-9.277-3.916C.598 14.43.285 14.16.285 13.86v2.192c0 .317.272.604.93.922 1.23.595 8.16 3.383 9.277 3.915 1.116.53 1.894.54 3.296-.18 1.402-.717 7.93-3.437 9.19-4.087.638-.33.944-.597.944-.912v-2.19c0 .315-.307.583-.946.854zm0-4.38c-1.258.653-7.79 3.372-9.19 4.09-1.404.72-2.18.708-3.297.18-1.116-.532-8.046-3.32-9.277-3.914C.598 10.05.285 9.78.285 9.48v2.19c0 .317.272.605.93.924 1.23.593 8.16 3.38 9.277 3.913 1.116.532 1.894.54 3.296-.177 1.402-.72 7.93-3.438 9.19-4.09.638-.33.944-.595.944-.912V9.136c0 .318-.307.585-.946.858zm.064-4.782c-1.22-.64-8.17-3.41-9.29-3.94-1.12-.53-1.88-.52-3.26.2-1.38.71-8.07 3.55-9.29 4.21-1.22.65-1.2 1.12-.02 1.69 1.23.59 8.16 3.38 9.28 3.91 1.12.53 1.9.54 3.3-.18 1.4-.72 7.93-3.44 9.19-4.09 1.26-.65 1.31-1.16.09-1.8zM10.17 5.28l.67 1.12-1.91.16 1.24-1.28zm3.74 1.74l-1.95-.78 2.41-.25-.46 1.03zm-6.11.49L5.98 6.8l2.58-.3-.76 1.01zm5.77 1.95l-1.7-1.18 2.45-.12-.75 1.3zm3.67-2.61c-1.13 0-2.05-.36-2.05-.8s.92-.8 2.05-.8 2.05.36 2.05.8-.92.8-2.05.8z",
                    },
                    {
                      name: "Docker",
                      path: "M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.186m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.186.186 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H5.136a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.185.186v1.887c0 .102.084.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z",
                    },
                    {
                      name: "HTML",
                      path: "M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z",
                    },
                    {
                      name: "CSS",
                      path: "M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z",
                    },
                    {
                      name: "JavaScript",
                      path: "M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z",
                    },
                    {
                      name: "Python",
                      path: "M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z",
                    },
                    {
                      name: "Express.js",
                      path: "M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.09 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957 6.272 6.272 0 01-7.306-.933 6.575 6.575 0 01-1.64-3.858c0-.235-.08-.455-.134-.666A88.33 88.33 0 010 11.577zm1.127-.286h9.654c-.06-3.076-2.001-5.258-4.59-5.278-2.882-.04-4.944 2.094-5.071 5.264z",
                    },
                    {
                      name: "Flask",
                      path: "M11.617 22.875c-.363 0-.743-.035-1.147-.105-.403-.07-.777-.191-1.123-.363-.346-.17-.64-.415-.885-.73-.245-.317-.368-.72-.368-1.209 0-.313.063-.594.188-.84.127-.246.29-.446.494-.602a2.62 2.62 0 01.701-.374 4.1 4.1 0 01.797-.191 12.1 12.1 0 011.693-.105v-.547c0-.728-.143-1.258-.428-1.59-.286-.332-.75-.498-1.39-.498-.45 0-.897.074-1.339.222-.442.148-.882.37-1.32.667l-.713-1.298c.546-.375 1.132-.666 1.76-.872a6.453 6.453 0 012.012-.31c1.19 0 2.083.306 2.68.918.595.612.893 1.547.893 2.804v4.782h-1.62l-.17-.926h-.063a4.33 4.33 0 01-1.23 1.076c-.472.27-.988.404-1.548.404zm.455-1.456c.425 0 .825-.113 1.199-.339.374-.226.737-.562 1.09-1.01v-1.27c-.957.09-1.667.256-2.129.498-.463.242-.694.602-.694 1.079 0 .394.122.677.367.85.245.174.544.26.897.26zM19.812 22.713c-.86 0-1.631-.154-2.313-.463a5.197 5.197 0 01-1.714-1.239l.964-1.227c.446.404.922.735 1.429.992.507.257 1.064.386 1.671.386.688 0 1.211-.146 1.569-.438.358-.293.537-.677.537-1.153 0-.297-.08-.548-.241-.753a1.946 1.946 0 00-.627-.527 7.11 7.11 0 00-.858-.39l-.976-.365c-.442-.166-.865-.37-1.268-.612a3.314 3.314 0 01-.965-.922c-.257-.37-.386-.832-.386-1.387 0-.77.295-1.418.885-1.944.59-.527 1.404-.79 2.441-.79.71 0 1.375.134 1.995.402.62.268 1.137.602 1.55 1.003l-.926 1.192a4.696 4.696 0 00-1.213-.771 3.437 3.437 0 00-1.406-.28c-.645 0-1.124.138-1.437.413-.313.275-.47.624-.47 1.048 0 .288.074.525.222.712.148.187.342.345.581.474.24.129.507.246.803.35l.99.354c.462.167.901.367 1.317.602.416.235.756.555 1.02.961.264.406.396.924.396 1.554 0 .485-.097.934-.29 1.347a3.222 3.222 0 01-.858 1.084 4.1 4.1 0 01-1.372.724 5.56 5.56 0 01-1.763.262zM4.756 1.287C2.99 1.353 1.46 2.382.773 4.006c-.69 1.63-.363 3.495.845 4.812.694.757 1.608 1.271 2.617 1.473.178.035.347-.08.382-.258a.328.328 0 00-.258-.382c-.875-.175-1.668-.622-2.27-1.28-1.048-1.143-1.331-2.76-.733-4.173.606-1.432 1.984-2.341 3.553-2.398 1.096-.04 2.138.368 2.936 1.148a3.91 3.91 0 011.158 2.874c-.014.633-.043 1.265-.043 1.897 0 2.094.265 4.179.79 6.208a.328.328 0 00.635-.164 23.81 23.81 0 01-.77-6.044c0-.623.028-1.246.042-1.87a4.566 4.566 0 00-1.352-3.357 4.55 4.55 0 00-3.363-1.291z",
                    },
                  ].map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 border rounded-xl text-xs transition-transform duration-200 hover:scale-105 cursor-pointer shadow-md hover:shadow-lg"
                      style={{ borderColor: "var(--border-strong)" }}
                    >
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        role="img"
                        viewBox="0 0 24 24"
                        className="w-4 h-4"
                        height="1em"
                        width="1em"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path d={skill.path} />
                      </svg>
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ==================== CONNECT SECTION ==================== */}
              <div
                id="connect"
                className="scroll-mt-20 flex flex-col gap-2 justify-start pb-5.5 border-b border-style"
              >
                <h1 className="font-heading text-heading text-3xl pb-2">
                  Connect with Me
                </h1>
                <div className="flex flex-row gap-4">
                  {/* GitHub */}
                  <div className="relative group w-fit">
                    <div className="h-7 w-7 flex items-center justify-start">
                      <a
                        href="https://github.com/anandrizz"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span
                          className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-xs px-2 py-1 rounded-md bg-background text-info opacity-0 group-hover:opacity-100 transition duration-200 pointer-events-none whitespace-nowrap"
                          style={{ border: "1px solid var(--border-strong)" }}
                        >
                          GitHub
                        </span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="22"
                          height="22"
                          fill="currentColor"
                          viewBox="0 0 256 256"
                          className="text-info"
                        >
                          <path d="M208.31,75.68A59.78,59.78,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58.14,58.14,0,0,0,208.31,75.68ZM200,112a40,40,0,0,1-40,40H112a40,40,0,0,1-40-40v-8a41.74,41.74,0,0,1,6.9-22.48A8,8,0,0,0,80,73.83a43.81,43.81,0,0,1,.79-33.58,43.88,43.88,0,0,1,32.32,20.06A8,8,0,0,0,119.82,64h32.35a8,8,0,0,0,6.74-3.69,43.87,43.87,0,0,1,32.32-20.06A43.81,43.81,0,0,1,192,73.83a8.09,8.09,0,0,0,1,7.65A41.72,41.72,0,0,1,200,104Z" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <div className="relative group w-fit">
                    <div className="h-7 w-7 flex items-center justify-start">
                      <a
                        href="https://www.linkedin.com/in/anand-jolly-231339263/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span
                          className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-xs px-2 py-1 rounded-md bg-background text-info opacity-0 group-hover:opacity-100 transition duration-200 pointer-events-none whitespace-nowrap"
                          style={{ border: "1px solid var(--border-strong)" }}
                        >
                          LinkedIn
                        </span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="22"
                          height="22"
                          fill="currentColor"
                          viewBox="0 0 256 256"
                          className="text-info"
                        >
                          <path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24Zm0,192H40V40H216V216ZM96,112v64a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0Zm88,28v36a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140ZM100,84A12,12,0,1,1,88,72,12,12,0,0,1,100,84Z" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  {/* Twitter / X */}
                  <div className="relative group w-fit">
                    <div className="h-7 w-7 flex items-center justify-start">
                      <a
                        href="https://x.com/ananddtwt"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span
                          className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-xs px-2 py-1 rounded-md bg-background text-info opacity-0 group-hover:opacity-100 transition duration-200 pointer-events-none whitespace-nowrap"
                          style={{ border: "1px solid var(--border-strong)" }}
                        >
                          Twitter
                        </span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="22"
                          height="22"
                          fill="currentColor"
                          viewBox="0 0 256 256"
                          className="text-info"
                        >
                          <path d="M214.75,211.71l-62.6-98.38,61.77-67.95a8,8,0,0,0-11.84-10.76L143.24,99.34,102.75,35.71A8,8,0,0,0,96,32H48a8,8,0,0,0-6.75,12.3l62.6,98.37-61.77,68a8,8,0,1,0,11.84,10.76l58.84-64.72,40.49,63.63A8,8,0,0,0,160,224h48a8,8,0,0,0,6.75-12.29ZM164.39,208,62.57,48h29L193.43,208Z" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  {/* Mail */}
                  <div className="relative group w-fit">
                    <div className="h-7 w-7 flex items-center justify-start">
                      <a
                        href="mailto:anandj45678@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span
                          className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-xs px-2 py-1 rounded-md bg-background text-info opacity-0 group-hover:opacity-100 transition duration-200 pointer-events-none whitespace-nowrap"
                          style={{ border: "1px solid var(--border-strong)" }}
                        >
                          Mail
                        </span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="22"
                          height="22"
                          fill="currentColor"
                          viewBox="0 0 256 256"
                          className="text-info"
                        >
                          <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Zm-96,85.15L52.57,64H203.43ZM98.71,128,40,181.81V74.19Zm11.84,10.85,12,11.05a8,8,0,0,0,10.82,0l12-11.05,58,53.15H52.57ZM157.29,128,216,74.18V181.82Z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* ==================== FOOTER ==================== */}
              <div className="flex flex-row justify-between">
                <span className="text-sm text-info">
                  © 2026 Anand Jolly. All rights reserved.
                </span>
                <span className="text-info text-sm">
                  {/* TODO: Optional right-side footer text (e.g. Visitors counter) */}
                </span>
              </div>
            </main>
          </div>
        </div>

        {/* Right dot-grid rail */}
        <div className="hidden md:block w-14 border-style bg-dot-grid" />
      </div>
    </div>
  );
}
