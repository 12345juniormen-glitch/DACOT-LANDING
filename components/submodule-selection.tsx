"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { ModuleId } from "@/lib/contact-mailto";

type Selections = Record<ModuleId, string[]>;

type SubmoduleSelectionContextValue = {
  selected: Selections;
  activeModules: Record<ModuleId, boolean>;
  toggle: (moduleId: ModuleId, submoduleId: string) => void;
  toggleModule: (moduleId: ModuleId) => void;
};

const SubmoduleSelectionContext = createContext<SubmoduleSelectionContextValue | null>(null);

export function SubmoduleSelectionProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<Selections>({
    pedidos: [],
    estoque: [],
    analise: [],
  });
  const [activeModules, setActiveModules] = useState<Record<ModuleId, boolean>>({
    pedidos: true,
    estoque: false,
    analise: false,
  });

  const value = useMemo(
    () => ({
      selected,
      activeModules,
      toggle: (moduleId: ModuleId, submoduleId: string) => {
        const isSelected = selected[moduleId].includes(submoduleId);
        setSelected((current) => {
          const currentIds = current[moduleId];
          const nextIds = isSelected
            ? currentIds.filter((id) => id !== submoduleId)
            : [...currentIds, submoduleId];
          return { ...current, [moduleId]: nextIds };
        });
        if (!isSelected) {
          setActiveModules((modules) => ({ ...modules, [moduleId]: true }));
        }
      },
      toggleModule: (moduleId: ModuleId) => {
        const isActive = activeModules[moduleId];
        setActiveModules((current) => ({ ...current, [moduleId]: !current[moduleId] }));
        if (isActive) {
          setSelected((submodules) => ({ ...submodules, [moduleId]: [] }));
        }
      },
    }),
    [selected, activeModules],
  );

  return (
    <SubmoduleSelectionContext.Provider value={value}>
      {children}
    </SubmoduleSelectionContext.Provider>
  );
}

export function useSubmoduleSelection() {
  const value = useContext(SubmoduleSelectionContext);
  if (!value) throw new Error("SubmoduleSelectionProvider is missing.");
  return value;
}
