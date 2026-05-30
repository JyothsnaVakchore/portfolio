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
  title: "Jyothsna Vakchore | Cloud & DevOps Engineer Portfolio",
  description: "Professional portfolio of Jyothsna Vakchore, a Cloud & DevOps Engineer specializing in Azure, Azure AKS, CI/CD automation, Docker, Kubernetes, Terraform, and system monitoring.",
  keywords: [
    "Jyothsna Vakchore",
    "Cloud DevOps Engineer",
    "Azure DevOps",
    "Kubernetes Specialist",
    "Terraform IaC",
    "CI/CD Pipeline Automation",
    "Docker Containerization",
    "AKS Infrastructure",
    "Bangalore DevOps Engineer"
  ],
  authors: [{ name: "Jyothsna Vakchore" }],
  openGraph: {
    title: "Jyothsna Vakchore | Cloud & DevOps Engineer Portfolio",
    description: "Building scalable cloud infrastructure, automating CI/CD deployments, and delivering reliable cloud systems.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="bg-background text-foreground min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
