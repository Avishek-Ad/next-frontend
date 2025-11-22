import { NextResponse } from "next/server";
import ApiProxy from "../proxy";
import { DJANGO_BASE_URL } from "@/config/defaults";

const DJANGO_API_WAITLISTS_URL = `${DJANGO_BASE_URL}/api/waitlists/`;

export async function GET(request) {
  const { data, status } = await ApiProxy.get(DJANGO_API_WAITLISTS_URL, true);
  return NextResponse.json(data, { status: status });
}

export async function POST(request) {
  const requestData = await request.json();
  const { data, status } = await ApiProxy.post(
    DJANGO_API_WAITLISTS_URL,
    requestData,
    true
  );
  return NextResponse.json(data, { status: status });
}
