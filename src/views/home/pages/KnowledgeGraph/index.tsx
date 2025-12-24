import { useEffect, useRef, useState } from "react";
import { generateGraphData } from "../../../../data";
import ForceGraph2D from "react-force-graph-2d";
import { GraphLink, GraphNode } from "../../utils/types/graph";

function applyCircularForce(
  node: any,
  center: any,
) {
  const dx = node.x - center.x;
  const dy = node.y - center.y;

  node.vx += -dy * 0.002;
  node.vy += dx * 0.002;
}

export default function KnowledgeGraph({graphData} : {graphData: any}) {
  // ** State
  const [searchPos, setSearchPos] = useState({
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  });

  // ** Hooks
  const fgRef = useRef<any>();
  const isDragging = useRef(false);

  // ** Function
  const onMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    setSearchPos({ x: e.clientX, y: e.clientY });
  };

  const onMouseUp = () => {
    isDragging.current = false;
  };

  // ** UseEffect
  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  useEffect(() => {
    if (!fgRef.current) return;

    fgRef.current.d3Force("circle", () => {
      generateGraphData().nodes.forEach((node: any) => {
        applyCircularForce(node, searchPos);
      });
    });
  }, [searchPos]);

  function drawNode(node: GraphNode, ctx: CanvasRenderingContext2D, scale: number) {
    const LEVEL_STYLE = {
      0: { r: 12, color: "#1c7ed6" },
      1: { r: 8, color: "#4dabf7" },
      2: { r: 4, color: "#adb5bd" },
    };
  
    const style = LEVEL_STYLE[node.level];
  
    ctx.beginPath();
    ctx.arc(node.x ?? 0, node.y ?? 0, style.r, 0, 2 * Math.PI);
    ctx.fillStyle = style.color;
    ctx.fill();
  
    // Label chỉ cho level 0–1
    if (node.level <= 1 && scale > 1.2) {
      ctx.font = `${12 / scale}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillStyle = "#000";
      ctx.fillText(node.label, node.x ?? 0, node.y ?? 0 + style.r + 2);
    }
  }
  

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        position: "relative",
        background: "#fff",
      }}
    >
      {/* GRAPH */}
      <ForceGraph2D
        graphData={graphData}
        cooldownTicks={120}
        d3VelocityDecay={0.4}
        nodeCanvasObject={drawNode}
        linkColor={(link:GraphLink) => (link.type === "sequence" ? "#ff6b6b" : "#999")}
        linkWidth={(link:GraphLink) => (link.type === "sequence" ? 2 : 1)}
      />
    </div>
  );
}
