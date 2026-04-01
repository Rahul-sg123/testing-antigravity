import { create } from 'zustand';

export const useStore = create((set) => ({
    components: [],
    wires: [],
    addComponent: (component) => set((state) => ({ components: [...state.components, component] })),
    updateComponent: (id, updates) => set((state) => ({
        components: state.components.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    })),
    addWire: (wire) => set((state) => ({ wires: [...state.wires, wire] })),
    removeWire: (id) => set((state) => ({ wires: state.wires.filter((w) => w.id !== id) })),
}));
