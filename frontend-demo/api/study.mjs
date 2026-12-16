import { createHash } from "node:crypto";

const EXPERIMENT = "cta-study-v2";
const DAY = 24 * 60 * 60 * 1000;

function json(data, status = 200) {
    return Response.json(data, {
        status,
        headers: { "Cache-Control": "no-store" }
    });
}

function validId(id) {
    return typeof id === "string" &&
        /^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i
            .test(id);
}

function getVariant(userId) {
    const hash = createHash("sha256")
        .update(`${EXPERIMENT}:${userId}`)
        .digest();

    return hash.readUInt32BE(0) / 4294967296 < 0.5
        ? "A" : "B";
}

function isActive(mode) {
    if (process.env.FLAG_AB_STUDY !== "true") {
        return false;
    }

    if (mode === "qa") return true;

    const start = Date.parse(process.env.AB_START);
    const now = Date.now();

    return Number.isFinite(start) &&
        now >= start &&
        now < start + 14 * DAY;
}

async function db(path, method, body, prefer) {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;

    if (!url || !key) {
        throw new Error("Database settings missing");
    }

    return fetch(`${url}/rest/v1/${path}`, {
        method,
        headers: {
            apikey: key,
            "Content-Type": "application/json",
            Prefer: prefer
        },
        body: JSON.stringify(body)
    });
}

export default {
    async fetch(request) {
        if (request.method !== "POST") {
            return json({ error: "Method not allowed" }, 405);
        }

        let body;

        try {
            body = await request.json();
        } catch {
            return json({ error: "Invalid JSON" }, 400);
        }

        const { userId, visitId, event, mode } = body || {};

        if (
            !validId(userId) ||
            !validId(visitId) ||
            !["impression", "click"].includes(event) ||
            !["live", "qa"].includes(mode)
        ) {
            return json({ error: "Invalid event" }, 400);
        }

        if (!isActive(mode)) {
            return json({ active: false });
        }

        const variant = getVariant(userId);

        try {
            if (event === "impression") {
                const response = await db(
                    "ab_study_visits?on_conflict=visit_id",
                    "POST",
                    {
                        visit_id: visitId,
                        user_id: userId,
                        variant,
                        mode
                    },
                    "resolution=ignore-duplicates,return=minimal"
                );

                if (!response.ok) {
                    throw new Error("Impression failed");
                }
            }

            if (event === "click") {
                const query = new URLSearchParams({
                    visit_id: `eq.${visitId}`,
                    user_id: `eq.${userId}`,
                    variant: `eq.${variant}`,
                    mode: `eq.${mode}`,
                    clicked_at: "is.null"
                });

                const response = await db(
                    `ab_study_visits?${query}`,
                    "PATCH",
                    {
                        clicked_at: new Date().toISOString()
                    },
                    "return=representation"
                );

                if (!response.ok) {
                    throw new Error("Click tracking failed");
                }

                const updated = await response.json();

                if (updated.length === 0) {
                    return json({
                        error: "Already clicked or missing visit"
                    }, 409);
                }
            }

            return json({
                active: true,
                success: true,
                experiment: EXPERIMENT,
                variant,
                event,
                mode
            });

        } catch (error) {
            console.error("STUDY_ERROR", error.message);

            return json({
                error: "Event storage failed"
            }, 500);
        }
    }
};
