import React from "react";
import { useAuth0 } from "@auth0/auth0-react";
import "./Profile.css";

export default function Profile() {
  const { user } = useAuth0();

  if (!user) return <p>Please sign in to view your profile.</p>;

  return (
    <div className="profile-container">
      <h2>User Profile</h2>
      <ul>
        <li><strong>Username:</strong> {user.nickname || user.name}</li>
        <li><strong>Name:</strong> {user.name}</li>
        <li><strong>Email:</strong> {user.email}</li>
        <li><strong>Contact Number:</strong> {user.phone_number || "N/A"}</li>
        <li><strong>Country:</strong> {user.country || "N/A"}</li>
      </ul>
    </div>
  );
}