// /api/prospection : file de prospection (tâche Claude, jeton) et désinscription (lien dans les emails).
const crypto = require("crypto");
const store = require("./_store");
const { hmac, body } = require("./_lib");
const P = require("./_prospection");

module.exports = async (req, res) => {
  const q = req.query || {};
  if (req.method === "GET" && q.stop) {
    const [k, sig] = String(q.stop).split(".");
    const ok = k && sig && hmac("stop:" + k).slice(0, 16) === sig;
    if (ok) await store.set(`pstop/${k}`, { t: new Date().toISOString() });
    res.setHeader("content-type", "text/html; charset=utf-8");
    return res.status(ok ? 200 : 400).send(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Resto Pickup</title><body style="font-family:Verdana,sans-serif;max-width:32rem;margin:4rem auto;padding:0 1rem;color:#1B2A4E"><h1 style="font-size:1.3rem">${ok ? "C'est noté." : "Lien invalide."}</h1><p>${ok ? "Vous ne recevrez plus d'email de prospection de Resto Pickup." : "Écrivez-nous à bonjour@restopickup.com, nous vous retirerons de nos listes."}</p></body>`);
  }
  const tok = process.env.PROSPECTION_TOKEN || "";
  const auth = String((req.headers || {}).authorization || "").replace(/^Bearer\s+/i, "");
  const same = tok.length > 20 && auth.length === tok.length && crypto.timingSafeEqual(Buffer.from(auth), Buffer.from(tok));
  if (req.method !== "POST" || !same) return res.status(401).json({ error: "Non autorisé" });
  const b = body(req);
  if (b.action === "ajouter") { const { nouveaux, ...r } = await P.ajouter(b.items); return res.status(200).json(r); }
  if (b.action === "etat") {
    const all = await P.tous(), par = {};
    for (const x of all) par[x.canal + ":" + x.statut] = (par[x.canal + ":" + x.statut] || 0) + 1;
    return res.status(200).json({ total: all.length, par, derniers: all.slice(-30).map((x) => ({ id: x.id, canal: x.canal, statut: x.statut, structure: x.structure, envoye: x.envoye || null, erreur: x.derniereErreur || null })) });
  }
  if (b.action === "apercu_lettre") { const it = P.normItem({ ...b.item, canal: "courrier" }); return res.status(200).json({ pdf: await P.lettrePdf(it) }); }
  return res.status(400).json({ error: "Action inconnue" });
};
