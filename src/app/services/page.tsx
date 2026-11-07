import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services — Fakhar Razzaq | Full Stack Engineer",
};

export default function Page() {
  const html = `<section id="services" style="padding-top:44px">
    <div class="eye reveal">// SERVICES</div>
    <div class="sh2 reveal">What I Offer</div>
    <div class="sdiv reveal"></div>

    <div class="svc-g">
      <div class="sv reveal reveal-1"><div class="sv-i">⚛️</div><div class="sv-t">Frontend Development</div><div class="sv-d">React apps with animations and responsive design.</div></div>
      <div class="sv reveal reveal-2"><div class="sv-i">🔴</div><div class="sv-t">Laravel Backend</div><div class="sv-d">Scalable PHP backends with APIs and databases.</div></div>
      <div class="sv reveal reveal-3"><div class="sv-i">🟩</div><div class="sv-t">Node.js APIs</div><div class="sv-d">Express REST APIs with JWT authentication.</div></div>
      <div class="sv reveal reveal-4"><div class="sv-i">🏥</div><div class="sv-t">Management Systems</div><div class="sv-d">Clinic, student, library CRUD solutions.</div></div>
      <div class="sv reveal reveal-5"><div class="sv-i">🚀</div><div class="sv-t">Full Stack MERN</div><div class="sv-d">End-to-end applications from design to deployment.</div></div>
      <div class="sv reveal reveal-6"><div class="sv-i">🤖</div><div class="sv-t">AI/ML Solutions</div><div class="sv-d">Deep Learning and machine learning implementations.</div></div>
      <div class="sv reveal reveal-6"><div class="sv-i">🧠</div><div class="sv-t">AI Engineering</div><div class="sv-d">FastAPI, RAG, LLM agents, embeddings &amp; AI integrations.</div></div>
    </div>

    <div class="reveal">
      <div class="eye" style="margin-top:40px">// HOW IT WORKS</div>
      <div class="sh2" style="font-size:18px">My Process</div>
      <div class="sdiv"></div>
    </div>
    <div class="process-row reveal">
      <div class="proc"><div class="proc-n">Step 1</div><div class="proc-t">Discovery</div><div class="proc-d">Understand goals, scope, and requirements.</div></div>
      <div class="proc"><div class="proc-n">Step 2</div><div class="proc-t">Design</div><div class="proc-d">Plan architecture, UI flow, and data models.</div></div>
      <div class="proc"><div class="proc-n">Step 3</div><div class="proc-t">Build</div><div class="proc-d">Develop frontend, backend, and integrations.</div></div>
      <div class="proc"><div class="proc-n">Step 4</div><div class="proc-t">Deploy</div><div class="proc-d">Test, launch, and support post-release.</div></div>
    </div>

    <section>
      <div class="cta-banner reveal" style="margin-top:44px">
        <div class="cta-glow"></div>
        <div class="cta-text">
          <div class="eye">// LET'S TALK</div>
          <div class="sh2" style="margin-bottom:8px">Have a project in mind?</div>
          <p class="ssub" style="margin:0">Tell me what you're building — I'll get back with next steps.</p>
        </div>
        <div class="cta-actions">
          <a class="btn-p" href="/contact"><i class="fa-solid fa-paper-plane"></i> Get In Touch</a>
        </div>
      </div>
    </section>
  </section>`;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
