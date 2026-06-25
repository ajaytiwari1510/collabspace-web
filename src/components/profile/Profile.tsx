import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/authStore";

export function Profile() {
  console.log("Profile component is rendering!");
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const token = useAuthStore((s) => s.accessToken);

  useEffect(() => {
    console.log("Token in store:", token);
    
    if (!token) {
      console.log("No token found, skipping fetch.");
      setLoading(false);
      return;
    }

    console.log("Attempting to fetch profile...");
    fetch("/api/v1/profile/me", {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    })
      .then((res) => {
        console.log("Response status:", res.status);
        return res.json();
      })
      .then((data) => {
        console.log("Data received:", data);
        if (data.success) {
          setProfile(data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, [token]);

  if (loading) return <div>Loading your profile...</div>;
  if (!token) return <div>You are not logged in.</div>;
  if (!profile) return <div>Could not load profile data.</div>;

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc" }}>
      <h1>User Profile</h1>
      <p><strong>Name:</strong> {profile.name}</p>
      <p><strong>Email:</strong> {profile.email}</p>
      <p><strong>Display Name:</strong> {profile.profile?.displayName}</p>
      <p><strong>Availability:</strong> {profile.profile?.availability}</p>
    </div>
  );
}