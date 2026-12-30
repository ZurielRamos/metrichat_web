// Registro con prueba gratis en el sitio web. Usa la API pública de la app (POST /signup/*) y, al
// terminar, entrega la sesión a la app en https://crm.metri.chat/login/continue#token=...&to=...
// El token va en el fragmento (#): el navegador no lo envía al servidor ni en el Referer, y la app
// lo borra de la barra de direcciones apenas lo guarda.
import { isPhoneValid } from "../data/signup";

type Step = "cuenta" | "codigo" | "empresa" | "listo";

interface Session {
  access_token: string;
  redirectTo: string;
  user: { needsOnboarding?: boolean; tenantRoles?: { tenant: { slug: string } }[] };
}

interface Saved {
  email?: string;
  token?: string;
  resendAt?: number;
}

const STATE_KEY = "mc_signup";
const SOURCE_KEY = "mc_signup_source";
const SOURCE_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "ref", "gclid", "fbclid"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

class ApiError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

function load(): Saved {
  try {
    return JSON.parse(sessionStorage.getItem(STATE_KEY) || "{}") as Saved;
  } catch {
    return {};
  }
}

function save(patch: Saved | null) {
  try {
    if (patch === null) sessionStorage.removeItem(STATE_KEY);
    else sessionStorage.setItem(STATE_KEY, JSON.stringify({ ...load(), ...patch }));
  } catch {
    /* sin sessionStorage: el estado vive solo en memoria */
  }
}

/** Guarda de dónde llegó la persona (utm_*, referrer externo). Solo el primer origen. */
function captureSource() {
  try {
    if (sessionStorage.getItem(SOURCE_KEY)) return;
    const params = new URLSearchParams(location.search);
    const source: Record<string, string> = {};
    for (const key of SOURCE_PARAMS) {
      const value = params.get(key);
      if (value) source[key] = value.slice(0, 100);
    }
    if (document.referrer) {
      const host = new URL(document.referrer).hostname;
      if (host && host !== location.hostname) source.referrer = host;
    }
    if (Object.keys(source).length) sessionStorage.setItem(SOURCE_KEY, JSON.stringify(source));
  } catch {
    /* sin origen */
  }
}

function readSource(): Record<string, string> | null {
  try {
    return JSON.parse(sessionStorage.getItem(SOURCE_KEY) || "null");
  } catch {
    return null;
  }
}

