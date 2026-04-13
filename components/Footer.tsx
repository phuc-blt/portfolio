"use client";
export default function Footer() {
  return (
    <footer style={{borderTop:"1px solid var(--border)",padding:"28px 0"}}>
      <div className="wrap" style={{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:16}}>
        <div>
          <div style={{fontFamily:"Times New Roman, serif",fontWeight:700,fontSize:16,marginBottom:4}}>Nguyễn Trọng Phúc</div>
          <div style={{fontSize:13,color:"var(--muted)",maxWidth:380,fontFamily:"Times New Roman, serif"}}>
            AI Engineer specializing in Large Language Models, RAG pipelines, and Multi-Agent Systems.
          </div>
        </div>
        <div style={{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"}}>
          {["Home","About","Experience","Projects","Contact"].map(l=>(
            <a key={l} href={`#${l.toLowerCase()}`}
              style={{fontSize:14,color:"var(--muted)",textDecoration:"none",padding:"4px 10px",borderRadius:4,transition:"color .2s",fontFamily:"Times New Roman, serif"}}
              onMouseEnter={e=>(e.currentTarget.style.color="var(--text)")}
              onMouseLeave={e=>(e.currentTarget.style.color="var(--muted)")}>
              {l}
            </a>
          ))}
        </div>
      </div>
      <div className="wrap" style={{marginTop:16,paddingTop:16,borderTop:"1px solid rgba(59,130,246,.06)",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
        <span style={{fontSize:13,color:"var(--muted)",fontFamily:"Times New Roman, serif"}}>© 2026 Nguyễn Trọng Phúc. All rights reserved.</span>
        <a href="#home" style={{fontSize:13,color:"var(--muted)",textDecoration:"none",fontFamily:"Times New Roman, serif",transition:"color .2s"}}
          onMouseEnter={e=>(e.currentTarget.style.color="var(--blue)")}
          onMouseLeave={e=>(e.currentTarget.style.color="var(--muted)")}>Back to Top ↑</a>
      </div>
    </footer>
  );
}
