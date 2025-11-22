"use server";

import { setAccessToken, setRefreshToken } from "@/app/lib/auth";
import { DJANGO_BASE_URL } from "@/config/defaults";
import { NextResponse } from "next/server";

const DJANGO_API_LOGIN_URL = `${DJANGO_BASE_URL}/api/token/pair`;

export async function POST(request) {
  const requestData = await request.json();
  const jsonData = JSON.stringify(requestData);
  const requestOptions = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: jsonData,
  };
  const response = await fetch(DJANGO_API_LOGIN_URL, requestOptions);
  const responseData = await response.json();
  if (response.ok) {
    console.log("Login Successful");
    const { username, access, refresh } = responseData;
    await setAccessToken(access);
    await setRefreshToken(refresh);
    return NextResponse.json(
      { success: true, username: username },
      { status: 200 }
    );
  }
  return NextResponse.json(
    { success: false, ...responseData },
    { status: 400 }
  );
}
