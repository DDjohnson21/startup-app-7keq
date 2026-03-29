import './globals.css';
import { Navbar } from "@/components/Navbar";
export const metadata = { title: "SimpleTrack - Minimal Tasks, Maximum Focus", description: "Reclaim your day with SimpleTrack, the minimalist task tracker that keeps you focused on what truly matters: your tasks." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="bg-gray-950 text-gray-100 min-h-screen"><Navbar />{children}</body></html>);
}