import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shijimol S | Cyber Security Analyst & Penetration Tester",
  description: "Professional portfolio of Shijimol S, a Cyber Security Analyst, Penetration Tester, and VAPT specialist. Specialized in web application, Android, and network security assessments.",
  keywords: [
    "Shijimol S",
    "Cyber Security Analyst",
    "Penetration Tester",
    "VAPT",
    "Web Application Security",
    "Android App Security",
    "Ethical Hacking",
    "Kerala Security Researcher"
  ],
  authors: [{ name: "Shijimol S" }],
  creator: "Shijimol S",
  metadataBase: new URL("https://shiji369.github.io/portfolio"),
  openGraph: {
    title: "Shijimol S | Cyber Security Analyst & Penetration Tester",
    description: "VAPT specialist and ethical hacker portfolio. Discover assessments, tools, and security research projects.",
    url: "https://shiji369.github.io/portfolio",
    siteName: "Shijimol S Portfolio",
    type: "profile",
    images: [
      {
        url: "/images/photo.jpg",
        width: 600,
        height: 800,
        alt: "Shijimol S - Cyber Security Analyst"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Shijimol S | Cyber Security Analyst & Penetration Tester",
    description: "Cyber security professional specializing in VAPT, Web, and Android security audits.",
    images: ["/images/photo.jpg"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Shijimol S",
    "jobTitle": "Cyber Security Analyst & Penetration Tester",
    "url": "https://shiji369.github.io/portfolio",
    "image": "https://shiji369.github.io/portfolio/images/photo.jpg",
    "sameAs": [
      "https://linkedin.com/in/shijimol-s-72485936b",
      "https://github.com/Shiji369"
    ],
    "alumniOf": [
      {
        "@type": "EducationalOrganization",
        "name": "Mahatma Gandhi University"
      },
      {
        "@type": "EducationalOrganization",
        "name": "Synnefo Solutions"
      }
    ],
    "knowsAbout": [
      "Vulnerability Assessment & Penetration Testing",
      "Web Application Security",
      "Android Application Security",
      "Network Security Testing",
      "API Security Testing",
      "OWASP Top 10",
      "Manual Vulnerability Validation"
    ]
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#0B0B0B] text-[#ECF0F1] antialiased">
        {children}
      </body>
    </html>
  );
}
