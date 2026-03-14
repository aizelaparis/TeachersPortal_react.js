// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Lock, Eye, EyeOff, LogIn, AlertCircle } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername]         = useState("");
  const [password, setPassword]         = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // ── 1. Check env variable ────────────────────────────────────────────────
    const apiUrl = import.meta.env.VITE_API_URL;
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("🔧 VITE_API_URL:", apiUrl);

    if (!apiUrl) {
      console.error("❌ VITE_API_URL is undefined! Check your .env file.");
      setError("Config error: VITE_API_URL is not set.");
      return;
    }

    if (!username.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    // ── 2. Show what URL we are hitting ─────────────────────────────────────
    const loginEndpoint = `${apiUrl}/api/login`;
    console.log("🌐 Attempting fetch to:", loginEndpoint);
    console.log("📤 Payload:", { username: username.trim(), password: "***hidden***" });

    setLoading(true);
    try {
      const res = await fetch(loginEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password: password.trim() }),
      });

      // ── 3. Log the raw response status ────────────────────────────────────
      console.log("📥 Response status:", res.status, res.statusText);
      console.log("📥 Response OK:", res.ok);

      const data = await res.json();
      console.log("📦 Response data:", data);

      if (data.success) {
        console.log("✅ Login successful! Teacher:", data.first_name, data.last_name);
        sessionStorage.setItem("teacher", JSON.stringify(data));
        navigate("/dashboard");
      } else {
        console.warn("⚠️ Login failed:", data.message);
        setError(data.message || "Invalid username or password.");
      }

    } catch (err) {
      // ── 4. Detailed catch logging ──────────────────────────────────────────
      console.error("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.error("❌ Fetch failed!");
      console.error("   Error name   :", err.name);
      console.error("   Error message:", err.message);

      if (err.message.includes("Failed to fetch") || err.message.includes("ERR_CONNECTION_REFUSED")) {
        console.error("   🔴 Cause: Backend server is NOT running or wrong port.");
        console.error(`   👉 Make sure your backend is running at: ${apiUrl}`);
        console.error("   👉 Check if .env has the correct VITE_API_URL value.");
        setError(`Cannot connect to server at ${apiUrl}. Is the backend running?`);
      } else if (err.message.includes("NetworkError") || err.message.includes("CORS")) {
        console.error("   🔴 Cause: Possible CORS issue.");
        console.error("   👉 Add CORS headers to your backend API.");
        setError("Network/CORS error. Check the console for details.");
      } else {
        console.error("   🔴 Unknown error:", err);
        setError("Server error. Please try again.");
      }
      console.error("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="root">

        {/* ══════════════════════════════════════════════════
            DESKTOP LAYOUT
        ══════════════════════════════════════════════════ */}
        <div className="desktop-layout">

          {/* ── Left: Form Side ── */}
          <div className="left-panel">
            <div className="left-inner">

              <div className="form-header">
                <h2 className="form-title">Hello!</h2>
                <p className="form-sub">Sign in to your teacher account</p>
              </div>

              {error && (
                <div className="error-banner">
                  <AlertCircle size={16} color="#c0392b" strokeWidth={2} />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="login-form">
                <div className="input-wrap">
                  <span className="field-icon-left">
                    <User size={17} color="#5a91b9" strokeWidth={1.8} />
                  </span>
                  <input
                    type="text"
                    className="field-input"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>

                <div className="input-wrap">
                  <span className="field-icon-left">
                    <Lock size={17} color="#5a91b9" strokeWidth={1.8} />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    className="field-input"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button type="button" className="eye-btn" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword
                      ? <EyeOff size={17} color="#5a91b9" strokeWidth={1.8} />
                      : <Eye size={17} color="#5a91b9" strokeWidth={1.8} />
                    }
                  </button>
                </div>

                <button type="submit" className={`login-btn ${loading ? "loading" : ""}`} disabled={loading}>
                  {loading ? <span className="spinner" /> : <><LogIn size={18} color="white" strokeWidth={2} /> Sign In</>}
                </button>
              </form>

              <p className="footer-note">Inventory Management System &copy; {new Date().getFullYear()}</p>
            </div>
          </div>

          {/* ── Right: Branding Side ── */}
          <div className="right-panel">
            <div className="wave-left">
              <svg viewBox="0 0 200 800" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M200,0 C120,150 180,300 100,400 C20,500 140,650 200,800 L200,800 L0,800 L0,0 Z" fill="white"/>
              </svg>
            </div>

            <div className="right-inner">
              <div className="brand">
                <div className="brand-icon-wrap">
                  <img src="/images/Eonbotz.png" alt="Logo" width={38} height={38} style={{ objectFit: "contain" }} />
                </div>
                <span className="brand-name">Inventory MS</span>
              </div>

              <div className="hero-text">
                <h1 className="hero-title">Welcome Back!</h1>
                <p className="hero-sub">
                  Access your borrowing records,<br />
                  manage items, and track returns<br />
                  — all in one place.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════
            MOBILE LAYOUT
        ══════════════════════════════════════════════════ */}
        <div className="mobile-layout">
          <div className="mobile-header">
            <div className="mobile-brand">
              <img src="/images/Eonbotz.png" alt="Logo" width={28} height={28} style={{ objectFit: "contain" }} />
              <span className="mobile-brand-name">Inventory MS</span>
            </div>
            <div className="mobile-wave">
              <svg viewBox="0 0 375 60" preserveAspectRatio="none">
                <path d="M0,30 C100,60 275,0 375,30 L375,60 L0,60 Z" fill="rgba(255,255,255,0.07)"/>
              </svg>
            </div>
          </div>

          <div className="mobile-body">
            <div className="mobile-avatar">
              <div className="mobile-avatar-ring">
                <User size={40} color="#5a91b9" strokeWidth={1.4} />
              </div>
            </div>

            <h2 className="mobile-title">Hello!</h2>
            <p className="mobile-sub">Sign in to your teacher account</p>

            {error && (
              <div className="error-banner" style={{ marginBottom: "14px" }}>
                <AlertCircle size={16} color="#c0392b" strokeWidth={2} />
                <span>{error}</span>
              </div>
            )}

            <div className="mobile-form-card">
              <form onSubmit={handleLogin} className="login-form">
                <div className="input-wrap">
                  <span className="field-icon-left">
                    <User size={17} color="#5a91b9" strokeWidth={1.8} />
                  </span>
                  <input type="text" className="field-input" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
                </div>
                <div className="input-wrap">
                  <span className="field-icon-left">
                    <Lock size={17} color="#5a91b9" strokeWidth={1.8} />
                  </span>
                  <input type={showPassword ? "text" : "password"} className="field-input" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                  <button type="button" className="eye-btn" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff size={17} color="#5a91b9" strokeWidth={1.8} /> : <Eye size={17} color="#5a91b9" strokeWidth={1.8} />}
                  </button>
                </div>
                <button type="submit" className={`login-btn ${loading ? "loading" : ""}`} disabled={loading}>
                  {loading ? <span className="spinner" /> : <><LogIn size={18} color="white" strokeWidth={2} /> Sign In</>}
                </button>
              </form>
            </div>

            <p className="footer-note" style={{ marginTop: "20px" }}>
              Inventory Management System &copy; {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'DM Sans', sans-serif; background: #eaf3f9; }

        .root { min-height: 100vh; }
        .mobile-layout { display: none; }
        .desktop-layout { display: flex; min-height: 100vh; }

        .left-panel {
          flex: 1.2; background: white;
          display: flex; align-items: center; justify-content: center;
          padding: 60px 56px; position: relative; z-index: 1;
        }
        .left-inner { width: 100%; max-width: 360px; display: flex; flex-direction: column; gap: 0; }
        .form-header { margin-bottom: 28px; }
        .form-title {
          font-family: 'Playfair Display', serif;
          font-size: 34px; font-weight: 700;
          color: #1e3c64; letter-spacing: -0.5px; margin-bottom: 6px;
        }
        .form-sub { font-size: 13.5px; color: #7a9ab8; }
        .error-banner {
          display: flex; align-items: center; gap: 8px;
          background: #fdf0ef; border: 1px solid #f5c6c0;
          color: #c0392b; border-radius: 10px;
          padding: 11px 14px; font-size: 13.5px; font-weight: 500;
          margin-bottom: 18px;
        }
        .login-form { display: flex; flex-direction: column; gap: 16px; }
        .input-wrap { position: relative; display: flex; align-items: center; }
        .field-icon-left {
          position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
          display: flex; align-items: center; pointer-events: none; z-index: 1; line-height: 0;
        }
        .field-input {
          width: 100%; padding: 14px 46px 14px 42px;
          border: 1.5px solid #c8dff0; border-radius: 50px;
          font-size: 14px; font-family: 'DM Sans', sans-serif;
          color: #1e3c64; background: #f7fbff; outline: none;
          box-shadow: 0 2px 8px rgba(58,122,168,0.07);
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
        }
        .field-input:focus { border-color: #5a91b9; background: white; box-shadow: 0 0 0 3px rgba(90,145,185,0.12); }
        .field-input::placeholder { color: #aac4d8; }
        .eye-btn {
          position: absolute; right: 16px; top: 50%; transform: translateY(-50%);
          background: none; border: none; cursor: pointer;
          padding: 0; display: flex; align-items: center; opacity: 0.8; transition: opacity 0.2s; line-height: 0;
        }
        .eye-btn:hover { opacity: 1; }
        .login-btn {
          margin-top: 6px; width: 100%; padding: 14px;
          background: linear-gradient(135deg, #3b7aa8, #5a91b9);
          color: white; border: none; border-radius: 50px;
          font-size: 15px; font-weight: 600; font-family: 'DM Sans', sans-serif; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;
          box-shadow: 0 4px 16px rgba(58,122,168,0.30);
        }
        .login-btn:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 22px rgba(58,122,168,0.38); }
        .login-btn:active:not(:disabled) { transform: translateY(0); }
        .login-btn.loading { opacity: 0.8; cursor: not-allowed; }
        .spinner {
          width: 20px; height: 20px;
          border: 2.5px solid rgba(255,255,255,0.35);
          border-top-color: white; border-radius: 50%;
          animation: spin 0.7s linear infinite; display: inline-block;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .footer-note { text-align: center; font-size: 12px; color: #aac4d8; margin-top: 28px; }

        .right-panel {
          flex: 1;
          background: linear-gradient(145deg, #2c6591 0%, #3b7aa8 55%, #5a91b9 100%);
          position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden;
        }
        .wave-left { position: absolute; left: -1px; top: 0; bottom: 0; width: 110px; pointer-events: none; }
        .wave-left svg { width: 100%; height: 100%; display: block; }
        .right-inner { position: relative; z-index: 1; padding: 60px 48px 60px 80px; display: flex; flex-direction: column; gap: 36px; }
        .brand { display: flex; align-items: center; gap: 14px; }
        .brand-icon-wrap { width: 52px; height: 52px; border-radius: 14px; background: white; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .brand-name { font-family: 'DM Sans', sans-serif; font-size: 18px; font-weight: 700; color: white; }
        .hero-title { font-family: 'Playfair Display', serif; font-size: 44px; font-weight: 700; color: white; line-height: 1.1; letter-spacing: -0.5px; margin-bottom: 16px; }
        .hero-sub { font-size: 15px; color: rgba(255,255,255,0.75); line-height: 1.75; }

        @media (max-width: 768px) {
          .desktop-layout { display: none; }
          .mobile-layout { display: flex; flex-direction: column; min-height: 100vh; background: #eaf3f9; }
          .mobile-header { background: linear-gradient(145deg, #3b7aa8 0%, #5a91b9 60%, #7ab0cc 100%); padding: 36px 24px 0; position: relative; overflow: hidden; }
          .mobile-brand { display: flex; align-items: center; gap: 10px; }
          .mobile-brand-name { font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 600; color: white; }
          .mobile-wave { margin-top: 32px; height: 64px; margin-left: -24px; margin-right: -24px; }
          .mobile-wave svg { width: 100%; height: 100%; display: block; }
          .mobile-body { flex: 1; padding: 0 20px 32px; display: flex; flex-direction: column; align-items: stretch; }
          .mobile-avatar { display: flex; justify-content: center; margin-top: -36px; margin-bottom: 16px; position: relative; z-index: 10; }
          .mobile-avatar-ring { width: 64px; height: 64px; border-radius: 50%; background: white; border: 2px solid #b0d2e6; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 16px rgba(58,122,168,0.15); }
          .mobile-title { font-family: 'Playfair Display', serif; font-size: 24px; font-weight: 700; color: #1e3c64; text-align: center; letter-spacing: -0.3px; }
          .mobile-sub { font-size: 13px; color: #7a9ab8; text-align: center; margin-top: 4px; margin-bottom: 20px; }
          .mobile-form-card { background: white; border-radius: 20px; padding: 24px 20px; box-shadow: 0 4px 24px rgba(58,122,168,0.10); border: 1px solid #daeaf5; }
        }
      `}</style>
    </>
  );
}