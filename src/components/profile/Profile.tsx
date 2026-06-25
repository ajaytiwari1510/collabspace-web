import { useEffect, useState } from "react";
import { apiClient } from "@/lib/axios";

export function Profile() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    apiClient.get("/profile/me")
      .then((res) => {
        if (res.data.success) {
          setProfile(res.data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Profile fetch error:", err);
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading your profile...</div>;
  if (error || !profile) return <div>Could not load profile data.</div>;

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
