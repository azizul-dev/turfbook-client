import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

// One font for the whole site
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TurfBook | Book a turf in minutes",
  description:
    "Find a turf near you, pick a free hourly slot, pay online and play. Turf owners manage bookings from one dashboard.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="turfbook">
      <body className={`${jakarta.className} min-h-screen flex flex-col antialiased`}>
        {children}
        {/* Shows small pop-up messages (toast.success / toast.error) anywhere in the app */}
        <Toaster theme="dark" position="top-center" richColors />
      </body>
    </html>
  );
}
