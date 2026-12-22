import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { personal } from "@/data/personal";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://kanaka-rao.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Kanaka Rao Mutyala | Senior Test Automation Engineer | SDET | QA Lead",
    template: "%s | Kanaka Rao Mutyala",
  },
  description:
    "Portfolio of Kanaka Rao Mutyala — Senior Test Automation Engineer / SDET / QA Lead with 7+ years across Appium (Android & iOS), Selenium, Python, Java, Pytest, TestNG, REST API automation, device-level validation on Google Pixel, and AI feature testing — for Virtusa, Wipro, EA Sports, and UnitedHealth Group.",
  keywords: [
    "Kanaka Rao Mutyala",
    "Senior Test Automation Engineer",
    "SDET",
    "QA Lead",
    "Appium",
    "Selenium WebDriver",
    "Python",
    "Java",
    "Pytest",
    "TestNG",
    "Page Object Model",
    "REST API Automation",
    "Mobile Testing",
    "Android",
    "iOS",
    "ADB",
    "Bluetooth",
    "Google Pixel",
    "AI Feature Testing",
    "ML Output Validation",
    "Bank of America",
    "Energy Safe Victoria",
    "EA Sports",
    "UnitedHealth Group",
    "OptumRx",
    "Jenkins",
    "Azure DevOps",
    "Jira",
    "Buganizer",
    "Allure",
    "Virtusa",
    "Wipro",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title:
      "Kanaka Rao Mutyala | Senior Test Automation Engineer | SDET | QA Lead",
    description:
      "Portfolio of Kanaka Rao Mutyala — 7+ years in Appium, Selenium, Python, Java, REST API automation, device-level validation on Google Pixel, and AI feature testing.",
    siteName: `${personal.name} — Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Kanaka Rao Mutyala | Senior Test Automation Engineer",
    description:
      "7+ years in mobile and web automation, Pixel device testing, and AI feature validation.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: "Senior Test Automation Engineer / SDET / QA Lead",
  email: `mailto:${personal.email}`,
  telephone: personal.phone,
  url: siteUrl,
  sameAs: [personal.links.linkedin],
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "Virtusa",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Sri Indu Institute of Engineering and Technology, JNTU Hyderabad",
  },
  knowsAbout: [
    "Test Automation",
    "SDET",
    "Appium",
    "Selenium WebDriver",
    "Python",
    "Java",
    "Pytest",
    "TestNG",
    "Page Object Model",
    "REST API Automation",
    "Mobile Testing",
    "Android",
    "iOS",
    "ADB",
    "Bluetooth Profile Testing",
    "Google Pixel Device Testing",
    "AI Feature Testing",
    "ML Output Validation",
    "Jenkins",
    "Azure DevOps",
    "Jira",
    "Buganizer",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Script
          id="ld-person"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
