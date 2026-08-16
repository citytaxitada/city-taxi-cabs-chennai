# 13 — Reusable module registry (v3.1)

Engineering contract: every knowledge pattern is a generic module driven by
typed data. Adding a destination is a data change, never a JSX change.

| Module | Source | Data field | Reusable across |
| --- | --- | --- | --- |
| EntityDefinitionsModule | components/knowledge/KnowledgeModules.tsx | `entityDefinitions` | any route / locality / landing page |
| DecisionTreeModule | components/knowledge/KnowledgeModules.tsx | `decisionTrees` | any route / locality / landing page |
| MisconceptionsModule | components/knowledge/KnowledgeModules.tsx | `misconceptions` | any route / locality / landing page |
| TravelTimelineModule | components/knowledge/KnowledgeModules.tsx | `travelTimeline` | any route / locality / landing page |
| TravelPurposeModule | components/knowledge/KnowledgeModules.tsx | `travelPurposes` | any route / locality / landing page |
| TravellerChainModule | components/knowledge/KnowledgeModules.tsx | `travellerChain` | any route / locality / landing page |
| IntentMatrixModule | components/knowledge/KnowledgeModules.tsx | `intentMatrix` | any route / locality / landing page |
| EvidenceRegisterModule | components/knowledge/KnowledgeModules.tsx | `evidenceRefs` → `data/knowledgeEvidence.ts` | global shared register |
| KnowledgeVersionBadge | components/knowledge/KnowledgeModules.tsx | `knowledgeVersion` | global |

Exports detected in source: KnowledgeModuleShell, EntityDefinitionsModule, DecisionTreeModule, MisconceptionsModule, TravelTimelineModule, TravelPurposeModule, TravellerChainModule, IntentMatrixModule, EvidenceRegisterModule, AccommodationModule, KnowledgeVersionBadge

Shared evidence register: 45 facts, 45 verified.
Current knowledge pack baseline: KP-2026-08.
