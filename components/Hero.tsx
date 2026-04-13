"use client";
import { useEffect, useState } from "react";
const roles = ["AI Engineer","LLM Specialist","RAG Architect","Multi-Agent Builder"];

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const [txt, setTxt] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const cur = roles[idx];
    if (typing) {
      if (txt.length < cur.length) {
        const t = setTimeout(() => setTxt(cur.slice(0, txt.length+1)), 75);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 2000);
        return () => clearTimeout(t);
      }
    } else {
      if (txt.length > 0) {
        const t = setTimeout(() => setTxt(txt.slice(0,-1)), 35);
        return () => clearTimeout(t);
      } else {
        setIdx(i => (i+1) % roles.length);
        setTyping(true);
      }
    }
  }, [txt, typing, idx]);

  return (
    <section id="home" className="grid-bg" style={{
      minHeight:"100vh", display:"flex", alignItems:"center",
      paddingTop:80, position:"relative", overflow:"hidden",
    }}>
      {/* BG glows */}
      <div style={{position:"absolute",inset:0,pointerEvents:"none",
        background:"radial-gradient(ellipse 80% 60% at 60% 50%, rgba(59,130,246,.06) 0%, transparent 70%)"}}/>
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:1,
        background:"linear-gradient(90deg,transparent,rgba(59,130,246,.2),transparent)"}}/>

      <div className="wrap" style={{width:"100%"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:60,flexWrap:"wrap"}}>

          {/* TEXT */}
          <div style={{flex:1,minWidth:280}}>
            {/* Available badge */}
            <div className="fade-up" style={{
              display:"inline-flex",alignItems:"center",gap:8,
              padding:"6px 14px",borderRadius:99,marginBottom:36,
              background:"rgba(59,130,246,.08)",border:"1px solid rgba(59,130,246,.2)",
              fontSize:12,color:"#60a5fa",fontFamily:"Space Mono,monospace",
            }}>
              <span className="pulse" style={{width:7,height:7,borderRadius:"50%",background:"#22c55e",display:"inline-block"}}/>
              Available for opportunities
            </div>

            <h1 className="fade-up-1" style={{
              fontWeight: 700,
              fontSize: "clamp(2.4rem,5.5vw,4.2rem)",
              lineHeight: 1.1,
              letterSpacing: "-.02em",
              marginBottom: 12,
              fontFamily: "Times New Roman, serif",
            }}>
              <span style={{
                color: "#3b82f6",
                fontFamily: "Times New Roman, serif",
                fontWeight: 700,
              }}>
                Nguyễn Trọng Phúc
              </span>
            </h1>

            {/* Typewriter */}
            <div className="fade-up-2 mono" style={{
              fontSize:17,marginBottom:20,height:30,
              color:"#93c5fd",display:"flex",alignItems:"center",gap:2,
            }}>
              <span style={{color:"var(--muted)"}}>~/</span>{txt}<span className="blink">▋</span>
            </div>

            {/* Bio */}
            <p className="fade-up-2" style={{
              fontSize:20,lineHeight:1.8,maxWidth:520,
              color:"var(--muted)",marginBottom:36,
              wordWrap:"break-word",
            }}>
              AI Engineer specializing in{" "}
              <span style={{color:"var(--text)"}}>Large Language Models</span>,{" "}
              <span style={{color:"var(--text)"}}>RAG pipelines</span>, and{" "}
              <span style={{color:"var(--text)"}}>Multi-Agent Systems</span>.{" "}
              Transforming complex data into intelligent, scalable solutions.
            </p>

            {/* Buttons */}
            <div className="fade-up-3" style={{display:"flex",gap:12,flexWrap:"wrap"}}>
              <a href="/CV.pdf" download className="btn-primary">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                Download Resume
              </a>
              <a href="https://github.com/phuc-blt" target="_blank" rel="noreferrer" className="btn-outline">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                Visit GitHub
              </a>
            </div>

            {/* Stats */}
            <div className="fade-up-4" style={{display:"flex",gap:40,marginTop:48,paddingTop:32,borderTop:"1px solid var(--border)"}}>
              {[["2.5+","Years Exp"],["5+","Projects"],["5+","LLM Stacks"]].map(([n,l])=>(
                <div key={l}>
                  <div className="grad" style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:26}}>{n}</div>
                  <div style={{fontSize:11,color:"var(--muted)",marginTop:3,fontFamily:"Space Mono,monospace"}}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* PHOTO */}
          <div className="fade-up-1 float" style={{flexShrink:0,position:"relative"}}>
            {/* Decorative corner frame */}
            <div style={{
              position:"relative",width:300,height:360,
              background:"var(--surface)",borderRadius:4,overflow:"hidden",
              border:"1px solid rgba(59,130,246,.25)",
              boxShadow:"0 0 40px rgba(59,130,246,.15), 0 20px 60px rgba(0,0,0,.5)",
            }}>
              {/* Corner accents */}
              <div style={{position:"absolute",top:0,left:0,width:24,height:24,borderTop:"2px solid var(--cyan)",borderLeft:"2px solid var(--cyan)",zIndex:2}}/>
              <div style={{position:"absolute",bottom:0,right:0,width:24,height:24,borderBottom:"2px solid var(--blue)",borderRight:"2px solid var(--blue)",zIndex:2}}/>
              {/* Photo placeholder — replace src with your real photo */}
              <img
                src="avatar.png"
                alt="Nguyễn Trọng Phúc"
                style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top"}}
                onError={e => {
                  const el = e.currentTarget as HTMLImageElement;
                  el.style.display = "none";
                  const parent = el.parentElement!;
                  parent.style.display = "flex";
                  parent.style.alignItems = "center";
                  parent.style.justifyContent = "center";
                  parent.style.background = "linear-gradient(135deg,#0b1528,#0f1c35)";
                  const d = document.createElement("div");
                  d.style.textAlign = "center";
                  d.innerHTML = `<div style="font-family:Syne,sans-serif;font-weight:800;font-size:52px;background:linear-gradient(135deg,#3b82f6,#06b6d4);-webkit-background-clip:text;-webkit-text-fill-color:transparent">NTP</div><div style="font-family:Space Mono,monospace;font-size:11px;color:#7a90b8;margin-top:8px">Add avatar.jpg<br/>to /public</div>`;
                  parent.appendChild(d);
                }}
              />
            </div>

            {/* Floating badge */}
            <div style={{
              position:"absolute",bottom:-12,left:-20,
              padding:"8px 14px",borderRadius:8,
              background:"var(--surface2)",border:"1px solid rgba(6,182,212,.3)",
              boxShadow:"0 4px 20px rgba(0,0,0,.4)",
              fontSize:12,fontFamily:"Space Mono,monospace",whiteSpace:"nowrap",
            }}>
              <span style={{color:"#22c55e"}}>●</span>{" "}
              <span style={{color:"var(--text)"}}>Open to work</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){
          #hero-inner{ flex-direction:column-reverse!important; align-items:center!important; }
        }
      `}</style>
    </section>
  );
}
