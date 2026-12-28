#!/usr/bin/env python3
"""Signale à IndexNow (Bing, Copilot et autres) les pages indexables modifiées.
Usage, une fois le déploiement en ligne :
  python3 src/indexnow.py               pages dont le lastmod du sitemap est celui du jour
  python3 src/indexnow.py --depuis 2026-12-20
  python3 src/indexnow.py guides.html portage-repas-laval.html
  --test : affiche la liste sans rien envoyer
Seules les URL présentes dans le sitemap partent : les pages en noindex en sont absentes."""
import datetime, json, os, re, sys, urllib.request

HOST = "restopickup.com"
KEY = "0f549b4870b340f68973cb13d22b98f0"
ROOT = os.path.dirname(os.path.abspath(__file__))

def main(args):
    test = "--test" in args
    args = [a for a in args if a != "--test"]
    depuis = datetime.date.today().isoformat()
    if "--depuis" in args:
        i = args.index("--depuis")
        if i + 1 >= len(args): sys.exit("--depuis attend une date AAAA-MM-JJ")
        depuis = args[i + 1]; del args[i:i + 2]
    sm = open(os.path.join(ROOT, "..", "site", "sitemap.xml"), encoding="utf-8").read()
    pages = dict(re.findall(r"<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>", sm))
    if args:
        voulues = [f"https://{HOST}/" + ("" if a == "index.html" else a) for a in args]
        for u in voulues:
            if u not in pages: print("ignorée, absente du sitemap :", u)
        urls = [u for u in voulues if u in pages]
    else:
        urls = [u for u, d in pages.items() if d >= depuis]
    print(f"{len(urls)} URL"); print("\n".join(urls))
    if test or not urls: return
    corps = json.dumps({"host": HOST, "key": KEY, "keyLocation": f"https://{HOST}/{KEY}.txt", "urlList": urls}).encode()
    req = urllib.request.Request("https://api.indexnow.org/indexnow", corps, {"Content-Type": "application/json; charset=utf-8"})
    with urllib.request.urlopen(req, timeout=30) as r: print("IndexNow :", r.status)

if __name__ == "__main__":
    main(sys.argv[1:])
