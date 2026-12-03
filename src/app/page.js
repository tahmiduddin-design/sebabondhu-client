"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Calendar, MapPin, Users, HeartHandshake, Sprout, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

export default function HomePage() {
  const [recentEvents, setRecentEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/recent`)
      .then((res) => res.json())
      .then((data) => {
        setRecentEvents(data);
        setLoading(false);
      });
  }, []);

  const handleNewsletter = (e) => {
    e.preventDefault();
    toast.success("Subscribed to SebaBondhu community updates!");
    e.target.reset();
  };

  return (
    <div className="space-y-24">
      <section className="max-w-7xl mx-auto px-6 pt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="badge badge-primary badge-outline px-4 py-3 font-semibold">
            Community Driven Impact
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Small Acts of Kindness, <span className="text-primary">Big Social Change.</span>
          </h1>
          <p className="text-base md:text-lg opacity-80 leading-relaxed">
            Join neighbors across Dhaka and beyond to clean parks, plant trees, and distribute winter clothes to those in need.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/upcoming-events" className="btn btn-primary rounded-full px-8">
              Explore Events <ArrowRight size={18} />
            </Link>
            <Link href="/create-event" className="btn btn-outline btn-primary rounded-full px-8">
              Start an Initiative
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <img
            src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=600"
            alt="Food distribution"
            className="rounded-3xl h-64 w-full object-cover shadow-lg border border-primary/20"
          />
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600"
            alt="Tree plantation"
            className="rounded-3xl h-64 w-full object-cover mt-8 shadow-lg border border-primary/20"
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Why Join SebaBondhu?</h2>
          <p className="opacity-75">Everything you need to organize and participate in verified local social drives.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card bg-base-200 border border-primary/20 p-8 h-full">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 text-primary flex items-center justify-center mb-4">
              <HeartHandshake size={26} />
            </div>
            <h3 className="text-xl font-bold mb-2">Direct Local Relief</h3>
            <p className="opacity-75 text-sm leading-relaxed">
              Organize blanket drives, blood donation camps, and emergency food support directly in your ward or upazila.
            </p>
          </div>

          <div className="card bg-base-200 border border-primary/20 p-8 h-full">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 text-primary flex items-center justify-center mb-4">
              <Sprout size={26} />
            </div>
            <h3 className="text-xl font-bold mb-2">Green Neighborhoods</h3>
            <p className="opacity-75 text-sm leading-relaxed">
              Collaborate with youth clubs for canal cleanups, rooftop gardening, and urban tree plantation campaigns.
            </p>
          </div>

          <div className="card bg-base-200 border border-primary/20 p-8 h-full">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 text-primary flex items-center justify-center mb-4">
              <Users size={26} />
            </div>
            <h3 className="text-xl font-bold mb-2">Track Your Volunteering</h3>
            <p className="opacity-75 text-sm leading-relaxed">
              Keep a complete record of every event you host or join with real-time schedule tracking.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Recent Upcoming Events</h2>
            <p className="opacity-75 mt-2">Step up and join the next community drive near you.</p>
          </div>
          <Link href="/upcoming-events" className="btn btn-outline btn-primary rounded-full">
            View All
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="skeleton h-80 w-full rounded-2xl"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentEvents.map((event) => (
              <div key={event._id} className="card bg-base-200 border border-primary/20 shadow-md flex flex-col justify-between h-full">
                <figure className="h-52 w-full overflow-hidden">
                  <img src={event.thumbnail} alt={event.title} className="w-full h-full object-cover" />
                </figure>
                <div className="card-body flex-grow flex flex-col justify-between">
                  <div>
                    <span className="badge badge-primary badge-sm mb-2">{event.eventType}</span>
                    <h3 className="card-title text-lg font-bold">{event.title}</h3>
                    <div className="mt-3 space-y-1 text-sm opacity-80">
                      <p className="flex items-center gap-2"><MapPin size={15} className="text-primary" /> {event.location}</p>
                      <p className="flex items-center gap-2"><Calendar size={15} className="text-primary" /> {event.eventDate}</p>
                    </div>
                  </div>
                  <div className="card-actions mt-5">
                    <Link href={`/events/${event._id}`} className="btn btn-primary btn-block rounded-xl">
                      View Event
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">Moments of Impact</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=500" alt="Gallery 1" className="rounded-2xl h-56 w-full object-cover" />
          <img src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=500" alt="Gallery 2" className="rounded-2xl h-56 w-full object-cover" />
          <img src="https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=500" alt="Gallery 3" className="rounded-2xl h-56 w-full object-cover" />
          <img src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=500" alt="Gallery 4" className="rounded-2xl h-56 w-full object-cover" />
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6">
        <div className="bg-base-200 border border-primary/30 rounded-3xl p-8 md:p-14 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Stay Updated on Local Drives</h2>
          <p className="opacity-80 max-w-xl mx-auto">
            Get weekly alerts whenever new plantation, blood donation, or relief events are announced in your area.
          </p>
          <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="input input-bordered w-full rounded-full"
            />
            <button type="submit" className="btn btn-primary rounded-full px-8">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}