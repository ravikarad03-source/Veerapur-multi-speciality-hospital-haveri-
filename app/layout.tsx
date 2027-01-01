import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Ravi Karad | Veerapur Multi-Speciality Hospital",
  description: "Book hospital or online gynecology consultations with Dr. Ravi Karad.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
