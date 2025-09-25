// "use server"

// import { load } from "cheerio"

// export async function fetchMetadata(url: string) {
//   try {
//     const response = await fetch(url)
//     const html = await response.text()
//     const $ = load(html)

//     const title = $("title").text() || $('meta[property="og:title"]').attr("content") || ""
//     const description =
//       $('meta[name="description"]').attr("content") || $('meta[property="og:description"]').attr("content") || ""

//     return { title, description }
//   } catch (error) {
//     console.error("Error fetching metadata:", error)
//     return { title: "", description: "" }
//   }
// }

'use server';

// Server action to fetch metadata (this would be in a separate file in a real app)
export const fetchMetadata = async (fullUrl: string) => {
  try {
    const response = await fetch(fullUrl);
    const html = await response.text();
    const titleMatch = html.match(/<title>(.*?)<\/title>/);
    const descriptionMatch = html.match(/<meta name="description" content="(.*?)"/);

    return {
      title: titleMatch ? titleMatch[1] : 'No title found',
      description: descriptionMatch ? descriptionMatch[1] : 'No description found',
    };
  } catch (error) {
    console.error('Error fetching metadata:', error);
    throw new Error('Failed to fetch metadata');
  }
};