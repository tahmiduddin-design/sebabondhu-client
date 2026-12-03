"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Calendar, MapPin } from "lucide-react";

export default function UpcomingEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`)
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold">All Upcoming Events</h1>
        <p className="opacity-75 mt-2">Browse verified community drives scheduled ahead.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="skeleton h-80 w-full rounded-2xl"></div>
          ))}
        </div>
      ) : events.length === 0 ? (
        <p className="text-center py-16 opacity-70">No upcoming events found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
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
    </div>
  );
}