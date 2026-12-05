import { NextResponse } from "next/server";
import { Resend } from "resend";

import type { LeadFormPayload } from "@/lib/home/types";

// Initialize services
const resend = new Resend(process.env.RESEND_API_KEY);
const WORDPRESS_URL = process.env.WORDPRESS_URL;
const WORDPRESS_BASIC_AUTH = btoa(
    `${process.env.WORDPRESS_BASIC_AUTH_USER}:${process.env.WORDPRESS_BASIC_AUTH_PASSWORD}`
);

// Leads are also pushed to the portal. The key stays on the server (never NEXT_PUBLIC_*).
const PORTAL_LEAD_URL = process.env.PORTAL_LEAD_URL || "https://portal.gb.edu.vn/api/v1/leads";
const LEAD_INGEST_KEY = process.env.LEAD_INGEST_KEY;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ADMIN_EMAIL = "info@chinahack.xxx";

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

/**
 * The client's address as seen by the trusted proxy. The first X-Forwarded-For entry is whatever the
 * client sent, so it is not used: prefer X-Real-IP, otherwise the LAST X-Forwarded-For entry, which
 * is the one appended by the proxy that received the request.
 */
function getClientIp(request: Request): string | null {
    const real = request.headers.get("x-real-ip")?.trim();
    if (real) return real;
    const forwarded = request.headers.get("x-forwarded-for");
    if (!forwarded) return null;
    const parts = forwarded.split(",").map((p) => p.trim()).filter(Boolean);
    return parts.length > 0 ? parts[parts.length - 1] : null;
}

// Best-effort per-IP limiter (in-memory, per server instance): 5 submissions / 10 minutes.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
    recent.push(now);
    hits.set(ip, recent);
    if (hits.size > 5000) {
        for (const [key, times] of hits) {
            if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(key);
        }
    }
    return recent.length > RATE_MAX;
}

/**
 * Validate lead form payload
 */
/** Trimmed string, or "" for anything that is not a string (numbers, null, objects...). */
const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

function validate(payload: Partial<LeadFormPayload>): Partial<Record<keyof LeadFormPayload, string>> {
    const errors: Partial<Record<keyof LeadFormPayload, string>> = {};

    if (!text(payload.fullName)) {
        errors.fullName = "Full name is required.";
    }

    if (text(payload.email) && !EMAIL_REGEX.test(text(payload.email))) {
        errors.email = "Please enter a valid email format.";
    }

    if (!text(payload.phone)) {
        errors.phone = "Phone number is required.";
    }

    return errors;
}

/**
 * Create a lead post in WordPress via REST API
 */
