import { } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom";

// 修复后的路径：./ 表示当前目录下的 pages 文件夹
import Editor from "./pages/Editor";
import Preview from "./pages/Preview";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Editor />} />
                <Route path="/preview" element={<Preview />} />
            </Routes>
        </BrowserRouter>
    );
}