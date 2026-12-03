"use client";
import PrivateRoute from "@/components/PrivateRoute";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function CreateEventPage() {
  const { data: session } = authClient.useSession();
  const router = useRouter();

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value.trim();
    const description = form.description.value.trim();
    const eventType = form.eventType.value;
    const thumbnail = form.thumbnail.value.trim();
    const location = form.location.value.trim();
    const eventDate = form.eventDate.value;

    if (eventDate < minDate) {
      return toast.error("Please select a valid future date");
    }

    const newEvent = {
      title,
      description,
      eventType,
      thumbnail,
      location,
      eventDate,
      creatorEmail: session.user.email,
      creatorName: session.user.name,
    };

    const token = localStorage.getItem("access-token");
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(newEvent),
    });

    if (res.ok) {
      toast.success("Event created successfully!");
      router.push("/upcoming-events");
    } else {
      toast.error("Failed to create event");
    }
  };

  return (
    <PrivateRoute>
      <div className="max-w-2xl mx-auto px-6 py-12">
        <div className="card bg-base-200 border border-primary/20 p-8 shadow-xl">
          <h1 className="text-3xl font-bold mb-6 text-center">Create Social Event</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label"><span className="label-text">Event Title</span></label>
              <input name="title" type="text" required placeholder="Winter Clothes Distribution" className="input input-bordered w-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label"><span className="label-text">Event Type</span></label>
                <select name="eventType" required className="select select-bordered w-full">
                  <option value="Cleanup">Cleanup</option>
                  <option value="Plantation">Plantation</option>
                  <option value="Donation">Donation</option>
                  <option value="Blood Camp">Blood Camp</option>
                  <option value="Education">Education</option>
                </select>
              </div>

              <div>
                <label className="label"><span className="label-text">Event Date</span></label>
                <input name="eventDate" type="date" min={minDate} required className="input input-bordered w-full" />
              </div>
            </div>

            <div>
              <label className="label"><span className="label-text">Location</span></label>
              <input name="location" type="text" required placeholder="Mirpur 10, Dhaka" className="input input-bordered w-full" />
            </div>

            <div>
              <label className="label"><span className="label-text">Thumbnail Image URL</span></label>
              <input name="thumbnail" type="url" required placeholder="https://images.unsplash.com/..." className="input input-bordered w-full" />
            </div>

            <div>
              <label className="label"><span className="label-text">Description</span></label>
              <textarea name="description" required rows="4" placeholder="Describe the goal and schedule..." className="textarea textarea-bordered w-full"></textarea>
            </div>

            <button type="submit" className="btn btn-primary w-full rounded-full mt-4">
              Publish Event
            </button>
          </form>
        </div>
      </div>
    </PrivateRoute>
  );
}