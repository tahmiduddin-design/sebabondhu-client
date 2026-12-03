"use client";
import PrivateRoute from "@/components/PrivateRoute";
import { authClient } from "@/lib/auth-client";
import { useEffect, useState } from "react";
import { Calendar, MapPin } from "lucide-react";

export default function JoinedEventsPage() {
  const { data: session } = authClient.useSession();
  const [joined, setJoined] = useState([]);

  useEffect(() => {
    if (session?.user?.email) {
      const token = localStorage.getItem("access-token");
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/joined-events?email=${session.user.email}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => setJoined(data));
    }
  }, [session]);

  return (
    <PrivateRoute>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">My Joined Events</h1>
        {joined.length === 0 ? (
          <p className="opacity-70">You have not joined any events yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {joined.map((item) => (
              <div key={item._id} className="card bg-base-200 border border-primary/20 overflow-hidden">
                <img src={item.thumbnail} alt={item.title} className="h-48 w-full object-cover" />
                <div className="p-6 space-y-2">
                  <span className="badge badge-primary badge-sm">{item.eventType}</span>
                  <h3 className="font-bold text-lg">{item.title}</h3>
                  <p className="text-sm flex items-center gap-2 opacity-80">
                    <MapPin size={14} className="text-primary" /> {item.location}
                  </p>
                  <p className="text-sm flex items-center gap-2 opacity-80">
                    <Calendar size={14} className="text-primary" /> {item.eventDate}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PrivateRoute>
  );
}