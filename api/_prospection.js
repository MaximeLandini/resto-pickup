// Prospection automatique des prescripteurs (B2B) : file d'attente dans Netlify Blobs, envoi quotidien.
// Emails : Brevo, au nom de Maxime Landini, depuis bonjour@restopickup.com, lien de désinscription.
// Courriers : PDF généré ici, imprimé et posté par Merci Facteur (API, lettre verte), signés Roberto Landini.
// Variables : PROSPECTION_TOKEN (jeton de la tâche Claude), BREVO_API_KEY, MF_SERVICE_ID, MF_SECRET_KEY, MF_USER_ID.
const { signature } = require("./_signature.js");
const crypto = require("crypto");
const store = require("./_store");
const { hmac, sendMail, site, reportBug } = require("./_lib");

const MAX_EMAILS_JOUR = 15, MAX_COURRIERS_JOUR = 10;
const clean = (v, n = 400) => String(v == null ? "" : v).trim().slice(0, n);
const keyOf = (email) => crypto.createHash("sha1").update(String(email).trim().toLowerCase()).digest("hex").slice(0, 20);
const stopToken = (email) => keyOf(email) + "." + hmac("stop:" + keyOf(email)).slice(0, 16);
const isStopped = async (email) => !!(await store.get(`pstop/${keyOf(email)}`));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const jourParis = (d = new Date()) => d.toLocaleDateString("sv-SE", { timeZone: "Europe/Paris" });
const dateValide = (v) => { const d = new Date(v + "T12:00:00Z"); return /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(d) && d.toISOString().slice(0, 10) === v; };
const tropTot = (it) => !!it.pasAvant && jourParis() < it.pasAvant;

function normItem(b) {
  const canal = b.canal === "courrier" ? "courrier" : "email";
  const it = {
    id: clean(b.id, 60).replace(/[^a-zA-Z0-9_-]/g, "") || Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    canal, civilite: clean(b.civilite, 12), prenom: clean(b.prenom, 70), nom: clean(b.nom, 70), fonction: clean(b.fonction, 120),
    structure: clean(b.structure, 90), email: clean(b.email, 120).toLowerCase(),
    adresse1: clean(b.adresse1, 90), adresse2: clean(b.adresse2, 90), cp: clean(b.cp, 12), ville: clean(b.ville, 70),
    objet: clean(b.objet, 150), corps: clean(b.corps, 4000), source: clean(b.source, 300),
    statut: "a_envoyer", cree: new Date().toISOString(),
    pasAvant: clean(b.pasAvant, 10), // AAAA-MM-JJ, heure de Paris : rien ne part avant ce jour
  };
  if (it.pasAvant && !dateValide(it.pasAvant)) throw new Error(`date « pas avant » invalide pour ${it.id}`);
  if (canal === "email" && !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(it.email)) throw new Error(`email invalide pour ${it.id}`);
  if (canal === "courrier" && !(it.adresse1 && it.cp && it.ville && (it.nom || it.structure))) throw new Error(`adresse incomplète pour ${it.id}`);
  if (!it.corps) throw new Error(`texte vide pour ${it.id}`);
  if (canal === "email" && !it.objet) throw new Error(`objet vide pour ${it.id}`);
  return it;
}

