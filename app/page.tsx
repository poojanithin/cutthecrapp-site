"use client";
import { useState, useEffect } from "react";

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main style={{ fontFamily: "'Inter', sans-serif", background: "#fff", color: "#0A1A18", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Bricolage+Grotesque:wght@600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --teal: #0F9B8E;
          --teal-dark: #085041;
          --teal-light: #E1F5EE;
          --dark: #0A1A18;
          --mid: #3D5A57;
          --muted: #7A9E99;
          --border: #D4EAE6;
          --off: #F7FBFA;
        }
        html { scroll-behavior: smooth; }
        a { text-decoration: none; color: inherit; }
        .fade-up { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .fade-up.in { opacity: 1; transform: translateY(0); }
        .d1{transition-delay:.05s} .d2{transition-delay:.15s} .d3{transition-delay:.25s} .d4{transition-delay:.35s} .d5{transition-delay:.45s}
        .btn { display:inline-block; font-family:'Inter',sans-serif; font-weight:600; border:none; cursor:pointer; transition:all 0.15s; border-radius:8px; }
        .btn:active { transform:scale(0.97); }
        .btn-solid { background:var(--teal); color:#fff; }
        .btn-solid:hover { background:var(--teal-dark); }
        .btn-ghost { background:transparent; color:var(--teal); border:1.5px solid var(--teal); }
        .btn-ghost:hover { background:var(--teal-light); }
        .nav-link { font-size:14px; font-weight:500; color:var(--mid); transition:color 0.15s; }
        .nav-link:hover { color:var(--teal); }
        .footer-link { font-size:13px; color:var(--muted); transition:color 0.15s; }
        .footer-link:hover { color:var(--teal); }
        .trust-card { background:#fff; border:1px solid var(--border); border-radius:12px; padding:24px; border-left:3px solid var(--teal); transition:box-shadow 0.2s; }
        .trust-card:hover { box-shadow:0 4px 20px rgba(15,155,142,0.08); }
        .source-link { font-size:11px; color:var(--teal); text-decoration:underline; }
        .source-link:hover { color:var(--teal-dark); }
        .step-num-hirer { width:26px; height:26px; border-radius:50%; background:var(--teal-light); color:var(--teal-dark); font-size:11px; font-weight:600; display:flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:2px; }
        .step-num-cand { width:26px; height:26px; border-radius:50%; background:var(--off); color:var(--mid); font-size:11px; font-weight:600; display:flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:2px; border:1px solid var(--border); }
        .news-link { display:flex; align-items:flex-start; gap:12px; padding:12px 16px; background:rgba(255,255,255,0.04); border-radius:8px; border:1px solid rgba(255,255,255,0.06); transition:background 0.15s; }
        .news-link:hover { background:rgba(15,155,142,0.08); }
        @keyframes floatA { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes floatB { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
        .float-a { animation:floatA 5s ease-in-out infinite; }
        .float-b { animation:floatB 4s ease-in-out infinite; animation-delay:1s; }
        @media (max-width:768px) {
          .hero-grid,.match-grid,.how-grid,.trust-grid { grid-template-columns:1fr !important; }
          .stats-grid { grid-template-columns:1fr !important; }
          .stats-grid > div { border-radius:12px !important; margin-bottom:2px; }
          nav { padding:0 20px !important; }
          .sec { padding-left:24px !important; padding-right:24px !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, height:56, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 40px", background:scrolled?"rgba(255,255,255,0.95)":"transparent", backdropFilter:scrolled?"blur(16px)":"none", borderBottom:scrolled?"1px solid var(--border)":"none", transition:"all 0.3s ease" }}>
        <a href="/" style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:17, letterSpacing:"-0.3px" }}>
          Cut<span style={{ color:"var(--teal)" }}>The</span>Crapp
        </a>
        <div style={{ display:"flex", alignItems:"center", gap:20 }}>
          <a href="https://app.cutthecrapp.me/auth?tab=login" className="nav-link">Log in</a>
          <a href="https://app.cutthecrapp.me/auth" className="btn btn-solid" style={{ fontSize:13, padding:"8px 20px" }}>Get started</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="sec" style={{ minHeight:"100vh", display:"flex", alignItems:"center", padding:"120px 40px 80px" }}>
        <div className="hero-grid" style={{ maxWidth:1080, margin:"0 auto", width:"100%", display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center" }}>

          {/* Left */}
          <div>
            <div className={`fade-up d1 ${visible?"in":""}`}>
              <span style={{ display:"inline-block", background:"var(--teal-light)", color:"var(--teal-dark)", fontSize:11, fontWeight:600, letterSpacing:"1px", textTransform:"uppercase", padding:"5px 12px", borderRadius:20, marginBottom:24 }}>
                Hiring in 2026 is broken
              </span>
            </div>

            <h1 className={`fade-up d2 ${visible?"in":""}`} style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:"clamp(36px,4.2vw,52px)", lineHeight:1.15, letterSpacing:"-1px", marginBottom:20, color:"var(--dark)" }}>
              Neither side sees<br />the other until<br /><span style={{ color:"var(--teal)" }}>both say yes.</span>
            </h1>

            <p className={`fade-up d3 ${visible?"in":""}`} style={{ fontSize:16, lineHeight:1.8, color:"var(--mid)", marginBottom:32, maxWidth:420 }}>
              No CV. No job description. No name. No photo.
              Just honest answers to honest questions.
              When both sides match, contact is revealed.
            </p>

            <div className={`fade-up d4 ${visible?"in":""}`} style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <a href="https://app.cutthecrapp.me/auth" target="_blank" rel="noopener noreferrer" className="btn btn-solid" style={{ fontSize:14, padding:"12px 26px" }}>Get started</a>
              <a href="#how" className="btn btn-ghost" style={{ fontSize:14, padding:"12px 26px" }}>See how it works</a>
            </div>

            <p className={`fade-up d5 ${visible?"in":""}`} style={{ marginTop:14, fontSize:12, color:"var(--muted)" }}>
              Launching in Dubai. Free to start.
            </p>
          </div>

          {/* Right: screenshot mockup */}
          <div className={`fade-up d3 ${visible?"in":""}`} style={{ position:"relative", height:500, display:"flex", alignItems:"center", justifyContent:"center" }}>

            {/* Glow */}
            <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:360, height:360, borderRadius:"50%", background:"radial-gradient(circle, rgba(15,155,142,0.1) 0%, transparent 70%)", pointerEvents:"none" }} />

            {/* Main card placeholder */}
            <div className="float-a" style={{ width:"78%", maxWidth:340, background:"#fff", border:"1px solid var(--border)", borderRadius:18, overflow:"hidden", boxShadow:"0 20px 60px rgba(10,26,24,0.1), 0 4px 16px rgba(15,155,142,0.08)", position:"relative", zIndex:2 }}>

              {/* Card header */}
              <div style={{ padding:"12px 16px", borderBottom:"1px solid var(--border)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontSize:10, fontWeight:600, letterSpacing:"1px", textTransform:"uppercase", color:"var(--muted)" }}>Candidate #4</span>
                <span style={{ fontSize:10, color:"var(--muted)", background:"var(--off)", padding:"2px 8px", borderRadius:20 }}>5 remaining</span>
              </div>

              {/* Score */}
              <div style={{ padding:"20px 16px 16px", textAlign:"center", borderBottom:"1px solid var(--border)" }}>
                <div style={{ position:"relative", width:80, height:80, margin:"0 auto 10px" }}>
                  <svg width="80" height="80" viewBox="0 0 80 80">
                    <circle cx="40" cy="40" r="32" fill="none" stroke="var(--off)" strokeWidth="7"/>
                    <circle cx="40" cy="40" r="32" fill="none" stroke="var(--teal)" strokeWidth="7" strokeDasharray="201" strokeDashoffset="40" strokeLinecap="round" transform="rotate(-90 40 40)"/>
                  </svg>
                  <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
                    <span style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:18, color:"var(--teal)", lineHeight:1 }}>91%</span>
                    <span style={{ fontSize:9, color:"var(--muted)", fontWeight:500 }}>match</span>
                  </div>
                </div>
                {["Domain","Skills","Seniority"].map((l,i) => (
                  <div key={i} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:5 }}>
                    <span style={{ fontSize:10, color:"var(--muted)", width:56, textAlign:"right", flexShrink:0 }}>{l}</span>
                    <div style={{ flex:1, height:4, background:"var(--off)", borderRadius:4, overflow:"hidden" }}>
                      <div style={{ height:"100%", background:"var(--teal)", borderRadius:4, width:[88,92,76][i]+"%"}} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div style={{ padding:"12px 16px", borderBottom:"1px solid var(--border)", display:"flex", gap:5, flexWrap:"wrap" }}>
                {["Node.js","TypeScript","PostgreSQL","Redis"].map((s,i) => (
                  <span key={i} style={{ background:"var(--teal-light)", color:"var(--teal-dark)", fontSize:10, fontWeight:600, padding:"2px 8px", borderRadius:20 }}>{s}</span>
                ))}
              </div>

              {/* Voice snippet */}
              <div style={{ padding:"12px 16px", borderBottom:"1px solid var(--border)" }}>
                <div style={{ fontSize:9, fontWeight:600, letterSpacing:"0.8px", textTransform:"uppercase", color:"var(--muted)", marginBottom:5 }}>Voice response</div>
                <p style={{ fontSize:11, color:"var(--mid)", lineHeight:1.55, fontStyle:"italic" }}>
                  "Um, I led the migration at my previous role... we reduced latency by about 40 percent over six months..."
                </p>
              </div>

              {/* Actions */}
              <div style={{ padding:"12px 16px", display:"flex", gap:7 }}>
                <button style={{ flex:1, padding:"8px 0", borderRadius:7, border:"1px solid var(--border)", background:"#fff", fontSize:11, fontWeight:600, color:"var(--mid)", cursor:"pointer", fontFamily:"'Inter',sans-serif" }}>Pass</button>
                <button style={{ flex:1, padding:"8px 0", borderRadius:7, border:"1px solid #FCD34D", background:"#fff", fontSize:11, fontWeight:600, color:"#92400E", cursor:"pointer", fontFamily:"'Inter',sans-serif" }}>Skip</button>
                <button style={{ flex:1, padding:"8px 0", borderRadius:7, border:"none", background:"var(--teal)", fontSize:11, fontWeight:600, color:"#fff", cursor:"pointer", fontFamily:"'Inter',sans-serif" }}>Shortlist</button>
              </div>
            </div>

            {/* Match pip */}
            <div className="float-b" style={{ position:"absolute", bottom:30, right:0, zIndex:3, background:"#fff", border:"1px solid var(--border)", borderRadius:14, padding:"16px 20px", boxShadow:"0 12px 40px rgba(10,26,24,0.12)", maxWidth:200, textAlign:"center" }}>
              <div style={{ width:36, height:36, borderRadius:"50%", background:"var(--teal-light)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 10px" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8.5l3.5 3.5 6.5-7" stroke="var(--teal)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:14, color:"var(--dark)", marginBottom:3 }}>It's a match.</div>
              <div style={{ fontSize:11, color:"var(--muted)", lineHeight:1.4 }}>Both sides said yes.</div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ width:"100%", height:1, background:"var(--border)" }} />

      {/* PROBLEM */}
      <section className="sec" style={{ background:"var(--dark)", padding:"88px 40px" }}>
        <div style={{ maxWidth:840, margin:"0 auto" }}>
          <p style={{ fontSize:11, fontWeight:600, letterSpacing:"1.5px", textTransform:"uppercase", color:"var(--teal)", marginBottom:14 }}>The signal problem</p>
          <h2 style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:"clamp(26px,3.5vw,38px)", letterSpacing:"-0.5px", color:"#fff", marginBottom:18, lineHeight:1.25 }}>
            More applications. Less signal.
          </h2>
          <p style={{ fontSize:15, color:"#A8D5CF", lineHeight:1.8, maxWidth:540, marginBottom:52 }}>
            Application volume has never been higher. Completed hires have declined every year since 2022. 90% of companies missed their hiring goals in 2025. The funnel is full. The signal is gone.
          </p>

          <div className="stats-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:2, marginBottom:40 }}>
            {[
              { num:"90%", label:"of companies missed hiring goals in 2025", href:"https://goodtime.io/blog/talent-operations/hiring-statistics/", src:"GoodTime 2026" },
              { num:"59%", label:"of hiring managers suspect candidate misrepresentation", href:"https://www.classet.ai/blog/how-to-detect-fake-candidates", src:"Gartner via Classet" },
              { num:"60%", label:"of companies say time-to-hire increased last year", href:"https://goodtime.io/blog/talent-operations/hiring-statistics/", src:"GoodTime 2026" },
            ].map((s,i) => (
              <div key={i} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", padding:"26px 22px", borderRadius:i===0?"12px 0 0 12px":i===2?"0 12px 12px 0":"0" }}>
                <div style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:42, color:"var(--teal)", lineHeight:1, marginBottom:8 }}>{s.num}</div>
                <div style={{ fontSize:13, color:"#A8D5CF", lineHeight:1.6, marginBottom:8 }}>{s.label}</div>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="source-link">{s.src}</a>
              </div>
            ))}
          </div>

          <div style={{ borderTop:"1px solid rgba(255,255,255,0.08)", paddingTop:28 }}>
            <p style={{ fontSize:11, fontWeight:600, letterSpacing:"1.2px", textTransform:"uppercase", color:"var(--muted)", marginBottom:14 }}>Further reading</p>
            <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
              {[
                { label:"More Applicants, Fewer Hires: New Data Explains the 2026 Hiring Slowdown", href:"https://www.bamboohr.com/resources/data-at-work/data-stories/state-of-hiring-2026", src:"BambooHR, April 2026" },
                { label:"Fake candidates are the number one anticipated hiring threat for 2026", href:"https://goodtime.io/blog/talent-operations/hiring-statistics/", src:"GoodTime 2026" },
                { label:"Gartner projects 1 in 4 candidate profiles worldwide will be fake by 2028", href:"https://www.thehirehub.ai/blog/deepfake-candidates-how-to-protect-your-hiring-process", src:"Gartner via TheHireHub" },
              ].map((item,i) => (
                <a key={i} href={item.href} target="_blank" rel="noopener noreferrer" className="news-link">
                  <span style={{ fontSize:13, color:"#A8D5CF", flex:1, lineHeight:1.5 }}>{item.label}</span>
                  <span style={{ fontSize:11, color:"var(--muted)", flexShrink:0, marginTop:1 }}>{item.src} →</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div style={{ width:"100%", height:1, background:"var(--border)" }} />

      {/* HOW IT WORKS */}
      <section id="how" className="sec" style={{ padding:"88px 40px", background:"#fff" }}>
        <div style={{ maxWidth:840, margin:"0 auto" }}>
          <p style={{ fontSize:11, fontWeight:600, letterSpacing:"1.5px", textTransform:"uppercase", color:"var(--teal)", marginBottom:14 }}>How it works</p>
          <h2 style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:"clamp(26px,3.5vw,38px)", letterSpacing:"-0.5px", color:"var(--dark)", marginBottom:48, lineHeight:1.25 }}>
            Two sides. Zero visibility. Until it matters.
          </h2>
          <div className="how-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48 }}>
            <div>
              <div style={{ fontSize:11, fontWeight:600, letterSpacing:"1px", textTransform:"uppercase", color:"var(--muted)", marginBottom:20, paddingBottom:10, borderBottom:"1px solid var(--border)" }}>Hirer</div>
              {[
                "Post a role with your own MCQ and voice questions. Write what actually matters.",
                "Set your matching weights. Tell the system what you care about most.",
                "Review ranked candidates. No name. No photo. Skills, scores, voice transcript.",
                "Swipe yes. If the candidate also said yes, contact is revealed.",
              ].map((step,i) => (
                <div key={i} style={{ display:"flex", gap:12, marginBottom:18, alignItems:"flex-start" }}>
                  <div className="step-num-hirer">{i+1}</div>
                  <p style={{ fontSize:14, color:"var(--mid)", lineHeight:1.65 }}>{step}</p>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontSize:11, fontWeight:600, letterSpacing:"1px", textTransform:"uppercase", color:"var(--muted)", marginBottom:20, paddingBottom:10, borderBottom:"1px solid var(--border)" }}>Candidate</div>
              {[
                "Upload your CV. The platform extracts a structured profile. No photo shown to hirers.",
                "Answer MCQ questions and record a voice response. No job description to game against.",
                "Swipe on role cards showing match score, salary, and location. Nothing else.",
                "If the hirer also said yes, contact is revealed. The platform steps back.",
              ].map((step,i) => (
                <div key={i} style={{ display:"flex", gap:12, marginBottom:18, alignItems:"flex-start" }}>
                  <div className="step-num-cand">{i+1}</div>
                  <p style={{ fontSize:14, color:"var(--mid)", lineHeight:1.65 }}>{step}</p>
                </div>
              ))}
              <div style={{ marginTop:20, padding:"14px 18px", background:"var(--off)", borderRadius:10, border:"1px solid var(--border)" }}>
                <p style={{ fontSize:13, color:"var(--mid)", lineHeight:1.6, margin:0 }}>
                  📱 The candidate app is a separate mobile app for iOS and Android — coming soon to the App Store and Play Store.
                  <a href="https://waitlister.me/p/cut-the-crap" target="_blank" rel="noopener noreferrer" style={{ color:"var(--teal)", fontWeight:600, marginLeft:4 }}>Join the waitlist →</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ width:"100%", height:1, background:"var(--border)" }} />

      {/* MATCH MOMENT */}
      <section className="sec" style={{ padding:"88px 40px", background:"var(--off)" }}>
        <div className="match-grid" style={{ maxWidth:1000, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:72, alignItems:"center" }}>
          <div style={{ position:"relative" }}>
            <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle, rgba(15,155,142,0.08) 0%, transparent 70%)", pointerEvents:"none" }} />
            {/* Match moment visual */}
            <div style={{ background:"#fff", border:"1px solid var(--border)", borderRadius:20, padding:"40px 32px", textAlign:"center", boxShadow:"0 16px 48px rgba(10,26,24,0.08)", position:"relative", zIndex:1, maxWidth:320, margin:"0 auto" }}>
              <div style={{ width:52, height:52, borderRadius:"50%", background:"var(--teal-light)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 18px" }}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path d="M4 11.5l5 5 9-10" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:22, color:"var(--dark)", marginBottom:8 }}>It's a match.</h3>
              <p style={{ fontSize:13, color:"var(--muted)", lineHeight:1.6, marginBottom:20 }}>Candidate #4 said yes too. Senior Backend Engineer.</p>
              <div style={{ background:"var(--off)", borderRadius:10, padding:"12px 16px", fontSize:12, color:"var(--mid)", lineHeight:1.6 }}>
                They appear in your matches panel.<br />Reach out when ready.
              </div>
            </div>
          </div>
          <div>
            <p style={{ fontSize:11, fontWeight:600, letterSpacing:"1.5px", textTransform:"uppercase", color:"var(--teal)", marginBottom:14 }}>The match moment</p>
            <h2 style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:"clamp(26px,3.5vw,38px)", letterSpacing:"-0.5px", color:"var(--dark)", marginBottom:18, lineHeight:1.25 }}>
              When both say yes. That is when you meet.
            </h2>
            <p style={{ fontSize:15, color:"var(--mid)", lineHeight:1.8, marginBottom:24 }}>
              Identity is revealed only after both sides independently said yes. No chasing. No ghosting. No wasted calls. Just two people who already want to talk.
            </p>
            {["Candidate sees: company name, role, required skills", "Hirer sees: full name, skills, MCQ scores, voice transcript", "Both get a relay email. Platform steps back."].map((item,i) => (
              <div key={i} style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:8 }}>
                <div style={{ width:6, height:6, borderRadius:"50%", background:"var(--teal)", flexShrink:0, marginTop:8 }} />
                <p style={{ fontSize:14, color:"var(--mid)", lineHeight:1.6 }}>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ width:"100%", height:1, background:"var(--border)" }} />

      {/* TRUST */}
      <section className="sec" style={{ padding:"88px 40px", background:"#fff" }}>
        <div style={{ maxWidth:840, margin:"0 auto" }}>
          <p style={{ fontSize:11, fontWeight:600, letterSpacing:"1.5px", textTransform:"uppercase", color:"var(--teal)", marginBottom:14 }}>Built without bias</p>
          <h2 style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:"clamp(26px,3.5vw,38px)", letterSpacing:"-0.5px", color:"var(--dark)", marginBottom:40, lineHeight:1.25 }}>
            No name. No photo. No accent. No age.
          </h2>
          <div className="trust-grid" style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
            {[
              { title:"Bias eliminated structurally", body:"Name, photo, age, nationality, gender are not in the schema. They cannot be added without a database migration. Not hidden. Not there." },
              { title:"Every score is explainable", body:"Same candidate, same role, same score. Every time. Every input logged. Any decision can be fully explained to a candidate or regulator." },
              { title:"Voice converted to text", body:"Candidates record a voice response. Hirers read the transcript. Audio is never exposed. Accent, gender, and fluency bias eliminated at the pipeline level." },
              { title:"Human makes the final call", body:"The algorithm ranks. The hirer decides. Every match requires a human yes. No automated rejections. EU AI Act compliant by design." },
            ].map((item,i) => (
              <div key={i} className="trust-card">
                <h3 style={{ fontSize:14, fontWeight:600, color:"var(--dark)", marginBottom:7 }}>{item.title}</h3>
                <p style={{ fontSize:13, color:"var(--mid)", lineHeight:1.65 }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ width:"100%", height:1, background:"var(--border)" }} />

      {/* CTA */}
      <section className="sec" style={{ padding:"88px 40px", background:"var(--teal-dark)", textAlign:"center" }}>
        <div style={{ maxWidth:520, margin:"0 auto" }}>
          <h2 style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:"clamp(28px,4vw,44px)", letterSpacing:"-0.5px", color:"#fff", lineHeight:1.2, marginBottom:18 }}>
            Ready to hire without the noise?
          </h2>
          <p style={{ fontSize:16, color:"#A8D5CF", marginBottom:32, lineHeight:1.7 }}>
            Post your first role in under 5 minutes.<br />No agency fees. No CV flood. No bias.
          </p>
          <a href="https://app.cutthecrapp.me/auth" target="_blank" rel="noopener noreferrer" className="btn" style={{ fontSize:15, padding:"13px 32px", background:"#fff", color:"var(--teal-dark)", fontWeight:600, borderRadius:8 }}>
            Get started free
          </a>
          <p style={{ marginTop:14, fontSize:12, color:"rgba(168,213,207,0.6)" }}>Launching in Dubai. Free to start.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding:"24px 40px", background:"var(--dark)", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
        <span style={{ fontFamily:"'Bricolage Grotesque',sans-serif", fontWeight:700, fontSize:15, color:"#fff" }}>
          Cut<span style={{ color:"var(--teal)" }}>The</span>Crapp
        </span>
        <div style={{ display:"flex", gap:24 }}>
          <a href="/privacy" className="footer-link">Privacy</a>
          <a href="/terms" className="footer-link">Terms</a>
          <a href="/contact" className="footer-link">Contact</a>
        </div>
        <span style={{ fontSize:12, color:"var(--muted)" }}>2026 CutTheCrapp</span>
      </footer>
    </main>
  );
}
