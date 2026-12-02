import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, AlertCircle, ShieldCheck, Loader2 } from "lucide-react";

/* ─── Palette (same blues as the dashboard) ─────────────────────────────── */
const C = {
    ink:       "#0f2a52",
    blue1:     "#1547a0",
    blue2:     "#1a56a0",
    blue4:     "#378ADD",
    blue5:     "#eff6ff",
    blue6:     "#dbeafe",
    text:      "#1e293b",
    textSub:   "#475569",
    textMuted: "#64748b",
    border:    "#d9e2ef",
    field:     "#f8fafc",
    red:       "#b91c1c",
    redLo:     "#fef2f2",
    redBrd:    "#fecaca",
};

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&display=swap');

  .sl-root { min-height: 100vh; display: grid; grid-template-columns: 1.05fr 1fr; font-family: 'Sora', -apple-system, 'Segoe UI', sans-serif; background: #fff; }
  .sl-root *, .sl-root *::before, .sl-root *::after { box-sizing: border-box; }

  /* left brand panel */
  .sl-brand { position: relative; overflow: hidden; background: linear-gradient(155deg, ${C.blue1} 0%, ${C.ink} 100%); color: #fff; display: flex; flex-direction: column; justify-content: space-between; padding: 48px 56px; }
  .sl-brand::after { content: ""; position: absolute; width: 520px; height: 520px; border-radius: 50%; right: -220px; top: -200px; background: radial-gradient(circle, rgba(55,138,221,.35) 0%, transparent 68%); pointer-events: none; }
  .sl-logo { display: flex; align-items: center; gap: 12px; position: relative; z-index: 1; }
  .sl-logo-mark { width: 40px; height: 40px; border-radius: 11px; background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.25); display: grid; place-items: center; }
  .sl-logo-name { font-size: 20px; font-weight: 700; letter-spacing: -.2px; }
  .sl-hero { position: relative; z-index: 1; max-width: 460px; }
  .sl-hero h1 { font-size: 36px; line-height: 1.18; font-weight: 700; letter-spacing: -.8px; margin: 0 0 16px; }
  .sl-hero p { font-size: 15px; line-height: 1.65; color: rgba(255,255,255,.76); margin: 0; max-width: 400px; }
  .sl-ecg { position: relative; z-index: 1; width: 100%; height: 90px; }
  .sl-ecg path { fill: none; stroke: #9cc7f5; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; animation: sl-draw 2.4s cubic-bezier(.4,0,.2,1) .3s forwards; }
  .sl-ecg .ghost { stroke: rgba(255,255,255,.12); stroke-dasharray: none; stroke-dashoffset: 0; animation: none; }
  @keyframes sl-draw { to { stroke-dashoffset: 0; } }

  /* right form panel */
  .sl-form-wrap { display: flex; align-items: center; justify-content: center; padding: 40px 28px; background: linear-gradient(180deg, #fff 0%, ${C.blue5} 100%); }
  .sl-form { width: 100%; max-width: 380px; }
  .sl-mobile-logo { display: none; align-items: center; gap: 10px; margin-bottom: 28px; color: ${C.blue2}; font-weight: 700; font-size: 18px; }
  .sl-title { font-size: 26px; font-weight: 700; color: ${C.text}; letter-spacing: -.5px; margin: 0 0 6px; }
  .sl-sub { font-size: 14px; color: ${C.textMuted}; margin: 0 0 28px; line-height: 1.5; }

  .sl-field { margin-bottom: 18px; }
  .sl-label { display: block; font-size: 13px; font-weight: 600; color: ${C.textSub}; margin-bottom: 7px; }
  .sl-input-box { position: relative; }
  .sl-input-icon { position: absolute; left: 13px; top: 50%; transform: translateY(-50%); color: ${C.textMuted}; pointer-events: none; display: flex; }
  .sl-input { width: 100%; height: 46px; background: ${C.field}; border: 1px solid ${C.border}; border-radius: 11px; padding: 0 44px 0 42px; font-size: 14px; color: ${C.text}; font-family: inherit; transition: border-color .15s, box-shadow .15s, background .15s; }
  .sl-input::placeholder { color: #94a3b8; }
  .sl-input:hover { border-color: #b6c6de; }
  .sl-input:focus { outline: none; background: #fff; border-color: ${C.blue2}; box-shadow: 0 0 0 4px ${C.blue6}; }
  .sl-input[aria-invalid="true"] { border-color: #f87171; }
  .sl-eye { position: absolute; right: 6px; top: 50%; transform: translateY(-50%); width: 34px; height: 34px; border: none; background: transparent; border-radius: 8px; color: ${C.textMuted}; display: grid; place-items: center; cursor: pointer; transition: background .15s, color .15s; }
  .sl-eye:hover { background: ${C.blue5}; color: ${C.blue2}; }
  .sl-eye:focus-visible, .sl-btn:focus-visible { outline: 3px solid ${C.blue4}; outline-offset: 2px; }

  .sl-error { display: flex; gap: 9px; align-items: flex-start; background: ${C.redLo}; border: 1px solid ${C.redBrd}; color: ${C.red}; border-radius: 11px; padding: 11px 13px; font-size: 13px; font-weight: 500; line-height: 1.45; margin-bottom: 18px; }
  .sl-error svg { flex-shrink: 0; margin-top: 1px; }

  .sl-btn { width: 100%; height: 48px; border: none; border-radius: 11px; background: ${C.blue2}; color: #fff; font-family: inherit; font-size: 14px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 9px; cursor: pointer; box-shadow: 0 8px 20px rgba(26,86,160,.28); transition: background .15s, transform .15s, box-shadow .15s; }
  .sl-btn:hover:not(:disabled) { background: ${C.blue1}; transform: translateY(-1px); box-shadow: 0 12px 26px rgba(26,86,160,.34); }
  .sl-btn:active:not(:disabled) { transform: translateY(0); }
  .sl-btn:disabled { opacity: .7; cursor: not-allowed; box-shadow: none; }
  .sl-spin { animation: sl-spin .8s linear infinite; }
  @keyframes sl-spin { to { transform: rotate(360deg); } }

  .sl-foot { display: flex; align-items: center; justify-content: center; gap: 7px; margin-top: 22px; font-size: 12px; color: ${C.textMuted}; }

  @media (max-width: 880px) {
    .sl-root { grid-template-columns: 1fr; }
    .sl-brand { display: none; }
    .sl-mobile-logo { display: flex; }
    .sl-form-wrap { min-height: 100vh; }
  }
  @media (prefers-reduced-motion: reduce) {
    .sl-ecg path { animation: none; stroke-dashoffset: 0; }
    .sl-spin { animation-duration: 2s; }
    .sl-btn { transition: none; }
  }
`;

export default function AdminLogin({ onLogin = () => {} }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPass, setShowPass] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;
        setError("");

        if (!email.trim() || !password) {
            setError("Enter your email and password to continue.");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("https://shefaa-backend.vercel.app/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ identity: email.trim(), password }),
            });

            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                setError(data?.message || "The email or password is incorrect. Check them and try again.");
                return;
            }

            sessionStorage.setItem("accessToken", data.accessToken);
            sessionStorage.setItem("refreshToken", data.refreshToken);
            sessionStorage.setItem("adminUser", JSON.stringify(data.user));
            onLogin(data.user);
        } catch {
            setError("Can't reach the server. Check your internet connection and try again.");
        } finally {
            setLoading(false);
        }
    };

    const hasError = !!error;

    return (
        <div className="sl-root">
            <style>{STYLES}</style>

            {/* ── Brand panel ─────────────────────────────────────────── */}
            <aside className="sl-brand" aria-hidden="true">
                <div className="sl-logo">
                    <div className="sl-logo-mark">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                        </svg>
                    </div>
                    <span className="sl-logo-name">Shefaa</span>
                </div>

                <div className="sl-hero">
                    <h1>Care runs smoother when everything is in one place.</h1>
                    <p>Verify providers, follow orders, manage users, and keep an eye on billing from one admin console.</p>
                </div>

                <svg className="sl-ecg" viewBox="0 0 600 90" preserveAspectRatio="none">
                    <path className="ghost" d="M0 55 H170 L190 55 L208 18 L236 84 L258 36 L272 55 H600" />
                    <path pathLength="1" d="M0 55 H170 L190 55 L208 18 L236 84 L258 36 L272 55 H600" />
                </svg>
            </aside>

            {/* ── Form panel ──────────────────────────────────────────── */}
            <main className="sl-form-wrap">
                <form className="sl-form" onSubmit={handleSubmit} noValidate>
                    <div className="sl-mobile-logo">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                        </svg>
                        Shefaa
                    </div>

                    <h2 className="sl-title">Sign in</h2>
                    <p className="sl-sub">Use your admin account to open the dashboard.</p>

                    <div className="sl-field">
                        <label className="sl-label" htmlFor="sl-email">Email</label>
                        <div className="sl-input-box">
                            <span className="sl-input-icon"><Mail size={17} /></span>
                            <input
                                id="sl-email"
                                className="sl-input"
                                type="email"
                                name="email"
                                autoComplete="username"
                                autoFocus
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@shefaa.com"
                                aria-invalid={hasError && !email.trim()}
                            />
                        </div>
                    </div>

                    <div className="sl-field">
                        <label className="sl-label" htmlFor="sl-password">Password</label>
                        <div className="sl-input-box">
                            <span className="sl-input-icon"><Lock size={17} /></span>
                            <input
                                id="sl-password"
                                className="sl-input"
                                type={showPass ? "text" : "password"}
                                name="password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                aria-invalid={hasError && !password}
                            />
                            <button
                                type="button"
                                className="sl-eye"
                                onClick={() => setShowPass((p) => !p)}
                                aria-label={showPass ? "Hide password" : "Show password"}
                            >
                                {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className="sl-error" role="alert">
                            <AlertCircle size={16} />
                            <span>{error}</span>
                        </div>
                    )}

                    <button className="sl-btn" type="submit" disabled={loading}>
                        {loading && <Loader2 size={16} className="sl-spin" />}
                        {loading ? "Signing in…" : "Sign in"}
                    </button>

                    <div className="sl-foot">
                        <ShieldCheck size={14} />
                        Authorized administrators only
                    </div>
                </form>
            </main>
        </div>
    );
}