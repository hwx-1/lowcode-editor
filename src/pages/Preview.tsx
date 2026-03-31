import { Renderer } from "../components/renderer/Renderer";

export default function Preview() {
    const raw = localStorage.getItem("lowcode_preview");
    const schema = raw ? JSON.parse(raw) : [];

    return (
        <div style={{ minHeight: "100vh", background: "#f5f5f7", display: "flex", justifyContent: "center", padding: "20px 0" }}>
            <div style={{ width: 375, background: "#fff", minHeight: "100%", padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
                {schema.map((node: any) => (
                    <Renderer key={node.id} node={node} />
                ))}
            </div>
        </div>
    );
}