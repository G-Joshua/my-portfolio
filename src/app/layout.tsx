import type { Metadata } from "next";
import "./globals.css";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Joshua",
  jobTitle: "Backend Engineer",
  email: "mailto:gjoshua2016@gmail.com",
  sameAs: [
    "https://github.com/G-Joshua",
    "https://www.linkedin.com/in/joshua-koil-sahayam-7464363a3",
    "https://x.com/Gjoshua2025"
  ],
  url: "https://g-joshua.vercel.app"
};

export const metadata: Metadata = {
  metadataBase: new URL("https://g-joshua.vercel.app"),
  title: "Joshua | Backend Engineer",
  description:
    "Premium animated portfolio for Joshua, a backend engineer focused on Python, Django, ASP.NET Core, FastAPI, REST APIs, MySQL, and secure scalable systems.",
  keywords: [
    "Joshua",
    "Backend Engineer",
    "Python",
    "Django",
    "ASP.NET Core",
    "FastAPI",
    "REST API",
    "MySQL"
  ],
  openGraph: {
    title: "Joshua | Backend Engineer",
    description: "Secure, scalable, high-performance backend applications. Contact: gjoshua2016@gmail.com",
    url: "https://g-joshua.vercel.app",
    images: ["/profile/joshua-hero.png"],
    type: "website"
  },
  alternates: {
    canonical: "https://g-joshua.vercel.app"
  },
  authors: [{ name: "Joshua", url: "https://github.com/G-Joshua" }],
  creator: "Joshua",
  other: {
    "contact:email": "gjoshua2016@gmail.com",
    "profile:github": "https://github.com/G-Joshua",
    "profile:linkedin": "https://www.linkedin.com/in/joshua-koil-sahayam-7464363a3",
    "profile:twitter": "https://x.com/Gjoshua2025"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
