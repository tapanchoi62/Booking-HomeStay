import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "HomeStay Booking",
  description: "MVP dat phong homestay voi PWA, thanh toan va admin.",
  manifest: "/manifest.json"
};

export const viewport: Viewport = {
  themeColor: "#0f766e"
};

const navItems = [
  { href: "/rooms", label: "Phong" },
  { href: "/my-bookings", label: "Booking cua toi" },
  { href: "/admin/rooms", label: "Admin" }
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
          <div className="shell flex h-16 items-center justify-between gap-4">
            <Link href="/" className="text-lg font-bold tracking-tight text-primary">
              HomeStay Booking
            </Link>
            <nav className="flex items-center gap-2 text-sm">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-md px-3 py-2 font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
