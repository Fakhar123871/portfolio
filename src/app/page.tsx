import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fakhar Razzaq — Full Stack Engineer",
};

export default function Page() {
  const html = `<section class="hero hero-split">
    <div class="hero-grid">
      <div class="hero-copy">
        <div class="avail-pill"><div class="g-dot"></div> Available for Job Opportunities</div>
        <div class="top-eng-label"><i class="fa-solid fa-code"></i> Full Stack Engineer</div>
        <h1 class="hero-name"><span class="grad-name">Fakhar Razzaq</span></h1>

        <div class="role-row">
          <span class="rbadge rb1"><i class="fa-solid fa-layer-group"></i> MERN Stack</span>
          <span class="role-sep">/</span>
          <span class="rbadge rb2"><i class="fa-solid fa-brain"></i> AI Engineer</span>
        </div>

        <div class="typed-wrap"><span data-typed='["Full Stack Engineer 🚀","MERN Stack Developer ⚡","Laravel Developer 🔴","BSCS Graduate 🎓","React Developer ⚛️","Open to Full-Time Roles 💼"]'></span><span class="cur">|</span></div>

        <p class="hero-lede">I build <strong>production-ready web applications</strong> end to end — from clean, responsive React interfaces to secure Laravel and FastAPI backends.</p>

        <div class="hero-chips">
          <span class="hchip"><i class="fa-brands fa-react"></i> React / Next.js</span>
          <span class="hchip"><i class="fa-brands fa-node-js"></i> Node / Express</span>
          <span class="hchip"><i class="fa-brands fa-laravel"></i> Laravel</span>
          <span class="hchip"><i class="fa-solid fa-brain"></i> AI Engineering</span>
        </div>

        <div class="btns">
          <a class="btn-p" href="/contact"><i class="fa-solid fa-envelope"></i> Hire Me</a>
          <a class="btn-cv" href="/assets/Fakhar_Razzaq_Resume.pdf" download><i class="fa-solid fa-download"></i> Download CV</a>
          <a class="btn-o" href="https://www.linkedin.com/in/fakhar-razzaq-a989753ba" target="_blank" rel="noreferrer">
            <svg class="isvg" viewBox="0 0 24 24">
              <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.11 20.45H3.56V9h3.55v11.45z"/>
            </svg>
            LinkedIn
          </a>
        </div>
      </div>

      <div class="hero-visual">
        <div class="portrait-stage">
          <div class="portrait-glow"></div>
          <div class="ring ring-outer"></div>
          <div class="ring ring-mid"></div>
          <div class="ring ring-dashed"></div>
          <div class="orbit-spin">
            <span class="orbit-dot"></span>
            <span class="orbit-dot"></span>
          </div>
          <div class="portrait-frame">
            <div class="portrait-inner">
              <span class="portrait-fallback">FR</span>
              <img class="portrait-img" src="/assets/profile-hd.webp" width="900" height="1200" alt="Fakhar Razzaq" onerror="this.style.display='none'" />
            </div>
          </div>
          <div class="hero-badge hb-1"><i class="fa-solid fa-code"></i><span>Full Stack</span></div>
          <div class="hero-badge hb-2"><i class="fa-brands fa-react"></i><span>MERN</span></div>
          <div class="hero-badge hb-3"><i class="fa-brands fa-laravel"></i><span>Laravel</span></div>
          <div class="hero-badge hb-4"><i class="fa-solid fa-brain"></i><span>AI Engineering</span></div>
        </div>
        <div class="portrait-status"><span class="g-dot"></span> Open to full-time &amp; freelance</div>
      </div>
    </div>

    <div class="stats">
      <div class="stat"><div class="stat-n" data-count="1" data-suffix="+">0</div><div class="stat-l">Year Experience</div></div>
      <div class="stat"><div class="stat-n" data-count="20" data-suffix="+">0</div><div class="stat-l">Projects</div></div>
      <div class="stat"><div class="stat-n" data-count="20" data-suffix="+">0</div><div class="stat-l">Skills</div></div>
      <div class="stat"><div class="stat-n" data-count="100">0</div><div class="stat-l">% Responsive</div></div>
    </div>
  </section>

  <!-- PROFILE / EXPERTISE -->
  <section class="profile-sec">
    <div class="sec-head-row reveal">
      <div>
        <div class="eye">// PROFILE</div>
        <div class="sh2">About &amp; Expertise</div>
        <div class="sdiv"></div>
      </div>
      <a class="view-all" href="/about">More about me <i class="fa-solid fa-arrow-right"></i></a>
    </div>

    <div class="profile-grid">
      <div class="profile-about reveal">
        <div class="desc-label">// ABOUT</div>
        <div class="hero-desc">
          I'm a <span class="hl-purple">Full Stack Web Developer</span> with <span class="hl-cyan">1+ years hands-on experience</span> building production-ready web applications from frontend to backend.<br><br>
          I specialize in the <span class="hl-cyan">MERN Stack</span> (MongoDB, Express, React, Node) and <span class="hl-pink">Laravel</span> to deliver scalable, high-quality applications.<br><br>
          <strong>Tech Stack:</strong><br>
          <span class="stack-line stack-line-1"><span class="stack-label stack-fe">Frontend</span><span class="stack-items">HTML5, CSS3, JavaScript, React, Next.js, Tailwind</span></span>
          <span class="stack-line stack-line-2"><span class="stack-label stack-be">Backend</span><span class="stack-items">Node.js, Express, Laravel, PHP</span></span>
          <span class="stack-line stack-line-3"><span class="stack-label stack-db">Database</span><span class="stack-items">MongoDB, MySQL, PostgreSQL</span></span>
          <span class="stack-line stack-line-4"><span class="stack-label stack-ai">AI Engineering</span><span class="stack-items">Python, FastAPI, Pydantic, SQLAlchemy, OpenAI/Gemini API, HTTPX, Embeddings, RAG, LangChain, LangGraph, Docker, Redis</span></span>
          <br>
          <span class="hl-amber">BSCS Graduate</span> (2022 – 2026) with a strong Computer Science foundation — <span class="hl-purple">Data Structures &amp; Algorithms</span>, <span class="hl-cyan">Object-Oriented Programming</span>, <span class="hl-pink">Database Systems</span>, <span class="hl-amber">Operating Systems</span>, Computer Networks, and Software Engineering principles — applied directly to writing clean, efficient, production-grade code.
        </div>
      </div>

      <div class="profile-tags reveal reveal-1">
        <div class="ai-section">
          <div class="ai-title">// CS FUNDAMENTALS</div>
          <div class="ai-tags">
            <span class="ai-tag">🧮 Data Structures</span><span class="ai-tag">🔁 Algorithms</span>
            <span class="ai-tag">🧩 OOP</span><span class="ai-tag">🗄️ DBMS</span>
            <span class="ai-tag">🧠 Problem Solving</span><span class="ai-tag">🔀 Git &amp; Version Control</span>
          </div>
        </div>

        <div class="ai-section">
          <div class="ai-title">// AI &amp; MACHINE LEARNING</div>
          <div class="ai-tags">
            <span class="ai-tag">🤖 Machine Learning</span><span class="ai-tag">🧠 Deep Learning</span>
            <span class="ai-tag">⚡ AI Models</span><span class="ai-tag">🔵 SLP</span>
            <span class="ai-tag">🟣 MLP</span><span class="ai-tag">🖼️ CNN</span>
            <span class="ai-tag">🔗 ANN</span><span class="ai-tag">📍 KNN</span>
            <span class="ai-tag">💬 NLP</span><span class="ai-tag">🔤 LLM</span>
            <span class="ai-tag">📊 SVM</span><span class="ai-tag">🔄 LSTM</span>
          </div>
        </div>

        <div class="ai-section">
          <div class="ai-title">// AI ENGINEERING</div>
          <div class="ai-tags">
            <span class="ai-tag">🐍 Python</span><span class="ai-tag">⚡ FastAPI</span>
            <span class="ai-tag">✅ Pydantic</span><span class="ai-tag">🧬 SQLAlchemy</span>
            <span class="ai-tag">🐘 PostgreSQL</span><span class="ai-tag">🤖 OpenAI / Gemini API</span>
            <span class="ai-tag">🌐 HTTPX</span><span class="ai-tag">🔎 Embeddings</span>
            <span class="ai-tag">📚 RAG</span><span class="ai-tag">🦜 LangChain</span>
            <span class="ai-tag">🕸️ LangGraph</span><span class="ai-tag">🧪 Pytest</span>
            <span class="ai-tag">🐳 Docker</span><span class="ai-tag">🟥 Redis</span>
            <span class="ai-tag">⚙️ GitHub Actions</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- WHAT I DO -->
  <section>
    <div class="sec-head-row reveal">
      <div>
        <div class="eye">// WHAT I DO</div>
        <div class="sh2">Where I Can Help</div>
        <div class="sdiv"></div>
      </div>
      <a class="view-all" href="/services">View all services <i class="fa-solid fa-arrow-right"></i></a>
    </div>

    <div class="svc-g">
      <div class="sv reveal reveal-1"><div class="sv-i">⚛️</div><div class="sv-t">Frontend Development</div><div class="sv-d">React apps with animations and responsive design.</div></div>
      <div class="sv reveal reveal-2"><div class="sv-i">🔴</div><div class="sv-t">Laravel Backend</div><div class="sv-d">Scalable PHP backends with APIs and databases.</div></div>
      <div class="sv reveal reveal-3"><div class="sv-i">🟩</div><div class="sv-t">Node.js APIs</div><div class="sv-d">Express REST APIs with JWT authentication.</div></div>
      <div class="sv reveal reveal-4"><div class="sv-i">🧠</div><div class="sv-t">AI Engineering</div><div class="sv-d">FastAPI, RAG, LLM agents, embeddings &amp; AI integrations.</div></div>
    </div>
  </section>

  <!-- FEATURED PROJECTS -->
  <section>
    <div class="sec-head-row reveal">
      <div>
        <div class="eye">// SELECTED WORK</div>
        <div class="sh2">Featured Projects</div>
        <div class="sdiv"></div>
      </div>
      <a class="view-all" href="/projects">View all projects <i class="fa-solid fa-arrow-right"></i></a>
    </div>

    <div class="pg">
      <div class="pc feat reveal reveal-1">
        <div class="pt">🛠️<span class="pnum">LIVE</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">Next.js</span><span class="ptag">Laravel</span><span class="ptag">SaaS</span></div>
          <div class="ptt">OnlineToolPot</div>
          <div class="pd">Production-ready SaaS platform with browser-based developer, AI, SEO, converter &amp; productivity tools.</div>
          <a class="pl" href="https://onlinetoolpot.com" target="_blank" rel="noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Site</a>
        </div>
      </div>
      <div class="pc feat reveal reveal-2">
        <div class="pt">📄<span class="pnum">LIVE</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">Next.js</span><span class="ptag">React</span><span class="ptag">Laravel</span><span class="ptag">AI</span></div>
          <div class="ptt">Resumaic</div>
          <div class="pd">AI-powered resume-building platform to create and manage professional resumes.</div>
          <a class="pl" href="https://app.resumaic.com" target="_blank" rel="noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Site</a>
        </div>
      </div>
      <div class="pc reveal reveal-3">
        <div class="pt">🎵<span class="pnum">LIVE</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">React</span><span class="ptag">PHP</span><span class="ptag">APIs</span></div>
          <div class="ptt">TikGrabs</div>
          <div class="pd">Web-based TikTok media downloader for video, audio, photo/slideshow &amp; thumbnails.</div>
          <a class="pl" href="https://tikgrabs.com" target="_blank" rel="noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Site</a>
        </div>
      </div>
    </div>
  </section>

  <!-- AI ENGINEERING PROJECTS -->
  <section>
    <div class="sec-head-row reveal">
      <div>
        <div class="eye">// AI ENGINEERING</div>
        <div class="sh2">AI Projects</div>
        <div class="sdiv"></div>
      </div>
      <a class="view-all" href="/projects">View all projects <i class="fa-solid fa-arrow-right"></i></a>
    </div>

    <div class="pg">
      <div class="pc feat reveal reveal-1">
        <div class="pt">🎙️<span class="pnum">AI</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">Python</span><span class="ptag">FastAPI</span><span class="ptag">OpenAI</span><span class="ptag">STT/TTS</span></div>
          <div class="ptt">AI Voice Assistant</div>
          <div class="pd">Conversational voice assistant with text-to-speech and speech-to-text, enabling real-time chat like ChatGPT.</div>
          <span class="pl" style="opacity:.7;cursor:default"><i class="fa-solid fa-code"></i> AI Project</span>
        </div>
      </div>
      <div class="pc feat reveal reveal-2">
        <div class="pt">🤖<span class="pnum">AI</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">Python</span><span class="ptag">FastAPI</span><span class="ptag">LLM</span><span class="ptag">Multi-Model</span><span class="ptag">RAG</span></div>
          <div class="ptt">Multi-Model AI Agent</div>
          <div class="pd">AI agent that answers questions, reads files, detects bugs, and assists with debugging using multiple models.</div>
          <span class="pl" style="opacity:.7;cursor:default"><i class="fa-solid fa-code"></i> AI Project</span>
        </div>
      </div>
      <div class="pc feat reveal reveal-3">
        <div class="pt">🖼️<span class="pnum">AI</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">Python</span><span class="ptag">FastAPI</span><span class="ptag">PyTorch</span><span class="ptag">CNN</span><span class="ptag">Computer Vision</span></div>
          <div class="ptt">AI Image Detector</div>
          <div class="pd">Deep-learning detector that classifies an uploaded image as real or AI-generated, with a confidence score and instant preview.</div>
          <span class="pl" style="opacity:.7;cursor:default"><i class="fa-solid fa-code"></i> AI Project</span>
        </div>
      </div>
    </div>
  </section>

  <!-- SKILLS STRIP -->
  <section>
    <div class="sec-head-row reveal">
      <div>
        <div class="eye">// TOOLKIT</div>
        <div class="sh2">Technologies I Work With</div>
        <div class="sdiv"></div>
      </div>
      <a class="view-all" href="/skills">View full stack <i class="fa-solid fa-arrow-right"></i></a>
    </div>

    <div class="sg reveal">
      <div class="sc"><div class="si"><i class="fa-brands fa-html5"></i></div><div class="sn">HTML5</div></div>
      <div class="sc"><div class="si"><i class="fa-brands fa-css3-alt"></i></div><div class="sn">CSS3</div></div>
      <div class="sc"><div class="si"><i class="fa-brands fa-js"></i></div><div class="sn">JavaScript</div></div>
      <div class="sc"><div class="si"><i class="fa-brands fa-react"></i></div><div class="sn">React</div></div>
      <div class="sc"><div class="si"><i class="fa-solid fa-wind"></i></div><div class="sn">Tailwind CSS</div></div>
      <div class="sc"><div class="si"><i class="fa-solid fa-code"></i></div><div class="sn">TypeScript</div></div>
      <div class="sc"><div class="si"><i class="fa-solid fa-n"></i></div><div class="sn">Next.js</div></div>
      <div class="sc"><div class="si"><i class="fa-brands fa-node-js"></i></div><div class="sn">Node.js</div></div>
      <div class="sc"><div class="si"><i class="fa-solid fa-server"></i></div><div class="sn">Express.js</div></div>
      <div class="sc"><div class="si"><i class="fa-brands fa-laravel"></i></div><div class="sn">Laravel</div></div>
      <div class="sc"><div class="si"><i class="fa-brands fa-php"></i></div><div class="sn">PHP</div></div>
      <div class="sc"><div class="si"><i class="fa-solid fa-link"></i></div><div class="sn">REST APIs</div></div>
      <div class="sc"><div class="si"><i class="fa-brands fa-python"></i></div><div class="sn">Python</div></div>
      <div class="sc"><div class="si"><i class="fa-solid fa-bolt"></i></div><div class="sn">FastAPI</div></div>
      <div class="sc"><div class="si"><i class="fa-solid fa-database"></i></div><div class="sn">PostgreSQL</div></div>
      <div class="sc"><div class="si"><i class="fa-brands fa-docker"></i></div><div class="sn">Docker</div></div>
    </div>

    <div class="reveal" style="margin-top:28px">
      <div class="eye">// ADDITIONAL</div>
      <div class="sh2" style="font-size:clamp(16px,2.2vw,20px);margin-bottom:14px">Professional Capabilities</div>
      <div class="addl-grid">
        <article class="addl-card reveal reveal-1">
          <div class="addl-icon"><i class="fa-solid fa-lightbulb"></i></div>
          <h3 class="addl-title">Problem Solving</h3>
          <p class="addl-desc">Turn complex product needs into clear, shippable engineering solutions.</p>
        </article>
        <article class="addl-card reveal reveal-2">
          <div class="addl-icon"><i class="fa-solid fa-diagram-project"></i></div>
          <h3 class="addl-title">DSA &amp; OOP</h3>
          <p class="addl-desc">Strong CS foundations for scalable architecture and maintainable code.</p>
        </article>
        <article class="addl-card reveal reveal-3">
          <div class="addl-icon"><i class="fa-solid fa-mobile-screen"></i></div>
          <h3 class="addl-title">Responsive Design</h3>
          <p class="addl-desc">Cross-browser UI polish with responsive layouts across all devices.</p>
        </article>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section>
    <div class="cta-banner reveal">
      <div class="cta-glow"></div>
      <div class="cta-text">
        <div class="eye">// LET'S TALK</div>
        <div class="sh2" style="margin-bottom:8px">Ready to bring your project to life?</div>
        <p class="ssub" style="margin:0">Open to full-time roles and freelance work — let's build something great together.</p>
      </div>
      <div class="cta-actions">
        <a class="btn-p" href="/contact"><i class="fa-solid fa-paper-plane"></i> Get In Touch</a>
        <a class="btn-o" href="/about"><i class="fa-solid fa-user"></i> More About Me</a>
      </div>
    </div>
  </section>`;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
