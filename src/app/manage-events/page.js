"use client";
import PrivateRoute from "@/components/PrivateRoute";
import { authClient } from "@/lib/auth-client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ManageEventsPage() {
  const { data: session } = authClient.useSession();
  const [myEvents, setMyEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  const fetchMyEvents = () => {
    if (!session?.user?.email) {
      setLoading(false);
      return;
    }

    const token = localStorage.getItem("access-token");
    if (!token) {
      setLoading(false);
      return;
    }

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/my-events?email=${encodeURIComponent(session.user.email)}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        const cleanList = Array.isArray(data) ? data.filter(Boolean) : [];
        setMyEvents(cleanList);
        setLoading(false);
      })
      .catch(() => {
        setMyEvents([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchMyEvents();
  }, [session]);

  const handleDelete = async (id) => {
    if (!id) return;
    const token = localStorage.getItem("access-token");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        toast.success("Event deleted");
        setMyEvents((prev) => prev.filter((ev) => ev && ev._id !== id));
      } else {
        toast.error("Failed to delete event");
      }
    } catch {
      toast.error("Network error while deleting");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingEvent?._id) return;

    const form = e.target;
    const updated = {
      title: form.title.value.trim(),
      description: form.description.value.trim(),
      eventType: form.eventType.value,
      thumbnail: form.thumbnail.value.trim(),
      location: form.location.value.trim(),
      eventDate: form.eventDate.value,
    };

    if (!updated.title || !updated.description || !updated.thumbnail || !updated.location || !updated.eventDate) {
      toast.error("Please fill in all fields");
      return;
    }

    if (updated.eventDate < minDate) {
      toast.error("Event date must be in the future");
      return;
    }

    const token = localStorage.getItem("access-token");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${editingEvent._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updated),
      });

      if (res.ok) {
        toast.success("Event updated successfully");
        setEditingEvent(null);
        fetchMyEvents();
      } else {
        toast.error("Failed to update event");
      }
    } catch {
      toast.error("Network error while updating");
    }
  };

  return (
    <PrivateRoute>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Manage My Events</h1>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="skeleton h-96 w-full rounded-2xl"></div>
            ))}
          </div>
        ) : myEvents.length === 0 ? (
          <div className="bg-base-200 rounded-2xl border border-primary/20 p-8 text-center opacity-80">
            You have not created any events yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myEvents
              .filter((ev) => ev && ev._id)
              .map((ev) => (
                <div
                  key={ev._id}
                  className="card bg-base-200 border border-primary/20 rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <figure className="h-48 w-full overflow-hidden">
                      <img
                        src={ev.thumbnail}
                        alt={ev.title}
                        className="w-full h-full object-cover"
                      />
                    </figure>
                    <div className="p-5 space-y-2">
                      <span className="badge badge-primary badge-sm">{ev.eventType}</span>
                      <h2 className="text-xl font-bold line-clamp-1">{ev.title}</h2>
                      <p className="text-sm opacity-80">{ev.location}</p>
                      <p className="text-sm opacity-80">{ev.eventDate}</p>
                    </div>
                  </div>

                  <div className="p-5 pt-0 flex gap-3">
                    <button
                      onClick={() => setEditingEvent(ev)}
                      className="btn btn-sm btn-primary flex-1"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDelete(ev._id)}
                      className="btn btn-sm btn-error flex-1"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}

        {editingEvent && editingEvent._id && (
          <dialog open className="modal modal-open">
            <div className="modal-box bg-base-200 border border-primary/30">
              <h3 className="font-bold text-xl mb-4">Update Event</h3>
              <form onSubmit={handleUpdate} className="space-y-3">
                <input
                  name="title"
                  defaultValue={editingEvent.title || ""}
                  required
                  className="input input-bordered w-full"
                />
                <select
                  name="eventType"
                  defaultValue={editingEvent.eventType || "Cleanup"}
                  className="select select-bordered w-full"
                >
                  <option value="Cleanup">Cleanup</option>
                  <option value="Plantation">Plantation</option>
                  <option value="Donation">Donation</option>
                  <option value="Blood Camp">Blood Camp</option>
                  <option value="Education">Education</option>
                </select>
                <input
                  name="eventDate"
                  type="date"
                  min={minDate}
                  defaultValue={editingEvent.eventDate || ""}
                  required
                  className="input input-bordered w-full"
                />
                <input
                  name="location"
                  defaultValue={editingEvent.location || ""}
                  required
                  className="input input-bordered w-full"
                />
                <input
                  name="thumbnail"
                  defaultValue={editingEvent.thumbnail || ""}
                  required
                  className="input input-bordered w-full"
                />
                <textarea
                  name="description"
                  defaultValue={editingEvent.description || ""}
                  required
                  className="textarea textarea-bordered w-full"
                ></textarea>
                <div className="modal-action">
                  <button type="button" onClick={() => setEditingEvent(null)} className="btn btn-ghost">
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </dialog>
        )}
      </div>
    </PrivateRoute>
  );
}