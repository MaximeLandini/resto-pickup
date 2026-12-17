// Signature visuelle de Maxime Landini pour Resto Pickup : mails de prospection et signature Gmail.
// Tableaux et styles en ligne uniquement ; tout reste lisible si la messagerie bloque les images.
const SANS = "Verdana,Arial,sans-serif", SERIF = "Georgia,'Times New Roman',serif";
const M = "#1B2A4E", A = "#4A5368", F = "#FAF7F2", L = "#D9DEE8";
function signature(base = "https://restopickup.com") {
  const I = `${base}/img/mail/sig`;
  const T = `<table role="presentation" cellpadding="0" cellspacing="0" border="0"`;
  const jour = (j, zone) => `<td width="42" valign="middle" style="width:42px;padding:12px 0 0"><img src="${I}/${j}.png" width="32" height="32" alt="" style="display:block;border:0"></td><td valign="middle" style="padding:12px 8px 0 0;font:12px/1.4 ${SANS};color:${A}"><b style="color:${M}">Livré le ${j}</b><br>${zone}</td>`;
  return `${T} width="480" style="width:100%;max-width:480px;border-collapse:separate;background:${F};border:1px solid ${L};border-radius:14px" bgcolor="${F}"><tr><td style="padding:18px 18px 16px">
${T}><tr><td valign="middle" width="116" align="center" style="width:116px;padding:0 16px 0 0;font:11px/1.3 ${SANS};color:${A};text-align:center"><img src="${I}/roberto.jpg" width="116" height="116" alt="Roberto Landini" style="display:block;border:0;margin:0 0 6px">Roberto Landini,<br>fondateur</td>
<td valign="middle"><div style="font:22px/1.2 ${SERIF};color:${M}">Maxime Landini</div>
<img src="${I}/logo.png" width="152" height="26" alt="Resto Pickup" style="display:block;border:0;margin:10px 0 9px;font:bold 16px ${SERIF};color:${M}">
<div style="font:12px/1.5 ${SANS};color:${A}">Repas de qualité traiteur,<br>livrés chaque semaine à domicile</div></td></tr></table>
${T} width="100%" style="margin:14px 0 0;border-top:1px solid ${L};border-collapse:separate"><tr>${jour("mardi", "Le Mans et alentours")}${jour("jeudi", "Loué, Sablé, Laval, Alençon")}</tr></table>
${T} style="margin:16px 0 0"><tr><td bgcolor="${M}" style="background:${M};border-radius:20px;padding:9px 16px;font:bold 14px/1.2 ${SANS};white-space:nowrap"><a href="tel:+33660680507" style="color:#ffffff;text-decoration:none">06 60 68 05 07</a></td><td style="padding:0 0 0 12px;font:12px/1.5 ${SANS}"><a href="https://restopickup.com" style="color:${M};font-weight:bold">restopickup.com</a><br><a href="mailto:bonjour@restopickup.com" style="color:${A};text-decoration:none">bonjour@restopickup.com</a></td></tr></table>
</td></tr><tr><td style="font-size:0;line-height:0"><img src="${I}/vichy.png" width="478" height="11" alt="" style="display:block;border:0;width:100%;height:11px;border-radius:0 0 13px 13px"></td></tr></table>`;
}
module.exports = { signature };
