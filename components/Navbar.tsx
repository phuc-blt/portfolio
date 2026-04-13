"use client";
import { useState, useEffect } from "react";

const links = ["Home","About","Experience","Projects","Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const nav: React.CSSProperties = {
    position:"fixed", top:0, left:0, right:0, zIndex:100,
    padding: scrolled ? "12px 0" : "20px 0",
    background: scrolled ? "rgba(6,13,31,.9)" : "transparent",
    backdropFilter: scrolled ? "blur(16px)" : "none",
    borderBottom: scrolled ? "1px solid rgba(59,130,246,.12)" : "none",
    transition: "all .4s",
  };

  return (
    <>
      <header style={nav}>
        <div className="wrap" style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          {/* Logo */}
          <a href="#home" style={{textDecoration:"none",fontFamily:"Times New Roman, serif",fontWeight:700,fontSize:18,color:"var(--blue)"}}>
            Nguyễn Trọng Phúc
          </a>

          {/* Desktop Nav */}
          <ul id="desk-nav" style={{display:"flex",gap:36,listStyle:"none"}}>
            {links.map(l => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`}
                  style={{color:"var(--muted)",textDecoration:"none",fontSize:15,fontWeight:600,transition:"color .2s",fontFamily:"Times New Roman, serif"}}
                  onMouseEnter={e=>(e.currentTarget.style.color="var(--text)")}
                  onMouseLeave={e=>(e.currentTarget.style.color="var(--muted)")}
                >{l}</a>
              </li>
            ))}
          </ul>

          {/* GitHub icon */}
          <a href="https://github.com/phuc-blt/" target="_blank" rel="noreferrer" id="desk-gh"
            style={{color:"var(--muted)",transition:"color .2s"}}
            onMouseEnter={e=>(e.currentTarget.style.color="var(--text)")}
            onMouseLeave={e=>(e.currentTarget.style.color="var(--muted)")}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
          </a>

          {/* Mobile hamburger */}
          <button id="mob-btn" onClick={()=>setOpen(!open)}
            style={{background:"none",border:"none",color:"var(--text)",cursor:"pointer",padding:4,display:"none"}}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                    : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div style={{background:"var(--bg)",borderTop:"1px solid var(--border)",padding:"8px 28px 16px"}}>
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} onClick={()=>setOpen(false)}
                style={{display:"block",padding:"12px 0",fontSize:16,fontWeight:600,color:"var(--muted)",textDecoration:"none",borderBottom:"1px solid rgba(59,130,246,.06)",fontFamily:"Times New Roman, serif"}}>
                {l}
              </a>
            ))}
          </div>
        )}
      </header>

      <style>{`
        @media(max-width:768px){
          #desk-nav{display:none!important}
          #desk-gh{display:none!important}
          #mob-btn{display:block!important}
        }
      `}</style>
    </>
  );
}
