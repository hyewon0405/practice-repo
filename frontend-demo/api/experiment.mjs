import { createHash } from "node:crypto";

const EXPERIMENT = "cta-v1";

function enabled(name) {
    return process.env[name] === "true";
}

function validUser(id) {
    return typeof id === "string" &&
        /^(demo-regular|demo-beta|anon-[a-f0-9-]{36})$/.test(id);
}

function getVariant(userId) {
    const hash = createHash("sha256")
        .update(`${EXPERIMENT}:${userId}`)
        .digest();

    const bucket = hash.readUInt32BE(0) / 4294967296;

    return bucket < 0.5 ? "A" : "B";
}

function getConfig(userId) {
    const betaUsers = (process.env.BETA_USERS || "")
        .split(",")
        .map(user => user.trim());

    const isBeta = betaUsers.includes(userId);

    return {
        userId,
        group: isBeta ? "beta" : "regular",
        experiment: EXPERIMENT,
        variant: getVariant(userId),

        flags: {
            banner: enabled("FLAG_BANNER"),

            darkMode:
                enabled("FLAG_DARK_MODE") && isBeta,

            recommendations:
                enabled("FLAG_RECOMMENDATIONS")
        }
    };
}

function json(data, status = 200) {
    return Response.json(data, {
        status,
        headers: {
            "Cache-Control": "no-store"
        }
    });
}

export default {
    async fetch(request) {
        const url = new URL(request.url);

        if (request.method === "GET") {
            const userId = url.searchParams.get("userId");

            if (!validUser(userId)) {
                return json({ error: "Invalid user ID" }, 400);
            }

            return json(getConfig(userId));
        }

        if (request.method === "POST") {
            let body;

            try {
                body = await request.json();
            } catch {
                return json({ error: "Invalid JSON" }, 400);
            }

            if (
                !validUser(body?.userId) ||
                !["impression", "click"].includes(body.event)
            ) {
                return json({ error: "Invalid event" }, 400);
            }

            const event = {
                experiment: EXPERIMENT,
                userId: body.userId,
                variant: getVariant(body.userId),
                event: body.event,
                timestamp: new Date().toISOString()
            };

            console.log("AB_EVENT", JSON.stringify(event));

            return json({
                success: true,
                event
            });
        }

        return json({ error: "Method not allowed" }, 405);
    }
};
