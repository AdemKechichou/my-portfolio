"use client";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";

const SECTIONS = ["About", "Skills", "Project", "Contact"];

const FEATURES = [
  { icon: "💳", title: "Finance & Payments",   desc: "Full expense tracking, student fee management, salary disbursement, and financial dashboards with real-time data." },
  { icon: "👤", title: "Multi-Role Access",     desc: "Separate dashboards for Admin, Secretary, Teacher, and Student — each with scoped permissions and tailored workflows." },
  { icon: "📖", title: "Course Management",     desc: "Academic levels, subjects, groups, and branch management all in one structured system." },
  { icon: "📅", title: "Timetable Builder",     desc: "Weekly schedule management with session assignment, conflict detection, and student-facing view." },
  { icon: "📋", title: "Registration Portal",   desc: "Public portal for students to submit registration requests and choose subjects without login." },
  { icon: "📊", title: "Daily Reports",         desc: "Secretary-authored reports visible to admins only, with branch filters and timestamped logs." },
];

type ContactFormState = {
  name: string;
  email: string;
  message: string;
};

function ContactForm() {
  const [form, setForm] = useState<ContactFormState>({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.stopPropagation();

    setStatus("sending");

    void emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || ""
      )
      .then(() => {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      })
      .catch((error: unknown) => {
        console.error(error);
        setStatus("error");
      });
  };

  return (
    <form onSubmit={handleSubmit}>
      <label className="flabel" htmlFor="name">Name</label>
      <input
        id="name"
        className="finput"
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Your name"
        required
      />

      <label className="flabel" htmlFor="email">Email</label>
      <input
        id="email"
        className="finput"
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="you@example.com"
        required
      />

      <label className="flabel" htmlFor="message">Message</label>
      <textarea
        id="message"
        className="finput"
        name="message"
        value={form.message}
        onChange={handleChange}
        placeholder="Tell me about your project or opportunity"
        required
      />

      <button className="btn-p" type="submit" style={{ width: "100%", justifyContent: "center" }}>
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>

      {status === "success" && <p style={{ marginTop: 14, fontSize: ".85rem", color: "#16a34a", fontWeight: 600, textAlign: "center" }}>✓ Sent! I'll get back to you soon.</p>}
      {status === "error" && <p style={{ marginTop: 14, fontSize: ".85rem", color: "#dc2626", fontWeight: 600, textAlign: "center" }}>Something went wrong. Try emailing me directly.</p>}
    </form>
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("About");
  const [menuOpen, setMenuOpen]           = useState(false);
  const [scrolled, setScrolled]           = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const hits = SECTIONS.map((section) => document.getElementById(section.toLowerCase())).filter(
        (el): el is HTMLElement => el !== null
      );
      const current = hits.filter((el) => el.getBoundingClientRect().top <= 100).pop();
      if (current) setActiveSection(current.id.charAt(0).toUpperCase() + current.id.slice(1));
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: "#fff", color: "#0f172a", minHeight: "100vh" }}>
      <style>{`
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: #7c3aed; border-radius: 10px; }
        ::-webkit-scrollbar-track { background: #f5f3ff; }

        .navbar { position: fixed; top: 0; left: 0; right: 0; z-index: 999; transition: all .3s; }
        .navbar.scrolled { background: rgba(255,255,255,.95); backdrop-filter: blur(14px); box-shadow: 0 1px 0 #ede9fe; }
        .nav-inner { max-width: 1100px; margin: 0 auto; padding: 18px 24px; display: flex; justify-content: space-between; align-items: center; }
        .logo { font-weight: 800; font-size: 1.1rem; color: #1e1b4b; letter-spacing: -.02em; cursor: pointer; }
        .logo span { color: #7c3aed; }
        .nav-links { display: flex; gap: 4px; list-style: none; }
        .nav-links button { padding: 7px 15px; border-radius: 8px; font-size: .87rem; font-weight: 500; color: #475569; cursor: pointer; transition: all .2s; background: none; border: none; font-family: inherit; }
        .nav-links button:hover { color: #7c3aed; background: #f5f3ff; }
        .nav-links button.active { color: #7c3aed; background: #f5f3ff; font-weight: 600; }
        .ham { display: none; background: none; border: none; cursor: pointer; padding: 4px; }
        @media(max-width: 768px) { .nav-links { display: none; } .ham { display: block; } }
        .mob { display: none; position: fixed; top: 61px; left: 0; right: 0; z-index: 998; background: #fff; border-bottom: 1px solid #ede9fe; padding: 12px 24px 18px; box-shadow: 0 8px 32px rgba(124,58,237,.07); }
        .mob.open { display: block; }
        .mob button { display: block; width: 100%; text-align: left; padding: 12px 4px; border-bottom: 1px solid #f5f3ff; font-size: .97rem; font-weight: 500; color: #334155; background: none; border-left: none; border-right: none; border-top: none; font-family: inherit; cursor: pointer; }
        .mob button:last-child { border-bottom: none; }

        .hero { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; padding: 140px 24px 90px; max-width: 1100px; margin: 0 auto; }
        @media(max-width: 768px) { .hero { grid-template-columns: 1fr; padding: 110px 20px 60px; gap: 36px; } .hero-vis { order: -1; } }

        .badge { display: inline-flex; align-items: center; gap: 8px; background: #f5f3ff; border: 1px solid #ddd6fe; border-radius: 100px; padding: 6px 14px; font-size: .77rem; font-weight: 600; color: #7c3aed; font-family: 'Fira Code', monospace; margin-bottom: 20px; }
        .badge .dot { width: 7px; height: 7px; background: #22c55e; border-radius: 50%; animation: blink 1.5s ease-in-out infinite; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.3} }

        .h1 { font-size: clamp(2.4rem, 6vw, 4rem); font-weight: 800; letter-spacing: -.04em; line-height: 1.1; color: #0f172a; margin-bottom: 10px; }
        .h1 em { font-style: normal; color: #7c3aed; }
        .role { font-size: 1.05rem; font-weight: 600; color: #1e3a5f; margin-bottom: 16px; }
        .desc { font-size: .97rem; color: #64748b; line-height: 1.78; max-width: 480px; margin-bottom: 32px; }
        .btns { display: flex; gap: 12px; flex-wrap: wrap; }

        .btn-p { background: #7c3aed; color: #fff; border: none; border-radius: 10px; padding: 12px 22px; font-size: .9rem; font-weight: 600; cursor: pointer; transition: all .2s; font-family: inherit; display: flex; align-items: center; gap: 8px; }
        .btn-p:hover { background: #6d28d9; transform: translateY(-1px); box-shadow: 0 8px 24px rgba(124,58,237,.3); }
        .btn-p:disabled { opacity: 0.7; cursor: not-allowed; transform: none; box-shadow: none; }
        .btn-s { background: transparent; color: #1e3a5f; border: 2px solid #ddd6fe; border-radius: 10px; padding: 11px 22px; font-size: .9rem; font-weight: 600; cursor: pointer; transition: all .2s; font-family: inherit; display: flex; align-items: center; gap: 8px; }
        .btn-s:hover { border-color: #7c3aed; color: #7c3aed; transform: translateY(-1px); }

        .hcard { background: #f8f7ff; border: 1px solid #e2d9ff; border-radius: 20px; padding: 24px; overflow: hidden; }
        .hcard-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
        .clabel { font-family: 'Fira Code', monospace; font-size: .78rem; color: #7c3aed; background: #ede9fe; padding: 4px 10px; border-radius: 6px; }
        .cdots { display: flex; gap: 6px; }
        .cdots span { width: 10px; height: 10px; border-radius: 50%; }
        .cblock { background: #1e1b4b; border-radius: 12px; padding: 18px 20px; font-family: 'Fira Code', monospace; font-size: .8rem; line-height: 1.72; }
        .ck{color:#a78bfa} .cf{color:#60a5fa} .cs{color:#34d399} .cc{color:#4b5563} .cv{color:#f9a8d4} .cw{color:#e2e8f0}
        .hstats { display: flex; gap: 10px; margin-top: 14px; }
        .hstat { flex: 1; background: #fff; border: 1px solid #ddd6fe; border-radius: 10px; padding: 12px 8px; text-align: center; }
        .hstat-n { font-size: 1.25rem; font-weight: 800; color: #7c3aed; letter-spacing: -.02em; }
        .hstat-l { font-size: .7rem; color: #94a3b8; font-weight: 500; margin-top: 2px; }

        .sec { max-width: 1100px; margin: 0 auto; padding: 80px 24px; }
        .stag { display: inline-block; font-family: 'Fira Code', monospace; font-size: .76rem; font-weight: 500; color: #7c3aed; background: #f5f3ff; border: 1px solid #ddd6fe; border-radius: 6px; padding: 3px 11px; margin-bottom: 12px; }
        .sh2 { font-size: clamp(1.8rem, 4vw, 2.5rem); font-weight: 800; letter-spacing: -.03em; color: #0f172a; margin-bottom: 10px; }
        .ssub { font-size: .97rem; color: #64748b; line-height: 1.72; max-width: 520px; margin-bottom: 44px; }
        .divider { max-width: 1100px; margin: 0 auto; height: 1px; background: linear-gradient(90deg, transparent, #e2d9ff, transparent); }

        .agrid { display: grid; grid-template-columns: 3fr 2fr; gap: 56px; align-items: start; }
        @media(max-width: 768px) { .agrid { grid-template-columns: 1fr; } }
        .abody { font-size: .97rem; color: #475569; line-height: 1.85; }
        .abody p { margin-bottom: 16px; }
        .abody strong { color: #1e3a5f; font-weight: 600; }
        .icard { background: #f8f7ff; border: 1px solid #e2d9ff; border-radius: 16px; padding: 22px; }
        .irow { display: flex; justify-content: space-between; align-items: baseline; padding: 10px 0; border-bottom: 1px solid #ede9fe; font-size: .87rem; }
        .irow:last-child { border-bottom: none; }
        .ilabel { color: #94a3b8; font-weight: 500; }
        .ival { color: #1e3a5f; font-weight: 600; text-align: right; max-width: 160px; }
        .opill { display: inline-flex; align-items: center; gap: 7px; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 100px; padding: 5px 12px; font-size: .77rem; font-weight: 600; color: #16a34a; margin-bottom: 16px; }
        .opill .dot { width: 7px; height: 7px; background: #22c55e; border-radius: 50%; animation: blink 1.5s ease-in-out infinite; }

        .skgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 18px; }
        .skcard { background: #f8f7ff; border: 1px solid #e2d9ff; border-radius: 16px; padding: 22px; transition: box-shadow .2s, transform .2s; }
        .skcard:hover { box-shadow: 0 8px 32px rgba(124,58,237,.1); transform: translateY(-2px); }
        .skcat { font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; color: #7c3aed; font-family: 'Fira Code', monospace; margin-bottom: 16px; display: flex; align-items: center; gap: 8px; }
        .skcat::after { content: ''; flex: 1; height: 1px; background: #ddd6fe; }
        .sktags { display: flex; flex-wrap: wrap; gap: 8px; }
        .sktag { background: #fff; border: 1px solid #e2d9ff; border-radius: 8px; padding: 6px 13px; font-size: .82rem; font-weight: 500; color: #334155; transition: all .2s; cursor: default; }
        .sktag:hover { border-color: #7c3aed; color: #7c3aed; background: #f5f3ff; }

        .pbox { background: #f8f7ff; border: 1px solid #e2d9ff; border-radius: 24px; overflow: hidden; }
        .phead { padding: 32px 32px 0; display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 18px; }
        .ptitle { font-size: 1.55rem; font-weight: 800; letter-spacing: -.03em; color: #0f172a; margin-bottom: 8px; }
        .pdesc { font-size: .93rem; color: #64748b; line-height: 1.68; max-width: 520px; }
        .plinks { display: flex; gap: 10px; flex-shrink: 0; }
        .pchip { display: flex; align-items: center; gap: 6px; background: #fff; border: 1px solid #e2d9ff; border-radius: 8px; padding: 8px 14px; font-size: .82rem; font-weight: 600; color: #334155; text-decoration: none; transition: all .2s; cursor: pointer; font-family: inherit; }
        .pchip:hover { border-color: #7c3aed; color: #7c3aed; }
        .tbadges { display: flex; flex-wrap: wrap; gap: 8px; padding: 18px 32px; }
        .tbadge { background: #fff; border: 1px solid #ddd6fe; border-radius: 6px; padding: 4px 11px; font-family: 'Fira Code', monospace; font-size: .74rem; font-weight: 500; color: #7c3aed; }
        .pdiv { height: 1px; background: #e2d9ff; margin: 4px 32px 0; }
        .fgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1px; background: #e2d9ff; border-top: 1px solid #e2d9ff; margin-top: 20px; }
        .fitem { background: #f8f7ff; padding: 26px 30px; transition: background .2s; }
        .fitem:hover { background: #fff; }
        .ficon { font-size: 1.4rem; margin-bottom: 11px; display: block; }
        .fitem h4 { font-size: .93rem; font-weight: 700; color: #1e3a5f; margin-bottom: 5px; letter-spacing: -.01em; }
        .fitem p { font-size: .83rem; color: #64748b; line-height: 1.65; }

        .cgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
        @media(max-width: 768px) { .cgrid { grid-template-columns: 1fr; } }
        .clinks { display: flex; flex-direction: column; gap: 12px; margin-top: 26px; }
        .citem { display: flex; align-items: center; gap: 14px; padding: 14px 18px; border-radius: 12px; border: 1px solid #e2d9ff; background: #f8f7ff; text-decoration: none; color: #334155; font-weight: 500; font-size: .88rem; transition: all .2s; }
        .citem:hover { border-color: #7c3aed; color: #7c3aed; background: #fff; box-shadow: 0 4px 16px rgba(124,58,237,.1); }
        .cicon { font-size: 1rem; width: 34px; height: 34px; background: #fff; border: 1px solid #ddd6fe; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .cform { background: #f8f7ff; border: 1px solid #e2d9ff; border-radius: 20px; padding: 30px; }
        .flabel { font-size: .81rem; font-weight: 600; color: #334155; margin-bottom: 5px; display: block; }
        .finput { width: 100%; padding: 10px 14px; background: #fff; border: 1px solid #e2d9ff; border-radius: 10px; font-size: .88rem; color: #0f172a; font-family: inherit; outline: none; transition: border-color .2s; margin-bottom: 14px; }
        .finput:focus { border-color: #7c3aed; box-shadow: 0 0 0 3px rgba(124,58,237,.09); }
        textarea.finput { resize: vertical; min-height: 96px; }

        footer { border-top: 1px solid #f1f5f9; padding: 26px 24px; text-align: center; font-size: .82rem; color: #94a3b8; }
        footer a { color: #7c3aed; text-decoration: none; font-weight: 600; }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">
          <div className="logo" onClick={() => go("about")}>adem<span>.</span>dev</div>
          <ul className="nav-links">
            {SECTIONS.map((s) => (
              <li key={s}>
                <button className={activeSection === s ? "active" : ""} onClick={() => go(s)}>{s}</button>
              </li>
            ))}
          </ul>
          <button className="ham" onClick={() => setMenuOpen((o) => !o)} aria-label="Menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#334155" strokeWidth="2.2" strokeLinecap="round">
              {menuOpen
                ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                : <><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/></>
              }
            </svg>
          </button>
        </div>
      </nav>
      <div className={`mob ${menuOpen ? "open" : ""}`}>
        {SECTIONS.map((s) => <button key={s} onClick={() => go(s)}>{s}</button>)}
      </div>

      {/* ── HERO ── */}
      <section id="about">
        <div className="hero">
          <div>
            <div className="badge"><span className="dot"/>Available for Opportunities</div>
            <h1 className="h1">Hi, I'm <em>Adem</em><br/>Kechichou</h1>
            <p className="role">Full-Stack Developer · CS Student at Mila University</p>
            <p className="desc">
              Second-year CS student in Algeria building production-grade web applications. I work across the full stack — React / Next.js on the front, FastAPI + PostgreSQL on the back.
            </p>
            <div className="btns">
              <button className="btn-p" onClick={() => go("Project")}>
                View Project
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
              <button className="btn-s" onClick={() => go("Contact")}>Contact Me</button>
            </div>
          </div>

          <div className="hero-vis">
            <div className="hcard">
              <div className="hcard-top">
                <span className="clabel">school_system.py</span>
                <div className="cdots">
                  <span style={{background:"#fca5a5"}}/>
                  <span style={{background:"#fde68a"}}/>
                  <span style={{background:"#86efac"}}/>
                </div>
              </div>
              <div className="cblock">
                <div><span className="ck">from</span> <span className="cf">fastapi</span> <span className="ck"> import</span><span className="cw"> FastAPI</span></div>
                <div><span className="ck">from</span> <span className="cf">sqlalchemy</span> <span className="ck"> import</span><span className="cw"> orm</span></div>
                <div>&nbsp;</div>
                <div><span className="cc"># Multi-role school management</span></div>
                <div><span className="cv">app</span><span className="cw"> = FastAPI(</span></div>
                <div>&nbsp;&nbsp;<span className="cv">title</span><span className="cw">=</span><span className="cs">"School System"</span><span className="cw">,</span></div>
                <div>&nbsp;&nbsp;<span className="cv">version</span><span className="cw">=</span><span className="cs">"1.0.0"</span></div>
                <div><span className="cw">)</span></div>
                <div>&nbsp;</div>
                <div><span className="ck">class</span> <span className="cf">UserRole</span><span className="cw">(Enum):</span></div>
                <div>&nbsp;&nbsp;<span className="cv">ADMIN</span><span className="cw">     = </span><span className="cs">"admin"</span></div>
                <div>&nbsp;&nbsp;<span className="cv">SECRETARY</span><span className="cw"> = </span><span className="cs">"secretary"</span></div>
                <div>&nbsp;&nbsp;<span className="cv">TEACHER</span><span className="cw">   = </span><span className="cs">"teacher"</span></div>
                <div>&nbsp;&nbsp;<span className="cv">STUDENT</span><span className="cw">   = </span><span className="cs">"student"</span></div>
              </div>
              <div className="hstats">
                {[["4","Roles"],["9+","Tech"],["1","System"]].map(([n,l]) => (
                  <div className="hstat" key={l}>
                    <div className="hstat-n">{n}</div>
                    <div className="hstat-l">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"/>

      {/* ── ABOUT ── */}
      <div className="sec" style={{paddingBottom:40}}>
        <div style={{marginBottom:44}}>
          <div className="stag">// about_me</div>
          <h2 className="sh2">A bit about me</h2>
        </div>
        <div className="agrid">
          <div className="abody">
            <p>I'm a <strong>second-year Computer Science student</strong> at Mila University in Algeria, passionate about building real-world software that solves real problems.</p>
            <p>My focus is <strong>full-stack web development</strong> — I enjoy working across the entire stack, from building clean React interfaces to designing robust API backends with FastAPI and PostgreSQL.</p>
            <p>My main project is a complete <strong>School Management System</strong> built from scratch — a multi-role platform handling students, teachers, finances, timetables, and registrations across multiple branches.</p>
            <p>I'm actively looking for <strong>internships or collaboration opportunities</strong> to keep growing and contribute to real engineering teams.</p>
          </div>
          <div>
            <div className="icard">
              <div className="opill"><span className="dot"/>Open to Work</div>
              {[
                ["Name","Adem Kechichou"],
                ["Degree","B.Sc. Computer Science"],
                ["University","Mila University"],
                ["Location","Mila, Algeria"],
                ["Year","2nd Year"],
                ["Focus","Full-Stack Dev"],
              ].map(([k,v]) => (
                <div className="irow" key={k}>
                  <span className="ilabel">{k}</span>
                  <span className="ival">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="divider"/>

      {/* ── SKILLS ── */}
      <div id="skills" className="sec">
        <div className="stag">// skills</div>
        <h2 className="sh2">Technologies</h2>
        <p className="ssub">The tools and frameworks I use to build full-stack applications end-to-end.</p>
        <div className="skgrid">
          {[
            { cat:"Frontend", items:["React","Next.js","JavaScript","TypeScript","Tailwind CSS","HTML / CSS"] },
            { cat:"Backend",  items:["FastAPI","Python","REST APIs","JWT Auth","Pydantic"] },
            { cat:"Database", items:["PostgreSQL","SQLAlchemy ORM","Alembic","SQL"] },
            { cat:"Tools",    items:["Git","GitHub","VS Code","Linux","Postman"] },
          ].map(({cat,items}) => (
            <div className="skcard" key={cat}>
              <div className="skcat">{cat}</div>
              <div className="sktags">
                {items.map((s) => <div className="sktag" key={s}>{s}</div>)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider"/>

      {/* ── PROJECT ── */}
      <div id="project" className="sec">
        <div className="stag">// projects</div>
        <h2 className="sh2">Featured Project</h2>
        <p className="ssub">One complete, production-grade system built entirely from scratch.</p>
        <div className="pbox">
          <div className="phead">
            <div>
              <h3 className="ptitle">School Management System</h3>
              <p className="pdesc">A comprehensive multi-role platform for managing students, teachers, finances, timetables, and registrations — built end-to-end with a modern full-stack architecture.</p>
            </div>
            <div className="plinks">
              <a className="pchip" href="https://github.com/ademkechichou" target="_blank" rel="noreferrer">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.09.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.026A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.577.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                GitHub
              </a>
            </div>
          </div>
          <div className="tbadges">
            {["Next.js","React","FastAPI","Python","PostgreSQL","SQLAlchemy","Alembic","JWT Auth","Tailwind CSS"].map((t) => (
              <span className="tbadge" key={t}>{t}</span>
            ))}
          </div>
          <div className="pdiv"/>
          <div className="fgrid">
            {FEATURES.map((f) => (
              <div className="fitem" key={f.title}>
                <span className="ficon">{f.icon}</span>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="divider"/>

      {/* ── CONTACT ── */}
      <div id="contact" className="sec">
        <div className="stag">// contact</div>
        <h2 className="sh2">Get in Touch</h2>
        <div className="cgrid">
          <div>
            <p style={{fontSize:".97rem",color:"#64748b",lineHeight:1.8}}>
              Open to internships, freelance work, and collaborations. If you have an opportunity or just want to say hi — feel free to reach out.
            </p>
            <div className="clinks">
              <a className="citem" href="mailto:ademkechichou@gmail.com">
                <span className="cicon">✉</span>
                ademkechichou@gmail.com
              </a>
              <a className="citem" href="https://github.com/ademkechichou" target="_blank" rel="noreferrer">
                <span className="cicon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#334155"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.09.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.026A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.577.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                </span>
                github.com/ademkechichou
              </a>
              <div className="citem" style={{cursor:"default"}}>
                <span className="cicon">📍</span>
                Mila, Algeria
              </div>
            </div>
          </div>

          <div className="cform">
            <h3 style={{fontSize:"1rem",fontWeight:700,color:"#0f172a",marginBottom:20}}>Send a message</h3>
            <ContactForm />
          </div>
        </div>
      </div>

      <footer>
        Built by <a href="#">Adem Kechichou</a> · Mila University, Algeria · 2026
      </footer>
    </div>
  );
}