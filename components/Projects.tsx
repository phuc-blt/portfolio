"use client";

const projects = [
  {
    title: "AI Stock Analyzer",
    desc: "AI-powered Vietnamese stock analysis platform using 6-agent multi-agent architecture to deliver real-time Buy/Hold/Sell investment recommendations with technical analysis and market sentiment evaluation.",
    tags: ["Multi-Agent","FastAPI","Next.js","LLM","Financial Analysis"],
    color: "#10b981",
    isInternal: false,
    badge: "AI Finance",
    img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=500&q=80",
    githubLink: "https://github.com/phuc-blt/Stock_Analyzer/",
    youtubeLink: "https://youtu.be/rZVz10161E4",
  },
  {
    title: "Multi-Agent HRM for SaaS",
    desc: "An advanced human resource management system powered by multi-agent architecture for scalable SaaS environments.",
    tags: ["Python","FastAPI","LangChain","WebSockets"],
    color: "#3b82f6",
    isInternal: false,
    badge: "Demo Coming Soon",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&q=80",
    githubLink: "https://github.com/phuc-blt/hiring_cv",
  },
  {
    title: "SIU Admissions Chatbot",
    desc: "An intelligent admissions assistant utilizing quantized LLMs and local RAG, deployed efficiently on Jetson Nano edge devices.",
    tags: ["Quantized LLMs","Local RAG","Jetson Nano"],
    color: "#06b6d4",
    isInternal: false,
    badge: null,
    img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500&q=80",
    githubLink: "https://github.com/phuc-blt/Admissions-Chatbot",
    youtubeLink: "https://youtu.be/-1VXuzbYVMs",
  },
  {
    title: "Text-Video Retrieval System",
    desc: "A high-performance retrieval system mapping textual queries to video content using advanced multimodal learning techniques.",
    tags: ["PyTorch","FAISS","BLIP"],
    color: "#a855f7",
    isInternal: false,
    badge: "First Author AI Challenge 2025",
    img: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=500&q=80",
    githubLink: "https://github.com/phuc-blt/AIC2025",
    
  },
  {
    title: "DiffQRCoder",
    desc: "DiffQRCoder is an AI-based system that generates artistic QR codes by blending QR patterns with AI-generated images while preserving scanability, allowing functional QR codes that also look visually creative and aesthetic.",
    tags: ["Diffusion Models","Computer Vision","QR Code","Image Processing"],
    color: "#ef4444",
    isInternal: false,
    badge: null,
    img: "https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?w=500&q=80",
    githubLink: "https://github.com/phuc-blt/DiffQRCoder",
    youtubeLink: "https://youtu.be/oKmrrNkZmX8",
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{padding:"100px 0",position:"relative"}}>
      <div style={{position:"absolute",inset:0,pointerEvents:"none",
        background:"radial-gradient(ellipse 60% 50% at 50% 50%, rgba(59,130,246,.03) 0%, transparent 60%)"}}/>

      <div className="wrap">
        {/* Header */}
        <div style={{textAlign:"center",marginBottom:20}}>
          <div style={{width:36,height:2,background:"linear-gradient(90deg,#3b82f6,#06b6d4)",margin:"0 auto 20px",borderRadius:2}}/>
          <h2 style={{fontFamily:"Times New Roman, serif",fontWeight:700,fontSize:"clamp(2rem,4.5vw,3rem)",marginBottom:14}}>Featured Projects</h2>
          <p style={{color:"var(--muted)",fontSize:16,maxWidth:480,margin:"0 auto 56px",fontFamily:"Times New Roman, serif"}}>
            A selection of my recent work in multi-agent systems, RAG workflows, and multimodal learning.
          </p>
        </div>

        {/* Cards grid */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24}} id="proj-grid">
          {projects.map(p=>(
            <div key={p.title} className="card" style={{display:"flex",flexDirection:"column",overflow:"hidden",padding:0}}>
              {/* Image */}
              <div style={{position:"relative",height:180,overflow:"hidden",background:"var(--surface2)",display:"flex",justifyContent:"center",alignItems:"center",padding:"20px"}}>
                <div style={{width:"120px",height:"120px",borderRadius:"50%",overflow:"hidden",border:"3px solid rgba(59,130,246,.2)",transition:"transform .4s"}}>
                  <img src={p.img} alt={p.title}
                    style={{width:"100%",height:"100%",objectFit:"contain"}}
                    onError={e=>{
                      (e.currentTarget as HTMLImageElement).style.display="none";
                    }}
                  />
                </div>
                {p.badge && (
                  <div style={{
                    position:"absolute",top:10,right:10,
                    background:"linear-gradient(135deg,#f59e0b,#ef4444)",
                    color:"#fff",fontSize:10,fontWeight:700,
                    padding:"4px 10px",borderRadius:4,fontFamily:"Times New Roman, serif",
                    whiteSpace:"nowrap",
                  }}>{p.badge}</div>
                )}
                {/* color top border */}
                <div style={{position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${p.color},transparent)`}}/>
              </div>

              {/* Content */}
              <div style={{padding:"20px 22px",display:"flex",flexDirection:"column",flex:1}}>
                <h3 style={{fontFamily:"Times New Roman, serif",fontWeight:700,fontSize:18,color:"var(--text)",marginBottom:10}}>{p.title}</h3>
                <p style={{fontSize:14,color:"var(--muted)",lineHeight:1.7,marginBottom:16,flex:1,fontFamily:"Times New Roman, serif"}}>{p.desc}</p>
                <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:18}}>
                  {p.tags.map(t=>(
                    <span key={t} style={{
                      fontSize:11,padding:"3px 9px",borderRadius:4,
                      background:"rgba(59,130,246,.07)",border:"1px solid rgba(59,130,246,.2)",
                      color:"#93c5fd",fontFamily:"Times New Roman, serif",
                    }}>+ {t}</span>
                  ))}
                </div>
                {/* Footer */}
                <div style={{borderTop:"1px solid var(--border)",paddingTop:14,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  {p.isInternal
                    ? <span style={{fontSize:13,color:"var(--muted)",fontFamily:"Times New Roman, serif"}}>Internal Project</span>
                    : <div style={{display:"flex",gap:12}}>
                        <a href={p.githubLink || "https://github.com"} target="_blank" rel="noreferrer"
                            style={{display:"flex",alignItems:"center",gap:6,fontSize:13,color:"var(--muted)",textDecoration:"none",fontFamily:"Times New Roman, serif",transition:"color .2s"}}
                            onMouseEnter={e=>(e.currentTarget.style.color=p.color)}
                            onMouseLeave={e=>(e.currentTarget.style.color="var(--muted)")}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                            View Source
                          </a>
                        {p.youtubeLink && (
                          <a href={p.youtubeLink} target="_blank" rel="noreferrer"
                              style={{display:"flex",alignItems:"center",gap:6,fontSize:13,color:"var(--muted)",textDecoration:"none",fontFamily:"Times New Roman, serif",transition:"color .2s"}}
                              onMouseEnter={e=>(e.currentTarget.style.color="#ff0000")}
                              onMouseLeave={e=>(e.currentTarget.style.color="var(--muted)")}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                            </svg>
                            Watch Demo
                          </a>
                        )}
                      </div>
                  }
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media(max-width:900px){#proj-grid{grid-template-columns:repeat(2,1fr)!important}}
        @media(max-width:580px){#proj-grid{grid-template-columns:1fr!important}}
      `}</style>
    </section>
  );
}
