"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Calendar, MapPin, Tag, User } from "lucide-react";
import toast from "react-hot-toast";

export default function EventDetailsPage() {
  const { id } = useParams();
  const { data: session } = authClient.useSession();
  const router = useRouter();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${id}`)
      .then((res) => res.json())
      .then((data) => setEvent(data));
  }, [id]);

  const handleJoin = async () => {
    if (!session?.user) {
      toast.error("Please login first to join this event");
      return router.push("/login");
    }

    const token = localStorage.getItem("access-token");
    const joinPayload = {
      eventId: event._id,
      title: event.title,
      thumbnail: event.thumbnail,
      location: event.location,
      eventType: event.eventType,
      eventDate: event.eventDate,
      userEmail: session.user.email,
      userName: session.user.name,
    };

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/joined-events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(joinPayload),
    });

    const data = await res.json();
    if (res.ok) {
      toast.success("You have joined this event!");
      router.push("/joined-events");
    } else {
      toast.error(data.message || "Could not join event");
    }
  };

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto p-10">
        <div className="skeleton h-96 w-full rounded-3xl"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="card bg-base-200 border border-primary/20 overflow-hidden shadow-xl">
        <img src={event.thumbnail} alt={event.title} className="w-full h-80 md:h-96 object-cover" />
        <div className="p-8 space-y-6">
          <div className="flex flex-wrap gap-3 items-center">
            <span className="badge badge-primary px-4 py-3">{event.eventType}</span>
            <span className="flex items-center gap-1 text-sm opacity-80">
              <Calendar size={16} className="text-primary" /> {event.eventDate}
            </span>
            <span className="flex items-center gap-1 text-sm opacity-80">
              <MapPin size={16} className="text-primary" /> {event.location}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold">{event.title}</h1>
          <p className="leading-relaxed opacity-85">{event.description}</p>

          <div className="pt-4 border-t border-primary/15 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-sm opacity-80">
              <User size={16} className="text-primary" />
              <span>Organized by: <strong>{event.creatorName || event.creatorEmail}</strong></span>
            </div>
            <button onClick={handleJoin} className="btn btn-primary rounded-full px-10">
              Join Event
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}