export function initSignup(root: HTMLElement) {
  const API = root.dataset.api!;
  const APP = root.dataset.app!;
  const GOOGLE_ID = root.dataset.google!;
  const SALES = root.dataset.sales!;

  const $ = <T extends HTMLElement>(sel: string, scope: ParentNode = root) => scope.querySelector<T>(sel)!;
  const steps = [...root.querySelectorAll<HTMLElement>("[data-step]")];
  const progress = [...root.querySelectorAll<HTMLElement>("[data-progress]")];

  async function api<T>(path: string, body: unknown, token?: string): Promise<T> {
    let res: Response;
    try {
      res = await fetch(`${API}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify(body),
      });
    } catch {
      throw new ApiError("Sin conexión. Revisa tu internet e intenta de nuevo.", 0);
    }
    const data = await res.json().catch(() => ({}));
    if (res.ok) return data as T;
    if (res.status === 429) throw new ApiError("Hiciste muchos intentos. Espera un momento y vuelve a probar.", 429);
    const msg = Array.isArray(data?.message) ? data.message[0] : data?.message;
    throw new ApiError(typeof msg === "string" && msg.trim() ? msg : "No pudimos completar la solicitud. Intenta de nuevo.", res.status);
  }

  function show(step: Step) {
    steps.forEach((s) => (s.hidden = s.dataset.step !== step));
    const index = { cuenta: 0, codigo: 1, empresa: 2, listo: 2 }[step];
    progress.forEach((li, i) => {
      li.firstElementChild!.className = `h-1 rounded-full transition-colors ${i <= index ? "bg-brand-800" : "bg-slate-200"}`;
      li.lastElementChild!.className = `text-[11px] font-medium ${i === index ? "text-brand-800" : "text-slate-400"}`;
      if (i === index) li.setAttribute("aria-current", "step");
      else li.removeAttribute("aria-current");
    });
    scrollTo({ top: 0 });
  }

  const section = (step: Step) => steps.find((s) => s.dataset.step === step)!;
  const setError = (step: Step, text = "") => ($("[data-error]", section(step)).textContent = text);

  /** Entrega la sesión a la app. */
  function handoff(session: Session) {
    save(null);
    show("listo");
    const to = session.redirectTo?.startsWith("/") && !session.redirectTo.startsWith("//") ? session.redirectTo : "/";
    const hash = new URLSearchParams({ token: session.access_token, to }).toString();
    location.replace(`${APP}/login/continue#${hash}`);
  }

  /** Tras verificar el correo (o Google): si falta la empresa, sigue aquí; si no, a la app. */
  function afterSession(session: Session) {
    if (session.user?.needsOnboarding) {
      save({ token: session.access_token });
      openCompany();
    } else handoff(session);
  }

  // ── Paso 1: cuenta ───────────────────────────────────────
  const fCuenta = $<HTMLFormElement>("#f-cuenta");
  const name = $<HTMLInputElement>("#name");
  const email = $<HTMLInputElement>("#email");
  const password = $<HTMLInputElement>("#password");
  const accept = $<HTMLInputElement>("#accept");
  const hp = $<HTMLInputElement>('input[name="hp"]', fCuenta);
  const submitCuenta = $<HTMLButtonElement>('button[type="submit"]', fCuenta);
  const googleBtn = $<HTMLButtonElement>("#google");

  const validCuenta = () =>
    name.value.trim().length >= 2 && EMAIL_RE.test(email.value.trim()) && password.value.length >= 8 && accept.checked;
  fCuenta.addEventListener("input", () => (submitCuenta.disabled = !validCuenta()));
  accept.addEventListener("change", () => (submitCuenta.disabled = !validCuenta()));

  $<HTMLButtonElement>("#toggle-pass").addEventListener("click", (e) => {
    const btn = e.currentTarget as HTMLButtonElement;
    const visible = password.type === "text";
    password.type = visible ? "password" : "text";
    btn.textContent = visible ? "Ver" : "Ocultar";
    btn.setAttribute("aria-label", visible ? "Mostrar contraseña" : "Ocultar contraseña");
  });

  fCuenta.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validCuenta() || submitCuenta.disabled) return;
    setError("cuenta");
    submitCuenta.disabled = true;
    submitCuenta.textContent = "Enviando código...";
    try {
      const clean = email.value.trim().toLowerCase();
      const sent = await api<{ resendInSeconds: number }>("/signup/start", {
        name: name.value.trim(),
        email: clean,
        password: password.value,
        hp: hp.value,
      });
      save({ email: clean, resendAt: Date.now() + (sent.resendInSeconds ?? 60) * 1000 });
      openCode();
    } catch (err) {
      setError("cuenta", (err as Error).message);
    } finally {
      submitCuenta.textContent = "Crear cuenta";
      submitCuenta.disabled = !validCuenta();
    }
  });

  // Google: token de acceso con Google Identity Services; la API lo valida contra Google.
  let gsiLoading: Promise<void> | null = null;
  const loadGsi = () =>
    (gsiLoading ??= new Promise<void>((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://accounts.google.com/gsi/client";
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("gsi"));
      document.head.appendChild(s);
    }));

  googleBtn.addEventListener("click", async () => {
    setError("cuenta");
    googleBtn.disabled = true;
    try {
      await loadGsi();
      const google = (window as unknown as { google: any }).google;
      google.accounts.oauth2
        .initTokenClient({
          client_id: GOOGLE_ID,
          scope: "openid email profile",
          callback: async (resp: { access_token?: string; error?: string }) => {
            if (!resp.access_token) {
              googleBtn.disabled = false;
              if (resp.error) setError("cuenta", "No pudimos conectar con Google. Intenta de nuevo.");
              return;
            }
            try {
              afterSession(await api<Session>("/signup/google", { credential: resp.access_token }));
            } catch (err) {
              setError("cuenta", (err as Error).message || "No pudimos registrarte con Google.");
            } finally {
              googleBtn.disabled = false;
            }
          },
          error_callback: () => {
            googleBtn.disabled = false;
          },
        })
        .requestAccessToken();
    } catch {
      googleBtn.disabled = false;
      setError("cuenta", "No pudimos conectar con Google. Intenta de nuevo.");
    }
  });

  // ── Paso 2: código ───────────────────────────────────────
  const boxes = [...root.querySelectorAll<HTMLInputElement>("#code input")];
  const resendBtn = $<HTMLButtonElement>("#resend");
  const resendWait = $<HTMLElement>("#resend-wait");
  const codeSection = section("codigo");
  const info = $<HTMLElement>("[data-info]", codeSection);
  const busyMsg = $<HTMLElement>("[data-busy]", codeSection);
  let timer: ReturnType<typeof setInterval> | undefined;
  let verifying = false;
  let lastTried = "";

  const codeValue = () => boxes.map((b) => b.value).join("");
  function setCode(value: string) {
    boxes.forEach((b, i) => (b.value = value[i] ?? ""));
    boxes[Math.min(value.length, 5)].focus();
  }

  function tick() {
    const left = Math.max(0, Math.ceil(((load().resendAt ?? 0) - Date.now()) / 1000));
    resendBtn.hidden = left > 0;
    resendWait.hidden = left === 0;
    resendWait.textContent = `Puedes pedir otro código en ${left} s`;
    if (left === 0 && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  }

  function openCode() {
    $("#code-email").textContent = load().email ?? "";
    setCode("");
    setError("codigo");
    info.textContent = "";
    show("codigo");
    boxes[0].focus();
    tick();
    clearInterval(timer);
    timer = setInterval(tick, 1000);
  }

  async function verify(value: string) {
    if (verifying || value.length !== 6 || value === lastTried) return;
    lastTried = value;
    verifying = true;
    setError("codigo");
    info.textContent = "";
    busyMsg.hidden = false;
    boxes.forEach((b) => (b.disabled = true));
    try {
      const session = await api<Session>("/signup/verify", { email: load().email, code: value });
      afterSession(session);
    } catch (err) {
      setError("codigo", (err as Error).message || "No pudimos verificar el código.");
      boxes.forEach((b) => b.setAttribute("aria-invalid", "true"));
      lastTried = "";
      boxes.forEach((b) => (b.disabled = false));
      setCode("");
    } finally {
      verifying = false;
      busyMsg.hidden = true;
    }
  }

  boxes.forEach((box, i) => {
    box.addEventListener("focus", () => box.select());
    box.addEventListener("input", () => {
      const clean = box.value.replace(/\D/g, "");
      boxes.forEach((b) => b.removeAttribute("aria-invalid"));
      setError("codigo");
      if (!clean) {
        box.value = "";
        return;
      }
      // Varios dígitos (pegado o autocompletado del teléfono): se reparten desde esta casilla.
      const next = (codeValue().slice(0, i) + clean).slice(0, 6);
      setCode(next);
      if (next.length === 6) void verify(next);
    });
    box.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !box.value && i > 0) {
        e.preventDefault();
        boxes[i - 1].value = "";
        boxes[i - 1].focus();
      } else if (e.key === "ArrowLeft" && i > 0) boxes[i - 1].focus();
      else if (e.key === "ArrowRight" && i < 5) boxes[i + 1].focus();
    });
    box.addEventListener("paste", (e) => {
      const pasted = (e.clipboardData?.getData("text") ?? "").replace(/\D/g, "").slice(0, 6);
      if (!pasted) return;
      e.preventDefault();
      setCode(pasted);
      if (pasted.length === 6) void verify(pasted);
    });
  });

  resendBtn.addEventListener("click", async () => {
    resendBtn.disabled = true;
    setError("codigo");
    info.textContent = "";
    try {
      const sent = await api<{ resendInSeconds: number }>("/signup/resend", { email: load().email });
      save({ resendAt: Date.now() + (sent.resendInSeconds ?? 60) * 1000 });
      setCode("");
      lastTried = "";
      info.textContent = "Listo. Si el correo existe, te enviamos un código nuevo.";
      tick();
      timer = setInterval(tick, 1000);
    } catch (err) {
      setError("codigo", (err as Error).message || "No pudimos reenviar el código.");
    } finally {
      resendBtn.disabled = false;
    }
  });

  $<HTMLButtonElement>("#other-email").addEventListener("click", () => {
    clearInterval(timer);
    save(null);
    show("cuenta");
    email.focus();
  });

  // ── Paso 3: empresa, equipo y WhatsApp ───────────────────
  const fEmpresa = $<HTMLFormElement>("#f-empresa");
  const subs = [...fEmpresa.querySelectorAll<HTMLElement>("[data-sub]")];
  const subLabel = $<HTMLElement>("#sub-label");
  const back = $<HTMLButtonElement>("#back");
  const submitEmpresa = $<HTMLButtonElement>('button[type="submit"]', fEmpresa);
  const companyName = $<HTMLInputElement>("#companyName");
  const website = $<HTMLInputElement>("#website");
  const teamButtons = [...root.querySelectorAll<HTMLButtonElement>("#team button")];
  const role = $<HTMLSelectElement>("#role");
  const country = $<HTMLSelectElement>("#country");
  const phone = $<HTMLInputElement>("#phone");
  const phoneHint = $<HTMLElement>("#phone-hint");
  const phoneTaken = $<HTMLAnchorElement>("#phone-taken");
  const noCard = $<HTMLElement>("#no-card");
  let sub = 0;
  let teamSize = "";
  let sending = false;

  phoneTaken.href = `https://wa.me/${SALES}?text=${encodeURIComponent("Hola, ya probé Metri.chat con este número y quiero continuar.")}`;

  const canNext = () =>
    [companyName.value.trim().length >= 2, !!teamSize && !!role.value, isPhoneValid(country.value, phone.value)][sub];

  function refresh() {
    submitEmpresa.disabled = sending || !canNext();
    const typed = phone.value.trim() !== "";
    phoneHint.hidden = !typed || isPhoneValid(country.value, phone.value);
    phoneHint.textContent =
      country.value === "57" ? "En Colombia es un celular de 10 dígitos, por ejemplo 320 319 1584." : "Escribe tu número completo, solo con dígitos.";
    phone.placeholder = country.value === "57" ? "320 319 1584" : "Tu número";
  }

  function goSub(n: number) {
    sub = n;
    subs.forEach((s, i) => (s.hidden = i !== n));
    subLabel.textContent = `Paso ${n + 1} de 3`;
    back.hidden = n === 0;
    submitEmpresa.textContent = n < 2 ? "Continuar" : "Ir a mi cuenta";
    noCard.hidden = n < 2;
    setError("empresa");
    phoneTaken.hidden = true;
    refresh();
    ([companyName, null, phone][n] as HTMLInputElement | null)?.focus();
  }

  function openCompany() {
    clearInterval(timer);
    show("empresa");
    goSub(0);
  }

  teamButtons.forEach((b) =>
    b.addEventListener("click", () => {
      teamSize = b.dataset.value!;
      teamButtons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      refresh();
    }),
  );
  fEmpresa.addEventListener("input", refresh);
  fEmpresa.addEventListener("change", refresh);
  back.addEventListener("click", () => goSub(Math.max(0, sub - 1)));

  fEmpresa.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!canNext() || sending) return;
    if (sub < 2) return goSub(sub + 1);
    sending = true;
    setError("empresa");
    phoneTaken.hidden = true;
    submitEmpresa.disabled = true;
    submitEmpresa.textContent = "Creando tu cuenta...";
    try {
      const session = await api<Session>(
        "/signup/onboarding",
        {
          companyName: companyName.value.trim(),
          website: website.value.trim() || undefined,
          teamSize,
          role: role.value,
          phoneCountry: country.value,
          phone: phone.value,
          source: readSource(),
        },
        load().token,
      );
      handoff(session);
    } catch (err) {
      const { status, message } = err as ApiError;
      submitEmpresa.textContent = "Ir a mi cuenta";
      if (status === 401) {
        // La sesión del registro venció: hay que verificar de nuevo.
        save(null);
        show("cuenta");
        setError("cuenta", "Tu sesión venció. Vuelve a escribir tus datos para continuar.");
      } else if (status === 409 && /ya está configurada/i.test(message)) {
        location.replace(APP);
      } else {
        setError("empresa", message || "No pudimos crear tu cuenta. Intenta de nuevo.");
        phoneTaken.hidden = !(status === 409 && /prueba gratis/i.test(message));
        // Si el problema es de un dato de una pantalla anterior, vuelve a esa pantalla.
        const msg = message;
        if (/empresa|sitio web/i.test(msg)) goSub(0);
        else if (/equipo|rol/i.test(msg)) goSub(1);
        setError("empresa", msg);
      }
    } finally {
      sending = false;
      refresh();
    }
  });

  // ── Arranque: retoma donde iba (recarga de la página) ────
  captureSource();
  const saved = load();
  if (saved.token) openCompany();
  else if (saved.email) openCode();
  else {
    const preset = new URLSearchParams(location.search).get("email");
    if (preset) email.value = preset;
    show("cuenta");
  }
}
