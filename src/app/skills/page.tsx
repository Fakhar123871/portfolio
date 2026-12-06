import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skills — Fakhar Razzaq | Full Stack Engineer",
};

export default function Page() {
  const wheelSkills: { name: string; cat: string; dot: string }[] = [
    { name: "HTML5", cat: "fe", dot: "#e34f26" },
    { name: "CSS3", cat: "fe", dot: "#1572b6" },
    { name: "JavaScript", cat: "fe", dot: "#f7df1e" },
    { name: "React", cat: "fe", dot: "#61dafb" },
    { name: "Tailwind CSS", cat: "fe", dot: "#38bdf8" },
    { name: "TypeScript", cat: "fe", dot: "#3178c6" },
    { name: "Next.js", cat: "fe", dot: "#94a3b8" },
    { name: "Node.js", cat: "be", dot: "#3c873a" },
    { name: "Express.js", cat: "be", dot: "#94a3b8" },
    { name: "Laravel", cat: "be", dot: "#ff2d20" },
    { name: "PHP", cat: "be", dot: "#777bb4" },
    { name: "REST APIs", cat: "be", dot: "#2dd4bf" },
    { name: "JWT Auth", cat: "be", dot: "#f59e0b" },
    { name: "MongoDB", cat: "db", dot: "#47a248" },
    { name: "MySQL", cat: "db", dot: "#00758f" },
    { name: "PostgreSQL", cat: "ai", dot: "#4169e1" },
    { name: "Data Structures", cat: "cs", dot: "#2dd4bf" },
    { name: "Algorithms", cat: "cs", dot: "#60a5fa" },
    { name: "OOP", cat: "cs", dot: "#f59e0b" },
    { name: "DBMS", cat: "cs", dot: "#38bdf8" },
    { name: "Git", cat: "tools", dot: "#f05032" },
    { name: "GitHub", cat: "tools", dot: "#94a3b8" },
    { name: "VS Code", cat: "tools", dot: "#3b82f6" },
    { name: "Postman", cat: "tools", dot: "#ff6c37" },
    { name: "Figma", cat: "tools", dot: "#a259ff" },
    { name: "Vite", cat: "tools", dot: "#646cff" },
    { name: "Problem Solving", cat: "addl", dot: "#fbbf24" },
    { name: "SDLC", cat: "addl", dot: "#2dd4bf" },
    { name: "Debugging", cat: "addl", dot: "#ef4444" },
    { name: "API Integration", cat: "addl", dot: "#38bdf8" },
    { name: "Responsive UI", cat: "addl", dot: "#60a5fa" },
    { name: "Python", cat: "ai", dot: "#3776ab" },
    { name: "FastAPI", cat: "ai", dot: "#009688" },
    { name: "Pydantic", cat: "ai", dot: "#e92063" },
    { name: "SQLAlchemy", cat: "ai", dot: "#b45309" },
    { name: "OpenAI / Gemini", cat: "ai", dot: "#10a37f" },
    { name: "HTTPX", cat: "ai", dot: "#0ea5e9" },
    { name: "Embeddings", cat: "ai", dot: "#8b5cf6" },
    { name: "RAG", cat: "ai", dot: "#f59e0b" },
    { name: "LangChain", cat: "ai", dot: "#22c55e" },
    { name: "LangGraph", cat: "ai", dot: "#6366f1" },
    { name: "Pytest", cat: "ai", dot: "#0a9edc" },
    { name: "Docker", cat: "ai", dot: "#2496ed" },
    { name: "Redis", cat: "ai", dot: "#dc382d" },
    { name: "GitHub Actions", cat: "ai", dot: "#60a5fa" },
  ];

  const wheelRings = [
    { start: 0, end: 8, offset: -90 },
    { start: 8, end: 23, offset: -82 },
    { start: 23, end: wheelSkills.length, offset: -86 },
  ];

  const wheelHTML = wheelRings
    .map((ring, ri) => {
      const items = wheelSkills.slice(ring.start, ring.end);
      const step = 360 / items.length;
      const chips = items
        .map((s, i) => {
          const angle = (ring.offset + i * step).toFixed(2);
          return `<div class="wheel-item" style="--angle:${angle}deg"><div class="wheel-counter wheel-counter-${ri + 1}"><span class="wheel-chip" data-cat="${s.cat}"><span class="wheel-dot" style="--dot:${s.dot}"></span>${s.name}</span></div></div>`;
        })
        .join("");
      return `<div class="wheel-track wheel-track-${ri + 1}">${chips}</div>`;
    })
    .join("");

  const html = `<section id="skills" style="padding-top:44px">
    <div class="eye reveal">// SKILLS</div>
    <div class="sh2 reveal">Tech Stack</div>
    <p class="ssub reveal">Technologies I use to design, build, and ship clean full-stack products.</p>
    <div class="sdiv reveal"></div>

    <div class="stack-grid">
      <div class="scol reveal reveal-1">
        <div class="scolh"><i class="fa-solid fa-palette"></i> Frontend</div>
        <div class="sg" style="grid-template-columns:repeat(auto-fill,minmax(85px,1fr))">
          <div class="sc"><div class="si"><i class="fa-brands fa-html5"></i></div><div class="sn">HTML5</div></div>
          <div class="sc"><div class="si"><i class="fa-brands fa-css3-alt"></i></div><div class="sn">CSS3</div></div>
          <div class="sc"><div class="si"><i class="fa-brands fa-js"></i></div><div class="sn">JavaScript</div></div>
          <div class="sc"><div class="si"><i class="fa-brands fa-react"></i></div><div class="sn">React</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-code"></i></div><div class="sn">TypeScript</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-wind"></i></div><div class="sn">Tailwind CSS</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-n"></i></div><div class="sn">Next.js</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-film"></i></div><div class="sn">Framer Motion</div></div>
        </div>
      </div>
      <div class="scol reveal reveal-2">
        <div class="scolh"><i class="fa-solid fa-server"></i> Backend</div>
        <div class="sg" style="grid-template-columns:repeat(auto-fill,minmax(85px,1fr))">
          <div class="sc"><div class="si"><i class="fa-brands fa-node-js"></i></div><div class="sn">Node.js</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-server"></i></div><div class="sn">Express.js</div></div>
          <div class="sc"><div class="si"><i class="fa-brands fa-laravel"></i></div><div class="sn">Laravel</div></div>
          <div class="sc"><div class="si"><i class="fa-brands fa-php"></i></div><div class="sn">PHP</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-link"></i></div><div class="sn">REST APIs</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-key"></i></div><div class="sn">JWT Auth</div></div>
        </div>
      </div>
      <div class="scol reveal reveal-3">
        <div class="scolh"><i class="fa-solid fa-database"></i> Database</div>
        <div class="sg" style="grid-template-columns:repeat(auto-fill,minmax(85px,1fr))">
          <div class="sc"><div class="si"><i class="fa-solid fa-leaf"></i></div><div class="sn">MongoDB</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-database"></i></div><div class="sn">MySQL</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-database"></i></div><div class="sn">PostgreSQL</div></div>
        </div>
      </div>
      <div class="scol reveal reveal-2">
        <div class="scolh"><i class="fa-solid fa-robot"></i> AI Engineering</div>
        <div class="sg" style="grid-template-columns:repeat(auto-fill,minmax(85px,1fr))">
          <div class="sc"><div class="si"><i class="fa-brands fa-python"></i></div><div class="sn">Python</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-bolt"></i></div><div class="sn">FastAPI</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-check"></i></div><div class="sn">Pydantic</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-diagram-project"></i></div><div class="sn">SQLAlchemy</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-brain"></i></div><div class="sn">OpenAI / Gemini</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-globe"></i></div><div class="sn">HTTPX</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-vector-square"></i></div><div class="sn">Embeddings</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-book"></i></div><div class="sn">RAG</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-link"></i></div><div class="sn">LangChain</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-network-wired"></i></div><div class="sn">LangGraph</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-vial"></i></div><div class="sn">Pytest</div></div>
          <div class="sc"><div class="si"><i class="fa-brands fa-docker"></i></div><div class="sn">Docker</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-memory"></i></div><div class="sn">Redis</div></div>
          <div class="sc"><div class="si"><i class="fa-brands fa-github"></i></div><div class="sn">GitHub Actions</div></div>
        </div>
      </div>
      <div class="scol reveal reveal-4">
        <div class="scolh"><i class="fa-solid fa-graduation-cap"></i> CS Fundamentals (BSCS)</div>
        <div class="sg" style="grid-template-columns:repeat(auto-fill,minmax(85px,1fr))">
          <div class="sc"><div class="si"><i class="fa-solid fa-diagram-project"></i></div><div class="sn">DSA</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-cubes"></i></div><div class="sn">OOP</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-table"></i></div><div class="sn">DBMS</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-microchip"></i></div><div class="sn">OS</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-network-wired"></i></div><div class="sn">Networks</div></div>
          <div class="sc"><div class="si"><i class="fa-solid fa-sitemap"></i></div><div class="sn">System Design</div></div>
        </div>
      </div>
    </div>

    <div class="reveal" style="margin-top:36px">
      <div class="eye">// CORE STRENGTHS</div>
      <div class="sh2" style="font-size:18px">Core Strengths</div>
      <div class="sdiv"></div>
      <div class="sg" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">
        <div class="sc"><div class="sn">React &amp; JavaScript</div></div>
        <div class="sc"><div class="sn">Laravel &amp; PHP</div></div>
        <div class="sc"><div class="sn">Node.js &amp; Express</div></div>
        <div class="sc"><div class="sn">MongoDB &amp; MySQL</div></div>
        <div class="sc"><div class="sn">Tailwind CSS</div></div>
        <div class="sc"><div class="sn">Data Structures &amp; Algorithms</div></div>
        <div class="sc"><div class="sn">OOP &amp; System Design</div></div>
        <div class="sc"><div class="sn">Python &amp; FastAPI</div></div>
        <div class="sc"><div class="sn">RAG &amp; AI Engineering</div></div>
        <div class="sc"><div class="sn">Docker &amp; Deployment</div></div>
      </div>
    </div>

    <!-- Additional Skills -->
    <div class="reveal" style="margin-top:44px">
      <div class="eye">// ADDITIONAL SKILLS</div>
      <div class="sh2" style="font-size:clamp(18px,2.6vw,24px)">Professional Capabilities</div>
      <p class="ssub">Engineering habits and soft-technical strengths that power reliable product delivery.</p>
      <div class="sdiv"></div>
      <div class="addl-grid">
        <article class="addl-card reveal reveal-1">
          <div class="addl-icon"><i class="fa-solid fa-lightbulb"></i></div>
          <h3 class="addl-title">Problem Solving</h3>
          <p class="addl-desc">Break down complex requirements into clear, solvable engineering steps.</p>
        </article>
        <article class="addl-card reveal reveal-2">
          <div class="addl-icon"><i class="fa-solid fa-cubes"></i></div>
          <h3 class="addl-title">Object-Oriented Programming</h3>
          <p class="addl-desc">Design modular, reusable systems with clean OOP principles and patterns.</p>
        </article>
        <article class="addl-card reveal reveal-3">
          <div class="addl-icon"><i class="fa-solid fa-diagram-project"></i></div>
          <h3 class="addl-title">Data Structures &amp; Algorithms</h3>
          <p class="addl-desc">Choose efficient structures and algorithms for scalable, performant apps.</p>
        </article>
        <article class="addl-card reveal reveal-4">
          <div class="addl-icon"><i class="fa-solid fa-timeline"></i></div>
          <h3 class="addl-title">Software Development Life Cycle</h3>
          <p class="addl-desc">Work across planning, build, test, deploy, and iterate with SDLC discipline.</p>
        </article>
        <article class="addl-card reveal reveal-5">
          <div class="addl-icon"><i class="fa-solid fa-bug"></i></div>
          <h3 class="addl-title">Debugging &amp; Testing</h3>
          <p class="addl-desc">Isolate issues quickly and validate features with thoughtful testing habits.</p>
        </article>
        <article class="addl-card reveal reveal-6">
          <div class="addl-icon"><i class="fa-solid fa-plug"></i></div>
          <h3 class="addl-title">API Integration</h3>
          <p class="addl-desc">Connect REST services, auth flows, and third-party APIs cleanly and safely.</p>
        </article>
        <article class="addl-card reveal reveal-1">
          <div class="addl-icon"><i class="fa-solid fa-code-branch"></i></div>
          <h3 class="addl-title">Version Control</h3>
          <p class="addl-desc">Collaborate with Git workflows, branching strategies, and clear commit history.</p>
        </article>
        <article class="addl-card reveal reveal-3">
          <div class="addl-icon"><i class="fa-solid fa-mobile-screen"></i></div>
          <h3 class="addl-title">Responsive &amp; Cross-Browser</h3>
          <p class="addl-desc">Ship polished UIs that work across devices, viewports, and modern browsers.</p>
        </article>
      </div>
    </div>


    <div class="reveal" style="margin-top:44px">
      <div class="eye">// ALL SKILLS</div>
      <div class="sh2" style="font-size:clamp(18px,2.6vw,24px)">Skills Constellation</div>
      <p class="ssub" style="margin-bottom:0">Every technology in my toolkit, mapped in one orbit — use the filters to explore by category.</p>
      <div class="sdiv" style="margin-top:14px"></div>
    </div>

    <div class="sk-tabs reveal" style="margin-top:8px" data-tabs="#skills-grid">
      <button class="tab active" data-filter="all">All</button>
      <button class="tab" data-filter="fe">Frontend</button>
      <button class="tab" data-filter="be">Backend</button>
      <button class="tab" data-filter="db">Database</button>
      <button class="tab" data-filter="cs">CS Fundamentals</button>
      <button class="tab" data-filter="tools">Tools</button>
      <button class="tab" data-filter="ai">AI Engineering</button>
      <button class="tab" data-filter="addl">Additional</button>
    </div>

    <div id="skills-grid">
      <div class="skills-wheel-stage reveal">
        <div class="skills-wheel">
          <div class="wheel-glow"></div>
          <div class="wheel-ring wheel-ring-1"></div>
          <div class="wheel-ring wheel-ring-2"></div>
          <div class="wheel-ring wheel-ring-3"></div>
          <div class="wheel-core">
            <span class="wheel-core-glow"></span>
            <span class="wheel-core-inner"><i class="fa-solid fa-code"></i><span>Skills</span></span>
          </div>
          ${wheelHTML}
        </div>
      </div>

      <div class="sg wheel-fallback reveal">
      <div class="sc" data-cat="fe"><div class="si"><i class="fa-brands fa-html5"></i></div><div class="sn">HTML5</div></div>
      <div class="sc" data-cat="fe"><div class="si"><i class="fa-brands fa-css3-alt"></i></div><div class="sn">CSS3</div></div>
      <div class="sc" data-cat="fe"><div class="si"><i class="fa-brands fa-js"></i></div><div class="sn">JavaScript</div></div>
      <div class="sc" data-cat="fe"><div class="si"><i class="fa-brands fa-react"></i></div><div class="sn">React</div></div>
      <div class="sc" data-cat="fe"><div class="si"><i class="fa-solid fa-wind"></i></div><div class="sn">Tailwind CSS</div></div>
      <div class="sc" data-cat="fe"><div class="si"><i class="fa-solid fa-code"></i></div><div class="sn">TypeScript</div></div>
      <div class="sc" data-cat="fe"><div class="si"><i class="fa-solid fa-n"></i></div><div class="sn">Next.js</div></div>
      <div class="sc" data-cat="be"><div class="si"><i class="fa-brands fa-node-js"></i></div><div class="sn">Node.js</div></div>
      <div class="sc" data-cat="be"><div class="si"><i class="fa-solid fa-server"></i></div><div class="sn">Express.js</div></div>
      <div class="sc" data-cat="be"><div class="si"><i class="fa-brands fa-laravel"></i></div><div class="sn">Laravel</div></div>
      <div class="sc" data-cat="be"><div class="si"><i class="fa-brands fa-php"></i></div><div class="sn">PHP</div></div>
      <div class="sc" data-cat="be"><div class="si"><i class="fa-solid fa-link"></i></div><div class="sn">REST APIs</div></div>
      <div class="sc" data-cat="be"><div class="si"><i class="fa-solid fa-key"></i></div><div class="sn">JWT Auth</div></div>
      <div class="sc" data-cat="db"><div class="si"><i class="fa-solid fa-leaf"></i></div><div class="sn">MongoDB</div></div>
      <div class="sc" data-cat="db"><div class="si"><i class="fa-solid fa-database"></i></div><div class="sn">MySQL</div></div>
      <div class="sc" data-cat="cs"><div class="si"><i class="fa-solid fa-diagram-project"></i></div><div class="sn">Data Structures</div></div>
      <div class="sc" data-cat="cs"><div class="si"><i class="fa-solid fa-shuffle"></i></div><div class="sn">Algorithms</div></div>
      <div class="sc" data-cat="cs"><div class="si"><i class="fa-solid fa-cubes"></i></div><div class="sn">OOP</div></div>
      <div class="sc" data-cat="cs"><div class="si"><i class="fa-solid fa-table"></i></div><div class="sn">DBMS</div></div>
      <div class="sc" data-cat="tools"><div class="si"><i class="fa-brands fa-git-alt"></i></div><div class="sn">Git</div></div>
      <div class="sc" data-cat="tools"><div class="si"><i class="fa-brands fa-github"></i></div><div class="sn">GitHub</div></div>
      <div class="sc" data-cat="tools"><div class="si"><i class="fa-solid fa-code"></i></div><div class="sn">VS Code</div></div>
      <div class="sc" data-cat="tools"><div class="si"><i class="fa-solid fa-flask"></i></div><div class="sn">Postman</div></div>
      <div class="sc" data-cat="tools"><div class="si"><i class="fa-brands fa-figma"></i></div><div class="sn">Figma</div></div>
      <div class="sc" data-cat="tools"><div class="si"><i class="fa-solid fa-bolt"></i></div><div class="sn">Vite</div></div>
      <div class="sc" data-cat="addl"><div class="si"><i class="fa-solid fa-lightbulb"></i></div><div class="sn">Problem Solving</div></div>
      <div class="sc" data-cat="addl"><div class="si"><i class="fa-solid fa-timeline"></i></div><div class="sn">SDLC</div></div>
      <div class="sc" data-cat="addl"><div class="si"><i class="fa-solid fa-bug"></i></div><div class="sn">Debugging</div></div>
      <div class="sc" data-cat="addl"><div class="si"><i class="fa-solid fa-plug"></i></div><div class="sn">API Integration</div></div>
      <div class="sc" data-cat="addl"><div class="si"><i class="fa-solid fa-mobile-screen"></i></div><div class="sn">Responsive UI</div></div>
      <div class="sc" data-cat="ai"><div class="si"><i class="fa-brands fa-python"></i></div><div class="sn">Python</div></div>
      <div class="sc" data-cat="ai"><div class="si"><i class="fa-solid fa-bolt"></i></div><div class="sn">FastAPI</div></div>
      <div class="sc" data-cat="ai"><div class="si"><i class="fa-solid fa-check"></i></div><div class="sn">Pydantic</div></div>
      <div class="sc" data-cat="ai"><div class="si"><i class="fa-solid fa-diagram-project"></i></div><div class="sn">SQLAlchemy</div></div>
      <div class="sc" data-cat="ai"><div class="si"><i class="fa-solid fa-database"></i></div><div class="sn">PostgreSQL</div></div>
      <div class="sc" data-cat="ai"><div class="si"><i class="fa-solid fa-brain"></i></div><div class="sn">OpenAI / Gemini</div></div>
      <div class="sc" data-cat="ai"><div class="si"><i class="fa-solid fa-globe"></i></div><div class="sn">HTTPX</div></div>
      <div class="sc" data-cat="ai"><div class="si"><i class="fa-solid fa-vector-square"></i></div><div class="sn">Embeddings</div></div>
      <div class="sc" data-cat="ai"><div class="si"><i class="fa-solid fa-book"></i></div><div class="sn">RAG</div></div>
      <div class="sc" data-cat="ai"><div class="si"><i class="fa-solid fa-link"></i></div><div class="sn">LangChain</div></div>
      <div class="sc" data-cat="ai"><div class="si"><i class="fa-solid fa-network-wired"></i></div><div class="sn">LangGraph</div></div>
      <div class="sc" data-cat="ai"><div class="si"><i class="fa-solid fa-vial"></i></div><div class="sn">Pytest</div></div>
      <div class="sc" data-cat="ai"><div class="si"><i class="fa-brands fa-docker"></i></div><div class="sn">Docker</div></div>
      <div class="sc" data-cat="ai"><div class="si"><i class="fa-solid fa-memory"></i></div><div class="sn">Redis</div></div>
      <div class="sc" data-cat="ai"><div class="si"><i class="fa-brands fa-github"></i></div><div class="sn">GitHub Actions</div></div>
      </div>
    </div>
  </section>`;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
