import { Level } from "../views/home/utils/types/graph";

export const LEVEL_STYLE: Record<Level, { r: number; color: string }> = {
  0: { r: 12, color: "#1c7ed6" },
  1: { r: 8, color: "#4dabf7" },
  2: { r: 4, color: "#adb5bd" },
};




const DOMAIN_MAP = {
  Frontend: [
    "HTML", "CSS", "JavaScript", "Browser",
    "React", "State", "Performance", "Testing"
  ],
  Backend: [
    "Runtime", "API", "Auth", "Cache",
    "Jobs", "Logging", "Testing"
  ],
  Database: [
    "Modeling", "SQL", "NoSQL", "Index",
    "Transaction", "Scaling"
  ],
  Network: [
    "HTTP", "TCP", "DNS", "CORS",
    "CDN", "WebSocket"
  ],
  System: [
    "Linux", "Process", "Memory",
    "IO", "Monitoring"
  ],
  DevOps: [
    "CI/CD", "Docker", "Kubernetes",
    "Cloud", "Deploy"
  ],
  Security: [
    "OWASP", "XSS", "CSRF",
    "Encryption", "AuthSecurity"
  ],
  Distributed: [
    "CAP", "Replication", "Partition",
    "Queue", "Event"
  ],
  Architecture: [
    "Monolith", "Microservices",
    "DDD", "Clean"
  ],
  Mobile: [
    "iOS", "Android", "ReactNative",
    "Flutter"
  ],
  DataEngineering: [
    "ETL", "Streaming", "Warehouse",
    "Analytics"
  ],
  AI: [
    "ML", "LLM", "Inference",
    "Prompt"
  ],
  Product: [
    "Requirement", "MVP",
    "Agile", "UX"
  ],
  CS: [
    "DSA", "Algorithm",
    "Concurrency", "OS"
  ],
  Productivity: [
    "Git", "Debug",
    "Docs", "Tools"
  ],
  Testing: [
    "Unit", "Integration",
    "E2E", "Performance"
  ]
};

export function generateGraphData() {
  const nodes: any[] = [];
  const links: any[] = [];

  // ROOT
  nodes.push({
    id: "Knowledge Map",
    label: "Knowledge Map",
    domain: "root",
    level: 0
  });

  Object.entries(DOMAIN_MAP).forEach(([domain, subs]) => {
    // Domain node
    nodes.push({
      id: domain,
      label: domain,
      domain,
      level: 0
    });

    links.push({
      source: "Knowledge Map",
      target: domain,
      type: "core"
    });

    subs.forEach(sub => {
      const subId = `${domain}:${sub}`;

      nodes.push({
        id: subId,
        label: sub,
        domain,
        level: 1
      });

      links.push({
        source: domain,
        target: subId,
        type: "detail"
      });

      // Generate topics (5–8 mỗi sub)
      const topicCount = 6;
      for (let i = 1; i <= topicCount; i++) {
        const topicId = `${subId}:Topic${i}`;

        nodes.push({
          id: topicId,
          label: `${sub} Topic ${i}`,
          domain,
          level: 2
        });

        links.push({
          source: subId,
          target: topicId,
          type: "detail"
        });
      }
    });
  });

  // Cross-domain links
  const crossPairs = [
    ["Frontend:JavaScript", "Backend:API"],
    ["Backend:API", "Network:HTTP"],
    ["Backend:Auth", "Security:AuthSecurity"],
    ["Database:SQL", "Backend:Runtime"],
    ["DevOps:Docker", "System:Linux"],
    ["Distributed:Queue", "Backend:Jobs"],
    ["Frontend:Performance", "Network:CDN"],
    ["AI:LLM", "Backend:API"],
  ];

  crossPairs.forEach(([a, b]) => {
    links.push({
      source: a,
      target: b,
      type: "cross"
    });
  });

  console.log("Nodes:", nodes.length); // ≈ 520
  console.log("Links:", links.length);

  return { nodes, links };
}
