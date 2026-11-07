import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Fakhar Razzaq | Full Stack Engineer",
};

export default function Page() {
  const html = `<section id="about" style="padding-top:44px">
    <div class="eye reveal">// ABOUT ME</div>
    <div class="sh2 reveal">Who I Am</div>
    <div class="sdiv reveal"></div>

    <div class="about-grid">
      <div class="av-box reveal">
        <div class="av">👨‍💻</div>
        <div class="av-name">Fakhar Razzaq</div>
        <div class="av-role">&lt;FullStack Dev /&gt;</div>
        <div class="chips">
          <span class="chip">MERN</span><span class="chip">Laravel</span>
          <span class="chip">React</span><span class="chip">Node.js</span>
          <span class="chip">MongoDB</span><span class="chip">MySQL</span>
          <span class="chip">BSCS</span><span class="chip">DSA</span>
          <span class="chip">OOP</span><span class="chip">DBMS</span>
        </div>
      </div>

      <div class="abt reveal reveal-1">
        <p>Full Stack Developer &amp; <strong>BSCS graduate (2022 – 2026)</strong> with 1+ years building production web solutions using the MERN stack and Laravel. Focused on clean code, great UX, and scalable architecture.</p>
        <p>My Computer Science degree gave me more than just a piece of paper — it built a rock-solid engineering foundation. I understand <strong>how</strong> and <strong>why</strong> software works under the hood, not just how to glue frameworks together, which is what lets me write code that's efficient, maintainable, and built to scale:</p>
        <ul style="list-style:none;padding:0;margin:0 0 10px;display:grid;grid-template-columns:1fr 1fr;gap:6px 14px">
          <li style="font-size:12.5px;color:var(--text2)"><i class="fa-solid fa-diagram-project" style="color:var(--p1);width:16px"></i> Data Structures &amp; Algorithms</li>
          <li style="font-size:12.5px;color:var(--text2)"><i class="fa-solid fa-cubes" style="color:var(--p1);width:16px"></i> Object-Oriented Programming</li>
          <li style="font-size:12.5px;color:var(--text2)"><i class="fa-solid fa-database" style="color:var(--p1);width:16px"></i> Database Systems (DBMS)</li>
          <li style="font-size:12.5px;color:var(--text2)"><i class="fa-solid fa-microchip" style="color:var(--p1);width:16px"></i> Operating Systems</li>
          <li style="font-size:12.5px;color:var(--text2)"><i class="fa-solid fa-network-wired" style="color:var(--p1);width:16px"></i> Computer Networks</li>
          <li style="font-size:12.5px;color:var(--text2)"><i class="fa-solid fa-sitemap" style="color:var(--p1);width:16px"></i> Software Engineering &amp; System Design</li>
        </ul>
        <p>On top of that, I bring hands-on <strong>AI/ML</strong> knowledge — Deep Learning (CNN, MLP, LSTM, KNN, SVM), NLP, and modern LLMs — which sharpens how I approach problem-solving and data-driven features in real applications.</p>

        <div class="ig">
          <div class="ii"><i class="fa-solid fa-map-pin"></i> Lahore, Pakistan</div>
          <div class="ii"><i class="fa-solid fa-envelope"></i> fakharrazzaqahmad@gmail.com</div>
          <div class="ii"><i class="fa-solid fa-graduation-cap"></i> BSCS Graduate • 2022 – 2026</div>
          <div class="ii"><i class="fa-brands fa-github"></i> Fakhar123871</div>
          <div class="ii"><i class="fa-brands fa-linkedin-in"></i> fakhar-razzaq</div>
        </div>

        <a
          class="btn-cv"
          style="margin-top:18px;font-size:12px;padding:9px 20px;border-radius:20px;cursor:pointer;font-weight:700"
          href="/assets/Fakhar_Razzaq_Resume.pdf"
          download
        >
          <i class="fa-solid fa-download"></i> Download CV
        </a>

        <div class="timeline-mini">
          <div class="tm-item"><div class="tm-n">1+</div><div class="tm-l">Years Experience</div></div>
          <div class="tm-item"><div class="tm-n">20+</div><div class="tm-l">Projects Shipped</div></div>
          <div class="tm-item"><div class="tm-n">20+</div><div class="tm-l">Skills</div></div>
          <div class="tm-item"><div class="tm-n">2</div><div class="tm-l">Core Stacks — MERN &amp; Laravel</div></div>
        </div>
      </div>
    </div>
  </section>`;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
