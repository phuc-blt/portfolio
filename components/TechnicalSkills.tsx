"use client";

const skills = [
  {
    title: "Programming Languages",
    icon: "💻",
    color: "#6366f1",
    items: ["Python", "C++", "Java", "C#", "JavaScript", "TypeScript"],
  },
  {
    title: "Libraries / Frameworks",
    icon: "📚",
    color: "#22d3ee",
    items: [
      "PyTorch",
      "LangChain",
      "FastAPI",
      "Transformers",
      "MLflow",
      "Node.js",
      "Next.js",
    ],
  },
  {
    title: "AI Expertise",
    icon: "🧠",
    color: "#f472b6",
    items: [
      "LLMs",
      "Prompt Engineering",
      "Model Optimization",
      "Multi-Agent Systems",
      "Explainable AI",
      "Graph-RAG",
      "MLOps",
      "Computer Vision",
    ],
  },
  {
    title: "Tools",
    icon: "🛠️",
    color: "#10b981",
    items: [
      "Openclaw",
      "Git",
      "Docker",
      "N8N",
      "Jenkins",
      "Dify",
      "MLflow",
      "Airflow",
      "RESTful APIs",
      "AWS",
      "GCP",
    ],
  },
];

export default function TechnicalSkills() {
  return (
    <section
      id="skills"
      style={{
        padding: "100px 20px",
        background: "var(--bg)",
        position: "relative",
      }}
    >
      <div style={{position:"absolute",inset:0,pointerEvents:"none",
        background:"radial-gradient(ellipse 60% 40% at 100% 50%, rgba(6,182,212,.03) 0%, transparent 60%)"}}/>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              color: "#a5b4fc",
              marginBottom: 10,
              letterSpacing: "-0.02em",
              fontFamily: "Times New Roman, serif",
            }}
          >
            Technical Skills
          </h2>

          <p style={{ color: "#94a3b8", fontSize: 16, fontFamily: "Times New Roman, serif" }}>
            Skills and technologies I’ve gained experience in.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
          }}
        >
          {skills.map((s) => (
            <div
              key={s.title}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 16,
                padding: 20,
                backdropFilter: "blur(10px)",
                transition: "0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(-6px)";
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  s.color;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(0)";
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(255,255,255,0.08)";
              }}
            >
              {/* Title */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 16,
                  color: s.color,
                  fontWeight: 700,
                  fontSize: 18,
                  fontFamily: "Times New Roman, serif",
                }}
              >
                <span style={{ fontSize: 18 }}>{s.icon}</span>
                {s.title}
              </div>

              {/* Items */}
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {s.items.map((item) => (
                  <li
                    key={item}
                    style={{
                      padding: "6px 0",
                      color: "#cbd5e1",
                      fontSize: 14,
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontFamily: "Times New Roman, serif",
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: s.color,
                        display: "inline-block",
                      }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}