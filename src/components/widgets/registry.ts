export interface ComponentDef {
    type: string;
    label: string;
    icon: string;
    category: string;
    defaultProps: Record<string, any>;
    propSchema: PropField[];
}

export interface PropField {
    key: string;
    label: string;
    type: "text" | "number" | "color" | "select" | "boolean";
    options?: string[];
}

export const componentRegistry: ComponentDef[] = [

    // ── 基础 ──────────────────────────────────
    {
        type: "text", label: "文本", icon: "T", category: "基础",
        defaultProps: { text: "点击编辑文字", fontSize: 14, color: "#1d1d1f", fontWeight: "normal", align: "left" },
        propSchema: [
            { key: "text", label: "文字内容", type: "text" },
            { key: "fontSize", label: "字号", type: "number" },
            { key: "color", label: "颜色", type: "color" },
            { key: "fontWeight", label: "字重", type: "select", options: ["normal", "600", "bold"] },
            { key: "align", label: "对齐", type: "select", options: ["left", "center", "right"] },
        ],
    },
    {
        type: "heading", label: "标题", icon: "H1", category: "基础",
        defaultProps: { text: "页面标题", level: 1, color: "#1d1d1f", align: "left" },
        propSchema: [
            { key: "text", label: "标题文字", type: "text" },
            { key: "level", label: "级别 H1-H4", type: "select", options: ["1", "2", "3", "4"] },
            { key: "color", label: "颜色", type: "color" },
            { key: "align", label: "对齐", type: "select", options: ["left", "center", "right"] },
        ],
    },
    {
        type: "image", label: "图片", icon: "🖼", category: "基础",
        defaultProps: { src: "https://picsum.photos/400/200", alt: "图片", radius: 8, width: "100%" },
        propSchema: [
            { key: "src", label: "图片地址", type: "text" },
            { key: "radius", label: "圆角", type: "number" },
        ],
    },
    {
        type: "divider", label: "分割线", icon: "─", category: "基础",
        defaultProps: { color: "#e5e5ea", margin: 8 },
        propSchema: [
            { key: "color", label: "颜色", type: "color" },
            { key: "margin", label: "上下间距", type: "number" },
        ],
    },
    {
        type: "spacer", label: "间距块", icon: "↕", category: "基础",
        defaultProps: { height: 16 },
        propSchema: [{ key: "height", label: "高度px", type: "number" }],
    },

    // ── 表单 ──────────────────────────────────
    {
        type: "button", label: "按钮", icon: "▣", category: "表单",
        defaultProps: { text: "点击按钮", bgColor: "#5b6ef5", textColor: "#ffffff", radius: 8, fullWidth: false, size: "medium" },
        propSchema: [
            { key: "text", label: "按钮文字", type: "text" },
            { key: "bgColor", label: "背景色", type: "color" },
            { key: "textColor", label: "文字色", type: "color" },
            { key: "radius", label: "圆角", type: "number" },
            { key: "size", label: "尺寸", type: "select", options: ["small", "medium", "large"] },
            { key: "fullWidth", label: "占满宽度", type: "boolean" },
        ],
    },
    {
        type: "input", label: "输入框", icon: "⌨", category: "表单",
        defaultProps: { placeholder: "请输入内容", label: "标签名称", type: "text" },
        propSchema: [
            { key: "label", label: "标签", type: "text" },
            { key: "placeholder", label: "占位文字", type: "text" },
            { key: "type", label: "类型", type: "select", options: ["text", "password", "number", "email"] },
        ],
    },
    {
        type: "switch", label: "开关", icon: "⏻", category: "表单",
        defaultProps: { label: "开启通知", defaultOn: true, activeColor: "#5b6ef5" },
        propSchema: [
            { key: "label", label: "标签文字", type: "text" },
            { key: "activeColor", label: "开启颜色", type: "color" },
            { key: "defaultOn", label: "默认开启", type: "boolean" },
        ],
    },
    {
        type: "select", label: "下拉选择", icon: "▾", category: "表单",
        defaultProps: { label: "选择城市", placeholder: "请选择", options: "北京,上海,广州,深圳" },
        propSchema: [
            { key: "label", label: "标签", type: "text" },
            { key: "placeholder", label: "占位文字", type: "text" },
            { key: "options", label: "选项(逗号分隔)", type: "text" },
        ],
    },
    {
        type: "radio", label: "单选组", icon: "◉", category: "表单",
        defaultProps: { label: "选择性别", options: "男,女,保密", activeColor: "#5b6ef5" },
        propSchema: [
            { key: "label", label: "标签", type: "text" },
            { key: "options", label: "选项(逗号分隔)", type: "text" },
            { key: "activeColor", label: "选中颜色", type: "color" },
        ],
    },

    // ── 展示 ──────────────────────────────────
    {
        type: "card", label: "卡片", icon: "▤", category: "展示",
        defaultProps: { title: "卡片标题", desc: "卡片描述内容，可以写更多信息。", bgColor: "#ffffff" },
        propSchema: [
            { key: "title", label: "标题", type: "text" },
            { key: "desc", label: "描述", type: "text" },
            { key: "bgColor", label: "背景色", type: "color" },
        ],
    },
    {
        type: "badge", label: "标签", icon: "◈", category: "展示",
        defaultProps: { text: "NEW", bgColor: "#5b6ef5", color: "#ffffff" },
        propSchema: [
            { key: "text", label: "文字", type: "text" },
            { key: "bgColor", label: "背景色", type: "color" },
            { key: "color", label: "文字色", type: "color" },
        ],
    },
    {
        type: "progress", label: "进度条", icon: "▬", category: "展示",
        defaultProps: { label: "完成进度", value: 68, color: "#5b6ef5" },
        propSchema: [
            { key: "label", label: "标签", type: "text" },
            { key: "value", label: "进度 0-100", type: "number" },
            { key: "color", label: "颜色", type: "color" },
        ],
    },
    {
        type: "list", label: "列表", icon: "☰", category: "展示",
        defaultProps: {
            items: "🍜 红烧牛肉面｜¥18\n🍱 日式便当｜¥32\n🥗 健康沙拉｜¥25",
            bgColor: "#ffffff",
        },
        propSchema: [
            { key: "items", label: "列表项(换行分隔)", type: "text" },
            { key: "bgColor", label: "背景色", type: "color" },
        ],
    },
    {
        type: "table", label: "表格", icon: "⊞", category: "展示",
        defaultProps: {
            headers: "姓名,部门,状态",
            rows: "张三,研发部,在职\n李四,设计部,在职\n王五,产品部,离职",
        },
        propSchema: [
            { key: "headers", label: "表头(逗号分隔)", type: "text" },
            { key: "rows", label: "行数据(逗号/换行)", type: "text" },
        ],
    },
    {
        type: "carousel", label: "轮播图", icon: "⟳", category: "展示",
        defaultProps: {
            images: "https://picsum.photos/seed/a/400/180,https://picsum.photos/seed/b/400/180,https://picsum.photos/seed/c/400/180",
            radius: 10,
        },
        propSchema: [
            { key: "images", label: "图片地址(逗号分隔)", type: "text" },
            { key: "radius", label: "圆角", type: "number" },
        ],
    },
    {
        type: "statcard", label: "数据卡片", icon: "📊", category: "数据",
        defaultProps: { title: "月销售额", value: "¥128,500", trend: "+12.5%", trendUp: true, color: "#5b6ef5" },
        propSchema: [
            { key: "title", label: "标题", type: "text" },
            { key: "value", label: "数值", type: "text" },
            { key: "trend", label: "趋势文字", type: "text" },
            { key: "trendUp", label: "上升趋势", type: "boolean" },
            { key: "color", label: "主色", type: "color" },
        ],
    },

    // ── 导航 ──────────────────────────────────
    {
        type: "navbar", label: "顶部导航", icon: "▀", category: "导航",
        defaultProps: { title: "我的应用", bgColor: "#ffffff", textColor: "#1d1d1f", showBack: true },
        propSchema: [
            { key: "title", label: "标题", type: "text" },
            { key: "bgColor", label: "背景色", type: "color" },
            { key: "textColor", label: "文字色", type: "color" },
            { key: "showBack", label: "显示返回", type: "boolean" },
        ],
    },
    {
        type: "tabbar", label: "底部TabBar", icon: "▄", category: "导航",
        defaultProps: {
            tabs: "首页,分类,购物车,我的",
            icons: "🏠,☰,🛒,👤",
            activeIndex: 0,
            activeColor: "#5b6ef5",
        },
        propSchema: [
            { key: "tabs", label: "标签(逗号分隔)", type: "text" },
            { key: "icons", label: "图标(逗号分隔)", type: "text" },
            { key: "activeColor", label: "激活颜色", type: "color" },
        ],
    },
    {
        type: "breadcrumb", label: "面包屑", icon: "›", category: "导航",
        defaultProps: { items: "首页,商品列表,商品详情", color: "#5b6ef5" },
        propSchema: [
            { key: "items", label: "层级(逗号分隔)", type: "text" },
            { key: "color", label: "链接颜色", type: "color" },
        ],
    },
];

export const registryMap = Object.fromEntries(
    componentRegistry.map((c) => [c.type, c])
);

// 按分类分组，给左侧面板用
export const registryByCategory = componentRegistry.reduce((acc, c) => {
    if (!acc[c.category]) acc[c.category] = [];
    acc[c.category].push(c);
    return acc;
}, {} as Record<string, ComponentDef[]>);
