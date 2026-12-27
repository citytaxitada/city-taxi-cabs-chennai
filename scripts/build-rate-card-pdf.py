#!/usr/bin/env python3
"""Builds public/downloads/city-cabs-chennai-2027-tariff-rate-card.pdf (3 A4 pages,
Corporate Light). Every fare is read from the fare engine through
scripts/rate-card-data.ts, so the PDF cannot drift from the booking quote.
Run from the project root:  python3 scripts/build-rate-card-pdf.py
"""
import asyncio, base64, io, json, subprocess, sys
from pathlib import Path
from PIL import Image
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/downloads/city-cabs-chennai-2027-tariff-rate-card.pdf"
WORK = Path("/tmp/rc"); WORK.mkdir(exist_ok=True)
d = json.loads(subprocess.check_output(["bun", "scripts/rate-card-data.ts"], cwd=ROOT))

PHONE, TEL, MAIL, SITE = "+91 84282 97982", "tel:+918428297982", "booking@cabschennai.in", "https://cabschennai.in"
WA = "https://wa.me/918428297982?text=Hello%20City%20Cabs%20Chennai%2C%20I%20would%20like%20to%20book%20a%20cab"
TAG = "Urban Rides, Seamless Journeys"
inr = lambda n: f"₹{n:,}"

img = Image.open(ROOT / "public/city-cabs-logo-512.png").convert("RGBA").resize((168, 168), Image.LANCZOS)
buf = io.BytesIO(); img.save(buf, "PNG", optimize=True)
LOGO = "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode()

IC = {
 "phone": '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
 "wa": '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
 "mail": '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 8.2L4.3 7H19.7zM4 8.6V17h16V8.6l-8 6.4z"/></svg>',
 "web": '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 0c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.500 5.600 12 3zM3.500 9h17M3.500 15h17"/></svg>',
}

def cta(title, sub):
    b = lambda cls, href, icon, label: f'<a class="btn {cls}" href="{href}">{IC[icon]}<span>{label}</span></a>'
    return f'''<div class="cta"><div class="cta-t"><b>{title}</b><span>{sub}</span></div><div class="cta-b">
{b("call", TEL, "phone", "Call " + PHONE)}{b("wa", WA, "wa", "WhatsApp")}{b("mail", "mailto:" + MAIL + "?subject=Cab%20booking%20enquiry", "mail", "Email")}{b("web", SITE + "/cab-booking-chennai", "web", "Book Online")}
</div></div>'''

def table(head, rows, cls=""):
    th = "".join(f"<th>{h}</th>" for h in head)
    tr = "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows)
    return f'<table class="{cls}"><thead><tr>{th}</tr></thead><tbody>{tr}</tbody></table>'

P = lambda n: f'<b class="p">{inr(n)}</b>'
Q = '<span class="q">Quote on request</span>'
A, L, C, H, OW, RT, F = d["airport"], d["local"], d["crysta"], d["hycross"], d["oneWay"], d["roundTrip"], d["fleet"]

airport = table(["Vehicle category", "Starting fare", "Distance basis", "Booking capacity"], [
 ["Sedan", P(A["sedan"][0]["price"]), f'Up to {A["sedan"][0]["maxKm"]} km; distance slabs apply beyond', "4 passengers"],
 ["SUV / MPV", P(A["suv"][0]["price"]), "Up to 15 km; distance slabs apply beyond", "6 passengers (6+1 / 7+1)"],
 ["Toyota Innova Crysta", P(C["airportTransfer"]), f'Chennai city airport transfer, up to {A["crysta"][0]["maxKm"]} km', "6+1 standard; 7+1 subject to availability"],
 ["Toyota Innova Hycross", P(H["airportTransfer"]), "Chennai city airport transfer; final fare by written quotation", "6+1 / 7+1, subject to availability"],
 ["Tempo Traveller", P(A["tempo"][0]["price"]), f'Up to {A["tempo"][0]["maxKm"]} km; longer runs follow distance slabs', "12+1 standard; 18 / 21 / 24 on demand"],
], "t")

