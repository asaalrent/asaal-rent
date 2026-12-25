"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import { supabase } from "@/app/lib/supabase";

export default function SettingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");

  useEffect(() => {
    let active = true;

    async function checkUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!active) return;

      if (!user) {
        router.replace("/login");
        return;
      }

      setEmail(user.email || "");
      setLoading(false);
    }

    checkUser();

    return () => {
      active = false;
    };
  }, [router]);

  if (loading) {
    return <p style={{ padding: 30 }}>Loading Settings...</p>;
  }

  return (
    <>
      <Navbar />

      <main
        style={{
          maxWidth: "800px",
          margin: "40px auto",
          padding: "20px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <h1>⚙️ Settings</h1>
        <p>Manage your AsaalRent account.</p>

        <section style={cardStyle}>
          <h2>Account</h2>
          <p>{email}</p>
          <Link href="/profile" style={linkStyle}>
            Manage Profile →
          </Link>
        </section>

        <section style={cardStyle}>
          <h2>Notifications</h2>
          <p>View your account notifications.</p>
          <Link href="/notifications" style={linkStyle}>
            Open Notifications →
          </Link>
        </section>

        <section style={cardStyle}>
          <h2>Bookings</h2>
          <p>Check your rental bookings.</p>
          <Link href="/my-bookings" style={linkStyle}>
            My Bookings →
          </Link>
        </section>
      </main>
    </>
  );
}

const cardStyle = {
  background: "#fff",
  padding: "24px",
  marginTop: "20px",
  borderRadius: "14px",
  boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
};

const linkStyle = {
  display: "inline-block",
  marginTop: "10px",
  color: "#16a34a",
  fontWeight: "bold",
  textDecoration: "none",
};