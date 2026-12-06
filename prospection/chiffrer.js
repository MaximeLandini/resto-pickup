#!/usr/bin/env node
// Chiffre une liste de prospects (JSON sur l'entrée standard) avec la clé publique du site.
// Seule la fonction Netlify, qui détient la clé privée (variable PROSPECTION_CLE), peut lire le fichier.
// Usage : node prospection/chiffrer.js < lot.json   → écrit prospection/file/<horodatage>.json
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const items = JSON.parse(fs.readFileSync(0, "utf8"));
if (!Array.isArray(items) || !items.length) { console.error("Attendu : un tableau JSON non vide"); process.exit(1); }
const pub = fs.readFileSync(path.join(__dirname, "cle-publique.pem"), "utf8");
const key = crypto.randomBytes(32), iv = crypto.randomBytes(12);
const c = crypto.createCipheriv("aes-256-gcm", key, iv);
const data = Buffer.concat([c.update(JSON.stringify(items), "utf8"), c.final()]);
const out = { v: 1, k: crypto.publicEncrypt({ key: pub, oaepHash: "sha256", padding: crypto.constants.RSA_PKCS1_OAEP_PADDING }, key).toString("base64"), iv: iv.toString("base64"), tag: c.getAuthTag().toString("base64"), data: data.toString("base64") };
const name = new Date().toISOString().replace(/[:.]/g, "-") + ".json";
fs.mkdirSync(path.join(__dirname, "file"), { recursive: true });
fs.writeFileSync(path.join(__dirname, "file", name), JSON.stringify(out));
console.log("prospection/file/" + name, items.length, "prospect(s)");