async function createWordPressLead(
    payload: LeadFormPayload,
    clientIp: string | null
): Promise<{ id: number }> {
    const now = new Date().toISOString();

    const wpPayload = {
        title: payload.fullName,
        content: payload.note || "",
        status: "private", // leads hold personal data: never readable without authentication
        acf: {
            email: payload.email,
            phone: payload.phone,
            gpa: payload.gpa,
            status: "new",
            submitted_at: now,
            vercel_ip: clientIp || "unknown",
        },
    };

    const response = await fetch(`${WORDPRESS_URL}/wp-json/wp/v2/leads`, {
        method: "POST",
        headers: {
            Authorization: `Basic ${WORDPRESS_BASIC_AUTH}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(wpPayload),
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`WordPress API failed: ${response.status} - ${errorText}`);
    }

    return response.json() as Promise<{ id: number }>;
}

/** Portal limits: fullName/level/intake/languageLevel 200, phone 30, email 254, question 2000. */
const clip = (value: unknown, max: number): string => text(value).slice(0, max);

/**
 * Push the lead to the portal (POST /api/v1/leads). `level` and `phone` are required there; an invalid
 * email would be rejected, so it is dropped rather than losing the whole lead.
 */
async function sendLeadToPortal(payload: LeadFormPayload): Promise<void> {
    if (!LEAD_INGEST_KEY) {
        throw new Error("LEAD_INGEST_KEY is not set, skipping portal");
    }

    const email = clip(payload.email, 254);
    const body: Record<string, string> = {
        fullName: clip(payload.fullName, 200),
        phone: clip(payload.phone, 30),
        level: clip(payload.level, 200),
    };
    if (email && EMAIL_REGEX.test(email)) body.email = email;
    const intake = clip(payload.intake, 200);
    if (intake) body.intake = intake;
    const languageLevel = clip(payload.languageLevel ?? payload.gpa, 200);
    if (languageLevel) body.languageLevel = languageLevel;
    const question = clip(payload.question, 2000);
    if (question) body.question = question;

    const response = await fetch(PORTAL_LEAD_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Lead-Key": LEAD_INGEST_KEY },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
        throw new Error(`Portal API failed: ${response.status} - ${(await response.text()).slice(0, 300)}`);
    }
}

/**
 * Send admin notification email via Resend
 */
async function sendAdminEmail(payload: LeadFormPayload): Promise<void> {
    await resend.emails.send({
        from: "noreply@chinahack.xxx",
        to: ADMIN_EMAIL,
        subject: `🔔 New Lead: ${payload.fullName}`,
        html: `
            <h2 style="font-family: sans-serif; color: #333;">New Profile Assessment Request</h2>
            <div style="font-family: sans-serif; color: #555; line-height: 1.6;">
                <p><strong>Name:</strong> ${escapeHtml(payload.fullName)}</p>
                <p><strong>Email:</strong> ${escapeHtml(payload.email || "") || "(empty)"}</p>
                <p><strong>Phone:</strong> ${escapeHtml(payload.phone)}</p>
                <p><strong>GPA / HSK / IELTS:</strong> ${escapeHtml(payload.gpa || "") || "(empty)"}</p>
                <p><strong>Note:</strong> ${escapeHtml(payload.note || "").replace(/\n/g, "<br />") || "(empty)"}</p>
                <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;" />
                <p><a href="${WORDPRESS_URL}/wp-admin/edit.php?post_type=leads" style="color: #0066cc;">View all leads →</a></p>
            </div>
        `,
    });
}

export async function POST(request: Request) {
    let payload: Partial<LeadFormPayload>;
    try {
        payload = (await request.json()) as Partial<LeadFormPayload>;
    } catch {
        return NextResponse.json({ success: false, message: "Invalid JSON body." }, { status: 400 });
    }
    if (!payload || typeof payload !== "object") {
        return NextResponse.json({ success: false, message: "Invalid payload." }, { status: 400 });
    }

    // Honeypot: pretend success so bots get no signal, but store/send nothing.
    if (text(payload.website)) {
        return NextResponse.json({ success: true, message: "OK" }, { status: 200 });
    }

    const errors = validate(payload);

    // Validation failed
    if (Object.keys(errors).length > 0) {
        return NextResponse.json(
            {
                success: false,
                message: "Invalid payload.",
                errors,
            },
            { status: 400 }
        );
    }

    const clientIp = getClientIp(request);
    if (clientIp && isRateLimited(clientIp)) {
        return NextResponse.json(
            { success: false, message: "Too many submissions. Please try again later." },
            { status: 429 }
        );
    }
    let leadId: number | null = null;

    // Attempt to create WordPress lead
    try {
        const wpLead = await createWordPressLead(payload as LeadFormPayload, clientIp);
        leadId = wpLead.id;
        console.log(`[Lead API] ✓ Created WordPress lead post #${leadId} for ${(payload as LeadFormPayload).fullName}`);
    } catch (wpError) {
        // Log but continue - graceful degradation
        console.error("[Lead API] ✗ WordPress error:", wpError instanceof Error ? wpError.message : String(wpError));
    }

    // Attempt to push the lead to the portal
    try {
        await sendLeadToPortal(payload as LeadFormPayload);
        console.log("[Lead API] ✓ Lead sent to portal");
    } catch (portalError) {
        // Log but continue - the lead is still in WordPress and the admin email
        console.error("[Lead API] ✗ Portal error:", portalError instanceof Error ? portalError.message : String(portalError));
    }

    // Attempt to send admin email
    try {
        await sendAdminEmail(payload as LeadFormPayload);
        console.log(`[Lead API] ✓ Email sent to ${ADMIN_EMAIL}`);
    } catch (emailError) {
        // Log but continue - graceful degradation
        console.error("[Lead API] ✗ Email error:", emailError instanceof Error ? emailError.message : String(emailError));
    }

    // Always return success to user (graceful degradation)
    const learnerName = payload.fullName || "Learner";
    return NextResponse.json(
        {
            success: true,
            learnerName,
            leadId,
            message: `Thank you, ${learnerName}. We received your profile and will contact you within 24 hours.`,
        },
        { status: 200 }
    );
}
