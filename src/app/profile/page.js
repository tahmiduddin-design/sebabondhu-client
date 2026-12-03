"use client";
import PrivateRoute from "@/components/PrivateRoute";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const { data: session } = authClient.useSession();

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const image = e.target.image.value;

    const { error } = await authClient.updateUser({
      name,
      image,
    });

    if (error) {
      toast.error("Failed to update profile");
    } else {
      toast.success("Profile updated!");
    }
  };

  return (
    <PrivateRoute>
      <div className="max-w-lg mx-auto px-6 py-12">
        <div className="card bg-base-200 border border-primary/20 p-8 shadow-xl">
          <div className="flex flex-col items-center mb-6">
            <img
              src={session?.user?.image || "https://i.ibb.co/5GzXkwq/user.png"}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover ring ring-primary mb-3"
            />
            <h2 className="text-2xl font-bold">{session?.user?.name}</h2>
            <p className="text-sm opacity-70">{session?.user?.email}</p>
          </div>

          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div>
              <label className="label"><span className="label-text">Display Name</span></label>
              <input name="name" defaultValue={session?.user?.name} required className="input input-bordered w-full" />
            </div>
            <div>
              <label className="label"><span className="label-text">Photo URL</span></label>
              <input name="image" defaultValue={session?.user?.image} required className="input input-bordered w-full" />
            </div>
            <button type="submit" className="btn btn-primary w-full rounded-full">
              Update Profile
            </button>
          </form>
        </div>
      </div>
    </PrivateRoute>
  );
}