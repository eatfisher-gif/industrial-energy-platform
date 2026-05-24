export const runtime = "nodejs";

type ContactPayload = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  bill?: number;
  factorySize?: number;
  peakDemand?: number;
  industry?: string;
  language?: string;
  roi?: {
    solarKW?: number;
    batteryKWH?: number;
    annualSavings?: number;
    paybackYears?: number;
  };
};

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitStore = new Map<string, RateLimitEntry>();

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const normalizeNumber = (value: unknown) => (typeof value === "number" && Number.isFinite(value) ? value : 0);

const getClientKey = (request: Request) => {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const realIp = request.headers.get("x-real-ip")?.trim();
  return forwardedFor || realIp || "local";
};

const checkRateLimit = (key: string) => {
  const now = Date.now();

  for (const [k, v] of rateLimitStore) {
    if (v.resetAt <= now) rateLimitStore.delete(k);
  }

  const current = rateLimitStore.get(key);

  if (!current || current.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (current.count >= RATE_LIMIT_MAX) {
    return false;
  }

  current.count += 1;
  return true;
};

const getFormspreeEndpoint = () => {
  const endpoint = process.env.FORMSPREE_ENDPOINT?.trim();

  if (!endpoint) {
    return null;
  }

  if (!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint)) {
    return null;
  }

  return endpoint;
};

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = payload.name?.trim();
  const company = payload.company?.trim();
  const email = payload.email?.trim();
  const phone = payload.phone?.trim() ?? "";
  const language = payload.language?.trim() || "en";
  const industry = payload.industry?.trim() ?? "";
  const bill = normalizeNumber(payload.bill);
  const factorySize = normalizeNumber(payload.factorySize);
  const peakDemand = normalizeNumber(payload.peakDemand);
  const roi = payload.roi ?? {};

  if (!name || !company || !email) {
    return Response.json({ error: "Name, company, and email are required." }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return Response.json({ error: "A valid email address is required." }, { status: 400 });
  }

  const formspreeEndpoint = getFormspreeEndpoint();

  if (!formspreeEndpoint) {
    return Response.json({ error: "Form service is not configured." }, { status: 500 });
  }

  if (!checkRateLimit(getClientKey(request))) {
    return Response.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  const recommendedSolarKw = normalizeNumber(roi.solarKW);
  const recommendedBatteryKwh = normalizeNumber(roi.batteryKWH);
  const annualSavingsUsd = normalizeNumber(roi.annualSavings);
  const paybackYears = normalizeNumber(roi.paybackYears);

  try {
    const result = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        _subject: `New factory energy lead: ${company}`,
        name,
        company,
        email,
        phone,
        industry,
        language,
        monthlyBillUsd: bill,
        factorySizeM2: factorySize,
        peakDemandKw: peakDemand,
        recommendedSolarKw,
        recommendedBatteryKwh,
        annualSavingsUsd,
        paybackYears,
        message: [
          `Name: ${name}`,
          `Company: ${company}`,
          `Email: ${email}`,
          `Phone: ${phone || "-"}`,
          `Industry: ${industry || "-"}`,
          `Monthly Bill: $${bill.toLocaleString()}`,
          `Factory Size: ${factorySize.toLocaleString()} m2`,
          `Peak Demand: ${peakDemand.toLocaleString()} kW`,
          `Solar Capacity: ${recommendedSolarKw.toLocaleString()} kW`,
          `Battery Storage: ${recommendedBatteryKwh.toLocaleString()} kWh`,
          `Annual Savings: $${annualSavingsUsd.toLocaleString()}`,
          `Payback Years: ${paybackYears.toLocaleString()} years`,
        ].join("\n"),
      }),
    });

    if (!result.ok) {
      console.error("[contact] formspree_error", result.status);
      return Response.json({ error: "Form delivery failed." }, { status: 502 });
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("[contact] unexpected_error", error instanceof Error ? error.message : "unknown");
    return Response.json({ error: "Form delivery failed." }, { status: 502 });
  }
}
