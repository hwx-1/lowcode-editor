import React from "react"; // 必须要加这一行！
import { useStore } from "../../store/useStore";

export default function HeaderBar() {
    const schema = useStore((state) => state.schema);
    const undo = useStore((state) => state.undo);
    const redo = useStore((state) => state.redo);
    const history = useStore((state) => state.history);

    const handlePublish = () => {
        localStorage.setItem("lowcode_preview", JSON.stringify(schema));
        window.open("/preview", "_blank");
    };

    const handleLoadDemo = () => {
        const { setSchema } = useStore.getState();
        setSchema([
            {
                id: "n1", type: "navbar",
                props: { title: "🍜 饿了么", bgColor: "#ffffff", textColor: "#1d1d1f", showBack: false }
            },
            {
                id: "n2", type: "carousel",
                props: {
                    images: "https://picsum.photos/seed/food1/400/180,https://picsum.photos/seed/food2/400/180,https://picsum.photos/seed/food3/400/180",
                    radius: 10
                }
            },
            {
                id: "n3", type: "heading",
                props: { text: "今日数据", level: 2, color: "#1d1d1f", align: "left" }
            },
            {
                id: "n4", type: "statcard",
                props: { title: "今日订单", value: "128 单", trend: "+12.5%", trendUp: true, color: "#5b6ef5" }
            },
            {
                id: "n5", type: "progress",
                props: { label: "配送完成率", value: 92, color: "#3dd68c" }
            },
            {
                id: "n6", type: "heading",
                props: { text: "🔥 热门推荐", level: 2, color: "#1d1d1f", align: "left" }
            },
            {
                id: "n7", type: "list",
                props: {
                    items: "🍜 红烧牛肉面｜¥18\n🍱 日式照烧便当｜¥32\n🥗 健康鸡肉沙拉｜¥25\n🍔 黑椒牛肉堡｜¥28",
                    bgColor: "#ffffff"
                }
            },
            {
                id: "n8", type: "divider",
                props: { color: "#f0f0f5", margin: 4 }
            },
            {
                id: "n9", type: "heading",
                props: { text: "筛选条件", level: 3, color: "#1d1d1f", align: "left" }
            },
            {
                id: "n10", type: "select",
                props: { label: "选择区域", placeholder: "请选择配送区域", options: "朝阳区,海淀区,西城区,东城区" }
            },
            {
                id: "n11", type: "radio",
                props: { label: "排序方式", options: "综合排序,距离最近,评分最高,价格最低", activeColor: "#5b6ef5" }
            },
            {
                id: "n12", type: "switch",
                props: { label: "仅看有优惠", defaultOn: false, activeColor: "#5b6ef5" }
            },
            {
                id: "n13", type: "spacer",
                props: { height: 8 }
            },
            {
                id: "n14", type: "button",
                props: { text: "🛒 立即下单", bgColor: "#5b6ef5", textColor: "#ffffff", radius: 10, fullWidth: true, size: "large" }
            },
            {
                id: "n15", type: "tabbar",
                props: { tabs: "首页,分类,购物车,我的", icons: "🏠,☰,🛒,👤", activeIndex: 0, activeColor: "#5b6ef5" }
            },
        ]);
    };



    return (
        <div style={{
            height: 52,
            background: "#13141a",
            borderBottom: "1px solid #2a2b38",
            display: "flex",
            alignItems: "center",
            padding: "0 16px",
            gap: 10,
        }}>
            <div style={{ fontWeight: 600, fontSize: 14, color: "#e8e9f0", display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                    width: 28, height: 28,
                    background: "linear-gradient(135deg,#5b6ef5,#8b5cf6)",
                    borderRadius: 7,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13,
                }}>✦</div>
                LowCode Editor
            </div>

            <div style={{ width: 1, height: 24, background: "#2a2b38", margin: "0 4px" }} />

            <button
                onClick={undo}
                disabled={!history.past.length}
                title="撤销 Ctrl+Z"
                style={toolbarBtnStyle(!history.past.length)}
            >↩</button>

            <button
                onClick={redo}
                disabled={!history.future.length}
                title="重做 Ctrl+Y"
                style={toolbarBtnStyle(!history.future.length)}
            >↪</button>


            <button
                onClick={handleLoadDemo}
                style={{
                    height: 32, padding: "0 12px",
                    border: "1px solid #2a2b38",
                    borderRadius: 6,
                    background: "#1a1b23",
                    color: "#9396a8",
                    fontFamily: "inherit",
                    fontSize: 13,
                    cursor: "pointer",
                }}
            >
                📋 加载案例
            </button>



            <div style={{ flex: 1 }} />

            <div style={{ fontSize: 11.5, color: "#5c5f74", fontFamily: "monospace" }}>
                {schema.length} 个组件
            </div>

            <button
                onClick={handlePublish}
                style={{
                    height: 32, padding: "0 16px",
                    border: "none",
                    borderRadius: 6,
                    background: "#5b6ef5",
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: "pointer",
                    fontFamily: "inherit",
                }}
            >
                🚀 发布预览
            </button>
        </div>
    );
}

const toolbarBtnStyle = (disabled: boolean): React.CSSProperties => ({
    height: 32, padding: "0 12px",
    border: "1px solid #2a2b38",
    borderRadius: 6,
    background: "#1a1b23",
    color: disabled ? "#3c3f52" : "#9396a8",
    fontFamily: "inherit",
    fontSize: 13,
    cursor: disabled ? "not-allowed" : "pointer",
});