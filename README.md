  ✦ LowCode Editor | 可视化低代码页面搭建工具

  这是一个基于 React 和 TypeScript 构建的轻量级可视化低代码编辑器。项目摒弃了臃肿的第三方拖拽库，从零实现了一个纯粹的 Schema 驱动渲染引擎，重点展示了低代码平台底层的核心架构与设计模式。

 在线演示：  [👉 点击预览 (在这里换成你的 Vercel 链接) 👈]( )

---

   🛠 技术栈

     核心框架：  React 18 + TypeScript [cite: 129]
     状态管理：  Zustand (处理跨组件状态与历史栈) [cite: 129]
     构建工具：  Vite [cite: 129]
     路由管理：  React Router DOM [cite: 6]

---

   ✨ 核心特性 & 架构设计

本项目主要围绕以下三个核心概念进行设计，这也是企业级低代码平台的基础：

    1. Schema 驱动的渲染引擎 (Data-Driven UI)
  页面结构不直接存储 HTML 或 DOM，而是抽象为一个纯 JSON 数组（Node Schema）。
     解耦：  渲染层 (`Renderer.tsx`) 与数据层完全解耦，渲染引擎是一个纯函数，输入 JSON，输出 React 组件。
     优势：  这种设计使得页面数据可以轻松地存入数据库、进行版本回滚、或跨平台渲染。支持实时预览和将 Schema 序列化发布。

    2. 组件注册表模式 (Registry Pattern)
  为了解决组件不断增加导致的渲染逻辑臃肿问题，项目采用了组件注册表模式。
     开闭原则：  系统设计遵循“对扩展开放，对修改关闭”。
     高扩展性：  新增一种组件，仅需在 `registry.ts` 中注册一个包含类型、默认属性和属性面板配置的对象，无需修改引擎的任何渲染核心逻辑。利用 `Object.fromEntries` 实现 O(1) 复杂度的组件查找。

    3. 基于历史栈的 Undo/Redo 系统 (命令模式)
  实现了一套完整的时间旅行机制（支持 Ctrl+Z / Ctrl+Y 操作）。
    维护了一个包含 `past` 和 `future` 数组的历史栈状态。
    每次修改 Schema 状态前，会将当前状态压入 `past` 栈；触发撤销时，从 `past` 弹出并推入 `future` 栈。
    配合 Zustand 实现了跨组件状态的毫秒级无缝同步。

---

   🚀 快速开始

    环境要求
  Node.js (推荐 LTS 版本)

    安装与运行
1. 克隆项目到本地
```bash
git clone [https://github.com/你的用户名/lowcode-editor.git](https://github.com/你的用户名/lowcode-editor.git)
cd lowcode-editor
