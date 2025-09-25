"use server"

import { load } from "cheerio"

export async function fetchMetadata(url: string) {
  try {
    const response = await fetch(url)
    const html = await response.text()
    const $ = load(html)

    const title = $("title").text() || $('meta[property="og:title"]').attr("content") || ""
    const description =
      $('meta[name="description"]').attr("content") || $('meta[property="og:description"]').attr("content") || ""

    return { title, description }
  } catch (error) {
    console.error("Error fetching metadata:", error)
    return { title: "", description: "" }
  }
}

