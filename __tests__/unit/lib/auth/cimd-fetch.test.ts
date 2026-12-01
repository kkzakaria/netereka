import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fetchClientMetadataResource } from "@/lib/auth/cimd-fetch";

describe("fetchClientMetadataResource", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockReset().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
  });
  afterEach(() => { vi.unstubAllGlobals(); });

  it("récupère un document HTTPS public sans jamais suivre les redirections", async () => {
    const res = await fetchClientMetadataResource("https://client.example/cimd.json", {
      headers: { Accept: "application/json" },
    });
    expect(res.status).toBe(200);
    const [url, init] = fetchMock.mock.calls[0] as [URL, RequestInit];
    expect(url.href).toBe("https://client.example/cimd.json");
    expect(init.redirect).toBe("manual");
    expect(init.method).toBe("GET");
  });

  it.each([
    ["HTTP clair", "http://client.example/cimd.json"],
    ["port non standard", "https://client.example:8443/cimd.json"],
    ["identifiants dans l'URL", "https://user:pw@client.example/cimd.json"],
    ["loopback", "https://127.0.0.1/cimd.json"],
    ["localhost", "https://localhost/cimd.json"],
    ["réseau privé", "https://10.0.0.5/cimd.json"],
    ["link-local (métadonnées cloud)", "https://169.254.169.254/latest/meta-data"],
    ["IPv6 loopback", "https://[::1]/cimd.json"],
  ])("refuse %s", async (_label, url) => {
    await expect(fetchClientMetadataResource(url)).rejects.toThrow(TypeError);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  // "manual" est ce que @better-auth/cimd 1.7.27 passe réellement ; "error" ce que
  // passait 1.7.6. Refuser l'un des deux casse toute connexion MCP en production.
  it.each(["manual", "error"] as const)("accepte redirect: %j et force manual", async (redirect) => {
    await fetchClientMetadataResource("https://client.example/cimd.json", { redirect });
    expect((fetchMock.mock.calls[0] as [URL, RequestInit])[1].redirect).toBe("manual");
  });

  // Contrat avec la bibliothèque INSTALLÉE, pas avec une hypothèse écrite à la
  // main : le test ci-dessus figeait "error", il est resté vert pendant que
  // @better-auth/cimd 1.7.27 passait "manual" et que le transport jetait sur
  // chaque récupération (incident du 2026-12-01, toute connexion MCP en
  // `invalid_client`). On relit le source réel de l'appel et on rejoue chaque
  // valeur de `redirect` qu'il transmet.
  it("accepte chaque valeur de redirect que la bibliothèque installée transmet réellement", async () => {
    const require = createRequire(import.meta.url);
    const source = readFileSync(require.resolve("@better-auth/cimd"), "utf8");
    const appels = [...source.matchAll(/fetchClientMetadataResource\(clientIdUrl,\s*\{([^}]*)\}/g)];
    expect(appels.length, "appel au transport introuvable dans @better-auth/cimd : relire la bibliothèque").toBeGreaterThan(0);
    for (const [, options] of appels) {
      const valeur = options.match(/redirect:\s*"([^"]+)"/)?.[1];
      expect(valeur, "la bibliothèque ne transmet plus `redirect` : relire le garde").toBeDefined();
      fetchMock.mockClear();
      await fetchClientMetadataResource("https://client.example/cimd.json", { redirect: valeur as RequestRedirect });
      expect((fetchMock.mock.calls[0] as [URL, RequestInit])[1].redirect).toBe("manual");
    }
  });

  it("échoue bruyamment si la bibliothèque passe à redirect: \"follow\"", async () => {
    await expect(
      fetchClientMetadataResource("https://client.example/cimd.json", { redirect: "follow" }),
    ).rejects.toThrow(/redirect/);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("refuse une méthode autre que GET", async () => {
    await expect(
      fetchClientMetadataResource("https://client.example/cimd.json", { method: "POST" }),
    ).rejects.toThrow(/GET/);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("renvoie une redirection telle quelle : l'appelant la traite comme un échec", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 302, headers: { location: "https://evil.example/" } }));
    const res = await fetchClientMetadataResource("https://client.example/cimd.json");
    expect(res.status).toBe(302);
  });
});
