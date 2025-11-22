"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useState } from "react";

const WAITLISTS_API_URL = "/api/waitlists";

export default function WaitlistForm({ className, ...props }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState(null);
  const [errors, setErrors] = useState({});

  async function handleSubmit(event) {
    event.preventDefault();
    // take data from the form
    const formData = new FormData(event.target);
    // convert it to json
    const objectFromForm = Object.fromEntries(formData);
    const jsonData = JSON.stringify(objectFromForm);
    console.log(jsonData);
    // request options for post fetch
    const requestOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: jsonData,
    };
    // post fetch
    const response = await fetch(WAITLISTS_API_URL, requestOptions);
    if (response.ok) {
      setMessage("Thank you for joining");
      setError(null);
      setTimeout(() => {
        setMessage("");
      }, 4000);
    } else {
      const data = await response.json();
      setErrors(data)
      setError("There was an error with your request. please try again later");
      setMessage("");
      setTimeout(() => {
        setError(null);
      }, 4000);
    }
  }
  return (
    <div className={cn("flex flex-col gap-6 w-[400px]", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0">
          <form onSubmit={handleSubmit} className="p-6 md:p-8">
            {message && (
              <div className="text-green-600 bg-green-200 px-4 py-2 rounded-lg mb-4">
                {message}
              </div>
            )}
            {error && (
              <div className="text-red-500 bg-red-200 px-4 py-2 rounded-lg mb-4">
                {error}
              </div>
            )}
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Join Us</h1>
              </div>
              <Field>
                <FieldLabel htmlFor="username">Email</FieldLabel>
                <div className={errors?.email ? "rounded-lg p-3 border border-destructive" : ''}>
                    <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="abce@company.com"
                    required
                    />
                    {errors && errors?.email && errors?.email.length > 0 && <div className='p-1 text-sm bg-destructive text-center text-white'>
                        {errors?.email.map((err, idx)=>{
                            return !err.message ? null : <p key={`err-${idx}`}>
                                {err.message}
                            </p>
                        })}
                    </div>}
                </div>
              </Field>
              <Field>
                <Button type="submit">Join Waitlist</Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
