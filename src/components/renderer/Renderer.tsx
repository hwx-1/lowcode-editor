import React, { useState, useEffect } from "react";
import type { NodeSchema } from "../../store/useStore";


export function Renderer({ node }: { node: NodeSchema }) {
    const p = node.props;

    switch (node.type) {

        // ── 基础 ──────────────────────────────
        case "text":
            return (
                <p style={{ fontSize: p.fontSize, color: p.color, fontWeight: p.fontWeight, textAlign: p.align, margin: 0, lineHeight: 1.6 }}>
                    {p.text}
                </p >
            );

        case "heading": {
            const level = p.level || 1;
            const sizes: Record<string, number> = { "1": 28, "2": 22, "3": 18, "4": 16 };
            const style = {
                fontSize: sizes[String(level)] || 28,
                color: p.color,
                textAlign: p.align as React.CSSProperties["textAlign"],
                fontWeight: 700,
                lineHeight: 1.3,
                margin: 0,
            };
            if (level === 1) return <h1 style={style}>{p.text}</h1>;
            if (level === 2) return <h2 style={style}>{p.text}</h2>;
            if (level === 3) return <h3 style={style}>{p.text}</h3>;
            return <h4 style={style}>{p.text}</h4>;
        }


        case "image":
            return < img src={p.src} alt={p.alt} style={{ width: p.width || "100%", borderRadius: p.radius, display: "block" }} />;

        case "divider":
            return <hr style={{ border: "none", borderTop: `1px solid ${p.color}`, margin: `${p.margin}px 0` }} />;

        case "spacer":
            return <div style={{ height: p.height }} />;

        // ── 表单 ──────────────────────────────
        case "button": {
            const padMap: Record<string, string> = { small: "7px 14px", medium: "10px 20px", large: "14px 28px" };
            return (
                <button style={{
                    background: p.bgColor, color: p.textColor, borderRadius: p.radius,
                    padding: padMap[p.size] || padMap.medium,
                    border: "none", fontWeight: 600, cursor: "pointer",
                    width: p.fullWidth ? "100%" : "auto",
                    fontSize: p.size === "large" ? 16 : 14,
                    fontFamily: "inherit",
                    transition: "opacity 0.15s",
                }}
                    onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
                    onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
                >
                    {p.text}
                </button>
            );
        }

        case "input":
            return (
                <div>
                    {p.label && <div style={{ fontSize: 12, color: "#6e6e73", marginBottom: 5 }}>{p.label}</div>}
                    <input type={p.type || "text"} placeholder={p.placeholder} style={{
                        width: "100%", padding: "10px 14px",
                        border: "1.5px solid #d2d2d7", borderRadius: 8,
                        fontSize: 14, outline: "none", fontFamily: "inherit",
                        transition: "border-color 0.15s",
                    }}
                        onFocus={e => (e.currentTarget.style.borderColor = "#5b6ef5")}
                        onBlur={e => (e.currentTarget.style.borderColor = "#d2d2d7")}
                    />
                </div>
            );

        case "switch": {
            const [on, setOn] = useState(p.defaultOn ?? true);
            return (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 0" }}>
                    <span style={{ fontSize: 14, color: "#1d1d1f" }}>{p.label}</span>
                    <div onClick={() => setOn(!on)} style={{
                        width: 44, height: 26, borderRadius: 13,
                        background: on ? (p.activeColor || "#5b6ef5") : "#e5e5ea",
                        position: "relative", cursor: "pointer",
                        transition: "background 0.2s",
                    }}>
                        <div style={{
                            position: "absolute", top: 3,
                            left: on ? 21 : 3, width: 20, height: 20,
                            borderRadius: "50%", background: "#fff",
                            boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
                            transition: "left 0.2s",
                        }} />
                    </div>
                </div>
            );
        }

        case "select":
            return (
                <div>
                    {p.label && <div style={{ fontSize: 12, color: "#6e6e73", marginBottom: 5 }}>{p.label}</div>}
                    <select style={{
                        width: "100%", padding: "10px 14px",
                        border: "1.5px solid #d2d2d7", borderRadius: 8,
                        fontSize: 14, outline: "none", fontFamily: "inherit",
                        appearance: "none", background: `#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24'%3E%3Cpath fill='%23999' d='M7 10l5 5 5-5z'/%3E%3C/svg%3E") no-repeat right 12px center`,
                    }}>
                        <option value="">{p.placeholder}</option>
                        {(p.options || "").split(",").map((opt: string) => (
                            <option key={opt} value={opt}>{opt}</option>
                        ))}
                    </select>
                </div>
            );

        case "radio": {
            const [val, setVal] = useState("");
            const opts = (p.options || "").split(",");
            return (
                <div>
                    {p.label && <div style={{ fontSize: 12, color: "#6e6e73", marginBottom: 8 }}>{p.label}</div>}
                    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                        {opts.map((opt: string) => (
                            <label key={opt} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 14 }}>
                                <div onClick={() => setVal(opt)} style={{
                                    width: 18, height: 18, borderRadius: "50%",
                                    border: `2px solid ${val === opt ? p.activeColor : "#d2d2d7"}`,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    transition: "border-color 0.15s",
                                }}>
                                    {val === opt && <div style={{ width: 8, height: 8, borderRadius: "50%", background: p.activeColor }} />}
                                </div>
                                {opt}
                            </label>
                        ))}
                    </div>
                </div>
            );
        }

        // ── 展示 ──────────────────────────────
        case "card":
            return (
                <div style={{
                    background: p.bgColor || "#fff",
                    border: "1px solid #e5e5ea", borderRadius: 12,
                    padding: 20, boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                }}>
                    <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 6, color: "#1d1d1f" }}>{p.title}</div>
                    <div style={{ fontSize: 13, color: "#6e6e73", lineHeight: 1.5 }}>{p.desc}</div>
                </div>
            );

        case "badge":
            return (
                <span style={{
                    display: "inline-flex", alignItems: "center",
                    padding: "3px 10px", borderRadius: 100,
                    background: p.bgColor, color: p.color,
                    fontSize: 12, fontWeight: 600,
                }}>
                    {p.text}
                </span>
            );

        case "progress": {
            const val = Math.min(100, Math.max(0, p.value || 0));
            return (
                <div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6e6e73", marginBottom: 6 }}>
                        <span>{p.label}</span><span>{val}%</span>
                    </div>
                    <div style={{ height: 8, background: "#e5e5ea", borderRadius: 100, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${val}%`, background: p.color, borderRadius: 100, transition: "width 0.6s ease" }} />
                    </div>
                </div>
            );
        }

        case "list":
            return (
                <div style={{ background: p.bgColor || "#fff", borderRadius: 12, border: "1px solid #e5e5ea", overflow: "hidden" }}>
                    {(p.items || "").split("\n").filter(Boolean).map((item: string, i: number, arr: string[]) => (
                        <div key={i} style={{
                            padding: "13px 16px", fontSize: 14, color: "#1d1d1f",
                            borderBottom: i < arr.length - 1 ? "1px solid #f0f0f5" : "none",
                            display: "flex", justifyContent: "space-between",
                        }}>
                            {item.includes("｜")
                                ? <><span>{item.split("｜")[0]}</span><span style={{ color: "#5b6ef5", fontWeight: 600 }}>{item.split("｜")[1]}</span></>
                                : <span>{item}</span>
                            }
                        </div>
                    ))}
                </div>
            );

        case "table": {
            const headers = (p.headers || "").split(",");
            const rows = (p.rows || "").split("\n").filter(Boolean).map((r: string) => r.split(","));
            return (
                <div style={{ overflowX: "auto", borderRadius: 10, border: "1px solid #e5e5ea" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                        <thead>
                            <tr style={{ background: "#f5f5f7" }}>
                                {headers.map((h: string) => (
                                    <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#6e6e73", fontWeight: 600, borderBottom: "1px solid #e5e5ea" }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row: string[], i: number) => (
                                <tr key={i} style={{ background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                                    {row.map((cell, j) => (
                                        <td key={j} style={{ padding: "10px 14px", color: "#1d1d1f", borderBottom: "1px solid #f0f0f5" }}>
                                            {cell === "在职" ? <span style={{ background: "#e8faf0", color: "#3dd68c", padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600 }}>{cell}</span>
                                                : cell === "离职" ? <span style={{ background: "#fff0f0", color: "#f55f5f", padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600 }}>{cell}</span>
                                                    : cell}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
        }

        case "carousel": {
            const [idx, setIdx] = useState(0);
            const imgs = (p.images || "").split(",").filter(Boolean);
            useEffect(() => {
                const t = setInterval(() => setIdx(i => (i + 1) % imgs.length), 2500);
                return () => clearInterval(t);
            }, [imgs.length]);
            return (
                <div style={{ position: "relative", borderRadius: p.radius, overflow: "hidden" }}>
                    < img src={imgs[idx]} alt="" style={{ width: "100%", display: "block", transition: "opacity 0.3s" }} />
                    <div style={{ position: "absolute", bottom: 8, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 5 }}>
                        {imgs.map((_: string, i: number) => (
                            <div key={i} onClick={() => setIdx(i)} style={{
                                width: i === idx ? 16 : 6, height: 6, borderRadius: 3,
                                background: i === idx ? "#fff" : "rgba(255,255,255,0.5)",
                                cursor: "pointer", transition: "all 0.2s",
                            }} />
                        ))}
                    </div>
                </div>
            );
        }

        case "statcard":
            return (
                <div style={{
                    background: "#fff", borderRadius: 12, padding: "16px 20px",
                    border: "1px solid #e5e5ea", boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                }}>
                    <div style={{ fontSize: 12, color: "#6e6e73", marginBottom: 8 }}>{p.title}</div>
                    <div style={{ fontSize: 26, fontWeight: 700, color: p.color, marginBottom: 6 }}>{p.value}</div>
                    <div style={{ fontSize: 12, color: p.trendUp ? "#3dd68c" : "#f55f5f", display: "flex", alignItems: "center", gap: 3 }}>
                        <span>{p.trendUp ? "↑" : "↓"}</span>
                        <span>{p.trend}</span>
                        <span style={{ color: "#9396a8", marginLeft: 4 }}>较上月</span>
                    </div>
                </div>
            );

        // ── 导航 ──────────────────────────────
        case "navbar":
            return (
                <div style={{
                    background: p.bgColor, padding: "12px 16px",
                    display: "flex", alignItems: "center", gap: 12,
                    borderBottom: "1px solid #f0f0f5",
                }}>
                    {p.showBack && <span style={{ color: p.textColor, fontSize: 18, cursor: "pointer" }}>‹</span>}
                    <span style={{ fontWeight: 600, fontSize: 16, color: p.textColor, flex: 1, textAlign: p.showBack ? "left" : "center" }}>
                        {p.title}
                    </span>
                </div>
            );

        case "tabbar": {
            const [active, setActive] = useState(Number(p.activeIndex) || 0);
            const tabs = (p.tabs || "").split(",");
            const icons = (p.icons || "").split(",");
            return (
                <div style={{
                    display: "flex", background: "#fff",
                    borderTop: "1px solid #e5e5ea", padding: "8px 0 4px",
                }}>
                    {tabs.map((tab: string, i: number) => (
                        <div key={i} onClick={() => setActive(i)} style={{
                            flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
                            cursor: "pointer",
                        }}>
                            <span style={{ fontSize: 20 }}>{icons[i] || "·"}</span>
                            <span style={{ fontSize: 10, color: i === active ? p.activeColor : "#9396a8", fontWeight: i === active ? 600 : 400 }}>
                                {tab}
                            </span>
                        </div>
                    ))}
                </div>
            );
        }

        case "breadcrumb": {
            const items = (p.items || "").split(",");
            return (
                <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "#9396a8", flexWrap: "wrap" }}>
                    {items.map((item: string, i: number) => (
                        <span key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                            <span style={{ color: i === items.length - 1 ? "#1d1d1f" : p.color, cursor: i < items.length - 1 ? "pointer" : "default" }}>
                                {item}
                            </span>
                            {i < items.length - 1 && <span>›</span>}
                        </span>
                    ))}
                </div>
            );
        }

        default:
            return <div style={{ color: "#f55f5f", fontSize: 12 }}>未知组件: {node.type}</div>;
    }
}