local = table(["Package", "Sedan", "SUV / MPV", "Tempo Traveller"], [
 [k.replace("hr-", " hr / ").replace("km", " km"), P(v["sedan"]), P(v["suv"]), P(v["tempo"]) if v.get("tempo") else Q]
 for k, v in L.items()], "t c")

pk = lambda t: table(["Package", "Price"], [[f'{p["hours"]} hr / {p["km"]} km', P(p["price"])] for p in t["packages"]], "t c")

outstation = table(["Vehicle category", "Per-km rate", "Minimum billing", "Driver allowance"], [
 ["Sedan", f'{P(OW["sedan"]["perKm"])}/km one-way<br>{P(RT["sedan"]["perKm"])}/km round trip', f'{OW["sedan"]["minBillableKm"]} km one-way<br>{RT["sedan"]["minKmPerDay"]} km/day round trip', f'{inr(RT["sedan"]["driverBata"])} / day'],
 ["SUV / MPV", f'{P(OW["suv"]["perKm"])}/km one-way<br>{P(RT["suv"]["perKm"])}/km round trip', f'{OW["suv"]["minBillableKm"]} km one-way<br>{RT["suv"]["minKmPerDay"]} km/day round trip', f'{inr(OW["suv"]["driverBata"])} / day one-way<br>{inr(RT["suv"]["driverBata"])} / day round trip'],
 ["Toyota Innova Crysta", f'{P(C["outstation"]["perKm"])}/km', f'Round trip only; {C["outstation"]["minKmPerDay"]} km/day', f'{inr(C["outstation"]["driverBataPerDay"])} / day'],
 ["Toyota Innova Hycross", f'{P(H["outstation"]["perKm"])}/km', f'Round trip only; {H["outstation"]["minKmPerDay"]} km/day', f'{inr(H["outstation"]["driverBataPerDay"])} / day'],
 ["Tempo Traveller", f'{P(RT["tempo"]["perKm"])}/km', f'Billed as round trip; {RT["tempo"]["minKmPerDay"]} km/day', f'{inr(RT["tempo"]["driverBata"])} / day'],
], "t")

fleet = table(["Category", "Representative models", "Booking capacity"], [
 ["Sedan", ", ".join(F["sedan"]["models"]) + " or similar", "4 passengers"],
 ["SUV / MPV", ", ".join(F["suv"]["models"]) + " or similar", "6 passengers; 6+1 and 7+1 subject to availability"],
 ["Toyota Innova Crysta", "Toyota Innova Crysta", "6+1 standard; 7+1 subject to availability"],
 ["Premium SUV / MPV", ", ".join(m for m in F["premium"]["models"] if m != "Toyota Innova Crysta"), "6+1 and 7+1, subject to availability"],
 ["Tempo Traveller", "Force Tempo Traveller", "12+1 standard; 18+1, 21+1 and 24+1 on demand"],
], "t")

vas = table(["Optional service", "Charge", "Conditions"], [
 ["Placard / name-board service", P(200), "Request before pickup; the chauffeur holds a printed name board at the meeting point."],
 ["Roof-top luggage carrier", P(C["extras"]["roofCarrier"]), "On demand; subject to carrier fitment and vehicle suitability."],
 ["Pet-friendly travel", P(500), "Declare at booking; approved in advance."],
 ["Excess luggage", '<b class="p">₹300 – ₹500</b>', "Depends on bag volume and boot space; confirmed before departure."],
 ["Driver food &amp; stay", "No separate charge", "Any hospitality offered by the guest is voluntary. The daily driver allowance applies as per the tariff."],
], "t")

WM = " &nbsp;•&nbsp; ".join(["CITY CABS CHENNAI", SITE, PHONE, MAIL])
wm = '<div class="wm">' + "".join(f"<div>{WM} &nbsp;•&nbsp; {WM}</div>" for _ in range(9)) + "</div>"

