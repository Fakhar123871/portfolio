/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChromeEffects from "@/components/ChromeEffects";

export const metadata: Metadata = {
  title: "Fakhar Razzaq — Full Stack Engineer",
  description:
    "Full Stack Engineer specializing in MERN Stack and Laravel. Building scalable web apps. BSCS graduate based in Lahore, Pakistan.",
  keywords: ["Full Stack Developer", "MERN", "Laravel", "React", "Node.js", "Fakhar Razzaq", "portfolio"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Fira+Code:wght@400;500&family=Sora:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('fr-theme');var dark=t!=='light';document.body.classList.toggle('light',!dark);}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <div className="preloader">
          <div className="pl-mark">
            <div className="pl-logo">FR</div>
            <div className="pl-bar"></div>
          </div>
        </div>
        <div className="scroll-progress"></div>
        <div className="cursor-glow"></div>
        <canvas id="particles"></canvas>
        <div className="bg-anim">
          <div className="orb orb1"></div>
          <div className="orb orb2"></div>
          <div className="orb orb3"></div>
          <div className="orb orb4"></div>
        </div>
        <div className="grid-bg"></div>

        <Navbar />
        <div className="page wrap">{children}</div>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.querySelectorAll('.reveal').forEach(function(e){e.classList.add('in');});",
          }}
        />
        <Footer />
        <button className="totop" aria-label="Back to top">
          <i className="fa-solid fa-arrow-up"></i>
        </button>
        <ChromeEffects />
      </body>
    </html>
  );
}
