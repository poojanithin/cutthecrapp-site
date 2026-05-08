"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

// Free Unsplash photos — no attribution required, commercial use OK
// These are direct Unsplash source URLs, add images.unsplash.com to next.config.js:
// images: { domains: ['images.unsplash.com'] }

const PHOTOS = {
  // People working — faces cropped/angled, diverse, professional
  person1: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=120&h=120&fit=crop&crop=face&q=80",
  person2: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face&q=80",
  person3: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=face&q=80",
  person4: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face&q=80",
  person5: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&h=120&fit=crop&crop=face&q=80",
  // Office/team ambient — atmosphere not identity
  office1: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1400&h=700&fit=crop&q=80",
  office2: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1400&h=600&fit=crop&q=80",
  team: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=500&fit=crop&q=80",
};

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hirers = [
    { name: "Sarah K.", title: "Head of Talent, Fintech startup", img: PHOTOS.person1 },
    { name: "James O.", title: "CTO, Series B SaaS", img: PHOTOS.person2 },
    { name: "Lena W.", title: "HR Director, Scale-up", img: PHOTOS.person3 },
    { name: "Omar F.", title: "Founder, B2B platform", img: PHOTOS.person4 },
    { name: "Priya S.", title: "People Lead, Tech company", img: PHOTOS.person5 },
  ];

  return (
    <main style={{ fontFamily: "'Figtree', sans-serif", background: "#fff", color: "#0A1A18", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Figtree:wght@400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --teal: #0F9B8E;
          --teal-dark: #085041;
          --teal-light: #E1F5EE;
          --dark: #0A1A18;
          --mid: #3D5A57;
          --muted: #7A9E99;
          --border: #D4EAE6;
          --off: #F5FAFA;
        }
        html { scroll-behavior: smooth; }
        a { text-decoration: none; color: inherit; }
        .fade-up { opacity: 0; transform: translateY(28px); transition: opacity 0.75s ease, transform 0.75s ease; }
        .fade-up.in { opacity: 1; transform: translateY(0); }
        .d1{transition-delay:.08s} .d2{transition-delay:.2s} .d3{transition-delay:.32s} .d4{transition-delay:.44s} .d5{transition-delay:.56s}
        .btn { display:inline-block; font-family:'Figtree',sans-serif; font-weight:600; border:none; cursor:pointer; transition:all 0.15s; border-radius:8px; }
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
        .trust-card:hover { box-shadow:0 4px 20px rgba(15,155,142,0.1); }
        .source-link { font-size:11px; color:var(--teal); text-decoration:underline; }
        .source-link:hover { color:var(--teal-dark); }
        .hirer-card { background:#fff; border:1px solid var(--border); border-radius:12px; padding:20px; transition:all 0.2s; }
        .hirer-card:hover { box-shadow:0 8px 24px rgba(15,155,142,0.1); transform:translateY(-2px); }
        @keyframes float { 0%,100%{transform:translateY(0) rotate(-1.5deg)} 50%{transform:translateY(-10px) rotate(-1.5deg)} }
        .float-ss { animation:float 5s ease-in-out infinite; }
        @keyframes float2 { 0%,100%{transform:translateY(0) rotate(1deg)} 50%{transform:translateY(-6px) rotate(1deg)} }
        .float-ss2 { animation:float2 4s ease-in-out infinite; animation-delay:.8s; }
        @media (max-width:768px) {
          .hero-grid,.match-grid,.how-grid,.trust-grid { grid-template-columns:1fr !important; }
          .stats-row { grid-template-columns:1fr !important; }
          .stats-row>div { border-radius:12px !important; margin-bottom:2px; }
          nav { padding:0 20px !important; }
          section { padding-left:24px !important; padding-right:24px !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, height:56, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 40px", background:scrolled?"rgba(255,255,255,0.96)":"transparent", backdropFilter:scrolled?"blur(16px)":"none", borderBottom:scrolled?"1px solid var(--border)":"none", transition:"all 0.3s ease" }}>
        <a href="/" style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:16, letterSpacing:"-0.3px" }}>
          Cut<span style={{ color:"var(--teal)" }}>The</span>Crapp
        </a>
        <div style={{ display:"flex", alignItems:"center", gap:20 }}>
          <a href="/login" className="nav-link">Log in</a>
          <a href="/signup" className="btn btn-solid" style={{ fontSize:13, padding:"8px 18px" }}>Post a role</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight:"100vh", display:"flex", alignItems:"center", padding:"120px 40px 80px", position:"relative", overflow:"hidden" }}>

        {/* Ambient background image — blurred, very subtle */}
        <div style={{ position:"absolute", inset:0, zIndex:0 }}>
          <Image
            src={PHOTOS.office1}
            alt=""
            fill
            style={{ objectFit:"cover", opacity:0.04, filter:"grayscale(100%)" }}
            priority
            unoptimized
          />
        </div>

        <div className="hero-grid" style={{ maxWidth:1100, margin:"0 auto", width:"100%", display:"grid", gridTemplateColumns:"1fr 1fr", gap:72, alignItems:"center", position:"relative", zIndex:1 }}>

          {/* Left */}
          <div>
            <div className={`fade-up d1 ${visible?"in":""}`}>
              <span style={{ display:"inline-block", background:"var(--teal-light)", color:"var(--teal-dark)", fontSize:11, fontWeight:700, letterSpacing:"1.2px", textTransform:"uppercase", padding:"5px 14px", borderRadius:20, marginBottom:28 }}>
                Hiring in 2026 is broken
              </span>
            </div>
            <h1 className={`fade-up d2 ${visible?"in":""}`} style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(38px,5vw,60px)", lineHeight:1.08, letterSpacing:"-2px", marginBottom:24, color:"var(--dark)" }}>
              Neither side sees<br />the other until<br /><span style={{ color:"var(--teal)" }}>both say yes.</span>
            </h1>
            <p className={`fade-up d3 ${visible?"in":""}`} style={{ fontSize:17, lineHeight:1.8, color:"var(--mid)", marginBottom:36, maxWidth:440 }}>
              No CV. No job description. No name. No photo.
              Just honest answers to honest questions.
              When both sides match, contact is revealed.
            </p>
            <div className={`fade-up d4 ${visible?"in":""}`} style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <a href="/signup" className="btn btn-solid" style={{ fontSize:15, padding:"13px 28px" }}>Post your first role</a>
              <a href="#how" className="btn btn-ghost" style={{ fontSize:15, padding:"13px 28px" }}>See how it works</a>
            </div>
            <p className={`fade-up d5 ${visible?"in":""}`} style={{ marginTop:16, fontSize:13, color:"var(--muted)" }}>Free to start. No credit card.</p>
          </div>

          {/* Right: product screenshots */}
          <div className={`fade-up d3 ${visible?"in":""}`} style={{ position:"relative", display:"flex", justifyContent:"center", alignItems:"center", minHeight:520 }}>
            <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle, rgba(15,155,142,0.12) 0%, transparent 70%)", pointerEvents:"none", zIndex:0 }} />

            {/* Focus card screenshot */}
            <div className="float-ss" style={{ position:"relative", zIndex:2, borderRadius:16, overflow:"hidden", boxShadow:"0 24px 64px rgba(10,26,24,0.14), 0 4px 16px rgba(15,155,142,0.1)", width:"90%", maxWidth:420 }}>
              <Image
                src="/screenshots/focus-card.png"
                alt="Candidate review card"
                width={840} height={960}
                style={{ width:"100%", height:"auto", display:"block" }}
                priority
              />
            </div>

            {/* Match moment pip */}
            <div className="float-ss2" style={{ position:"absolute", bottom:20, right:-20, zIndex:3, borderRadius:14, overflow:"hidden", boxShadow:"0 12px 40px rgba(10,26,24,0.18)", width:"55%", maxWidth:240, border:"1px solid var(--border)" }}>
              <Image
                src="/screenshots/match-moment.png"
                alt="Match confirmation"
                width={480} height={400}
                style={{ width:"100%", height:"auto", display:"block" }}
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      <div style={{ width:"100%", height:1, background:"var(--border)" }} />

      {/* SOCIAL PROOF STRIP — real faces, hirers not candidates */}
      <section style={{ padding:"48px 40px", background:"var(--off)", borderBottom:"1px solid var(--border)" }}>
        <div style={{ maxWidth:900, margin:"0 auto" }}>
          <p style={{ fontSize:12, color:"var(--muted)", fontWeight:500, textAlign:"center", marginBottom:24 }}>
            Built for the people making hiring decisions
          </p>
          <div style={{ display:"flex", justifyContent:"center", gap:24, flexWrap:"wrap" }}>
            {hirers.map((h, i) => (
              <div key={i} className="hirer-card" style={{ display:"flex", alignItems:"center", gap:12, minWidth:200, flex:"1 1 200px", maxWidth:250 }}>
                <div style={{ width:44, height:44, borderRadius:"50%", overflow:"hidden", flexShrink:0, border:"2px solid var(--teal-light)" }}>
                  <Image
                    src={h.img}
                    alt={h.name}
                    width={44} height={44}
                    style={{ width:"100%", height:"100%", objectFit:"cover" }}
                    unoptimized
                  />
                </div>
                <div>
                  <div style={{ fontSize:13, fontWeight:600, color:"var(--dark)" }}>{h.name}</div>
                  <div style={{ fontSize:11, color:"var(--muted)", lineHeight:1.4 }}>{h.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section style={{ background:"var(--dark)", padding:"96px 40px", position:"relative", overflow:"hidden" }}>

        {/* Subtle background image */}
        <div style={{ position:"absolute", inset:0, zIndex:0 }}>
          <Image
            src={PHOTOS.office2}
            alt=""
            fill
            style={{ objectFit:"cover", opacity:0.06, filter:"grayscale(100%)" }}
            unoptimized
          />
        </div>

        <div style={{ maxWidth:860, margin:"0 auto", position:"relative", zIndex:1 }}>
          <p style={{ fontSize:11, fontWeight:700, letterSpacing:"1.5px", textTransform:"uppercase", color:"var(--teal)", marginBottom:16 }}>The signal problem</p>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(28px,4vw,42px)", letterSpacing:"-1px", color:"#fff", marginBottom:20, lineHeight:1.2 }}>
            More applications.<br />Less signal.
          </h2>
          <p style={{ fontSize:16, color:"#A8D5CF", lineHeight:1.8, maxWidth:580, marginBottom:56 }}>
            Application volume has never been higher.
            Completed hires have declined every year since 2022.
            90% of companies missed their hiring goals in 2025.
            The funnel is full. The signal is gone.
          </p>

          <div className="stats-row" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:2, marginBottom:40 }}>
            {[
              { num:"90%", label:"of companies missed their hiring goals in 2025", href:"https://goodtime.io/blog/talent-operations/hiring-statistics/", src:"GoodTime 2026" },
              { num:"59%", label:"of hiring managers suspect candidates are misrepresenting themselves", href:"https://www.classet.ai/blog/how-to-detect-fake-candidates", src:"Gartner via Classet" },
              { num:"60%", label:"of companies report time-to-hire increased last year", href:"https://goodtime.io/blog/talent-operations/hiring-statistics/", src:"GoodTime 2026" },
            ].map((s,i) => (
              <div key={i} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", padding:"28px 24px", borderRadius:i===0?"12px 0 0 12px":i===2?"0 12px 12px 0":"0" }}>
                <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:46, color:"var(--teal)", lineHeight:1, marginBottom:10 }}>{s.num}</div>
                <div style={{ fontSize:13, color:"#A8D5CF", lineHeight:1.6, marginBottom:10 }}>{s.label}</div>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="source-link">{s.src}</a>
              </div>
            ))}
          </div>

          <div style={{ borderTop:"1px solid rgba(255,255,255,0.08)", paddingTop:32 }}>
            <p style={{ fontSize:11, fontWeight:700, letterSpacing:"1.2px", textTransform:"uppercase", color:"var(--muted)", marginBottom:16 }}>Further reading</p>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {[
                { label:"More Applicants, Fewer Hires: New Data Explains the 2026 Hiring Slowdown", href:"https://www.bamboohr.com/resources/data-at-work/data-stories/state-of-hiring-2026", src:"BambooHR, April 2026" },
                { label:"Fake candidates are the number one anticipated hiring threat for 2026", href:"https://goodtime.io/blog/talent-operations/hiring-statistics/", src:"GoodTime Hiring Insights, 2026" },
                { label:"Gartner projects 1 in 4 candidate profiles worldwide will be fake by 2028", href:"https://www.thehirehub.ai/blog/deepfake-candidates-how-to-protect-your-hiring-process", src:"Gartner via TheHireHub, 2026" },
              ].map((item,i) => (
                <a key={i} href={item.href} target="_blank" rel="noopener noreferrer"
                  style={{ display:"flex", alignItems:"flex-start", gap:12, padding:"12px 16px", background:"rgba(255,255,255,0.04)", borderRadius:8, border:"1px solid rgba(255,255,255,0.06)", transition:"background 0.15s" }}
                  onMouseEnter={e=>(e.currentTarget.style.background="rgba(15,155,142,0.08)")}
                  onMouseLeave={e=>(e.currentTarget.style.background="rgba(255,255,255,0.04)")}>
                  <span style={{ fontSize:13, color:"#A8D5CF", flex:1, lineHeight:1.5 }}>{item.label}</span>
                  <span style={{ fontSize:11, color:"var(--muted)", flexShrink:0, marginTop:2 }}>{item.src} →</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div style={{ width:"100%", height:1, background:"var(--border)" }} />

      {/* HOW IT WORKS */}
      <section id="how" style={{ padding:"96px 40px", background:"#fff" }}>
        <div style={{ maxWidth:860, margin:"0 auto" }}>
          <p style={{ fontSize:11, fontWeight:700, letterSpacing:"1.5px", textTransform:"uppercase", color:"var(--teal)", marginBottom:16 }}>How it works</p>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(28px,4vw,42px)", letterSpacing:"-1px", color:"var(--dark)", marginBottom:56, lineHeight:1.2 }}>
            Two sides. Zero visibility.<br />Until it matters.
          </h2>
          <div className="how-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48 }}>
            <div>
              <div style={{ fontSize:11, fontWeight:700, letterSpacing:"1.2px", textTransform:"uppercase", color:"var(--muted)", marginBottom:24, paddingBottom:12, borderBottom:"1px solid var(--border)" }}>Hirer</div>
              {[
                "Post a role with your own MCQ and voice questions. Write what actually matters for the job.",
                "Set your matching weights. Tell the system what you care about most.",
                "Review ranked candidates. No name. No photo. Skills, scores, and a voice transcript you read.",
                "Swipe yes. If the candidate also said yes, contact is revealed. Platform steps back.",
              ].map((step,i) => (
                <div key={i} style={{ display:"flex", gap:14, marginBottom:20, alignItems:"flex-start" }}>
                  <div style={{ width:24, height:24, borderRadius:"50%", background:"var(--teal-light)", color:"var(--teal-dark)", fontSize:11, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:2 }}>{i+1}</div>
                  <p style={{ fontSize:14, color:"var(--mid)", lineHeight:1.65 }}>{step}</p>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontSize:11, fontWeight:700, letterSpacing:"1.2px", textTransform:"uppercase", color:"var(--muted)", marginBottom:24, paddingBottom:12, borderBottom:"1px solid var(--border)" }}>Candidate</div>
              {[
                "Upload your CV. The platform extracts a structured profile. No photo. No CV shown to hirers.",
                "Answer MCQ questions and record a 60-second voice response. No job description to game against.",
                "Swipe on role cards showing match score, salary, and location. Nothing else.",
                "If the hirer also said yes, contact is revealed. The platform steps back.",
              ].map((step,i) => (
                <div key={i} style={{ display:"flex", gap:14, marginBottom:20, alignItems:"flex-start" }}>
                  <div style={{ width:24, height:24, borderRadius:"50%", background:"var(--off)", color:"var(--mid)", fontSize:11, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:2, border:"1px solid var(--border)" }}>{i+1}</div>
                  <p style={{ fontSize:14, color:"var(--mid)", lineHeight:1.65 }}>{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div style={{ width:"100%", height:1, background:"var(--border)" }} />

      {/* MATCH MOMENT */}
      <section style={{ padding:"96px 40px", background:"var(--off)" }}>
        <div className="match-grid" style={{ maxWidth:1060, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:72, alignItems:"center" }}>
          <div style={{ position:"relative", display:"flex", justifyContent:"center" }}>
            <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:340, height:340, borderRadius:"50%", background:"radial-gradient(circle, rgba(15,155,142,0.1) 0%, transparent 70%)", pointerEvents:"none" }} />
            <div style={{ borderRadius:20, overflow:"hidden", boxShadow:"0 20px 60px rgba(10,26,24,0.12)", width:"85%", maxWidth:380, position:"relative", zIndex:1 }}>
              <Image src="/screenshots/match-moment.png" alt="Match confirmation screen" width={760} height={640} style={{ width:"100%", height:"auto", display:"block" }} unoptimized />
            </div>
          </div>
          <div>
            <p style={{ fontSize:11, fontWeight:700, letterSpacing:"1.5px", textTransform:"uppercase", color:"var(--teal)", marginBottom:16 }}>The match moment</p>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(28px,4vw,40px)", letterSpacing:"-1px", color:"var(--dark)", marginBottom:20, lineHeight:1.2 }}>
              When both say yes.<br />That is when<br />you meet.
            </h2>
            <p style={{ fontSize:16, color:"var(--mid)", lineHeight:1.8, marginBottom:28 }}>
              Identity is revealed only after both sides independently said yes.
              No chasing. No ghosting. No wasted calls.
              Just two people who already want to talk.
            </p>
            {["Candidate sees: company name, role, required skills", "Hirer sees: full name, skills, MCQ scores, voice transcript", "Both get a relay email. Platform steps back."].map((item,i) => (
              <div key={i} style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:8 }}>
                <div style={{ width:6, height:6, borderRadius:"50%", background:"var(--teal)", flexShrink:0, marginTop:7 }} />
                <p style={{ fontSize:14, color:"var(--mid)", lineHeight:1.6 }}>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ width:"100%", height:1, background:"var(--border)" }} />

      {/* TRUST */}
      <section style={{ padding:"96px 40px", background:"#fff" }}>
        <div style={{ maxWidth:860, margin:"0 auto" }}>
          <p style={{ fontSize:11, fontWeight:700, letterSpacing:"1.5px", textTransform:"uppercase", color:"var(--teal)", marginBottom:16 }}>Built without bias</p>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(28px,4vw,42px)", letterSpacing:"-1px", color:"var(--dark)", marginBottom:48, lineHeight:1.2 }}>
            No name. No photo.<br />No accent. No age.
          </h2>
          <div className="trust-grid" style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16 }}>
            {[
              { title:"Bias eliminated structurally", body:"Name, photo, age, nationality, gender are not in the schema. They cannot be added without a database migration. Not hidden. Not there." },
              { title:"Every score is explainable", body:"Same candidate, same role, same score. Every time. Every input logged. Any decision can be fully explained to a candidate or regulator." },
              { title:"Voice converted to text", body:"Candidates record a voice response. Hirers read the transcript. They never hear the audio. Accent, gender, fluency bias eliminated at the pipeline level." },
              { title:"Human makes the final call", body:"The algorithm ranks. The hirer decides. Every match requires a human yes. No automated rejections. EU AI Act compliant by design." },
            ].map((item,i) => (
              <div key={i} className="trust-card">
                <h3 style={{ fontSize:14, fontWeight:600, color:"var(--dark)", marginBottom:8 }}>{item.title}</h3>
                <p style={{ fontSize:13, color:"var(--mid)", lineHeight:1.65 }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ width:"100%", height:1, background:"var(--border)" }} />

      {/* CTA with team photo background */}
      <section style={{ padding:"96px 40px", background:"var(--teal-dark)", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, zIndex:0 }}>
          <Image src={PHOTOS.team} alt="" fill style={{ objectFit:"cover", opacity:0.08, filter:"grayscale(100%)" }} unoptimized />
        </div>
        <div style={{ maxWidth:560, margin:"0 auto", position:"relative", zIndex:1 }}>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(32px,5vw,50px)", letterSpacing:"-1.5px", color:"#fff", lineHeight:1.1, marginBottom:20 }}>
            Ready to hire<br />without the noise?
          </h2>
          <p style={{ fontSize:16, color:"#A8D5CF", marginBottom:36, lineHeight:1.7 }}>
            Post your first role in under 5 minutes.<br />
            No agency fees. No CV flood. No bias.
          </p>
          <a href="/signup" className="btn" style={{ fontSize:16, padding:"14px 36px", background:"#fff", color:"var(--teal-dark)", fontWeight:700, borderRadius:8 }}>
            Post your first role
          </a>
          <p style={{ marginTop:16, fontSize:13, color:"rgba(168,213,207,0.6)" }}>Free to start. No credit card required.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding:"28px 40px", background:"var(--dark)", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
        <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:14, color:"#fff" }}>
          Cut<span style={{ color:"var(--teal)" }}>The</span>Crapp
        </span>
        <div style={{ display:"flex", gap:24, flexWrap:"wrap" }}>
          <a href="/privacy" className="footer-link">Privacy Policy</a>
          <a href="mailto:poojanambiarkp@gmail.com" className="footer-link">Contact</a>
        </div>
        <span style={{ fontSize:12, color:"var(--muted)" }}>2026 CutTheCrapp</span>
      </footer>
    </main>
  );
}
