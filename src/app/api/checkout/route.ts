import { NextRequest, NextResponse } from "next/server";

/**
 * Checkout proxy — the ONLY write path from the browser. The storefront's
 * secret API key lives here on the server; the browser never talks to the
 * backend directly. The backend re-validates and re-prices everything, so
 * this handler only does shape sanity checks and forwarding.
 */

const API_BASE_URL = process.env.API_BASE_URL ?? "http://localhost:4000/api/v1";
const API_SECRET_KEY = process.env.API_SECRET_KEY;

interface CheckoutBody {
  items?: Array<{ productId?: unknown; qty?: unknown }>;
  customer?: { name?: unknown; phone?: unknown; notes?: unknown };
  idempotencyKey?: unknown;
}

function isValidShape(body: CheckoutBody): boolean {
  if (!Array.isArray(body.items) || body.items.length === 0) return false;
  if (body.items.length > 50) return false;
  for (const item of body.items) {
    if (typeof item?.productId !== "string") return false;
    if (typeof item?.qty !== "number" || item.qty < 1 || item.qty > 99) return false;
  }
  return (
    typeof body.customer?.name === "string" &&
    typeof body.customer?.phone === "string"
  );
}

export async function POST(request: NextRequest) {
  if (!API_SECRET_KEY) {
    return NextResponse.json(
      { success: false, error: { code: "NOT_CONFIGURED", message: "Store is not configured" } },
      { status: 503 },
    );
  }

  let body: CheckoutBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: { code: "INVALID_JSON", message: "Invalid request body" } },
      { status: 400 },
    );
  }

  if (!isValidShape(body)) {
    return NextResponse.json(
      { success: false, error: { code: "INVALID_ORDER", message: "Invalid order payload" } },
      { status: 400 },
    );
  }

  try {
    const res = await fetch(`${API_BASE_URL}/storefront/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_SECRET_KEY}`,
      },
      body: JSON.stringify({
        items: body.items!.map(({ productId, qty }) => ({ productId, qty })),
        customer: {
          name: body.customer!.name,
          phone: body.customer!.phone,
          ...(typeof body.customer?.notes === "string" && body.customer.notes
            ? { notes: body.customer.notes }
            : {}),
        },
        ...(typeof body.idempotencyKey === "string" && body.idempotencyKey.length >= 8
          ? { idempotencyKey: body.idempotencyKey }
          : {}),
      }),
      cache: "no-store",
    });

    const json = await res.json();
    return NextResponse.json(json, { status: res.status });
  } catch {
    return NextResponse.json(
      { success: false, error: { code: "UPSTREAM_UNAVAILABLE", message: "Could not reach the store service" } },
      { status: 502 },
    );
  }
}
