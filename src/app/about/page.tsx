import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Fakhar Razzaq | Full Stack Engineer",
};

export default function Page() {
  const html = `<section id="about" class="ab-page">
    <div class="ab-head reveal">
      <div>
        <div class="eye">// ABOUT ME</div>
        <h1 class="sh2 ab-title">Engineer with a <span class="grad-text">product mindset</span></h1>
        <div class="sdiv"></div>
      </div>
      <p class="ab-head-note">I build production-ready web applications end to end — clean interfaces, reliable APIs and data models that scale.</p>
    </div>

    <div class="ab-layout">
      <aside class="ab-aside">
        <div class="ab-profile reveal">
          <div class="ab-photo-ring">
            <div class="ab-photo">
              <span class="ab-photo-fallback">FR</span>
              <img src="/assets/about-profile.webp" width="620" height="620" alt="Fakhar Razzaq" onerror="this.style.display='none'" />
            </div>
          </div>
          <div class="ab-avail"><span class="g-dot"></span> Open to work</div>
          <h2 class="ab-name">Fakhar Razzaq</h2>
          <div class="ab-role">Full Stack Engineer <span>/</span> AI Engineer</div>

          <div class="ab-facts">
            <div class="ab-fact"><i class="fa-solid fa-location-dot"></i><span>Lahore, Pakistan</span></div>
            <div class="ab-fact"><i class="fa-solid fa-graduation-cap"></i><span>BSCS Graduate · 2022 – 2026</span></div>
            <div class="ab-fact"><i class="fa-solid fa-envelope"></i><a href="mailto:fakharrazzaqahmad@gmail.com">fakharrazzaqahmad@gmail.com</a></div>
          </div>

          <div class="ab-socials">
            <a class="ab-social" href="https://github.com/Fakhar123871" target="_blank" rel="noreferrer" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
            <a class="ab-social" href="https://www.linkedin.com/in/fakhar-razzaq-a989753ba" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
            <a class="ab-social" href="mailto:fakharrazzaqahmad@gmail.com" aria-label="Email"><i class="fa-solid fa-envelope"></i></a>
          </div>

          <a class="btn-cv ab-cv" href="/assets/Fakhar_Razzaq_Resume.pdf" download><i class="fa-solid fa-download"></i> Download CV</a>
        </div>

        <div class="ab-side-card reveal reveal-2">
          <div class="desc-label">// CORE STACK</div>
          <div class="ab-stack">
            <div class="ab-stack-row"><span class="ab-stack-k">Frontend</span><span class="ab-stack-v">React · Next.js · Tailwind</span></div>
            <div class="ab-stack-row"><span class="ab-stack-k">Backend</span><span class="ab-stack-v">Node.js · Express · Laravel · FastAPI</span></div>
            <div class="ab-stack-row"><span class="ab-stack-k">Database</span><span class="ab-stack-v">MongoDB · MySQL · PostgreSQL</span></div>
            <div class="ab-stack-row"><span class="ab-stack-k">AI Engineering</span><span class="ab-stack-v">Python · RAG · LLM APIs</span></div>
          </div>
        </div>
      </aside>

      <div class="ab-main">
        <div class="ab-summary reveal reveal-1">
          <div class="desc-label">// SUMMARY</div>
          <p>I'm a <strong>Full Stack Engineer</strong> with <strong>1+ years</strong> of hands-on experience shipping production web applications. I work across the MERN stack, Laravel and FastAPI — designing APIs, modelling data and building responsive interfaces that hold up in the real world.</p>
          <p>My Computer Science background gave me more than a degree: I understand <strong>how</strong> and <strong>why</strong> software works. That foundation is what lets me write code that is efficient, maintainable and built to scale — not just code that runs.</p>
          <div class="ab-tags">
            <span class="ab-tag">MERN Stack</span><span class="ab-tag">Laravel</span><span class="ab-tag">FastAPI</span><span class="ab-tag">REST APIs</span><span class="ab-tag">AI Engineering</span><span class="ab-tag">Clean Architecture</span>
          </div>
        </div>

        <div class="ab-stats">
          <div class="ab-stat"><div class="ab-stat-n">1+</div><div class="ab-stat-l">Years experience</div></div>
          <div class="ab-stat"><div class="ab-stat-n">20+</div><div class="ab-stat-l">Projects shipped</div></div>
          <div class="ab-stat"><div class="ab-stat-n">20+</div><div class="ab-stat-l">Technologies</div></div>
          <div class="ab-stat"><div class="ab-stat-n">3</div><div class="ab-stat-l">Live products</div></div>
        </div>

        <div class="ab-values">
          <div class="ab-value"><i class="fa-solid fa-layer-group"></i><h3>End-to-end ownership</h3><p>From database schema to final UI — I take features from idea to production.</p></div>
          <div class="ab-value"><i class="fa-solid fa-diagram-project"></i><h3>Clean architecture</h3><p>Readable code, sensible structure and APIs designed to grow.</p></div>
          <div class="ab-value"><i class="fa-solid fa-brain"></i><h3>AI-first thinking</h3><p>Practical AI features with Python, FastAPI, RAG and modern LLM APIs.</p></div>
          <div class="ab-value"><i class="fa-solid fa-compass"></i><h3>Product mindset</h3><p>I optimise for real user outcomes, not just shipped code.</p></div>
        </div>
      </div>
    </div>

    <div class="ab-foundation">
      <div class="ab-card reveal">
        <div class="desc-label">// ENGINEERING FOUNDATION</div>
        <h3>Computer Science core</h3>
        <p>A Computer Science degree built the fundamentals that show up in every decision — how data is structured, how systems behave under load, and how to debug what others can't.</p>
        <div class="ab-edu">
          <i class="fa-solid fa-graduation-cap"></i>
          <div><strong>BSCS · 2022 – 2026</strong><span>Bachelor of Science in Computer Science</span></div>
        </div>
        <div class="ab-chiplist">
          <span class="ab-chip"><i class="fa-solid fa-diagram-project"></i>Data Structures &amp; Algorithms</span>
          <span class="ab-chip"><i class="fa-solid fa-cubes"></i>Object-Oriented Programming</span>
          <span class="ab-chip"><i class="fa-solid fa-database"></i>Database Systems</span>
          <span class="ab-chip"><i class="fa-solid fa-microchip"></i>Operating Systems</span>
          <span class="ab-chip"><i class="fa-solid fa-network-wired"></i>Computer Networks</span>
          <span class="ab-chip"><i class="fa-solid fa-sitemap"></i>Software Engineering</span>
        </div>
      </div>

      <div class="ab-card reveal reveal-1">
        <div class="desc-label">// AI &amp; MACHINE LEARNING</div>
        <h3>Applied intelligence</h3>
        <p>Hands-on experience with deep learning, classical models and modern LLM engineering — used to add intelligence where it genuinely improves the product.</p>
        <div class="ab-chiplist">
          <span class="ab-chip ab-chip-ai"><i class="fa-solid fa-robot"></i>Machine Learning</span>
          <span class="ab-chip ab-chip-ai"><i class="fa-solid fa-brain"></i>Deep Learning</span>
          <span class="ab-chip ab-chip-ai">CNN</span>
          <span class="ab-chip ab-chip-ai">MLP</span>
          <span class="ab-chip ab-chip-ai">LSTM</span>
          <span class="ab-chip ab-chip-ai">KNN</span>
          <span class="ab-chip ab-chip-ai">SVM</span>
          <span class="ab-chip ab-chip-ai">NLP</span>
          <span class="ab-chip ab-chip-ai">LLMs</span>
          <span class="ab-chip ab-chip-ai">RAG</span>
          <span class="ab-chip ab-chip-ai">FastAPI</span>
        </div>
        <div class="ab-ai-list">
          <div><i class="fa-solid fa-check"></i> Deep learning &amp; classical ML models</div>
          <div><i class="fa-solid fa-check"></i> NLP and retrieval-augmented generation</div>
          <div><i class="fa-solid fa-check"></i> LLM APIs and model serving with FastAPI</div>
        </div>
      </div>
    </div>

    <div class="cta-banner ab-cta reveal">
      <div class="cta-glow"></div>
      <div class="cta-text">
        <div class="eye">// LET'S TALK</div>
        <div class="sh2" style="margin-bottom:8px">Let's build something that lasts.</div>
        <p class="ssub" style="margin:0">Open to full-time roles and freelance work — I'd be glad to talk about your product.</p>
      </div>
      <div class="cta-actions">
        <a class="btn-p" href="/contact"><i class="fa-solid fa-paper-plane"></i> Contact Me</a>
        <a class="btn-o" href="/projects"><i class="fa-solid fa-folder-open"></i> View Projects</a>
      </div>
    </div>
  </section>`;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
