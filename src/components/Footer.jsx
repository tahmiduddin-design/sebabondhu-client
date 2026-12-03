import Link from "next/link";
import { Leaf } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-base-200 border-t border-primary/20 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold mb-3">
            <span className="p-2 rounded-xl bg-primary text-primary-content">
              <Leaf size={20} />
            </span>
            <span>Seba<span className="text-primary">Bondhu</span></span>
          </Link>
          <p className="text-sm opacity-80 leading-relaxed">
            Connecting local volunteers to create cleaner neighborhoods, greener parks, and stronger communities across Bangladesh.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-3 text-primary">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-primary">Home</Link></li>
            <li><Link href="/upcoming-events" className="hover:text-primary">Upcoming Events</Link></li>
            <li><Link href="/create-event" className="hover:text-primary">Organize an Event</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-3 text-primary">Connect With Us</h3>
          <p className="text-sm opacity-80 mb-4">Daffodil Smart City, Ashulia, Dhaka</p>
          <div className="flex gap-4">
            <a href="https://x.com" target="_blank" className="btn btn-circle btn-sm btn-outline btn-primary">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="text-center py-4 border-t border-primary/10 text-xs opacity-70">
        © {new Date().getFullYear()} SebaBondhu Community Platform. All rights reserved.
      </div>
    </footer>
  );
}