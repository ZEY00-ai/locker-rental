const GENERIC = "Terjadi gangguan. Coba lagi sebentar.";

function cookie(name) {
  const found = document.cookie.split("; ").find((c) => c.startsWith(`${name}=`));
  return found ? decodeURIComponent(found.slice(name.length + 1)) : "";
}

async function send(url, options) {
  try {
    return await fetch(url, { credentials: "same-origin", ...options });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error("Tidak bisa terhubung ke server.");
  }
}

export async function api(path, { method = "GET", body, signal } = {}) {
  const headers = { Accept: "application/json" };

  if (method !== "GET") {
    const csrf = await send("/sanctum/csrf-cookie", { signal });
    if (!csrf.ok) throw new Error(GENERIC);
    headers["X-XSRF-TOKEN"] = cookie("XSRF-TOKEN");
  }
  if (body) headers["Content-Type"] = "application/json";

  const res = await send(`/api${path}`, {
    method, headers, signal,
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => null);

  if (!res.ok || (res.status !== 204 && !json)) {
    const error = new Error(
      [409, 422].includes(res.status) && json?.message ? json.message : GENERIC
    );
    error.status = res.status;
    error.errors = json?.errors ?? {};
    throw error;
  }
  return json?.data ?? null;
}   