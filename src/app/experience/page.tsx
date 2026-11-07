import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience — Fakhar Razzaq | Full Stack Engineer",
};

export default function Page() {
  const html = `<section id="exp" style="padding-top:44px">
    <div class="eye reveal">// CAREER</div>
    <div class="sh2 reveal">Experience &amp; Education</div>
    <p class="ssub reveal">A clear path from CS foundations to shipping full-stack products for real users.</p>
    <div class="sdiv reveal"></div>

    <div class="ptl-wrap split">
      <div>
        <div class="ptl-head reveal">
          <div class="eye">// EXPERIENCE</div>
          <div class="sh2">Work Experience</div>
        </div>
        <div class="ptl">
          <div class="ptl-item reveal reveal-1">
            <div class="ptl-dot"></div>
            <article class="ptl-card">
              <div class="ptl-top">
                <h3 class="ptl-role">Full Stack Developer</h3>
                <span class="ptl-date">Jan 2026 – May 2026</span>
              </div>
              <div class="ptl-place"><i class="fa-solid fa-building"></i> TagxaTech • Pattoki, Pakistan</div>
              <p class="ptl-desc">6-month internship as Full Stack Developer. Built and maintained responsive full-stack web applications using MERN Stack, FastAPI, and Laravel; integrated MongoDB, PostgreSQL, and MySQL; designed RESTful APIs; implemented JWT Authentication and RBAC.</p>
              <div class="ptl-meta">
                <span class="tbadge bf">Full Stack</span>
                <span class="chip">MERN</span>
                <span class="chip">FastAPI</span>
                <span class="chip">Laravel</span>
                <span class="chip">JWT</span>
              </div>
            </article>
          </div>
          <div class="ptl-item reveal reveal-2">
            <div class="ptl-dot"></div>
            <article class="ptl-card">
              <div class="ptl-top">
                <h3 class="ptl-role">Full Stack Developer</h3>
                <span class="ptl-date">8+ Months</span>
              </div>
              <div class="ptl-place"><i class="fa-solid fa-building"></i> CMS-Company • On-site</div>
              <p class="ptl-desc">Worked as Full Stack Developer for 8+ months, building and maintaining web applications, developing REST APIs, managing databases, and delivering production-ready features end-to-end.</p>
              <div class="ptl-meta">
                <span class="tbadge bf">Full Stack</span>
                <span class="chip">MERN</span>
                <span class="chip">Laravel</span>
                <span class="chip">APIs</span>
              </div>
            </article>
          </div>
          <div class="ptl-item reveal reveal-3">
            <div class="ptl-dot"></div>
            <article class="ptl-card">
              <div class="ptl-top">
                <h3 class="ptl-role">Full Stack Developer</h3>
                <span class="ptl-date">2026 – Present</span>
              </div>
              <div class="ptl-place"><i class="fa-solid fa-location-dot"></i> Freelance • Remote</div>
              <p class="ptl-desc">Building MERN and Laravel applications end-to-end — frontend UI, backend APIs, databases, auth, and deployment for production-ready products.</p>
              <div class="ptl-meta">
                <span class="tbadge bf">Full Stack</span>
                <span class="chip">MERN</span>
                <span class="chip">Laravel</span>
                <span class="chip">APIs</span>
              </div>
            </article>
          </div>
          <div class="ptl-item reveal reveal-4">
            <div class="ptl-dot"></div>
            <article class="ptl-card">
              <div class="ptl-top">
                <h3 class="ptl-role">Frontend Developer</h3>
                <span class="ptl-date">2023 – 2024</span>
              </div>
              <div class="ptl-place"><i class="fa-solid fa-laptop-code"></i> Personal Projects</div>
              <p class="ptl-desc">Built 20+ React applications including dashboards, management systems, and portfolios. Strengthened Tailwind, React Router, and component architecture skills.</p>
              <div class="ptl-meta">
                <span class="tbadge bfe">Frontend</span>
                <span class="chip">React</span>
                <span class="chip">Tailwind</span>
                <span class="chip">UI</span>
              </div>
            </article>
          </div>
        </div>
      </div>

      <div>
        <div class="ptl-head reveal">
          <div class="eye">// EDUCATION</div>
          <div class="sh2">Education</div>
        </div>
        <div class="ptl">
          <div class="ptl-item reveal reveal-3">
            <div class="ptl-dot"></div>
            <article class="ptl-card">
              <div class="ptl-top">
                <h3 class="ptl-role">BSCS — Computer Science</h3>
                <span class="ptl-date">2022 – 2026</span>
              </div>
              <div class="ptl-place"><i class="fa-solid fa-building-columns"></i> University • Lahore, Pakistan</div>
              <p class="ptl-desc">Core CS foundation across DSA, OOP, Database Systems, Operating Systems, Computer Networks, and Software Engineering — plus AI/ML (Deep Learning, CNN, MLP, LSTM, KNN, SVM), NLP, and Web Development.</p>
              <div class="ptl-meta">
                <span class="tbadge bed">Education</span>
                <span class="chip">DSA</span>
                <span class="chip">OOP</span>
                <span class="chip">DBMS</span>
                <span class="chip">OS</span>
                <span class="chip">Networks</span>
                <span class="chip">AI / ML</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>`;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