async function ajouter(items) {
  const out = { ajoutes: 0, ignores: [], nouveaux: [], retires: [] };
  for (const raw of (Array.isArray(items) ? items : []).slice(0, 100)) {
    // Personne qui a répondu ou demandé à ne plus être contactée : plus jamais de message, ni email ni courrier
    if (raw && raw.bloquer) {
      if (raw.email) await store.set(`pstop/${keyOf(raw.email)}`, { t: new Date().toISOString(), motif: clean(raw.motif, 80) || "a répondu" });
      if (raw.nom || raw.structure) await store.set(`pstopn/${keyOf((raw.nom || "") + "|" + (raw.structure || ""))}`, { t: new Date().toISOString() });
      out.bloques = (out.bloques || 0) + 1; continue;
    }
    // Correction d'un message pas encore parti : { retirer: true, id } le supprime, remplacer: true l'échange contre la nouvelle version
    if (raw && raw.retirer) {
      const vieux = await store.get(`prospect/${clean(raw.id, 60)}`);
      if (vieux && vieux.statut === "a_envoyer") { await store.del(`prospect/${vieux.id}`); out.retires.push(vieux.id); }
      continue;
    }
    let it; try { it = normItem(raw); } catch (e) { out.ignores.push(e.message); continue; }
    const enPlace = await store.get(`prospect/${it.id}`);
    if (enPlace && !(raw.remplacer && enPlace.statut === "a_envoyer")) { out.ignores.push(`${it.id} déjà en file`); continue; }
    if (it.email && (await isStopped(it.email))) { out.ignores.push(`${it.id} désinscrit ou a répondu`); continue; }
    const kn = keyOf(it.nom + "|" + it.structure);
    if (await store.get(`pstopn/${kn}`)) { out.ignores.push(`${it.id} a répondu ou bloqué`); continue; }
    if (await store.get(`pdejan/${kn}`)) { out.ignores.push(`${it.id} déjà contacté`); continue; }
    if (it.canal === "email" && it.email && (await store.get(`pdeja/${keyOf(it.email)}`))) { out.ignores.push(`${it.id} déjà contacté par email`); continue; }
    await store.set(`prospect/${it.id}`, it); out.ajoutes++; out.nouveaux.push(it);
  }
  return out;
}

async function tous() {
  const keys = await store.list("prospect/");
  return (await Promise.all(keys.map((k) => store.get(k)))).filter(Boolean).sort((a, b) => a.cree.localeCompare(b.cree));
}

function emailHtml(it) {
  const stop = `${site()}/api/prospection?stop=${stopToken(it.email)}`;
  const paras = it.corps.split(/\n{2,}/).map((p) => `<p style="margin:0 0 12px">${esc(p).replace(/\n/g, "<br>")}</p>`).join("");
  const html = `<div style="font-family:Verdana,sans-serif;font-size:13px;line-height:1.55;color:#1B2A4E">${paras}
<div style="margin:22px 0 0">${signature(site())}</div>
<p style="margin:22px 0 0;font-size:11px;color:#8a90a0">Nous vous écrivons parce que votre structure est proche des personnes âgées de notre secteur. Pour ne plus rien recevoir de notre part : <a href="${stop}" style="color:#8a90a0">se désinscrire</a>. R L C RL Concept, Loué (72).</p></div>`;
  const text = `${it.corps}\n\nMaxime Landini\nResto Pickup\n06 60 68 05 07 · bonjour@restopickup.com\nrestopickup.com\n\nPour ne plus rien recevoir : ${stop}`;
  return { html, text };
}

async function envoyerEmail(it) {
  if (await isStopped(it.email)) return "desinscrit";
  const { html, text } = emailHtml(it);
  const r = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": process.env.BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ sender: { name: "Maxime Landini, Resto Pickup", email: "bonjour@restopickup.com" }, replyTo: { email: "bonjour@restopickup.com", name: "Maxime Landini" },
      to: [{ email: it.email, name: [it.prenom, it.nom].filter(Boolean).join(" ") || undefined }], subject: it.objet, htmlContent: html, textContent: text, tags: ["prospection"],
      headers: { "List-Unsubscribe": `<${site()}/api/prospection?stop=${stopToken(it.email)}>` } }),
  });
  if (!r.ok) throw new Error("Brevo " + r.status + " " + (await r.text()).slice(0, 300));
  await store.set(`pdeja/${keyOf(it.email)}`, { id: it.id, t: Date.now() });
  return "envoye";
}

