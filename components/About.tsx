"use client";

const skills: Record<string,string[]> = {
  "LLM & AI":       ["OpenAI GPT-4","Claude API","Llama 3","Gemini","Mistral","Ollama"],
  "RAG & Search":   ["LangChain","LlamaIndex","ChromaDB","Pinecone","FAISS","Weaviate"],
  "Multi-Agent":    ["AutoGen","CrewAI","LangGraph","Semantic Kernel","AgentOps"],
  "Infrastructure": ["Python","FastAPI","Docker","PostgreSQL","Redis","AWS","Cloudflared"],
};

export default function About() {
  return (
    <section id="about" style={{padding:"100px 0",position:"relative"}}>
      <div style={{position:"absolute",inset:0,pointerEvents:"none",
        background:"radial-gradient(ellipse 50% 70% at 0% 50%, rgba(59,130,246,.04) 0%, transparent 60%)"}}/>

      <div className="wrap">
        <div className="section-line">
          <span className="mono" style={{color:"var(--blue)",fontSize:14,fontFamily:"Times New Roman, serif"}}>02.</span>
          <h2 style={{color:"var(--text)",fontFamily:"Times New Roman, serif",fontWeight:700,fontSize:28}}>About Me</h2>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:56,alignItems:"start"}} id="about-grid">
          {/* Bio */}
          <div>
          <p style={{fontSize:16,lineHeight:1.85,color:"var(--muted)",marginBottom:20,fontFamily:"Inter, sans-serif"}}>
            I am an <strong style={{color:"var(--text)"}}>AI Engineer</strong> passionate about building AI systems that create real-world impact. My focus is on leveraging Large Language Models to solve complex business problems.
          </p>

          <p style={{fontSize:16,lineHeight:1.85,color:"var(--muted)",marginBottom:28,fontFamily:"Inter, sans-serif"}}>
            With experience in building <span style={{color:"#93c5fd"}}>RAG pipelines</span>, deploying <span style={{color:"#67e8f9"}}>multi-agent workflows</span>, and optimizing <span style={{color:"#93c5fd"}}>LLM inference</span>, I aim to develop AI products that are both intelligent, reliable, and scalable.
          </p>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {[
                "Built internal RAG using LangChain/OpenRouter",
                "Reduced query latency by 30% with ChromaDB",
                "Delivered Multi-Agent HRM for SaaS recruitment",
                "Developed Vision-Language Models for text-video retrieval",
              ].map((item,i)=>(
                <div key={i} style={{display:"flex",alignItems:"flex-start",gap:12}}>
                  <span style={{color:"var(--blue)",flexShrink:0,marginTop:1}}>▹</span>
                  <span style={{fontSize:15,color:"var(--muted)",fontFamily:"Times New Roman, serif"}}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills grid */}
          <div style={{display:"flex",flexDirection:"column",gap:14}}>
            {Object.entries(skills).map(([cat,items])=>(
              <div key={cat} className="card" style={{padding:"16px 20px"}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                  <span style={{width:5,height:5,borderRadius:"50%",background:"var(--blue)",display:"inline-block"}}/>
                  <span className="mono" style={{fontSize:12,color:"#60a5fa",textTransform:"uppercase",letterSpacing:".08em",fontWeight:700,fontFamily:"Times New Roman, serif"}}>{cat}</span>
                </div>
                <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                  {items.map(s=><span key={s} className="tag">{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`@media(max-width:900px){#about-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}
