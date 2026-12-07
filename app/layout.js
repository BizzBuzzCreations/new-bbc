import localFont from "next/font/local";
import "./globals.css";
import Script from "next/script";
import { ToastContainer, Bounce } from "react-toastify";
import BizzBeeWidget from "@/components/bizzbee/BizzBeeWidget";
import AllScripts from "@/components/sections/allScripts";
import MotionPreferences from "@/components/ui/motionPreferences";
import ScrollReveal from "@/components/sections/scrollReveal";

// Self-hosted (public/fonts) instead of next/font/google: the Google loader
// fetches fonts at build time, and the build server can't always reach
// fonts.googleapis.com — which fails the whole build.
const firaSans = localFont({
  src: [
    { path: "../public/fonts/fira-sans-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/fira-sans-600.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/fira-sans-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-fira",
  display: "swap",
});

// IBM Plex Sans is a variable font — one file covers weights 300–600.
const ibmPlexSans = localFont({
  src: [
    { path: "../public/fonts/ibm-plex-sans-var.woff2", weight: "300 600", style: "normal" },
  ],
  variable: "--font-ibm",
  display: "swap",
});

// Google Tag Manager, asked for by SEO. The snippet is in every page's HTML,
// but the container is only downloaded on the first interaction or after 10s
// (same as Analytics in allScripts.js) to keep mobile pages fast. Never on
// /admin: tags added in GTM could read what is on the page.
const GTM_ID = "GTM-TQCRDSJG";
const GTM_SNIPPET = `(function(w,d){
if(w.location.pathname.indexOf('/admin')===0)return;
var ev=['scroll','pointerdown','keydown','touchstart'],done=false,t;
function load(){
if(done)return;done=true;w.clearTimeout(t);
ev.forEach(function(e){w.removeEventListener(e,load);});
w.dataLayer=w.dataLayer||[];
w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var s=d.createElement('script');s.async=true;
s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
d.head.appendChild(s);
}
t=w.setTimeout(load,10000);
ev.forEach(function(e){w.addEventListener(e,load,{passive:true});});
})(window,document);`;

export const metadata = {
  metadataBase: new URL("https://bizzbuzzcreations.com"),
  title: "Best Digital Marketing Agency in India | BizzBuzz Creations",
  description:
    "Grow your business with BizzBuzz Creations – India’s top digital marketing and BPO company. We offer SEO, SMM, and lead generation services.",
  // Site-wide default for the small "site name" Google shows next to the
  // favicon in search results (og:site_name) — every page inherits this
  // unless its own generateMetadata sets its own `openGraph.siteName`.
  openGraph: {
    siteName: "BizzBuzz Creations",
  },
  icons: {
    icon: "/favicon.png",
  },
  verification: {
    google: "_yhFukoN21T2rvlGknRLEvX5T3XsCjcLC0ZdzHZjoFI",
    other: {
      "p:domain_verify": "1c0c103eb8cb2c0957033cb67af15017",
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Dashboard uploads (hero images, blog covers, CTA images) are
            served from Cloudinary — on several pages the mobile LCP image.
            Opening that connection (DNS + TCP + TLS) while the HTML is still
            arriving, instead of after the <img> is found, takes it off the
            LCP. A plain tag, not ReactDOM.preconnect(): that becomes an HTTP
            Link header, which is dropped on cached (ISR) pages. */}
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <script id="gtm" dangerouslySetInnerHTML={{ __html: GTM_SNIPPET }} />
        <AllScripts />
      </head>
      <body
        className={`${firaSans.variable} ${ibmPlexSans.variable} antialiased`}
        suppressHydrationWarning
      >
        {/* GTM's fallback for visitors without JavaScript. */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            title="Google Tag Manager"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* No Flowbite JS (was FlowbiteInit, running initFlowbite() on
            every page): nothing on the site uses a Flowbite JS component
            (no data-modal-toggle/data-dropdown-toggle etc.), so it was
            ~30KB of parse/execute per page for nothing. Flowbite's CSS
            (globals.css) is still used and stays. */}
        <MotionPreferences>
          <BizzBeeWidget />
          <ScrollReveal />
          <main>{children}</main>
        </MotionPreferences>
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Bounce}
        />
      </body>
    </html>
  );
}
