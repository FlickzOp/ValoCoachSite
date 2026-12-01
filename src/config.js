export const site = {
  name: "Valo Coach",
  price: "₹1,000",
  priceSpoken: "Rs. 1000",
  username: "cannabisinsky",
  // Paste your server invite here when you have it.
  discord: "https://discord.gg/REPLACE_ME",
};

export const sessions = [
  {
    n: "01",
    title: "Gunfights",
    body: "Crosshair placement, first-bullet accuracy, and the duels that are losing you rounds.",
  },
  {
    n: "02",
    title: "Decisions",
    body: "When to take space, when to wait, and what information you didn't have.",
  },
  {
    n: "03",
    title: "Your role",
    body: "Duelist, initiator, controller, or sentinel — we work on how you actually play it, not a generic guide.",
  },
  {
    n: "04",
    title: "What to practice next",
    body: "Two or three drills for the days between sessions. The Range and a deathmatch are enough.",
  },
];

export function splitPrice(price) {
  const match = String(price).trim().match(/^(\D*)(\d[\d,]*)(.*)$/);
  if (!match || !match[2]) return { symbol: "", amount: String(price) };
  return { symbol: match[1], amount: `${match[2]}${match[3]}` };
}

export function isDiscordInvite(url) {
  try {
    const parsed = new URL(String(url).trim());
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "discord.gg") {
      return parsed.pathname.length > 1 && !parsed.pathname.includes("REPLACE_ME");
    }
    if (host === "discord.com" || host === "discordapp.com") {
      return /^\/invite\/[^/]+/.test(parsed.pathname);
    }
    return false;
  } catch {
    return false;
  }
}

export function bookingMessage() {
  return `Hey ${site.username} — I'd like to book a Valorant coaching session (${site.price}).

Rank:
Role:
What I want to work on:
`;
}
