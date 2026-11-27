import { messages, type Locale } from "@/lib/i18n";
import type { ModuleId } from "@/lib/contact-mailto";

export type ModuleSubmodule = { id: string; name: string; description: string };

export function getLocalizedSubmodules(locale: Locale): Record<ModuleId, ModuleSubmodule[]> {
  const t = messages[locale];

  return {
    pedidos: [
      { id: "plan-b", name: t.submodulePlanB, description: t.submodulePlanBCopy },
      { id: "kitchen-organization", name: t.submoduleKitchen, description: t.submoduleKitchenCopy },
    ],
    estoque: [
      { id: "smart-scarcity", name: t.submoduleScarcity, description: t.submoduleScarcityCopy },
      { id: "suppliers-quotes", name: t.submoduleSuppliers, description: t.submoduleSuppliersCopy },
      { id: "smart-purchasing", name: t.submodulePurchasing, description: t.submodulePurchasingCopy },
    ],
    analise: [
      { id: "antifragile", name: t.submoduleAntifragile, description: t.submoduleAntifragileCopy },
      { id: "black-box", name: t.submoduleBlackBox, description: t.submoduleBlackBoxCopy },
      { id: "absent-owner", name: t.submoduleAbsentOwner, description: t.submoduleAbsentOwnerCopy },
      { id: "stress-test", name: t.submoduleStressTest, description: t.submoduleStressTestCopy },
      { id: "margin-guardian", name: t.submoduleMargin, description: t.submoduleMarginCopy },
    ],
  };
}
