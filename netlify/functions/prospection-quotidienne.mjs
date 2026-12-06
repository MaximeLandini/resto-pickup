// Passage quotidien de la prospection (jours ouvrés, 9h20 heure de Paris en hiver) : emails Brevo et courriers Merci Facteur.
import P from "../../api/_prospection.js";

export default async () => {
  try {
    const r = await P.passage();
    console.log("prospection", JSON.stringify(r));
    return new Response(JSON.stringify(r), { headers: { "content-type": "application/json" } });
  } catch (e) {
    console.error("prospection", e);
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
};
export const config = { schedule: "20 8 * * 1-5" };