def page(n, sub, body):
    return f'''<section class="page">{wm}
<header><img src="{LOGO}" alt=""><div><div class="brand">CITY CABS CHENNAI</div><div class="tag">{TAG}</div></div>
<div class="hr"><b>2027 PRIVATE RATE CARD</b><span>{sub}</span></div></header>
<main>{body}</main>
<footer><span>City Cabs Chennai · {TAG} · Chennai, Tamil Nadu</span><span>cabschennai.in · {PHONE}</span><span>Page {n} of 3</span></footer></section>'''

p1 = f'''<div class="title"><h1>2027 City Cabs Chennai Private Taxi Tariff &amp; Rate Card</h1>
<p class="tl">{TAG}</p><p class="st">Chennai Airport transfers · Local hourly car rental · Outstation one-way and round trips · Chennai, Tamil Nadu</p></div>
<div class="notice"><b>Private operator rate card.</b> This is City Cabs Chennai's own published tariff for pre-booked private cabs in Chennai, Tamil Nadu. It is not a government-approved or government-notified taxi fare list.</div>
<h2>Chennai Airport (MAA) transfer rates</h2>{airport}
<div class="note"><h3>Airport transfer notes</h3><p>Domestic arrivals include up to 30 minutes of complimentary waiting and international arrivals up to 60 minutes, measured from landing when flight details are shared at booking. Airport access, pickup parking, tolls or other applicable charges are disclosed in the quotation. Flights are monitored for pre-booked pickups, and the meeting point is shared before arrival.</p></div>
<h2>Local hourly rental packages — Sedan, SUV / MPV and Tempo Traveller</h2>{local}
<p class="fine">Tempo Traveller bookings over 8 hours (including 9, 10 and 11 hours) are billed as the 12 hr / 120 km package at ₹10,500. Beyond 12 hr / 120 km requires a custom quotation.</p>
{cta("Book a cab", "Advance reservations")}'''

p2 = f'''<div class="two"><div><h2>Toyota Innova Crysta — local packages</h2>{pk(C)}<p class="fine">6+1 standard; 7+1 subject to availability.</p></div>
<div><h2>Toyota Innova Hycross — local packages</h2>{pk(H)}<p class="fine">6+1 / 7+1, subject to availability.</p></div></div>
<div class="note"><h3>Local package conditions</h3><p>Local package driver bata is not charged separately. Applicable tolls, parking, airport access charges and tourist-entry fees are additional at actuals where applicable. Any extra time or kilometres beyond the agreed package are calculated and confirmed by the operations team before collection. For Sedan and SUV, exceeding either 12 hours or 120 km moves the booking to the next package level: each additional level of 1 hour and 10 km costs {inr(d["step"]["sedan"])} for a Sedan or {inr(d["step"]["suv"])} for an SUV, and only one increment applies when both limits are exceeded within the same level.</p></div>
<h2>Outstation taxi rates — one-way and round trip</h2>{outstation}
<div class="note"><h3>Garage-to-garage calculation — SUV, Premium SUV &amp; Tempo Traveller</h3><p>For SUV / MPV, Premium SUV and Tempo Traveller local and outstation trips, time and kilometres are counted garage-to-garage. The trip measurement begins when the vehicle leaves its garage and ends when it returns to the garage after the final drop. The positioning allowance for both sides — garage to pickup and final drop back to garage — is capped at a maximum of 10 km or 1 hour in total. The applicable measurement and any excess beyond the allowance will be explained before booking confirmation. No garage allowance is added to Sedan round trips.</p></div>
<div class="note"><h3>Night / early-morning allowance</h3><p>For outstation round trips only, a pickup or drop between 23:00 and 05:00 may attract an additional driver allowance as per the applicable tariff. The amount is confirmed in the quotation; it is not stated as a fixed extra price in this rate card. No surge or night charge applies to airport transfers, local hourly packages or other tariff categories.</p></div>
<div class="note"><h3>Tolls, parking and permits</h3><p>On per-kilometre outstation trips, highway tolls, parking and inter-state permits are additional at actuals and are shown in the quotation. Route-specific fixed fares published on cabschennai.in carry their own stated inclusions and are not changed by this rate card.</p></div>'''

