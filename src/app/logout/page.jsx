"use client";

import { useAuth } from "@/components/authProvider";

const LOGOUT_URL = "/api/logout"

export default function Login(){
    const auth = useAuth()

    async function handleClick(event){
        event.preventDefault()
        const requestOptions = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: ""
        }
        const response = await fetch(LOGOUT_URL, requestOptions)
        if (response.ok){
            console.log("Logout Successful")
            auth.logout()
        }
    }
    return <div className="h-[95vh]">
        <div className="max-w-md mx-auto py-5">
            <h1 className="dark:text-white text-black font-medium">Are you sure you want to logout?</h1>
            <button className="bg-red-500 text-white my-2 rounded-lg font-semibold hover:bg-red-400 px-4 py-2" onClick={handleClick}>Yes, logout</button>
        </div>
    </div>
}