// ---------- Courrier : PDF + Merci Facteur ----------
async function lettrePdf(it) {
  const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]);
  const f = await doc.embedFont(StandardFonts.Helvetica), fb = await doc.embedFont(StandardFonts.HelveticaBold);
  const ink = rgb(0.106, 0.165, 0.306), grey = rgb(0.29, 0.325, 0.408), M = 62;
  const safe = (s) => String(s).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[^\x20-\x7E -ÿŒœ€\n]/g, "");
  let y = 790;
  page.drawText("Resto Pickup", { x: M, y, size: 15, font: fb, color: ink }); y -= 16;
  for (const l of ["R L C RL Concept", "Loué (72)", "06 60 68 05 07 · bonjour@restopickup.com"]) { page.drawText(safe(l), { x: M, y, size: 9, font: f, color: grey }); y -= 12; }
  // Bloc destinataire (zone de fenêtre DL à droite)
  let yd = 690; const xd = 320;
  for (const l of [[it.civilite, it.prenom, it.nom].filter(Boolean).join(" "), it.fonction, it.structure, it.adresse1, it.adresse2, `${it.cp} ${it.ville}`].filter((x) => x && x.trim())) { page.drawText(safe(l), { x: xd, y: yd, size: 10.5, font: f, color: ink }); yd -= 14; }
  const d = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris" });
  y = 575; page.drawText(safe("Loué, le " + d), { x: xd, y, size: 10, font: f, color: grey }); y -= 40;
  const width = 595.28 - 2 * M, size = 10.8, lh = 15.5;
  const wrap = (txt) => { const out = []; for (const para of safe(txt).split("\n")) { if (!para.trim()) { out.push(""); continue; } let line = ""; for (const w of para.split(/\s+/)) { const t = line ? line + " " + w : w; if (f.widthOfTextAtSize(t, size) > width) { out.push(line); line = w; } else line = t; } out.push(line); } return out; };
  for (const l of wrap(it.corps)) { if (y < 120) break; if (l) page.drawText(l, { x: M, y, size, font: f, color: ink }); y -= l ? lh : lh * 0.7; }
  y -= 18; page.drawText("Roberto Landini", { x: M, y, size: 11, font: fb, color: ink }); y -= 14;
  page.drawText(safe("Gérant, Resto Pickup"), { x: M, y, size: 9.5, font: f, color: grey });
  page.drawText("restopickup.com", { x: M, y: 50, size: 8.5, font: f, color: grey });
  return Buffer.from(await doc.save()).toString("base64");
}

async function mfToken() {
  const c = await store.get("mf/token");
  if (c && c.expire * 1000 > Date.now() + 3600e3) return c.token;
  const ts = Math.floor(Date.now() / 1000), sid = process.env.MF_SERVICE_ID;
  const sig = crypto.createHmac("sha256", process.env.MF_SECRET_KEY).update(sid + ts).digest("hex");
  const r = await fetch("https://www.merci-facteur.com/api/1.2/prod/service/getToken", { headers: { "ww-service-signature": sig, "ww-timestamp": String(ts), "ww-service-id": sid, "ww-authorized-ip": "111.111.111" } });
  const j = await r.json().catch(() => ({}));
  if (!j.success) throw new Error("Merci Facteur getToken : " + JSON.stringify(j).slice(0, 200));
  await store.set("mf/token", { token: j.token, expire: j.expire });
  return j.token;
}
const mfAdr = (o) => ({ civilite: "", nom: "", prenom: "", societe: "", adresse1: "", adresse2: "", adresse3: "", cp: "", ville: "", pays: "FRANCE", reference: "", ...o });

async function envoyerCourrier(it) {
  const token = await mfToken();
  const pdf = await lettrePdf(it);
  const form = new URLSearchParams({
    idUser: String(parseInt(process.env.MF_USER_ID, 10)),
    adress: JSON.stringify({ exp: mfAdr({ societe: "Resto Pickup", nom: "Landini", prenom: "Roberto", adresse1: process.env.MF_EXP_ADRESSE || "", cp: process.env.MF_EXP_CP || "72540", ville: process.env.MF_EXP_VILLE || "Loué" }),
      dest: [mfAdr({ civilite: it.civilite, nom: it.nom, prenom: it.prenom, societe: it.structure, adresse1: it.adresse1, adresse2: it.adresse2, cp: it.cp, ville: it.ville, reference: it.id.slice(0, 30) })] }),
    content: JSON.stringify({ letter: { files: "", base64files: [pdf], print_sides: "recto", final_filename: ("rp-" + it.id).slice(0, 50) }, photo: "", card: "" }),
    modeEnvoi: "normal", designation: ("Prospection " + (it.structure || it.nom)).slice(0, 50), antidoublon: "rp-prospect-" + it.id,
  });
  const r = await fetch("https://www.merci-facteur.com/api/1.2/prod/service/sendCourrier", { method: "POST", headers: { "ww-access-token": token, "ww-service-id": process.env.MF_SERVICE_ID, "content-type": "application/x-www-form-urlencoded" }, body: form });
  const j = await r.json().catch(() => ({}));
  if (!j.success) throw new Error("Merci Facteur sendCourrier : " + JSON.stringify(j.error || j).slice(0, 200));
  return { envoi: j.envoi_id, prix: j.price && j.price.total && j.price.total.ttc };
}

