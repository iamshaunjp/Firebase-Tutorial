"use client";

import { signOut } from "firebase/auth";
import styles from "./dashboard.module.css";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = useAuth()

  const handleClick = async () => {
    await signOut(auth)
    console.log('succesfully signed out')
  }

  return (
    <main className={styles.shell}>
      <aside className={styles.sidebar}>
        <p className={styles.brand}>Write Club</p>
        <div className={styles.userBlock}>
          {/* <span>{auth.currentUser?.email}</span> */}
          {user && (
            <span>Welcome, {user.email}</span>
          )}
        </div>
        <button className="cursor-pointer mt-4" onClick={handleClick}>Logout</button>
      </aside>
      <section className={styles.content}>{children}</section>
    </main>
  );
}
