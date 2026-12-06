import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects — Fakhar Razzaq | Full Stack Engineer",
};

export default function Page() {
  const html = `<section id="projects" style="padding-top:44px">
    <div class="eye reveal">// MY WORK</div>
    <div class="sh2 reveal">Projects</div>
    <div class="sdiv reveal"></div>

    <div class="sk-tabs reveal" data-tabs="#projects-grid">
      <button class="tab active" data-filter="all">All</button>
      <button class="tab" data-filter="live">Live</button>
      <button class="tab" data-filter="ai">AI</button>
      <button class="tab" data-filter="portfolio">Portfolio</button>
      <button class="tab" data-filter="app">Apps</button>
      <button class="tab" data-filter="system">Systems</button>
    </div>

    <div class="pg reveal" id="projects-grid">
      <div class="pc feat" data-cat="live">
        <div class="pt">🛠️<span class="pnum">LIVE</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">Next.js</span><span class="ptag">Laravel</span><span class="ptag">SaaS</span><span class="ptag">Tailwind</span></div>
          <div class="ptt">OnlineToolPot</div>
          <div class="pd">Production-ready SaaS platform offering browser-based developer, AI, SEO, converter &amp; productivity tools. Next.js/React front-end integrated with a Laravel REST API.</div>
          <a class="pl" href="https://onlinetoolpot.com" target="_blank" rel="noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Site</a>
        </div>
      </div>
      <div class="pc feat" data-cat="live">
        <div class="pt">📄<span class="pnum">LIVE</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">Next.js</span><span class="ptag">React</span><span class="ptag">Laravel</span><span class="ptag">AI</span></div>
          <div class="ptt">Resumaic</div>
          <div class="pd">AI-powered resume-building platform that helps users create and manage professional resumes through a modern, responsive web application.</div>
          <a class="pl" href="https://app.resumaic.com" target="_blank" rel="noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Site</a>
        </div>
      </div>
      <div class="pc" data-cat="live">
        <div class="pt">🎵<span class="pnum">LIVE</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">React</span><span class="ptag">PHP</span><span class="ptag">APIs</span></div>
          <div class="ptt">TikGrabs</div>
          <div class="pd">Web-based TikTok media downloader supporting video, audio, photo/slideshow, profile-picture &amp; thumbnail downloads via a simple responsive interface.</div>
          <a class="pl" href="https://tikgrabs.com" target="_blank" rel="noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Site</a>
        </div>
      </div>
      <div class="pc feat" data-cat="ai">
        <div class="pt">🎙️<span class="pnum">AI</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">Python</span><span class="ptag">FastAPI</span><span class="ptag">OpenAI</span><span class="ptag">Speech-to-Text</span><span class="ptag">Text-to-Speech</span></div>
          <div class="ptt">AI Voice Assistant</div>
          <div class="pd">Conversational voice assistant that converts text to speech and speech to text, enabling real-time chat like ChatGPT with natural back-and-forth interaction.</div>
          <span class="pl" style="opacity:.7;cursor:default"><i class="fa-solid fa-code"></i> AI Project</span>
        </div>
      </div>
      <div class="pc feat" data-cat="ai">
        <div class="pt">🤖<span class="pnum">AI</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">Python</span><span class="ptag">FastAPI</span><span class="ptag">LLM</span><span class="ptag">Multi-Model</span><span class="ptag">RAG</span></div>
          <div class="ptt">Multi-Model AI Agent</div>
          <div class="pd">Multi-model AI agent that answers questions, reads and analyzes files, detects bugs, and assists with debugging — powered by LLMs and tool use.</div>
          <span class="pl" style="opacity:.7;cursor:default"><i class="fa-solid fa-code"></i> AI Project</span>
        </div>
      </div>
      <div class="pc feat" data-cat="ai">
        <div class="pt">🖼️<span class="pnum">AI</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">Python</span><span class="ptag">FastAPI</span><span class="ptag">PyTorch</span><span class="ptag">CNN</span><span class="ptag">Computer Vision</span></div>
          <div class="ptt">AI Image Detector</div>
          <div class="pd">Deep-learning detector that classifies an uploaded image as real or AI-generated, returning a confidence score with an instant preview.</div>
          <span class="pl" style="opacity:.7;cursor:default"><i class="fa-solid fa-code"></i> AI Project</span>
        </div>
      </div>
      <div class="pc feat" data-cat="portfolio">
        <div class="pt">🌐<span class="pnum">01</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">React</span><span class="ptag">Router</span><span class="ptag">5+ Pages</span></div>
          <div class="ptt">React Multipage Website</div>
          <div class="pd">Multi-page React app with Router, responsive design, 5+ pages.</div>
          <a class="pl" href="https://github.com/Fakhar123871/react-multipage-website" target="_blank" rel="noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>
        </div>
      </div>
      <div class="pc" data-cat="portfolio">
        <div class="pt">💼<span class="pnum">02</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">React</span><span class="ptag">CSS</span></div>
          <div class="ptt">Portfolio Website</div>
          <div class="pd">Personal portfolio showcasing projects and skills.</div>
          <a class="pl" href="https://github.com/Fakhar123871/Portfolio-Website" target="_blank" rel="noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>
        </div>
      </div>
      <div class="pc" data-cat="app">
        <div class="pt">📊<span class="pnum">03</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">React</span><span class="ptag">Charts</span></div>
          <div class="ptt">Dashboard App</div>
          <div class="pd">Analytics dashboard with charts and real-time stats.</div>
          <a class="pl" href="https://github.com/Fakhar123871/Dashboard-app" target="_blank" rel="noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>
        </div>
      </div>
      <div class="pc" data-cat="system">
        <div class="pt">🏥<span class="pnum">04</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">React</span><span class="ptag">CRUD</span><span class="ptag">Node</span></div>
          <div class="ptt">Clinic Management System</div>
          <div class="pd">Full system for patients, appointments and records.</div>
          <a class="pl" href="https://github.com/Fakhar123871/clinic-management-system" target="_blank" rel="noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>
        </div>
      </div>
      <div class="pc" data-cat="portfolio">
        <div class="pt">🏗️<span class="pnum">05</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">React</span><span class="ptag">Tailwind</span></div>
          <div class="ptt">Al-Ashraf Builders</div>
          <div class="pd">Real estate company website with listings.</div>
          <a class="pl" href="https://github.com/Fakhar123871/al-ashraf-builders-developers" target="_blank" rel="noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>
        </div>
      </div>
      <div class="pc" data-cat="system">
        <div class="pt">🎓<span class="pnum">06</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">React</span><span class="ptag">CRUD</span></div>
          <div class="ptt">Student Management System</div>
          <div class="pd">Manage students, grades, and attendance.</div>
          <a class="pl" href="https://github.com/Fakhar123871/student-management-system" target="_blank" rel="noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>
        </div>
      </div>
      <div class="pc" data-cat="app">
        <div class="pt">🔄<span class="pnum">07</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">React</span><span class="ptag">Hooks</span></div>
          <div class="ptt">CRUD App</div>
          <div class="pd">Create, read, update, delete with React.</div>
          <a class="pl" href="https://github.com/Fakhar123871/crud-app" target="_blank" rel="noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>
        </div>
      </div>
      <div class="pc" data-cat="portfolio">
        <div class="pt">💻<span class="pnum">08</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">React</span><span class="ptag">Tailwind</span></div>
          <div class="ptt">Developer Portfolio</div>
          <div class="pd">Code-themed portfolio with terminal UI.</div>
          <a class="pl" href="https://github.com/Fakhar123871/developer-portfolio" target="_blank" rel="noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>
        </div>
      </div>
      <div class="pc" data-cat="portfolio">
        <div class="pt">🚀<span class="pnum">09</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">React</span><span class="ptag">AOS</span></div>
          <div class="ptt">NexGen Website</div>
          <div class="pd">Tech company landing page with animations.</div>
          <a class="pl" href="https://github.com/Fakhar123871/NexGen-Website" target="_blank" rel="noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>
        </div>
      </div>
      <div class="pc" data-cat="system">
        <div class="pt">📚<span class="pnum">10</span></div>
        <div class="pb2">
          <div class="ptags"><span class="ptag">React</span><span class="ptag">CRUD</span></div>
          <div class="ptt">Library Management</div>
          <div class="pd">Library system with book tracking.</div>
          <a class="pl" href="https://github.com/Fakhar123871/Library-Management-System" target="_blank" rel="noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>
        </div>
      </div>
    </div>
  </section>`;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
