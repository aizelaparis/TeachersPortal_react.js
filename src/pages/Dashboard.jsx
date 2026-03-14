// src/pages/Dashboard.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    LayoutDashboard, User, LogOut, Search, BookMarked, BookUp, BookCheck,
    Menu, X, Edit2, Mail, Phone, Lock, Building2,
    Check, Eye, EyeOff,
  } from "lucide-react";

// ── STATUS STYLES ─────────────────────────────────────────────────────────────
const STATUS_STYLE = {
  Returned: { bg: "#c6e6d2", fg: "#146040", dot: "#2ecc71" },
  Borrowed: { bg: "#dcedf5", fg: "#325070", dot: "#5a91b9" },
  Overdue:  { bg: "#ffc8b4", fg: "#a02814", dot: "#e74c3c" },
  Partial:  { bg: "#b0d2e6", fg: "#1e508c", dot: "#3b7aa8" },
};

// ════════════════════════════════════════════════════════════════════════════
// SIDEBAR
// ════════════════════════════════════════════════════════════════════════════
function Sidebar({ activePage, setActivePage, onLogout, teacherName, collapsed, onClose }) {
  const navItems = [
    { key: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { key: "profile",   label: "Profile",   icon: <User size={20} /> },
  ];
  return (
    <aside className={`sidebar ${collapsed ? "sidebar-open" : ""}`}>
      <button className="sidebar-close-btn" onClick={onClose}><X size={22} /></button>
      <div className="sidebar-brand">
        <div className="sidebar-logo">
          <img src="/images/Eonbotz.png" alt="Logo" width={36} height={36} style={{ objectFit: "contain" }} />
        </div>
        <div>
          <div className="sidebar-brand-name">Inventory MS</div>
          <div className="sidebar-brand-sub">Teacher Portal</div>
        </div>
      </div>
      <div className="sidebar-avatar-wrap">
        <div className="sidebar-avatar">
          <svg width="34" height="34" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="15" r="7" stroke="white" strokeWidth="1.8" fill="none"/>
            <path d="M6 36c0-7.732 6.268-14 14-14s14 6.268 14 14" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
          </svg>
        </div>
        <div className="sidebar-welcome">
          <span className="sidebar-welcome-label">Welcome,</span>
          <span className="sidebar-teacher-name">{teacherName || "Teacher"}</span>
        </div>
      </div>
      <div className="sidebar-divider" />
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <button key={item.key}
            className={`sidebar-nav-item ${activePage === item.key ? "active" : ""}`}
            onClick={() => { setActivePage(item.key); onClose(); }}>
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            {activePage === item.key && <span className="nav-active-bar" />}
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="sidebar-divider" />
        <button className="sidebar-logout-btn" onClick={onLogout}>
          <LogOut size={20} /><span>Logout</span>
        </button>
      </div>
      <style>{`
        .sidebar{width:220px;min-width:220px;background:linear-gradient(175deg,#2c6591 0%,#3b7aa8 50%,#5a91b9 100%);display:flex;flex-direction:column;min-height:100vh;position:relative;box-shadow:4px 0 24px rgba(40,90,140,0.13);z-index:100;transition:transform 0.28s cubic-bezier(.4,0,.2,1);}
        .sidebar-close-btn{display:none;position:absolute;top:14px;right:14px;background:rgba(255,255,255,0.15);border:none;border-radius:8px;color:white;cursor:pointer;padding:6px;line-height:0;}
        .sidebar-brand{display:flex;align-items:center;gap:12px;padding:28px 20px 20px;}
        .sidebar-logo{width:46px;height:46px;border-radius:12px;background:white;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
        .sidebar-brand-name{font-family:'DM Sans',sans-serif;font-weight:700;font-size:14px;color:white;line-height:1.2;}
        .sidebar-brand-sub{font-size:11px;color:rgba(255,255,255,0.65);font-weight:400;margin-top:2px;}
        .sidebar-avatar-wrap{display:flex;align-items:center;gap:12px;padding:14px 20px;background:rgba(255,255,255,0.08);margin:0 12px;border-radius:14px;}
        .sidebar-avatar{width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,0.15);border:2px solid rgba(255,255,255,0.3);display:flex;align-items:center;justify-content:center;flex-shrink:0;}
        .sidebar-welcome{display:flex;flex-direction:column;gap:2px;min-width:0;}
        .sidebar-welcome-label{font-size:11px;color:rgba(255,255,255,0.65);}
        .sidebar-teacher-name{font-family:'Playfair Display',serif;font-size:15px;font-weight:700;color:white;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
        .sidebar-divider{height:1px;background:rgba(255,255,255,0.15);margin:16px 20px;}
        .sidebar-nav{display:flex;flex-direction:column;gap:4px;padding:0 12px;flex:1;}
        .sidebar-nav-item{display:flex;align-items:center;gap:12px;padding:12px 16px;border:none;background:transparent;color:rgba(255,255,255,0.75);border-radius:12px;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:500;text-align:left;width:100%;position:relative;transition:background 0.18s,color 0.18s;}
        .sidebar-nav-item:hover{background:rgba(255,255,255,0.12);color:white;}
        .sidebar-nav-item.active{background:rgba(255,255,255,0.18);color:white;font-weight:600;}
        .nav-icon{line-height:0;flex-shrink:0;}
        .nav-label{flex:1;}
        .nav-active-bar{position:absolute;right:0;top:25%;height:50%;width:3px;border-radius:2px;background:white;}
        .sidebar-footer{padding-bottom:20px;}
        .sidebar-logout-btn{display:flex;align-items:center;gap:12px;width:calc(100% - 24px);margin:0 12px;padding:12px 16px;background:#c0392b;color:white;border:none;border-radius:12px;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:600;transition:background 0.18s,transform 0.15s;}
        .sidebar-logout-btn:hover{background:#a93226;transform:translateY(-1px);}
        @media(max-width:768px){
          .sidebar{position:fixed;top:0;left:0;bottom:0;transform:translateX(-100%);width:260px;}
          .sidebar.sidebar-open{transform:translateX(0);}
          .sidebar-close-btn{display:flex;}
        }
      `}</style>
    </aside>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// DASHBOARD PAGE
// ════════════════════════════════════════════════════════════════════════════
function DashboardPage({ teacherId }) {
  const [borrowList, setBorrowList] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState("");

  useEffect(() => {
    if (!teacherId) return;
    fetch(`${import.meta.env.VITE_API_URL}/api/borrow-list?teacher_id=${teacherId}`)
      .then(r => r.json())
      .then(data => { setBorrowList(data.list || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [teacherId]);

  const filtered = borrowList.filter(row => {
    const kw = search.toLowerCase();
    return !kw ||
      row["Borrow No"]?.toLowerCase().includes(kw) ||
      row["Category"]?.toLowerCase().includes(kw) ||
      row["Item"]?.toLowerCase().includes(kw) ||
      row["Status"]?.toLowerCase().includes(kw);
  });

  const totalItems    = new Set(borrowList.map(r => r["Item"])).size;
  const totalBorrow   = borrowList.length;
  const totalReturned = borrowList.filter(r => r["Status"] === "Returned").length;

  return (
    <div className="page-wrap">
      <div className="page-header">
        <div>
          <h1 className="page-title">Teacher&apos;s Portal</h1>
          <p className="page-sub">Here&apos;s an overview of your borrowing activity.</p>
        </div>
        <div className="page-date">
          {new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-card-inner">
            <div className="stat-card-text"><span className="stat-val">{totalItems}</span><span className="stat-name">ITEMS</span></div>
            <div className="stat-card-icon"><BookMarked size={28} /></div>
          </div>
        </div>
        <div className="stat-card teal">
          <div className="stat-card-inner">
            <div className="stat-card-text"><span className="stat-val">{totalBorrow}</span><span className="stat-name">BORROW</span></div>
            <div className="stat-card-icon"><BookUp size={28} /></div>
          </div>
        </div>
        <div className="stat-card navy">
          <div className="stat-card-inner">
            <div className="stat-card-text"><span className="stat-val">{totalReturned}</span><span className="stat-name">RETURN</span></div>
            <div className="stat-card-icon"><BookCheck size={28} /></div>
          </div>
        </div>
      </div>

      <div className="table-section">
        <div className="table-header">
          <h2 className="table-title">List Of Borrow</h2>
          <div className="search-wrap">
            <span className="search-icon"><Search size={16} /></span>
            <input className="search-input" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
        {loading ? <div className="loading-row">Loading borrow records...</div> : (
          <>
            <div className="table-wrap">
              <table className="borrow-table">
                <thead><tr>{["Borrow No","Category","Item","Qty","Returned","Borrow Date","Expected Return","Actual Return","Condition","Status"].map(h=><th key={h}>{h}</th>)}</tr></thead>
                <tbody>
                  {filtered.map((row,i) => {
                    const s = STATUS_STYLE[row["Status"]] || STATUS_STYLE.Borrowed;
                    return (
                      <tr key={i} style={{"--row-bg":s.bg,"--row-fg":s.fg}}>
                        <td className="mono">{row["Borrow No"]}</td>
                        <td>{row["Category"]}</td><td>{row["Item"]}</td>
                        <td>{row["Qty"]}</td><td>{row["Returned"]}</td>
                        <td>{row["Borrow Date"]}</td><td>{row["Expected Return"]}</td>
                        <td>{row["Actual Return"]}</td><td>{row["Condition"]}</td>
                        <td><span className="status-badge" style={{background:s.bg,color:s.fg}}><span className="status-dot" style={{background:s.dot}}/>{row["Status"]}</span></td>
                      </tr>
                    );
                  })}
                  {filtered.length===0 && <tr><td colSpan={10} className="empty-row">No records found.</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="mobile-cards">
              {filtered.map((row,i) => {
                const s = STATUS_STYLE[row["Status"]] || STATUS_STYLE.Borrowed;
                return (
                  <div key={i} className="mobile-card" style={{borderLeft:`4px solid ${s.dot}`}}>
                    <div className="mc-top"><span className="mc-id">{row["Borrow No"]}</span><span className="mc-badge" style={{background:s.bg,color:s.fg}}><span className="status-dot" style={{background:s.dot}}/>{row["Status"]}</span></div>
                    <div className="mc-item">{row["Item"]}</div>
                    <div className="mc-category">{row["Category"]}</div>
                    <div className="mc-details"><span>Qty: <b>{row["Qty"]}</b></span><span>Returned: <b>{row["Returned"]}</b></span><span>Borrow: <b>{row["Borrow Date"]}</b></span><span>Due: <b>{row["Expected Return"]}</b></span></div>
                  </div>
                );
              })}
              {filtered.length===0 && <div className="empty-row">No records found.</div>}
            </div>
          </>
        )}
      </div>

      <style>{`
        .page-wrap{padding:32px 36px;flex:1;overflow-y:auto;}
        .page-header{display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:28px;}
        .page-title{font-family:'Playfair Display',serif;font-size:28px;font-weight:700;color:#1e3c64;letter-spacing:-0.3px;}
        .page-sub{font-size:13.5px;color:#7a9ab8;margin-top:3px;}
        .page-date{font-size:12.5px;color:#9ab8cc;margin-top:6px;}
        .stats-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-bottom:28px;}
        .stat-card{border-radius:18px;padding:24px 22px;box-shadow:0 4px 20px rgba(58,122,168,0.10);}
        .stat-card.blue{background:linear-gradient(135deg,#b0d2e6 0%,#c8e4f0 100%);}
        .stat-card.teal{background:linear-gradient(135deg,#a8cce0 0%,#c0dcea 100%);}
        .stat-card.navy{background:linear-gradient(135deg,#90b8d4 0%,#b4cfdf 100%);}
        .stat-card-inner{display:flex;align-items:center;justify-content:space-between;}
        .stat-card-text{display:flex;flex-direction:column;gap:4px;}
        .stat-val{font-family:'Playfair Display',serif;font-size:38px;font-weight:700;color:#1e3c64;line-height:1;}
        .stat-name{font-size:12px;font-weight:700;color:#3b6080;letter-spacing:1.2px;}
        .stat-card-icon{color:#3b7aa8;opacity:0.55;}
        .table-section{background:white;border-radius:18px;box-shadow:0 4px 24px rgba(58,122,168,0.08);border:1px solid #daeaf5;overflow:hidden;}
        .table-header{display:flex;align-items:center;justify-content:space-between;padding:20px 24px 16px;border-bottom:1px solid #eaf3f9;flex-wrap:wrap;gap:12px;}
        .table-title{font-family:'Playfair Display',serif;font-size:18px;font-weight:700;color:#1e3c64;}
        .search-wrap{position:relative;display:flex;align-items:center;}
        .search-icon{position:absolute;left:10px;color:#5a91b9;line-height:0;}
        .search-input{padding:9px 14px 9px 34px;border:1.5px solid #c8dff0;border-radius:10px;font-size:13.5px;font-family:'DM Sans',sans-serif;color:#1e3c64;background:#f7fbff;outline:none;width:200px;transition:border-color 0.2s,box-shadow 0.2s;}
        .search-input:focus{border-color:#5a91b9;box-shadow:0 0 0 3px rgba(90,145,185,0.10);}
        .search-input::placeholder{color:#aac4d8;}
        .table-wrap{overflow-x:auto;}
        .borrow-table{width:100%;border-collapse:collapse;font-size:13px;font-family:'DM Sans',sans-serif;}
        .borrow-table th{background:#5a91b9;color:white;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;padding:11px 14px;text-align:left;white-space:nowrap;}
        .borrow-table td{padding:10px 14px;color:var(--row-fg,#1e3c64);background:var(--row-bg,#f7fbff);border-bottom:1px solid rgba(218,234,245,0.6);white-space:nowrap;}
        .borrow-table tr:last-child td{border-bottom:none;}
        .mono{font-family:'Courier New',monospace;font-size:12px;}
        .status-badge{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:20px;font-size:12px;font-weight:600;}
        .status-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0;}
        .loading-row,.empty-row{text-align:center;padding:32px;color:#aac4d8;font-size:14px;}
        .mobile-cards{display:none;}
        @media(max-width:768px){
          .page-wrap{padding:20px 16px;}
          .stats-grid{grid-template-columns:1fr 1fr 1fr;gap:10px;}
          .stat-card{padding:16px 14px;}
          .stat-val{font-size:26px;}
          .stat-card-icon{display:none;}
          .table-wrap{display:none;}
          .mobile-cards{display:flex;flex-direction:column;gap:12px;padding:16px;}
          .mobile-card{background:#f7fbff;border-radius:12px;padding:14px 16px;box-shadow:0 2px 8px rgba(58,122,168,0.07);}
          .mc-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;}
          .mc-id{font-family:'Courier New',monospace;font-size:11px;color:#7a9ab8;}
          .mc-badge{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:20px;font-size:11px;font-weight:600;}
          .mc-item{font-weight:600;color:#1e3c64;font-size:14px;margin-bottom:2px;}
          .mc-category{font-size:12px;color:#7a9ab8;margin-bottom:8px;}
          .mc-details{display:flex;flex-wrap:wrap;gap:8px 16px;font-size:12px;color:#5a7a90;}
          .page-header{flex-direction:column;}
          .page-date{display:none;}
          .search-input{width:160px;}
        }
      `}</style>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// PROFILE PAGE
// ════════════════════════════════════════════════════════════════════════════
function ProfilePage({ teacherId, onNameUpdate }) {
  const [profile, setProfile]           = useState(null);
  const [loading, setLoading]           = useState(true);
  const [saving, setSaving]             = useState(false);
  const [toast, setToast]               = useState(null);
  const [fname, setFname]               = useState("");
  const [mname, setMname]               = useState("");
  const [lname, setLname]               = useState("");
  const [email, setEmail]               = useState("");
  const [contact, setContact]           = useState("");
  const [username, setUsername]         = useState("");
  const [oldPass, setOldPass]           = useState("");
  const [newPass, setNewPass]           = useState("");
  const [confirmPass, setConfirmPass]   = useState("");
  const [showOld, setShowOld]           = useState(false);
  const [showNew, setShowNew]           = useState(false);
  const [showConfirm, setShowConfirm]   = useState(false);

  useEffect(() => {
    if (!teacherId) return;
    fetch(`${import.meta.env.VITE_API_URL}/api/profile?teacher_id=${teacherId}`)
      .then(r => r.json())
      .then(data => {
        if (data.success) {
          const p = data.profile;
          setProfile(p);
          setFname(p.First_Name || "");
          setMname(p.Middle_Name || "");
          setLname(p.Last_Name || "");
          setEmail(p.Email || "");
          setContact(p.Contact_no || "");
          setUsername(p.username || "");
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [teacherId]);

  const showToast = (type, msg) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 3500);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!fname.trim() || !lname.trim() || !email.trim() || !contact.trim() || !username.trim()) {
      showToast("error", "Please fill in all required fields.");
      return;
    }
    const changingPassword = oldPass || newPass || confirmPass;
    if (changingPassword) {
      if (!oldPass || !newPass || !confirmPass) {
        showToast("error", "Fill in all three password fields to change password.");
        return;
      }
      if (newPass !== confirmPass) {
        showToast("error", "New password and confirm password do not match.");
        return;
      }
      if (newPass.length < 6) {
        showToast("error", "New password must be at least 6 characters.");
        return;
      }
    }

    setSaving(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/profile`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          teacher_id:   teacherId,
          first_name:   fname.trim(),
          middle_name:  mname.trim(),
          last_name:    lname.trim(),
          email:        email.trim(),
          contact:      contact.trim(),
          username:     username.trim(),
          old_password: changingPassword ? oldPass : null,
          new_password: changingPassword ? newPass : null,
        }),
      });
      const data = await res.json();
      if (data.success) {
        showToast("success", "Profile updated successfully!");
        setProfile(prev => ({ ...prev, First_Name: fname, Middle_Name: mname, Last_Name: lname, Email: email, Contact_no: contact, username }));
        setOldPass(""); setNewPass(""); setConfirmPass("");
        if (onNameUpdate) onNameUpdate(fname);
        const stored = JSON.parse(sessionStorage.getItem("teacher") || "{}");
        sessionStorage.setItem("teacher", JSON.stringify({ ...stored, first_name: fname, last_name: lname }));
      } else {
        showToast("error", data.message || "Update failed.");
      }
    } catch {
      showToast("error", "Server error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="prof-loading">
      <div className="prof-spinner" /><span>Loading profile...</span>
    </div>
  );

  const fullName = `${fname} ${mname ? mname + " " : ""}${lname}`.trim();
  const initials = `${fname?.[0] || ""}${lname?.[0] || ""}`.toUpperCase();

  return (
    <div className="prof-wrap">
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span className="toast-icon">{toast.type === "success" ? <Check size={18} /> : "!"}</span>
          {toast.msg}
        </div>
      )}

      <div className="prof-header-card">
        <div className="prof-header-bg" />
        <div className="prof-header-content">
          <div className="prof-avatar-circle">
            <span className="prof-initials">{initials || "T"}</span>
          </div>
          <div className="prof-header-info">
            <h1 className="prof-fullname">Welcome, {fname}</h1>
            <div className="prof-meta-row">
              <span className="prof-meta-item"><User size={18} />{fullName}</span>
              <span className="prof-meta-item"><Building2 size={18} />{profile?.Department_Name || "—"}</span>
              <span className="prof-meta-item"><Mail size={18} />{email || "—"}</span>
              <span className="prof-meta-item"><Phone size={18} />{contact || "—"}</span>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleUpdate} className="prof-form-grid">
        <div className="prof-card">
          <div className="prof-card-header">
            <div className="prof-card-icon"><Edit2 size={16} /></div>
            <h2 className="prof-card-title">Edit Profile Information</h2>
          </div>
          <div className="prof-section-label">Personal Details</div>
          <div className="prof-fields-grid">
            <div className="field-group">
              <label className="field-label">First Name <span className="req">*</span></label>
              <div className="input-wrap">
                <span className="input-icon"><User size={18} /></span>
                <input className="field-input" value={fname} onChange={e => setFname(e.target.value)} placeholder="First name" />
              </div>
            </div>
            <div className="field-group">
              <label className="field-label">Contact <span className="req">*</span></label>
              <div className="input-wrap">
                <span className="input-icon"><Phone size={18} /></span>
                <input className="field-input" value={contact} onChange={e => setContact(e.target.value)} placeholder="Contact number" />
              </div>
            </div>
            <div className="field-group">
              <label className="field-label">Middle Name</label>
              <div className="input-wrap">
                <span className="input-icon"><User size={18} /></span>
                <input className="field-input" value={mname} onChange={e => setMname(e.target.value)} placeholder="Middle name" />
              </div>
            </div>
            <div className="field-group">
              <label className="field-label">Email <span className="req">*</span></label>
              <div className="input-wrap">
                <span className="input-icon"><Mail size={18} /></span>
                <input className="field-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" />
              </div>
            </div>
            <div className="field-group">
              <label className="field-label">Last Name <span className="req">*</span></label>
              <div className="input-wrap">
                <span className="input-icon"><User size={18} /></span>
                <input className="field-input" value={lname} onChange={e => setLname(e.target.value)} placeholder="Last name" />
              </div>
            </div>
            <div className="field-group">
              <label className="field-label">Username <span className="req">*</span></label>
              <div className="input-wrap">
                <span className="input-icon"><User size={18} /></span>
                <input className="field-input" value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" />
              </div>
            </div>
          </div>
          <div className="dept-row">
            <span className="dept-label"><Building2 size={18} />Department</span>
            <span className="dept-value">{profile?.Department_Name || "—"}</span>
          </div>
        </div>

        <div className="prof-card">
          <div className="prof-card-header">
            <div className="prof-card-icon"><Lock size={16} /></div>
            <h2 className="prof-card-title">Change Password</h2>
          </div>
          <p className="prof-card-hint">Leave these fields blank if you don&apos;t want to change your password.</p>
          <div className="prof-fields-col">
            <div className="field-group">
              <label className="field-label">Old Password</label>
              <div className="input-wrap">
                <span className="input-icon"><Lock size={18} /></span>
                <input className="field-input" type={showOld ? "text" : "password"} value={oldPass} onChange={e => setOldPass(e.target.value)} placeholder="Enter current password" />
                <button type="button" className="eye-btn" onClick={() => setShowOld(!showOld)}>
                  {showOld ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div className="field-group">
              <label className="field-label">Create New Password</label>
              <div className="input-wrap">
                <span className="input-icon"><Lock size={18} /></span>
                <input className="field-input" type={showNew ? "text" : "password"} value={newPass} onChange={e => setNewPass(e.target.value)} placeholder="Enter new password" />
                <button type="button" className="eye-btn" onClick={() => setShowNew(!showNew)}>
                  {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div className="field-group">
              <label className="field-label">Confirm New Password</label>
              <div className="input-wrap">
                <span className="input-icon"><Lock size={18} /></span>
                <input
                  className={`field-input ${confirmPass && newPass !== confirmPass ? "input-error" : confirmPass && newPass === confirmPass ? "input-ok" : ""}`}
                  type={showConfirm ? "text" : "password"}
                  value={confirmPass}
                  onChange={e => setConfirmPass(e.target.value)}
                  placeholder="Confirm new password"
                />
                <button type="button" className="eye-btn" onClick={() => setShowConfirm(!showConfirm)}>
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {confirmPass && newPass !== confirmPass && <span className="field-error">Passwords do not match</span>}
              {confirmPass && newPass === confirmPass && newPass && <span className="field-ok"><Check size={14} /> Passwords match</span>}
            </div>
          </div>
        </div>

        <div className="prof-submit-row">
          <button type="submit" className={`update-btn ${saving ? "saving" : ""}`} disabled={saving}>
            {saving ? <><span className="btn-spinner" /> Saving...</> : <><Check size={18} /> Update Profile</>}
          </button>
        </div>
      </form>

      <style>{`
        .prof-wrap{padding:32px 36px;flex:1;overflow-y:auto;}
        .prof-loading{flex:1;display:flex;align-items:center;justify-content:center;gap:12px;color:#7a9ab8;font-size:14px;padding:60px;}
        .prof-spinner{width:24px;height:24px;border:2.5px solid #c8dff0;border-top-color:#5a91b9;border-radius:50%;animation:spin 0.7s linear infinite;}
        @keyframes spin{to{transform:rotate(360deg);}}
        .toast{position:fixed;top:24px;right:24px;z-index:999;display:flex;align-items:center;gap:10px;padding:14px 20px;border-radius:12px;font-size:14px;font-weight:500;box-shadow:0 8px 32px rgba(0,0,0,0.12);animation:slideIn 0.3s ease;}
        .toast-success{background:#e8f8ef;color:#146040;border:1px solid #a8ddb8;}
        .toast-error{background:#fdf0ef;color:#c0392b;border:1px solid #f5c6c0;}
        .toast-icon{line-height:0;}
        @keyframes slideIn{from{transform:translateX(40px);opacity:0;}to{transform:translateX(0);opacity:1;}}
        .prof-header-card{position:relative;border-radius:20px;overflow:hidden;margin-bottom:24px;box-shadow:0 4px 24px rgba(58,122,168,0.12);}
        .prof-header-bg{position:absolute;inset:0;background:linear-gradient(135deg,#3b7aa8 0%,#5a91b9 60%,#7ab0cc 100%);}
        .prof-header-content{position:relative;display:flex;align-items:center;gap:24px;padding:28px 32px;}
        .prof-avatar-circle{width:80px;height:80px;border-radius:50%;background:rgba(255,255,255,0.2);border:3px solid rgba(255,255,255,0.4);display:flex;align-items:center;justify-content:center;flex-shrink:0;}
        .prof-initials{font-family:'Playfair Display',serif;font-size:28px;font-weight:700;color:white;}
        .prof-header-info{flex:1;min-width:0;}
        .prof-fullname{font-family:'Playfair Display',serif;font-size:24px;font-weight:700;color:white;margin-bottom:10px;}
        .prof-meta-row{display:flex;flex-wrap:wrap;gap:8px 20px;}
        .prof-meta-item{display:flex;align-items:center;gap:6px;font-size:13px;color:rgba(255,255,255,0.85);}
        .prof-meta-item svg{opacity:0.8;flex-shrink:0;}
        .prof-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:start;}
        .prof-card{background:white;border-radius:18px;padding:28px;box-shadow:0 4px 24px rgba(58,122,168,0.07);border:1px solid #daeaf5;}
        .prof-card-header{display:flex;align-items:center;gap:10px;margin-bottom:20px;padding-bottom:16px;border-bottom:1px solid #eaf3f9;}
        .prof-card-icon{width:34px;height:34px;border-radius:10px;background:#eaf3f9;display:flex;align-items:center;justify-content:center;color:#5a91b9;flex-shrink:0;}
        .prof-card-title{font-family:'Playfair Display',serif;font-size:17px;font-weight:700;color:#1e3c64;}
        .prof-card-hint{font-size:12.5px;color:#9ab8cc;margin-bottom:20px;font-style:italic;}
        .prof-section-label{font-size:11px;font-weight:700;color:#5a91b9;text-transform:uppercase;letter-spacing:1px;margin-bottom:16px;}
        .prof-fields-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;}
        .prof-fields-col{display:flex;flex-direction:column;gap:16px;}
        .dept-row{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:#f7fbff;border-radius:10px;border:1px solid #daeaf5;}
        .dept-label{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:#5a91b9;text-transform:uppercase;letter-spacing:0.5px;}
        .dept-value{font-size:13.5px;font-weight:600;color:#1e3c64;}
        .field-group{display:flex;flex-direction:column;gap:6px;}
        .field-label{font-size:11.5px;font-weight:700;color:#3a6080;text-transform:uppercase;letter-spacing:0.6px;}
        .req{color:#e74c3c;}
        .input-wrap{position:relative;display:flex;align-items:center;}
        .input-icon{position:absolute;left:12px;color:#5a91b9;line-height:0;pointer-events:none;}
        .field-input{width:100%;padding:11px 40px 11px 38px;border:1.5px solid #c8dff0;border-radius:10px;font-size:13.5px;font-family:'DM Sans',sans-serif;color:#1e3c64;background:#f7fbff;outline:none;transition:border-color 0.2s,box-shadow 0.2s,background 0.2s;}
        .field-input:focus{border-color:#5a91b9;background:white;box-shadow:0 0 0 3px rgba(90,145,185,0.10);}
        .field-input::placeholder{color:#aac4d8;}
        .field-input.input-error{border-color:#e74c3c;background:#fff8f8;}
        .field-input.input-ok{border-color:#2ecc71;background:#f8fff9;}
        .eye-btn{position:absolute;right:12px;background:none;border:none;cursor:pointer;color:#7a9ab8;padding:0;line-height:0;transition:color 0.2s;}
        .eye-btn:hover{color:#3b7aa8;}
        .field-error{font-size:11.5px;color:#e74c3c;margin-top:2px;}
        .field-ok{font-size:11.5px;color:#2ecc71;display:flex;align-items:center;gap:4px;margin-top:2px;}
        .prof-submit-row{grid-column:1/-1;display:flex;justify-content:flex-end;}
        .update-btn{display:flex;align-items:center;gap:8px;padding:13px 32px;background:linear-gradient(135deg,#3b7aa8,#5a91b9);color:white;border:none;border-radius:12px;font-size:15px;font-weight:600;font-family:'DM Sans',sans-serif;cursor:pointer;transition:transform 0.15s,box-shadow 0.15s,opacity 0.15s;box-shadow:0 4px 16px rgba(58,122,168,0.28);}
        .update-btn:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 6px 22px rgba(58,122,168,0.38);}
        .update-btn.saving{opacity:0.8;cursor:not-allowed;}
        .btn-spinner{width:16px;height:16px;border:2px solid rgba(255,255,255,0.35);border-top-color:white;border-radius:50%;animation:spin 0.7s linear infinite;display:inline-block;}
        @media(max-width:900px){.prof-form-grid{grid-template-columns:1fr;}.prof-fields-grid{grid-template-columns:1fr;}}
        @media(max-width:768px){
          .prof-wrap{padding:20px 16px;}
          .prof-header-content{flex-direction:column;text-align:center;padding:24px 20px;}
          .prof-meta-row{justify-content:center;}
          .prof-fullname{font-size:20px;}
          .prof-submit-row{justify-content:stretch;}
          .update-btn{width:100%;justify-content:center;}
        }
      `}</style>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// LOGOUT MODAL
// ════════════════════════════════════════════════════════════════════════════
function LogoutModal({ onConfirm, onCancel }) {
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(20,50,80,0.45)",zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(3px)"}}>
      <div style={{background:"white",borderRadius:"18px",padding:"32px 36px",boxShadow:"0 8px 40px rgba(0,0,0,0.18)",textAlign:"center",maxWidth:"340px",width:"90%"}}>
        <div style={{width:"52px",height:"52px",borderRadius:"50%",background:"#fdf0ef",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
          <LogOut size={24} color="#c0392b" />
        </div>
        <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:"20px",fontWeight:700,color:"#1e3c64",marginBottom:"8px"}}>Logout</h3>
        <p style={{fontSize:"14px",color:"#7a9ab8",marginBottom:"24px"}}>Are you sure you want to logout?</p>
        <div style={{display:"flex",gap:"12px"}}>
          <button
            onClick={onCancel}
            style={{flex:1,padding:"11px",border:"1.5px solid #c8dff0",borderRadius:"10px",background:"white",color:"#3b7aa8",fontWeight:600,fontSize:"14px",cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            style={{flex:1,padding:"11px",border:"none",borderRadius:"10px",background:"#c0392b",color:"white",fontWeight:600,fontSize:"14px",cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// MAIN EXPORT
// ════════════════════════════════════════════════════════════════════════════
export default function Dashboard() {
  const navigate                             = useNavigate();
  const [teacher, setTeacher]                = useState(null);
  const [activePage, setActivePage]          = useState("dashboard");
  const [sidebarOpen, setSidebarOpen]        = useState(false);
  const [teacherName, setTeacherName]        = useState("");
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("teacher");
    if (!stored) { navigate("/", { replace: true }); return; }
    const t = JSON.parse(stored);
    setTeacher(t);
    setTeacherName(t.first_name);
  }, []);

  const handleLogout = () => setShowLogoutModal(true);

  const confirmLogout = () => {
    sessionStorage.removeItem("teacher");
    navigate("/");
  };

  if (!teacher) return null;

  return (
    <>
      {showLogoutModal && (
        <LogoutModal
          onConfirm={confirmLogout}
          onCancel={() => setShowLogoutModal(false)}
        />
      )}

      <div className="layout">
        {sidebarOpen && <div className="overlay" onClick={() => setSidebarOpen(false)} />}
        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
          onLogout={handleLogout}
          teacherName={teacherName}
          collapsed={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <div className="main">
          <div className="mobile-topbar">
            <button className="hamburger" onClick={() => setSidebarOpen(true)}><Menu size={22} /></button>
            <span className="mobile-page-title">{activePage === "profile" ? "Profile" : ""}</span>
          </div>
          {activePage === "dashboard"
            ? <DashboardPage teacherId={teacher.teacher_id} />
            : <ProfilePage teacherId={teacher.teacher_id} onNameUpdate={setTeacherName} />
          }
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'DM Sans', sans-serif; background: #eaf3f9; }
        .layout{display:flex;min-height:100vh;background:#eaf3f9;}
        .main{flex:1;display:flex;flex-direction:column;min-width:0;overflow:hidden;}
        .mobile-topbar{display:none;align-items:center;justify-content:space-between;padding:14px 18px;background:white;border-bottom:1px solid #daeaf5;box-shadow:0 2px 8px rgba(58,122,168,0.06);position:sticky;top:0;z-index:50;}
        .hamburger{background:none;border:none;color:#3b7aa8;cursor:pointer;padding:4px;line-height:0;}
        .mobile-page-title{font-family:'Playfair Display',serif;font-size:17px;font-weight:700;color:#1e3c64;}
        .overlay{position:fixed;inset:0;background:rgba(20,50,80,0.35);z-index:99;backdrop-filter:blur(2px);}
        @media(max-width:768px){.mobile-topbar{display:flex;}}
      `}</style>
    </>
  );
}