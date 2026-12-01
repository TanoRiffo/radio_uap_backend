import db from "./firebaseAdmin";
import { fetchNews } from "./fetchNews";

export async function updateNewsCarousel() {
  const noticias = await fetchNews();

  if (!noticias || noticias.length === 0) {
    throw new Error("fetchNews devolvió 0 noticias. Se aborta la actualización para no borrar Firestore.");
  }

  const cards = noticias.map((n) => ({
    id: n.id,           // clave única
    type: "youtube",    // necesario para tu union type
    title: n.title,
    imageUrl: n.imageUrl,
    link: n.link
  }));

  await db.collection("carousels").doc("noticias").set(
    {
      title: "Noticias",
      cards,
      updatedAt: new Date().toISOString() // útil para ver en Firestore cuándo fue la última actualización real
    },
    { merge: true }
  );
}