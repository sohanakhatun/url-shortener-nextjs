import UrlShortenerService from "@/services/UrlShortenerService";
import { NextResponse } from "next/server";
import { cache } from "react";

// caching the urls , for every re render the data will be fetched from cache, for reloading a new api call will be made.
const fetchUrls = cache(async () => {
  const shortenerService = new UrlShortenerService();
  const response = await shortenerService.getAllUrls();
  return response;
});
export async function GET() {
  const urls = await fetchUrls();
  return NextResponse.json({ urls });
}
