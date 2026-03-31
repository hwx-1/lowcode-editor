import { registryByCategory } from "../widgets/registry";
import { useStore } from "../../store/useStore";
import { v4 as uuidv4 } from "uuid";

export default function MaterialPanel() {
    const { addNode } = useStore();

    const handleAdd = (type: string) => {
        const def = Object.values(registryByCategory).flat().find((c) => c.type === type)!;
        addNode({ id: uuidv4(), type, props: { ...def.defaultProps } });
    };

    return (
        <div style={{ padding: "8px 10px", overflow: "auto" }}>
            {Object.entries(registryByCategory).map(([category, comps]) => (
                <div key={category} style={{ marginBottom: 16 }}>
                    <div style={{
                        fontSize: 10, fontWeight: 600, letterSpacing: "0.8px",
                        textTransform: "uppercase", color: "#5c5f74",
                        padding: "4px 2px 8px",
                    }}>
                        {category}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                        {comps.map((comp) => (
                            <div key={comp.type} onClick={() => handleAdd(comp.type)} style={{
                                background: "#1a1b23", border: "1px solid #2a2b38",
                                borderRadius: 7, padding: "9px 6px",
                                display: "flex", flexDirection: "column",
                                alignItems: "center", gap: 5,
                                cursor: "pointer", fontSize: 11, color: "#9396a8",
                                transition: "all 0.15s",
                            }}
                                onMouseEnter={e => {
                                    (e.currentTarget as HTMLElement).style.borderColor = "#5b6ef5";
                                    (e.currentTarget as HTMLElement).style.color = "#e8e9f0";
                                }}
                                onMouseLeave={e => {
                                    (e.currentTarget as HTMLElement).style.borderColor = "#2a2b38";
                                    (e.currentTarget as HTMLElement).style.color = "#9396a8";
                                }}
                            >
                                <span style={{ fontSize: 16 }}>{comp.icon}</span>
                                <span style={{ textAlign: "center", lineHeight: 1.2 }}>{comp.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
