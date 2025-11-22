"use client";

import { useAuth } from "@/components/authProvider";

const LOGIN_URL = "/api/login"

export default function Login(){
    const auth = useAuth()

    async function handleSubmit(event){
        event.preventDefault()
        // take data from the form
        const formData = new FormData(event.target)
        // convert it to json
        const objectFromForm = Object.fromEntries(formData)
        const jsonData = JSON.stringify(objectFromForm)
        // request options for post fetch
        const requestOptions = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: jsonData
        }
        // post fetch
        const response = await fetch(LOGIN_URL, requestOptions)
        if (response.ok){
            console.log("Login Successful")
            auth.login()
        }
    }
    return <div className="h-[95vh]">
        <div className="max-w-md mx-auto py-5">
            <h1>Login Here</h1>
            <form className="flex flex-col w-[300px]" onSubmit={handleSubmit}>
                <input className="border-gray-100 p-2 my-2 border-2 rounded-md" type="text" name="username" placeholder="Enter username" />
                <input className="border-gray-100 p-2 my-2 border-2 rounded-md" type="password" name="password" placeholder="Enter your password" />
                <button className="bg-green-600 w-1/3 mt-2 px-4 py-2 text-white font-semibold hover:bg-green-400 rounded-lg" type="submit">Login</button>
            </form>
        </div>
    </div>
}