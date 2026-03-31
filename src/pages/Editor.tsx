import { } from "react";
import HeaderBar from "../components/editor/HeaderBar";
import MaterialPanel from "../components/editor/MaterialPanel";
import Canvas from "../components/editor/Canvas";
import PropPanel from "../components/editor/PropPanel";

export default function Editor() {
    return (
        <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
            {/* 必须是下面这种尖括号的写法 */}
            <HeaderBar />
            <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
                <MaterialPanel />
                <Canvas />
                <PropPanel />
            </div>
        </div>
    );
}