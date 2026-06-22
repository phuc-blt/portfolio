"use client";

const exps = [
  {
    period:"AUG 2021 — MAY 2026",
    company:"Cluega",
    role:"AI Engineer",
    side:"left",
    color:"#10b981",
    bullets:[
      "Built an AI-powered Customer Data Platform (CDP) integrating conversational AI with cross-channel advertising workflows across TikTok, Facebook",
      "Developed LLM agent systems with intent detection, Retrieval-Augmented Generation (RAG), Qdrant vector search, and dynamic tool execution via Model Context Protocol (MCP)",
      "Developed a FastAPI-based AI service supporting OpenRouter models with intelligent routing, SSE streaming, and prompt security controls",
      "Designed end-to-end AI application workflows spanning Next.js, Python, MCP services, and persistent session management for real-time conversational experiences",
    ],
  },
  {
    period:"MAR 2025 — DEC 2025",
    company:"Reputyze Asia",
    role:"AI Engineer",
    side:"right",
    color:"#3b82f6",
    bullets:[
      "Built internal RAG using LangChain/OpenRouter",
      "Reduced query latency by 30% with ChromaDB",
      "Delivered Multi-Agent HRM for SaaS recruitment",
    ],
  },
  {
    period:"MAR 2023 — FEB 2025",
    company:"SIU AI LAB",
    role:"AI Engineer",
    side:"left",
    color:"#06b6d4",
    bullets:[
      "Researched LLMs, fine-tuned with LoRA/RLHF",
      "Developed Vision-Language Models for text-video retrieval",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" style={{padding:"100px 0",position:"relative"}}>
      <div style={{position:"absolute",right:0,top:0,width:"50%",height:"100%",pointerEvents:"none",
        background:"radial-gradient(ellipse 50% 60% at 100% 50%, rgba(6,182,212,.03) 0%, transparent 60%)"}}/>

      <div className="wrap">
        {/* Header */}
        <div style={{textAlign:"center",marginBottom:72}}>
          <div className="section-line" style={{justifyContent:"center",marginBottom:16}}>
            <span className="mono" style={{color:"var(--blue)",fontSize:14,fontFamily:"Times New Roman, serif"}}>03.</span>
            <h2 style={{color:"var(--text)",fontFamily:"Times New Roman, serif",fontWeight:700,fontSize:28}}>Professional Experience</h2>
          </div>
          <p style={{color:"var(--muted)",fontSize:16,maxWidth:480,margin:"0 auto",fontFamily:"Times New Roman, serif"}}>
            Building scalable AI architectures and researching cutting-edge deep learning models.
          </p>
        </div>

        {/* Timeline */}
        <div style={{position:"relative",maxWidth:780,margin:"0 auto"}}>
          {/* Center line */}
          <div style={{
            position:"absolute",left:"50%",top:0,bottom:0,
            width:1,background:"linear-gradient(to bottom, var(--blue), rgba(6,182,212,.3), transparent)",
            transform:"translateX(-50%)",
          }}/>

          {exps.map((e,i)=>(
            <div key={i} style={{
              display:"flex",
              justifyContent: e.side==="left" ? "flex-start" : "flex-end",
              marginBottom:48,
              position:"relative",
            }}>
              {/* Dot on timeline */}
              <div style={{
                position:"absolute",left:"50%",top:20,
                width:12,height:12,borderRadius:"50%",
                background:"var(--bg)",border:`2px solid ${e.color}`,
                transform:"translateX(-50%)",zIndex:2,
                boxShadow:`0 0 12px ${e.color}60`,
              }}/>

              {/* Card */}
              <div className="card" style={{
                width:"44%",padding:"22px 24px",
                borderLeft: e.side==="left" ? `2px solid ${e.color}` : "1px solid var(--border)",
                borderRight: e.side==="right" ? `2px solid ${e.color}` : "1px solid var(--border)",
              }}>
                {/* Period + company */}
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10,flexWrap:"wrap",gap:8}}>
                  <span className="mono" style={{fontSize:12,color:e.color,fontWeight:700,fontFamily:"Times New Roman, serif"}}>{e.period}</span>
                  <span style={{
                    fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:4,
                    background:"rgba(255,255,255,.06)",color:"var(--text)",letterSpacing:".05em",
                  }}>{e.company}</span>
                </div>
                <h3 style={{fontFamily:"Times New Roman, serif",fontWeight:700,fontSize:22,color:"var(--text)",marginBottom:14}}>{e.role}</h3>
                <ul style={{listStyle:"none",display:"flex",flexDirection:"column",gap:8}}>
                  {e.bullets.map((b,j)=>(
                    <li key={j} style={{display:"flex",gap:10,alignItems:"flex-start"}}>
                      <span style={{color:e.color,marginTop:2,flexShrink:0,fontSize:10}}>◆</span>
                      <span style={{fontSize:14,color:"var(--muted)",lineHeight:1.6,fontFamily:"Times New Roman, serif"}}>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media(max-width:700px){
          .exp-card{ width:90%!important; margin-left:auto!important; }
        }
      `}</style>
    </section>
  );
}