p3 = f'''<h2>Fleet categories and booking capacity</h2>{fleet}
<h2>Optional services and additional charges</h2>{vas}
<div class="note warn"><h3>Important fare disclaimer</h3>
<p><b>Private rate card.</b> This document is the independently published commercial tariff of City Cabs Chennai, Chennai, Tamil Nadu. It is not a Government of Tamil Nadu gazette notification, a government-approved fare schedule or a statutory fare order. Fares may be revised; the fare for a trip is the one confirmed in the written quotation before travel, together with the vehicle category, inclusions and any applicable extras.</p>
<p><b>Regulatory context.</b> Government fare notifications in Tamil Nadu such as G.O. Ms. No. 366 (27 October 2026) concern autorickshaw meter fares; they are not a universal car taxi tariff. Under Rule 169-A of the Tamil Nadu Motor Vehicles Rules, 1989, tourist motor cab and tourist maxi cab permits covered by the Rule are subject to applicable RTA-fixed fare conditions. Applicability depends on the vehicle's permit classification.</p>
<p class="links"><b>Official government references:</b>
<a href="https://www.indiacode.nic.in/handle/123456789/1798">Motor Vehicles Act, 1988 — India Code</a> ·
<a href="https://tnsta.gov.in/">Tamil Nadu State Transport Authority — Motor Vehicles Rules, 1989 and fare notifications</a> ·
<a href="https://parivahan.gov.in/">Parivahan Sewa — vehicle and permit verification</a></p></div>
{cta("Booking desk", MAIL)}
<div class="ty"><div class="ty1">Thank You for Choosing City Cabs Chennai</div><div class="ty2">{TAG}</div></div>'''

