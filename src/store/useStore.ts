import { create } from "zustand";

export interface NodeSchema { id: string; type: string; props: Record<string, any>; }

interface HistoryState { past: NodeSchema[][]; future: NodeSchema[][]; }

interface Store {
    schema: NodeSchema[];
    selectedId: string | null;
    history: HistoryState;
    addNode: (node: NodeSchema) => void;
    deleteNode: (id: string) => void;
    selectNode: (id: string | null) => void;
    updateNodeProps: (id: string, props: Record<string, any>) => void;
    undo: () => void;
    redo: () => void;
    setSchema: (schema: NodeSchema[]) => void;
}

export const useStore = create<Store>((set, get) => ({
    schema: [],
    selectedId: null,
    history: { past: [], future: [] },

    addNode: (node) => {
        const { schema, history } = get();
        set({
            schema: [...schema, node],
            history: { past: [...history.past, schema], future: [] },
        });
    },

    deleteNode: (id) => {
        const { schema, history, selectedId } = get();
        set({
            schema: schema.filter((n) => n.id !== id),
            selectedId: selectedId === id ? null : selectedId,
            history: { past: [...history.past, schema], future: [] },
        });
    },

    selectNode: (id) => set({ selectedId: id }),

    updateNodeProps: (id, props) => {
        const { schema } = get();
        set({
            schema: schema.map((n) => n.id === id ? { ...n, props: { ...n.props, ...props } } : n),
        });
    },

    undo: () => {
        const { history, schema } = get();
        if (!history.past.length) return;
        const previous = history.past[history.past.length - 1];
        set({
            schema: previous,
            selectedId: null,
            history: {
                past: history.past.slice(0, -1),
                future: [schema, ...history.future],
            },
        });
    },

    redo: () => {
        const { history, schema } = get();
        if (!history.future.length) return;
        const next = history.future[0];
        set({
            schema: next,
            history: {
                past: [...history.past, schema],
                future: history.future.slice(1),
            },
        });
    },

    setSchema: (schema) => set({ schema }),
}));