// La clé collée dans Netlify perd souvent ses retours à la ligne : on reconstruit un PEM valide.
function remettreEnForme(v) {
  const t = String(v || "").replace(/\\n/g, "\n").replace(/^["'\s]+|["'\s]+$/g, "");
  const type = (t.match(/-----BEGIN ([A-Z ]+?)-----/) || [])[1] || "PRIVATE KEY";
  const corps = t.replace(/-----[^-]*-----/g, "").replace(/[^A-Za-z0-9+/=]/g, "");
  return corps ? `-----BEGIN ${type}-----\n${corps.match(/.{1,64}/g).join("\n")}\n-----END ${type}-----\n` : "";
}

// Lots chiffrés déposés dans le dépôt par la tâche Claude (prospection/file/*.json), lus avec la clé privée
function lireLots() {
  const fs = require("fs"), path = require("path");
  const cle = remettreEnForme(process.env.PROSPECTION_CLE);
  const dirs = [path.join(process.cwd(), "prospection", "file"), path.join(__dirname, "..", "prospection", "file"), "/var/task/prospection/file"];
  const dir = dirs.find((d) => { try { return fs.statSync(d).isDirectory(); } catch (e) { return false; } });
  if (!dir) return [];
  const out = []; out.illisibles = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json")).sort()) {
    try {
      const o = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
      const k = crypto.privateDecrypt({ key: cle, oaepHash: "sha256", padding: crypto.constants.RSA_PKCS1_OAEP_PADDING }, Buffer.from(o.k, "base64"));
      const d = crypto.createDecipheriv("aes-256-gcm", k, Buffer.from(o.iv, "base64")); d.setAuthTag(Buffer.from(o.tag, "base64"));
      out.push({ fichier: f, items: JSON.parse(Buffer.concat([d.update(Buffer.from(o.data, "base64")), d.final()]).toString("utf8")) });
    } catch (e) { console.error("lot illisible", f, e.message, "| longueur de la clé :", cle.length); out.illisibles.push(`${f} : ${e.message}`); }
  }
  return out;
}
async function importerLots() {
  const nouveaux = []; nouveaux.retires = []; const lots = lireLots();
  if (lots.illisibles && lots.illisibles.length) await reportBug("prospection, lot illisible", new Error(lots.illisibles.join(" ; "))).catch(() => {});
  for (const l of lots) {
    if (await store.get(`plot/${l.fichier}`)) continue;
    const { nouveaux: nv, ...r } = await ajouter(l.items);
    for (const x of nv) { const i = nouveaux.findIndex((y) => y.id === x.id); if (i >= 0) nouveaux.splice(i, 1); nouveaux.push(x); }
    for (const id of r.retires) { const i = nouveaux.findIndex((y) => y.id === id); if (i >= 0) nouveaux.splice(i, 1); nouveaux.retires.push(id); }
    await store.set(`plot/${l.fichier}`, { t: new Date().toISOString(), ...r });
  }
  return nouveaux;
}

// Passage quotidien : import des lots, emails puis courriers, récapitulatif à l'équipe
async function passage() {
  const nouveaux = await importerLots(), importes = nouveaux.length;
  // Netlify Blobs met quelques secondes à lister une écriture : les nouveaux venus sont ajoutés à la main
  // et une version remplacée ou retirée à l'instant l'emporte sur celle que Blobs renvoie encore
  const frais = new Set([...nouveaux.map((x) => x.id), ...nouveaux.retires.filter((id) => !nouveaux.some((x) => x.id === id))]);
  const items = [...(await tous()).filter((x) => !frais.has(x.id)), ...nouveaux].filter((x) => x.statut === "a_envoyer");
  const res = { emails: [], courriers: [], erreurs: [], attente: 0 };
  const mfOk = process.env.MF_SERVICE_ID && process.env.MF_SECRET_KEY && process.env.MF_USER_ID;
  for (const it of items) {
    if (tropTot(it)) { res.attente++; continue; }
    try {
      if (it.canal === "email") {
        if (res.emails.length >= MAX_EMAILS_JOUR || !process.env.BREVO_API_KEY) { res.attente++; continue; }
        if (await store.get(`pstopn/${keyOf(it.nom + "|" + it.structure)}`)) { it.statut = "bloque"; await store.set(`prospect/${it.id}`, it); continue; }
        if (await store.get(`pdeja/${keyOf(it.email)}`)) { it.statut = "envoye"; await store.set(`prospect/${it.id}`, it); continue; } // déjà parti : jamais deux fois
        const s = await envoyerEmail(it); it.statut = s; it.envoye = new Date().toISOString();
        await store.set(`pdejan/${keyOf(it.nom + "|" + it.structure)}`, { id: it.id, t: Date.now() });
        if (s === "envoye") res.emails.push(it);
      } else {
        if (!mfOk || res.courriers.length >= MAX_COURRIERS_JOUR) { res.attente++; continue; }
        if (await store.get(`pstopn/${keyOf(it.nom + "|" + it.structure)}`)) { it.statut = "bloque"; await store.set(`prospect/${it.id}`, it); continue; }
        const r = await envoyerCourrier(it); await store.set(`pdejan/${keyOf(it.nom + "|" + it.structure)}`, { id: it.id, t: Date.now() }); Object.assign(it, { statut: "poste", envoye: new Date().toISOString(), mf: r }); res.courriers.push(it);
      }
      await store.set(`prospect/${it.id}`, it);
    } catch (e) { res.erreurs.push(`${it.id} : ${e.message}`); it.essais = (it.essais || 0) + 1; if (it.essais >= 3) it.statut = "erreur"; it.derniereErreur = e.message.slice(0, 300); await store.set(`prospect/${it.id}`, it); }
  }
  if (res.emails.length || res.courriers.length || res.erreurs.length) {
    const li = (a) => a.map((x) => `<li>${esc([x.prenom, x.nom].filter(Boolean).join(" ") || x.structure)}, ${esc(x.fonction || "")} ${esc(x.structure ? "(" + x.structure + ")" : "")}${x.canal === "email" ? " : " + esc(x.objet) : x.mf && x.mf.prix ? " : " + x.mf.prix + " € TTC" : ""}</li>`).join("");
    const html = `<div style="font-family:Verdana,sans-serif;font-size:13px;color:#1B2A4E"><p><b>Prospection Resto Pickup du jour</b></p>
${res.emails.length ? `<p>${res.emails.length} email(s) envoyé(s) depuis bonjour@restopickup.com :</p><ul>${li(res.emails)}</ul>` : ""}
${res.courriers.length ? `<p>${res.courriers.length} courrier(s) confié(s) à Merci Facteur :</p><ul>${li(res.courriers)}</ul>` : ""}
${res.erreurs.length ? `<p style="color:#B33A22">Erreurs :</p><ul>${res.erreurs.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>` : ""}
<p style="color:#4A5368">${res.attente} élément(s) restent en file pour les prochains jours.</p></div>`;
    await sendMail(["maxime@gardenevents.fr"], { subject: `Prospection Resto Pickup : ${res.emails.length} email(s), ${res.courriers.length} courrier(s)`, html, tag: "prospection-recap" }).catch((e) => console.error("recap", e.message));
  }
  return { importes, emails: res.emails.length, courriers: res.courriers.length, erreurs: res.erreurs, attente: res.attente };
}

module.exports = { remettreEnForme, importerLots, lireLots, ajouter, tous, passage, stopToken, keyOf, lettrePdf, emailHtml, normItem, tropTot, jourParis };
