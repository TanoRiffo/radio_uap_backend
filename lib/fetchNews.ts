import axios from "axios";
import https from "https";
import { YoutubeCardData } from "../types/carrusel";

const httpsAgent = new https.Agent({
  rejectUnauthorized: false,
});

export async function fetchNews(): Promise<YoutubeCardData[]> {
  const url = "https://uap.edu.ar/wp-json/wp/v2/posts?_embed&per_page=5";

  try {
    const { data } = await axios.get(url, {
      httpsAgent,
      timeout: 8000,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });

    const noticias: YoutubeCardData[] = data.map((post: any) => {
      const title = post.title?.rendered || "Sin título";
      const link = post.link || "";
      const image =
        post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
        post._embedded?.["wp:featuredmedia"]?.[0]?.media_details?.sizes?.medium?.source_url ||
        post._embedded?.["wp:featuredmedia"]?.[0]?.media_details?.sizes?.thumbnail?.source_url ||
        "https://via.placeholder.com/300";

      return {
        id: post.id.toString(),
        type: "youtube",
        title,
        imageUrl: image,
        link,
      };
    });

    return noticias;
  } catch (error: any) {
    console.error("Error fetching news:", error.message);
    throw new Error(error.response ? `HTTP ${error.response.status}: ${error.message}` : error.message);
  }
}