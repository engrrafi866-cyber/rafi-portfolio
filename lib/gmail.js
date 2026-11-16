const TOKEN_URL = "https://oauth2.googleapis.com/token";
const GMAIL_SEND_URL = "https://gmail.googleapis.com/gmail/v1/users/me/messages/send";

function base64Url(value) {
  return Buffer.from(value, "utf8").toString("base64")
    .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function cleanHeader(value) {
  return String(value || "").replace(/[\r\n]+/g, " ").trim();
}

async function getAccessToken() {
  const clientId = process.env.GMAIL_CLIENT_ID;
  const clientSecret = process.env.GMAIL_CLIENT_SECRET;
  const refreshToken = process.env.GMAIL_REFRESH_TOKEN;
  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error("Gmail OAuth credentials are not configured.");
  }

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: "refresh_token"
    }),
    cache: "no-store"
  });
  const data = await response.json();
  if (!response.ok || !data.access_token) {
    console.error("Gmail OAuth token refresh failed:", response.status, data.error || "unknown_error");
    throw new Error("Gmail authorization could not be refreshed.");
  }
  return data.access_token;
}

export async function sendGmailNotification({ subject, replyTo, body }) {
  const sender = process.env.GMAIL_NOTIFY_EMAIL || "engrrafi866@gmail.com";
  const recipient = process.env.PORTFOLIO_NOTIFY_EMAIL || sender;
  const token = await getAccessToken();
  const headers = [
    "To: " + cleanHeader(recipient),
    "From: Rafi Portfolio <" + cleanHeader(sender) + ">",
    ...(replyTo ? ["Reply-To: " + cleanHeader(replyTo)] : []),
    "Subject: =?UTF-8?B?" + Buffer.from(cleanHeader(subject), "utf8").toString("base64") + "?=",
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64"
  ];
  const encodedBody = Buffer.from(String(body || ""), "utf8").toString("base64").match(/.{1,76}/g)?.join("\r\n") || "";
  const raw = base64Url(headers.join("\r\n") + "\r\n\r\n" + encodedBody);
  const response = await fetch(GMAIL_SEND_URL, {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({ raw }),
    cache: "no-store"
  });
  if (!response.ok) {
    const error = await response.text();
    console.error("Gmail API send failed:", response.status, error.slice(0, 300));
    throw new Error("Gmail API could not send the notification.");
  }
  return response.json();
}
