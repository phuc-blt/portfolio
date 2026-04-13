"use client";

export default function Contact() {
  return (
    <section id="contact" style={{padding:"100px 0 80px",position:"relative"}} className="grid-bg">
      <div style={{position:"absolute",inset:0,pointerEvents:"none",
        background:"radial-gradient(ellipse 60% 60% at 50% 100%, rgba(59,130,246,.07) 0%, transparent 70%)"}}/>

      <div className="wrap" style={{textAlign:"center",position:"relative"}}>
        <div style={{fontFamily:"Times New Roman, serif",fontSize:18,color:"var(--blue)",marginBottom:12,letterSpacing:".08em"}}>
          05. WHAT&apos;S NEXT?
        </div>

        <h2 style={{fontFamily:"Times New Roman, serif",fontWeight:700,fontSize:"clamp(2.8rem,6vw,4.8rem)",lineHeight:1.15,marginBottom:20}}>
          Let&apos;s Build the Future<br/>of AI
        </h2>

        <p style={{color:"var(--muted)",fontSize:20,maxWidth:500,margin:"0 auto 36px",lineHeight:1.7,fontFamily:"Times New Roman, serif"}}>
          Currently open to new opportunities, collaborations, and discussions around LLMs and AI architectures.
        </p>

        {/* Contact pills */}
        <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:12,marginBottom:32}}>
          <a href="mailto:nguyenphuc20041113@gmail.com"
            style={{display:"inline-flex",alignItems:"center",gap:8,padding:"10px 20px",
              borderRadius:99,background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.12)",
              color:"var(--text)",textDecoration:"none",fontSize:14,fontFamily:"Times New Roman, serif",transition:"all .25s"}}
            onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.borderColor="var(--blue)";(e.currentTarget as HTMLElement).style.background="rgba(59,130,246,.08)"}}
            onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.borderColor="rgba(255,255,255,.12)";(e.currentTarget as HTMLElement).style.background="rgba(255,255,255,.05)"}}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            nguyenphuc20041113@gmail.com
          </a>
          <a href="tel:+84862351200"
            style={{display:"inline-flex",alignItems:"center",gap:8,padding:"10px 20px",
              borderRadius:99,background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.12)",
              color:"var(--text)",textDecoration:"none",fontSize:14,fontFamily:"Times New Roman, serif",transition:"all .25s"}}
            onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.borderColor="var(--cyan)";(e.currentTarget as HTMLElement).style.background="rgba(6,182,212,.08)"}}
            onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.borderColor="rgba(255,255,255,.12)";(e.currentTarget as HTMLElement).style.background="rgba(255,255,255,.05)"}}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.02 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
            +84 862 351 200
          </a>
        </div>

        {/* CTA button */}
        <a href="mailto:nguyenphuc20041113@gmail.com" style={{
          display:"inline-flex",alignItems:"center",gap:8,
          padding:"13px 40px",borderRadius:99,
          background:"linear-gradient(135deg,#3b82f6,#06b6d4)",
          color:"#fff",fontWeight:700,fontSize:16,
          fontFamily:"Times New Roman, serif",textDecoration:"none",
          transition:"transform .25s,box-shadow .25s",marginBottom:56,
        }}
          onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.transform="translateY(-2px)";(e.currentTarget as HTMLElement).style.boxShadow="0 10px 30px rgba(59,130,246,.4)"}}
          onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.transform="translateY(0)";(e.currentTarget as HTMLElement).style.boxShadow="none"}}>
          Send an Email
        </a>

        {/* Social links */}
        <div style={{display:"flex",justifyContent:"center",gap:24}}>
          {[
            {label:"GitHub",href:"https://github.com",icon:<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>,fill:true},
            {label:"Resume",href:"/resume.pdf",icon:<><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></>,fill:false},
          ].map(s=>(
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
              style={{display:"flex",alignItems:"center",gap:6,fontSize:14,fontFamily:"Times New Roman, serif",
                color:"var(--muted)",textDecoration:"none",transition:"color .2s"}}
              onMouseEnter={e=>(e.currentTarget.style.color="var(--text)")}
              onMouseLeave={e=>(e.currentTarget.style.color="var(--muted)")}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill={s.fill?"currentColor":"none"} stroke={s.fill?"none":"currentColor"} strokeWidth="2">{s.icon}</svg>
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