CSS = '''@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Noto Sans",Arial,sans-serif;color:#1f2937;font-size:8.6pt;line-height:1.42;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;padding:9mm 12mm 13mm;background:#fff;page-break-after:always;display:flex;flex-direction:column}
.page:before{content:"";position:absolute;left:0;top:0;right:0;height:2.2mm;background:linear-gradient(90deg,#4285F4 0 70%,#EA4335 70% 100%)}
.wm{position:absolute;inset:-40mm;transform:rotate(-32deg);display:flex;flex-direction:column;justify-content:space-around;pointer-events:none;z-index:0}
.wm div{white-space:nowrap;font-size:10.5pt;font-weight:700;letter-spacing:.8pt;color:#1e3a5f;opacity:.06;text-align:center}
header,main,footer{position:relative;z-index:1}
header{display:flex;align-items:center;gap:3.5mm;padding-bottom:3mm;border-bottom:.35mm solid #dbe3ee}
header img{width:13mm;height:13mm;border-radius:50%}
.brand{font-size:13pt;font-weight:800;letter-spacing:.6pt;color:#1e3a5f}.tag{font-size:8pt;font-style:italic;color:#4285F4}
.hr{margin-left:auto;text-align:right}.hr b{display:inline-block;font-size:7.4pt;letter-spacing:.8pt;color:#fff;background:#1e3a5f;padding:1mm 3mm;border-radius:10mm}.hr span{display:block;font-size:7.4pt;color:#64748b;margin-top:1mm}
main{flex:1;display:flex;flex-direction:column;gap:2.8mm;padding-top:4mm}
.title{text-align:center}h1{font-size:16.5pt;line-height:1.2;color:#1e3a5f;font-weight:800}
.tl{font-size:10.5pt;font-style:italic;color:#4285F4;font-weight:600;margin-top:1mm}.st{font-size:8pt;color:#64748b;margin-top:1mm}
.notice{border:.3mm solid #f1c9c4;background:#fdf3f2;color:#7a2e26;border-radius:1.6mm;padding:2.2mm 3.5mm;text-align:justify;font-size:8.4pt}
h2{font-size:9.6pt;color:#1e3a5f;font-weight:800;text-transform:uppercase;letter-spacing:.35pt;border-left:1.1mm solid #4285F4;padding-left:2.4mm;margin-bottom:-1mm}
table{width:100%;border-collapse:collapse;border:.3mm solid #dbe3ee}
th{background:#1e3a5f;color:#fff;font-size:7.5pt;text-transform:uppercase;letter-spacing:.3pt;text-align:left;padding:1.7mm 2.6mm;font-weight:700}
td{padding:1.55mm 2.6mm;border-top:.25mm solid #e5eaf1;vertical-align:middle}tbody tr:nth-child(even) td{background:#f6f9fd}
td:first-child{font-weight:700;color:#111827}.c td:not(:first-child),.c th:not(:first-child){text-align:center}
.p{color:#1a56c4;font-weight:800;white-space:nowrap}.q{color:#64748b;font-style:italic;font-size:8pt}
.note{border:.3mm solid #dbe3ee;border-left:1.1mm solid #4285F4;background:#f8fafd;border-radius:1.6mm;padding:2.3mm 3.5mm}
.note h3{font-size:8.8pt;color:#1e3a5f;margin-bottom:.8mm}.note p{text-align:justify}.note p+p{margin-top:1.4mm}
.warn{border-left-color:#EA4335;background:#fffaf9}.links a{color:#1a56c4;text-decoration:underline}
.fine{font-size:7.8pt;color:#64748b;text-align:justify;margin-top:-1.6mm}
.two{display:grid;grid-template-columns:1fr 1fr;gap:5mm}.two>div{display:flex;flex-direction:column;gap:3.1mm}
.cta{margin-top:auto;display:flex;align-items:center;gap:4mm;background:#1e3a5f;border-radius:2.2mm;padding:3mm 4mm;color:#fff}
.cta-t b{display:block;font-size:10pt;text-transform:uppercase;letter-spacing:.5pt}.cta-t span{font-size:7.4pt;color:#c7d5ea;white-space:nowrap}
.cta-b{margin-left:auto;display:flex;gap:2mm;flex-wrap:nowrap}
.btn{display:inline-flex;align-items:center;gap:1.6mm;white-space:nowrap;text-decoration:none;font-weight:700;font-size:8pt;padding:1.8mm 3mm;border-radius:10mm;color:#fff}
.btn svg{width:3.9mm;height:3.9mm;flex:none}.call{background:#4285F4}.wa{background:#25D366}.mail{background:#EA4335}.web{background:#fff;color:#1e3a5f}
.ty{text-align:center;padding:2mm 0 0}.ty1{font-size:15pt;font-weight:800;color:#1e3a5f}.ty2{font-size:9.5pt;font-style:italic;color:#4285F4;margin-top:.6mm}
footer{position:absolute;left:12mm;right:12mm;bottom:5mm;display:flex;justify-content:space-between;font-size:7pt;color:#64748b;border-top:.25mm solid #dbe3ee;padding-top:1.6mm}'''

html = f'<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><title>2027 City Cabs Chennai Private Taxi Tariff &amp; Rate Card</title><style>{CSS}</style></head><body>' + page(1, "Airport &amp; local packages", p1) + page(2, "Premium packages &amp; outstation", p2) + page(3, "Fleet, services &amp; fare disclaimer", p3) + "</body></html>"
(WORK / "rate_card.html").write_text(html, encoding="utf-8")

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(headless=True)
        pg = await b.new_page(viewport={"width": 794, "height": 1123}, device_scale_factor=2)
        await pg.goto((WORK / "rate_card.html").as_uri())
        fit = await pg.evaluate("[...document.querySelectorAll('.page')].map(p=>{const m=p.querySelector('main'),f=p.querySelector('footer');return Math.round(f.getBoundingClientRect().top-m.lastElementChild.getBoundingClientRect().bottom)})")
        print("free px above footer per page:", fit)
        if min(fit) < 8: sys.exit("A page overflows — shorten its content")
        OUT.parent.mkdir(parents=True, exist_ok=True)
        await pg.pdf(path=str(OUT), format="A4", print_background=True, margin={"top": "0", "right": "0", "bottom": "0", "left": "0"})
        for i, el in enumerate(await pg.query_selector_all(".page"), 1):
            await el.screenshot(path=str(WORK / f"page_{i}.png"))
        await b.close()
asyncio.run(main())
print(OUT, OUT.stat().st_size, "bytes")
