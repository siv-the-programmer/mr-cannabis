"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useDemo } from "@/lib/store";
import { Badge, Empty, Toast, btnPrimary, btnGhost, cardCls, inputCls, labelCls } from "@/components/ui";
import { fmtR, fmtDateTime, mapsUrl } from "@/lib/utils";
import { parseQr } from "@/lib/qr";
import type { Enquiry, GpsFix, Member } from "@/lib/types";
import { ScanLine, Camera, CameraOff, MapPin, CheckCircle2, TriangleAlert, Truck, KeyRound } from "lucide-react";

type Via = "Camera QR scan" | "QR code entered manually";
type GpsState = "idle" | "acquiring" | "ok" | "failed";

const ACTIVE = ["Out for delivery", "New", "Reviewing", "Responded"] as const;

export default function AdminDeliveries() {
  const { db, completeDelivery } = useDemo();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [scanning, setScanning] = useState(false);
  const [scanUnsupported, setScanUnsupported] = useState(false);
  const [scanError, setScanError] = useState("");
  const [manual, setManual] = useState("");
  const [member, setMember] = useState<Member | null>(null);
  const [via, setVia] = useState<Via>("QR code entered manually");
  const [selectedId, setSelectedId] = useState("");
  const [error, setError] = useState("");
  const [gps, setGps] = useState<GpsFix | null>(null);
  const [gpsState, setGpsState] = useState<GpsState>("idle");
  const [gpsError, setGpsError] = useState("");
  const [overrideNoGps, setOverrideNoGps] = useState(false);
  const [verifiedBy, setVerifiedBy] = useState("Mr Cannabis Owner");
  const [toast, setToast] = useState<string | null>(null);
  const [lastDone, setLastDone] = useState<string | null>(null);

  const stopScanner = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
    setScanning(false);
  }, []);
  useEffect(() => stopScanner, [stopScanner]);

  const captureGps = useCallback(() => {
    if (!("geolocation" in navigator)) { setGpsState("failed"); setGpsError("This device has no GPS/geolocation support."); return; }
    setGpsState("acquiring"); setGpsError("");
    navigator.geolocation.getCurrentPosition(
      pos => { setGps({ lat: pos.coords.latitude, lng: pos.coords.longitude, accuracyM: pos.coords.accuracy, capturedAt: new Date().toISOString() }); setGpsState("ok"); setOverrideNoGps(false); },
      err => { setGpsState("failed"); setGpsError(err.code === err.PERMISSION_DENIED ? "Location permission was denied on this device. Allow location access, then retry — or complete without GPS below." : "Could not get a GPS fix. Move near a window / outdoors and retry — or complete without GPS below."); },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    );
  }, []);

  const openEnquiriesFor = (m: Member) => db.enquiries
    .filter(e => e.memberDbId === m.id && (ACTIVE as readonly string[]).includes(e.status))
    .sort((a, b) => (a.status === "Out for delivery" ? -1 : 1) - (b.status === "Out for delivery" ? -1 : 1));

  const handlePayload = useCallback((raw: string, how: Via) => {
    let normalized = raw.replace(/\s+/g, " ").trim().replace(/·/g, ":").replace(/\s*:\s*/g, ":").replace(/ /g, ":");
    if (!normalized.toUpperCase().startsWith("MRCAN:")) normalized = `MRCAN:${normalized}`; // codes shown under QRs omit the prefix
    const parsed = parseQr(normalized);
    setError("");
    if (!parsed) { setError("That code is not a valid Mr Cannabis member or delivery QR. Ask the member to open their digital card in the portal and try again."); return false; }
    if (parsed.kind === "member") {
      const m = db.members.find(x => (x.memberId || "").toUpperCase() === parsed.memberId);
      if (!m) { setError("No member matches that card. Check that they are showing their own Mr Cannabis card."); return false; }
      if (m.status !== "Approved") { setError(`${m.firstName} ${m.lastName} is on the Membership Plan as “${m.status}” — deliveries can only be verified for approved members.`); return false; }
      const open = openEnquiriesFor(m);
      setMember(m); setVia(how);
      setSelectedId(open[0]?.id || "");
      if (!open.length) setError(`${m.firstName} ${m.lastName} verified, but they have no open enquiry to deliver. Check Enquiries or dispatch the right order first.`);
      captureGps();
      return true;
    }
    const e = db.enquiries.find(x => x.ref.toUpperCase() === parsed.enquiryRef);
    if (!e) { setError("That delivery code does not match any enquiry on this device."); return false; }
    const m = db.members.find(x => x.id === e.memberDbId);
    if (!m) { setError("That enquiry has no member record."); return false; }
    if ((m.memberId || m.id).toUpperCase() !== parsed.memberId) { setError("That delivery code does not belong to this member."); return false; }
    if (e.status === "Delivered") { setError(`Enquiry ${e.ref} was already marked delivered${e.delivery?.deliveredAt ? ` at ${fmtDateTime(e.delivery.deliveredAt)}` : ""}.`); setMember(m); setSelectedId(e.id); return false; }
    setMember(m); setVia(how); setSelectedId(e.id);
    captureGps();
    return true;
  }, [db, captureGps]); // eslint-disable-line react-hooks/exhaustive-deps

  const startScanner = async () => {
    setScanError(""); setScanUnsupported(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) { videoRef.current.srcObject = stream; await videoRef.current.play().catch(() => {}); }
      setScanning(true);
      const Detector = (window as unknown as { BarcodeDetector?: new (opts?: { formats: string[] }) => { detect: (src: HTMLVideoElement) => Promise<Array<{ rawValue?: string }>> } }).BarcodeDetector;
      if (!Detector) { setScanUnsupported(true); return; }
      const detector = new Detector({ formats: ["qr_code"] });
      timerRef.current = setInterval(async () => {
        if (!videoRef.current) return;
        try {
          const codes = await detector.detect(videoRef.current);
          const raw = codes?.[0]?.rawValue;
          if (raw) { stopScanner(); handlePayload(raw, "Camera QR scan"); }
        } catch { /* keep scanning */ }
      }, 400);
    } catch {
      setScanError("Camera is unavailable or permission was denied. You can still verify by typing the code shown under the member's QR — see “Enter code manually”.");
      stopScanner();
    }
  };

  const selected: Enquiry | undefined = db.enquiries.find(e => e.id === selectedId);
  const memberOpen = member ? openEnquiriesFor(member) : [];
  const outNow = db.enquiries.filter(e => e.status === "Out for delivery");
  const completed = db.enquiries.filter(e => e.status === "Delivered" && e.delivery?.deliveredAt)
    .sort((a, b) => +new Date(b.delivery!.deliveredAt!) - +new Date(a.delivery!.deliveredAt!));

  const confirm = () => {
    setError("");
    if (!member || !selected) { setError("Scan a member QR first, then choose the enquiry being delivered."); return; }
    if (selected.status === "Delivered") { setError(`Enquiry ${selected.ref} is already marked delivered.`); return; }
    if (!gps && !overrideNoGps) { setError("A GPS fix is required to complete a delivery. Tap “Capture GPS”, or tick “Complete without GPS” to record why."); return; }
    const err = completeDelivery(selected.id, verifiedBy.trim() || "Mr Cannabis Owner", via, gps, gps ? undefined : "Completed without a GPS fix (device permission denied or unavailable) — confirmed in person by QR scan.");
    if (err) { setError(err); return; }
    setLastDone(selected.ref);
    setToast(`Delivery complete — ${selected.ref} verified for ${member.firstName} ${member.lastName}. The member's portal has been updated.`);
    setTimeout(() => setToast(null), 6000);
    setMember(null); setSelectedId(""); setGps(null); setGpsState("idle"); setOverrideNoGps(false); setManual("");
    stopScanner();
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink sm:text-3xl">Deliveries</h2>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted">Verify a delivery at the door: the member opens their digital card (or the delivery QR in their Enquiry History), you scan it, confirm with GPS, and their portal records the completed delivery.</p>
      </div>

      {lastDone && (
        <p className="flex items-start gap-2.5 rounded-xl border border-[#C9D2BC] bg-[#E7EBE3] px-4 py-3.5 text-sm text-[#33402C]" role="status">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <span><strong>{lastDone} marked delivered.</strong> The member&apos;s portal and notifications have been updated with the time{ gps ? " and GPS location" : ""}.</span>
        </p>
      )}

      <div className="grid items-start gap-5 xl:grid-cols-2">
        {/* SCANNER */}
        <section className={cardCls + " p-5"} aria-labelledby="scanner-heading">
          <h3 id="scanner-heading" className="inline-flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-ink"><ScanLine className="h-5 w-5 text-brass" />1 · Scan the member&apos;s QR</h3>
          <div className="relative mt-4 overflow-hidden rounded-xl bg-ink">
            <video ref={videoRef} playsInline muted className={`h-64 w-full object-cover sm:h-72 ${scanning ? "" : "hidden"}`} aria-label="Camera preview for QR scanning" />
            {!scanning && (
              <div className="grid h-64 place-items-center px-6 text-center sm:h-72">
                <div>
                  <ScanLine className="mx-auto h-10 w-10 text-white/40" />
                  <p className="mt-3 text-sm leading-relaxed text-white/65">Point the camera at the QR on the member&apos;s phone — their digital card works too.</p>
                </div>
              </div>
            )}
            {scanning && <span className="absolute inset-x-6 top-1/2 h-0.5 -translate-y-1/2 rounded bg-brass2/80" aria-hidden />}
          </div>
          {scanError && <p className="mt-3 flex gap-2 text-sm leading-relaxed text-[#7A5A12]"><TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />{scanError}</p>}
          {scanUnsupported && scanning && <p className="mt-3 flex gap-2 text-sm leading-relaxed text-muted"><TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-brass" />This browser can&apos;t detect QR codes from the camera automatically. Keep the camera open for the member to see, and type the code under their QR below — or open this page in Chrome.</p>}
          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            {!scanning ? (
              <button onClick={startScanner} className={`${btnPrimary} w-full`}><Camera className="h-4 w-4" />Start camera scanner</button>
            ) : (
              <button onClick={stopScanner} className={`${btnGhost} w-full`}><CameraOff className="h-4 w-4" />Stop scanner</button>
            )}
          </div>

          <form className="mt-5 border-t border-line pt-5" onSubmit={e => { e.preventDefault(); if (manual.trim()) handlePayload(manual, "QR code entered manually"); }}>
            <label className="inline-flex items-center gap-2 text-sm font-semibold text-ink" htmlFor="manual-code"><KeyRound className="h-4 w-4 text-brass" />Enter code manually</label>
            <p className="mt-1 text-xs leading-relaxed text-muted">No camera? Type the code shown under the member&apos;s QR (for example <span className="font-mono">DELIVERY : MC-ENQ-2026-2004 : …</span> or <span className="font-mono">MEMBER : MC-M-1004 : …</span>).</p>
            <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row">
              <input id="manual-code" value={manual} onChange={e => setManual(e.target.value)} placeholder="MRCAN:MEMBER:MC-M-1001:MC-1001:······" className={inputCls + " font-mono text-sm"} autoComplete="off" />
              <button type="submit" className={`${btnPrimary} shrink-0`}>Verify code</button>
            </div>
          </form>
        </section>

        {/* VERIFY + GPS + CONFIRM */}
        <section className={cardCls + " p-5"} aria-labelledby="verify-heading">
          <h3 id="verify-heading" className="inline-flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-ink"><CheckCircle2 className="h-5 w-5 text-brass" />2 · Check &amp; confirm with GPS</h3>
          {error && <p className="mt-3 flex gap-2 rounded-lg border border-red-300 bg-red-50 px-3.5 py-3 text-sm leading-relaxed text-red-800" role="alert"><TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />{error}</p>}

          {!member ? (
            <div className="mt-4 rounded-xl border border-dashed border-line bg-paper px-4 py-8 text-center">
              <ScanLine className="mx-auto h-8 w-8 text-muted" />
              <p className="mt-2.5 text-sm leading-relaxed text-muted">Nothing scanned yet. Scan the member&apos;s QR or enter their code, and their details will appear here for checking.</p>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              <div className="flex items-start justify-between gap-3 rounded-xl border border-line bg-paper px-4 py-3.5">
                <div>
                  <p className="font-display text-[17px] font-semibold tracking-tight text-ink">{member.firstName} {member.lastName}</p>
                  <p className="mt-0.5 font-mono text-[12.5px] text-muted">{member.membershipNumber} · {member.memberId} · {member.city}</p>
                </div>
                <Badge>{member.status}</Badge>
              </div>
              <p className="text-xs text-muted">Verified via {via}.</p>

              <div>
                <label className={labelCls} htmlFor="del-enquiry">Enquiry being delivered</label>
                {memberOpen.length ? (
                  <div className="space-y-2" role="radiogroup" aria-label="Open enquiries for this member">
                    {memberOpen.map(e => (
                      <label key={e.id} className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-3 text-sm ${selectedId === e.id ? "border-ink bg-ink/[0.03] ring-1 ring-ink/60" : "border-line bg-white hover:bg-black/[0.02]"}`}>
                        <input type="radio" name="del-enquiry" className="h-[18px] w-[18px] shrink-0 accent-[#141412]" checked={selectedId === e.id} onChange={() => setSelectedId(e.id)} />
                        <span className="min-w-0 flex-1">
                          <span className="font-mono text-[12.5px] font-medium text-brass">{e.ref}</span>
                          <span className="block truncate text-ink">{e.items.map(i => `${i.name} ×${i.qty}`).join(" · ")}</span>
                          <span className="text-xs text-muted">{fmtR(e.items.reduce((s, i) => s + i.price * i.qty, 0))} advertised total</span>
                        </span>
                        <Badge>{e.status}</Badge>
                      </label>
                    ))}
                  </div>
                ) : <p className="text-sm text-muted">No open enquiries for this member. <Link href="/admin/enquiries" className="font-medium text-brass underline">Check Enquiries</Link> and dispatch the right one first.</p>}
              </div>

              <div className="rounded-xl border border-line p-4">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-ink"><MapPin className="h-4 w-4 text-brass" />GPS at handover</p>
                {gpsState === "ok" && gps ? (
                  <p className="mt-1.5 font-mono text-sm text-ink">{gps.lat.toFixed(5)}, {gps.lng.toFixed(5)} <span className="text-muted">±{Math.round(gps.accuracyM)} m · {fmtDateTime(gps.capturedAt)}</span></p>
                ) : gpsState === "acquiring" ? (
                  <p className="mt-1.5 text-sm text-muted">Getting a GPS fix… hold the phone steady, ideally outdoors.</p>
                ) : (
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{gpsError || "No GPS fix yet. Capture the courier device's position at the door — it is saved on the delivery record."}</p>
                )}
                <button type="button" onClick={captureGps} disabled={gpsState === "acquiring"} className={`${btnGhost} mt-3 min-h-[44px] px-4 py-2 text-sm`}>
                  <MapPin className="h-4 w-4" />{gpsState === "acquiring" ? "Capturing…" : gps ? "Recapture GPS" : "Capture GPS"}
                </button>
                {!gps && (
                  <label className="mt-3 flex min-h-[44px] items-start gap-2.5 text-sm text-muted">
                    <input type="checkbox" checked={overrideNoGps} onChange={e => setOverrideNoGps(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 rounded accent-[#141412]" />
                    Complete without GPS (records that no fix was captured)
                  </label>
                )}
              </div>

              <div>
                <label className={labelCls} htmlFor="verified-by">Verified by (staff name)</label>
                <input id="verified-by" value={verifiedBy} onChange={e => setVerifiedBy(e.target.value)} className={inputCls} />
              </div>

              <button onClick={confirm} disabled={!selected || selected.status === "Delivered"} className={`${btnPrimary} w-full`}><CheckCircle2 className="h-[18px] w-[18px]" />Confirm delivery complete</button>
              <p className="text-xs leading-relaxed text-muted">This updates the enquiry to <strong className="text-ink">Delivered</strong>, notifies the member, and adds the time, GPS and your name to their Enquiry History. It cannot be undone from here.</p>
            </div>
          )}
        </section>
      </div>

      {/* QUEUE + HISTORY */}
      <div className="grid items-start gap-5 xl:grid-cols-2">
        <section className={cardCls + " p-5"} aria-labelledby="out-heading">
          <h3 id="out-heading" className="inline-flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-ink"><Truck className="h-5 w-5 text-brass" />Out for delivery now</h3>
          {outNow.length === 0 ? <p className="mt-3 text-sm text-muted">Nothing is out for delivery. Dispatch an enquiry from <Link href="/admin/enquiries" className="font-medium text-brass underline">Enquiries</Link> and it will queue here.</p> : (
            <ul className="mt-3 divide-y divide-line">
              {outNow.map(e => (
                <li key={e.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span className="min-w-0"><span className="font-medium text-ink">{e.customerName}</span><span className="block truncate text-muted">{e.items.map(i => i.name).join(" · ")} · {e.membershipNumber || ""}</span></span>
                  <span className="shrink-0 text-right"><span className="font-mono text-[12px] text-brass">{e.ref}</span><span className="block text-xs text-muted">{e.delivery?.dispatchedAt ? fmtDateTime(e.delivery.dispatchedAt) : ""}</span></span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className={cardCls + " p-5"} aria-labelledby="done-heading">
          <h3 id="done-heading" className="inline-flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-ink"><CheckCircle2 className="h-5 w-5 text-brass" />Completed deliveries</h3>
          {completed.length === 0 ? <p className="mt-3 text-sm text-muted">No QR-verified deliveries yet. Completed ones land here with their GPS record — the same record the member sees.</p> : (
            <ul className="mt-3 divide-y divide-line">
              {completed.slice(0, 8).map(e => (
                <li key={e.id} className="py-3 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[12.5px] font-medium text-brass">{e.ref}</span>
                    <span className="text-xs text-muted">{e.delivery?.deliveredAt ? fmtDateTime(e.delivery.deliveredAt) : ""}</span>
                  </div>
                  <p className="mt-0.5 text-ink">{e.customerName} <span className="text-muted">· {e.items.map(i => i.name).join(" · ")}</span></p>
                  <p className="mt-0.5 text-xs text-muted">
                    {e.delivery?.gps ? <>GPS {e.delivery.gps.lat.toFixed(5)}, {e.delivery.gps.lng.toFixed(5)} (±{Math.round(e.delivery.gps.accuracyM)} m) · <a className="text-brass underline" target="_blank" rel="noreferrer" href={mapsUrl(e.delivery.gps.lat, e.delivery.gps.lng)}>map</a></> : "No GPS fix recorded"}
                    {" · "}{e.delivery?.verifiedVia || "QR scan"}{e.delivery?.deliveredBy ? ` · ${e.delivery.deliveredBy}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <Toast msg={toast} />
    </div>
  );
}
