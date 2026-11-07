import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Fakhar Razzaq | Full Stack Engineer",
};

export default function Page() {
  const html = `<section id="contact" style="padding-top:44px">
    <div class="eye reveal">// CONTACT</div>
    <div class="sh2 reveal">Get In Touch</div>
    <div class="sdiv reveal"></div>

    <div class="cg">
      <div class="ci reveal reveal-1">
        <h3>Let's build something great</h3>
        <p>Looking for a full-stack developer? Let's collaborate on your project!</p>

        <div class="cit"><div class="cic"><i class="fa-solid fa-envelope"></i></div> fakharrazzaqahmad@gmail.com</div>
        <div class="cit"><div class="cic"><i class="fa-solid fa-map-pin"></i></div> Lahore, Punjab, Pakistan</div>
        <div class="cit"><div class="cic"><i class="fa-brands fa-github"></i></div> github.com/Fakhar123871</div>

        <div class="socs">
          <a class="soc soc-gh" href="https://github.com/Fakhar123871" target="_blank" rel="noreferrer" title="GitHub"><i class="fa-brands fa-github"></i></a>
          <a class="soc soc-li" href="https://www.linkedin.com/in/fakhar-razzaq-a989753ba" target="_blank" rel="noreferrer" title="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
          <a class="soc soc-em" href="mailto:fakharrazzaqahmad@gmail.com" title="Email"><i class="fa-solid fa-envelope"></i></a>
        </div>
      </div>

      <form class="cf reveal reveal-2" id="contact-form" novalidate>
        <div class="fr2">
          <div>
            <label class="fl2" for="fn">First Name</label>
            <input class="fi" id="fn" placeholder="Your name">
            <span class="ferr" id="fn-err"></span>
          </div>
          <div>
            <label class="fl2" for="ln">Last Name</label>
            <input class="fi" id="ln" placeholder="Last name">
          </div>
        </div>

        <label class="fl2" for="email">Email</label>
        <input class="fi" type="email" id="email" placeholder="your@email.com">
        <span class="ferr" id="email-err"></span>

        <label class="fl2" for="subject">Subject</label>
        <input class="fi" id="subject" placeholder="Project inquiry">

        <label class="fl2" for="message">Message</label>
        <textarea class="fta" id="message" placeholder="Tell me about your project..."></textarea>
        <span class="ferr" id="message-err"></span>

        <button type="submit" class="sbtn"><i class="fa-solid fa-paper-plane"></i> Send Message</button>
      </form>
    </div>
  </section>`;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
