import React from "react";
import { useStore } from "../../store/useStore";
import { Renderer } from "../renderer/Renderer";

export default function Canvas() {
    const { schema, selectedId, selectNode } = useStore();

    return (
        <div style={{ flex: 1, background: "#0d0e12", padding: "40px 0", overflowY: "auto", display: "flex", justifyContent: "center" }} onClick={() => selectNode(null)}>
            <div style={{ width: 375, minHeight: 667, background: "#fff", borderRadius: 16, boxShadow: "0 20px 50px rgba(0,0,0,0.3)", overflow: "hidden", position: "relative" }}>
                <div style={{ height: 40, background: "#f2f2f7", display: "flex", alignItems: "center", padding: "0 16px", gap: 6 }}>
                    {["#ff5f57", "#ffbd2e", "#28c940"].map((c) => (
                        <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
                    ))}
                </div>
                <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
                    {schema.length === 0 && (
                        <div style={{ textAlign: "center", color: "#c0c0c8", padding: "60px 0", fontSize: 13 }}>
                            点击左侧组件添加到画布
                        </div>
                    )}
                    {schema.map((node) => (
                        <div
                            key={node.id}
                            onClick={(e) => { e.stopPropagation(); selectNode(node.id); }}
                            style={{
                                outline: selectedId === node.id ? "2px solid #5b6ef5" : "2px solid transparent",
                                outlineOffset: 2, borderRadius: 4, cursor: "pointer", transition: "outline 0.1s"
                            }}
                        >
                            <Renderer node={node} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}