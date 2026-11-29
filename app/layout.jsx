import { Poppins } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";
import ChatWidget from "./components/ChatWidget/ChatWidget";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata = {
  title: "Sayed Mohamed | Full Stack Developer",
  description:
    "Front-End Developer | Full Stack Developer | Shopify Developer | Backend Developer | MERN STACK Developer | Javascript Developer | Next.JS Developer | Node.JS Developer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={
          poppins.className +
          ` bg-[url('/background.jpg')] bg-white bg-repeat-round`
        }
      >
        {children}
        <ChatWidget />
        <Analytics />
        <Script id="clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "xdn0ohy0x7");
          `}
        </Script>
      </body>
    </html>
  );
}
