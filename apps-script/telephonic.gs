/* Karmo Ka HisabKitab: Telephonic report data service (telephonic.html).
   Heads and admins only: the main data service decides who that is (the same check as the Lead Inflow page).
   Sends counts only. Coupon codes are sent as numbers, never their names.

   Set up once:
   1. Go to script.google.com > New project, name it "HisabKitab Telephonic", paste this whole file in place of Code.gs, and save.
   2. Deploy > New deployment > type Web app. Execute as: Me. Who has access: Anyone. Deploy, allow access, and copy the Web app URL.
   3. Put that URL in TELE_API_URL in telephonic.html.
*/

const SHEET_ID = "1BkpTmHbSMSVDFmHVgERkcG8r79CuOjghW2EnCZNzdSs";   // Applications Comparison
const TAB = "Telephonic Summary";
const MAIN_API = "https://script.google.com/macros/s/AKfycbwrIMxy6N874vreI4gv83OndtlEsfYKWwqIaWs4sdTwtxnTUObiv7BpEQNVTpeqd1Cc/exec";
const CACHE_SECONDS = 600;   // the sheet is read again at most every 10 minutes (Refresh reads it straight away)

function doPost(e){
  try{
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (!body.token) return out({ok: false, error: "auth", message: "Please sign in again."});

    // Who is this? The main data service checks the sign-in and says whether they are a head or admin.
    const res = UrlFetchApp.fetch(MAIN_API, {method: "post", contentType: "text/plain", muteHttpExceptions: true,
      payload: JSON.stringify({token: body.token, what: "convAccess"})});
    let acc = {};
    try{ acc = JSON.parse(res.getContentText()); }catch(_){ return out({ok: false, error: "service", message: "Couldn't check your access. Try again in a minute."}); }
    if (!acc.ok) return out({ok: false, error: acc.error || "auth", message: acc.message || "Please sign in again."});
    if (!acc.inflow) return out({ok: true, denied: true, access: {role: acc.role || "Viewer"}});

    const cache = CacheService.getScriptCache();
    let gz = body.fresh ? null : cache.get("tele_gz");
    if (!gz){
      gz = build();
      try{ cache.put("tele_gz", gz, CACHE_SECONDS); }catch(_){}   // too big to keep: read the sheet each time
    }
    return out({ok: true, gz: gz, access: {role: acc.role || "Admin"}});
  }catch(err){
    return out({ok: false, error: "service", message: String(err && err.message || err)});
  }
}

function build(){
  const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(TAB);
  if (!sh) throw new Error("The '" + TAB + "' tab is missing from the Applications Comparison sheet.");
  const last = sh.getLastRow();
  const vals = last > 1 ? sh.getRange(2, 1, last - 1, 13).getDisplayValues() : [];
  const summary = [], coupons = [], ids = {};
  let n = 0;
  vals.forEach(r => {
    // A:F = PaymentDate, Session, Channel, CouponTeam, ProgramType, Applications
    if (r[0] && r[1]) summary.push([r[0], String(r[1]), r[2], r[3] === "Telephonic" ? 1 : 0, r[4] === "PhD" ? 1 : 0, Number(r[5]) || 0]);
    // H:M = PaymentDate, Session, Channel, ProgramType, Coupon, Applications (coupon sent as a number only)
    if (r[7] && r[8] && r[11]){
      const c = String(r[11]).trim().toUpperCase();
      if (!(c in ids)) ids[c] = ++n;
      coupons.push([r[7], String(r[8]), r[9], r[10] === "PhD" ? 1 : 0, c.slice(0, 3), ids[c], Number(r[12]) || 0]);
    }
  });
  const updated = Utilities.formatDate(new Date(), "Asia/Kolkata", "d MMM yyyy, h:mm a");
  const json = JSON.stringify({updated: updated, summary: summary, coupons: coupons});
  return Utilities.base64Encode(Utilities.gzip(Utilities.newBlob(json, "application/json")).getBytes());
}

function out(o){
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
