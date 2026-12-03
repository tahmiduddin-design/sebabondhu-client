"use client";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function PrivateRoute({ children }) {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/login");
    }
  }, [session, isPending, router]);

  if (isPending) {
    return (
      <div className="max-w-6xl mx-auto p-8 space-y-4">
        <div className="skeleton h-12 w-1/3"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="skeleton h-64 w-full"></div>
          <div className="skeleton h-64 w-full"></div>
          <div className="skeleton h-64 w-full"></div>
        </div>
      </div>
    );
  }

  if (!session) return null;

  return children;
}