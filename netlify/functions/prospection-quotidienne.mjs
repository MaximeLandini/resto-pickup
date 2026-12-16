// Passage quotidien de la prospection (jours ouvrés, 9h20 heure de Paris en hiver) : emails Brevo, récapitulatif.
// createRequire et non import : avec import, Netlify laisse stripe, pdf-lib et blobs hors du paquet
// et la fonction plante au chargement (« Cannot find module 'stripe' », du 07/12 au 16/12/2026).
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const P = require("../../api/_prospection.js");
const { reportBug } = require("../../api/_lib.js");

export default async () => {
  try {
    const r = await P.passage();
    console.log("prospection", JSON.stringify(r));
    return new Response(JSON.stringify(r), { headers: { "content-type": "application/json" } });
  } catch (e) {
    console.error("prospection", e);
    await reportBug("prospection quotidienne", e).catch(() => {});
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
};
export const config = { schedule: "20 8 * * 1-5" };
