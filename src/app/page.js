"use client";
import { useAuth } from "@/components/authProvider";
import { ThemeToggleButton } from "@/components/themeToggleButton";
import Image from "next/image";
import { useState } from "react";
import useSWR from 'swr'
import WaitlistForm from "./waitlists/forms";


const fetcher = (...args) => fetch(...args).then(res => res.json())

export default function Home() {
  const auth = useAuth()
   const { data, error, isLoading } = useSWR("http://127.0.0.1:8000/api/hello/", fetcher)
 
  // if (error) return <div>failed to load</div>
  // if (isLoading) return <div>loading...</div>

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div>
          <WaitlistForm />
        </div>
        <div>
          {auth.isAuthenticated ? "Hello User" : "Hello Guest"}
        </div>
        <div>
          <ThemeToggleButton />
        </div>
        <div>
          {JSON.stringify(data)}
        </div>
      </main>
    </div>
  );
}
