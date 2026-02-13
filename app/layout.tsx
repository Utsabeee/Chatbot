import type { Metadata } from "next";
import "./globals.css";
import ChatWidget from "./components/ChatWidget";

export const metadata: Metadata = {
  title: "Utsab.co | AI Chatbot Solutions",
  description:
    "Professional AI chatbot solutions by Utsab.co - Building intelligent customer support that works 24/7.",
  openGraph: {
    title: "Utsab.co | AI Chatbot Solutions",
    description: "Professional AI chatbot solutions by Utsab.co - Intelligent customer support powered by OpenRouter.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <a href="#human" className="skip-link">
          Skip to chat input
        </a>
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
