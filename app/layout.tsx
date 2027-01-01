import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Ravi Karad | Consultant Gynecologist & Laparoscopic Surgeon, Haveri",
  description: "Book consultations with Dr. Ravi Karad, Consultant Gynecologist and Laparoscopic Surgeon in Haveri.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
