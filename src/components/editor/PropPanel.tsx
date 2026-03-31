import React from "react";
import { useStore } from "../../store/useStore";
import { registryMap } from "../widgets/registry";

// 修复点：将 inputStyle 移到组件外部最上方，避免 ReferenceError
const inputStyle: React.CSSProperties = {
    width: "100%", padding: "7px 10px", background: "#1a1b23",
    border: "1px solid #2a2b38", borderRadius: 6, color: "#e8e9f0",
    fontSize: 12.5, outline: "none", fontFamily: "inherit"
};

export default function PropPanel() {
    const { schema, selectedId, updateNodeProps, deleteNode } = useStore();
    const node = schema.find((n) => n.id === selectedId);

    if (!node) {
        return (
            <div style={{ width: 300, background: "#13141a", borderLeft: "1px solid #2a2b38", display: "flex", alignItems: "center", justifyContent: "center", color: "#5c5f74", fontSize: 13 }}>
                选中组件开始编辑属性
            </div>
        );
    }

    const def = registryMap[node.type];

    return (
        <div style={{ width: 300, background: "#13141a", borderLeft: "1px solid #2a2b38", padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div style={{ fontWeight: 600 }}>{def?.label || node.type} 属性</div>
                <button
                    onClick={() => deleteNode(node.id)}
                    style={{ background: "none", border: "1px solid #f55f5f44", color: "#f55f5f", borderRadius: 4, padding: "2px 8px", cursor: "pointer", fontSize: 11 }}
                >
                    删除
                </button>
            </div>

            {def?.propSchema.map((field) => (
                <div key={field.key} style={{ marginBottom: 12 }}>
                    <div style={{ fontSize: 11.5, color: "#9396a8", marginBottom: 4 }}>
                        {field.label}
                    </div>
                    {field.type === "color" ? (
                        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                            <div style={{
                                width: 28, height: 28, borderRadius: 6, background: node.props[field.key],
                                border: "1px solid #2a2b38", flexShrink: 0
                            }} />
                            <input
                                value={node.props[field.key] || ""}
                                onChange={(e) => updateNodeProps(node.id, { [field.key]: e.target.value })}
                                style={inputStyle}
                            />
                        </div>
                    ) : (
                        <input
                            type={field.type === "number" ? "number" : "text"}
                            value={node.props[field.key] ?? ""}
                            onChange={(e) =>
                                updateNodeProps(node.id, {
                                    [field.key]: field.type === "number" ? Number(e.target.value) : e.target.value,
                                })
                            }
                            style={inputStyle}
                        />
                    )}
                </div>
            ))}

            <div style={{ marginTop: 20 }}>
                <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", color: "#5c5f74", marginBottom: 8 }}>
                    Node Schema
                </div>
                <pre style={{
                    background: "#1a1b23", border: "1px solid #2a2b38", borderRadius: 6,
                    padding: 8, fontSize: 10, color: "#9396a8", fontFamily: "monospace",
                    overflow: "auto", maxHeight: 150, lineHeight: 1.5
                }}>
                    {JSON.stringify(node, null, 2)}
                </pre>
            </div>
        </div>
    );
}