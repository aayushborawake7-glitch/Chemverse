# ChemVerse Research Lab

> **Design Molecules. Visualize Chemistry. Explore New Structures.**

An AI-powered research sandbox for visualizing molecules, generating new chemical
structures, predicting properties, and learning chemistry interactively. Built
for students, researchers, and curious learners aiming for MIT-level project
work — visually impressive, technically complex, and **scientifically honest**.

> ⚠️ **Scientific honesty rule:** The app **never** claims a newly generated
> molecule is definitely stable, safe, patentable, synthesizable, or
> experimentally proven. Every prediction uses language like *"predicted",
> "estimated", "likely", "requires lab validation", "not a substitute for
> professional research."*

---

## Features (14 modules)

| # | Module | What it does |
|---|--------|--------------|
| 1 | **Landing** | Futuristic hero, glassmorphism cards, animated molecular background |
| 2 | **Dashboard** | Activity stats, top research-score molecule, timeline, suggested next experiments |
| 3 | **Molecule Visualizer** | Live PubChem lookup + 3Dmol.js 3D rendering (ball-stick / spacefill / wireframe / stick), 2D image, properties, analysis, safety notes |
| 4 | **Creator Studio** | Build molecules from atoms, bonds, rings & 15 functional groups → SMILES |
| 5 | **Molecule Generator** | 4 modes: Fragment Builder, Mutation, Goal-Based Design, SELFIES (future) — with ranked candidates |
| 6 | **Validity Checker** | Graph-based valency, octet, aromaticity, ring-strain, radical, charge-balance, stability |
| 7 | **Property Prediction Lab** | MW, exact mass, LogP, TPSA, HBD/HBA, rotatable bonds, rings, Fsp3, MR, drug-likeness, green-chemistry score — each with a confidence label |
| 8 | **Reaction Sandbox** | 11 reaction mechanisms with curved-arrow steps, energy profiles, mistakes & MCQs |
| 9 | **Similarity Search** | Tanimoto fingerprint similarity against a curated reference set; flags "possibly novel" honestly |
| 10 | **Export Report** | Compile a structured PDF-style research report (print-to-PDF) |
| 11 | **AI Chemistry Tutor** | LLM chat grounded in the on-screen molecule's computed properties |
| 12 | **Research Notebook** | Timeline of saved molecules, generated candidates, predictions & notes (localStorage) |
| 13 | **Admin / Safety** | Safety checker, flagged-molecule log, API/engine status, system limitations |
| 14 | **About / Portfolio** | Problem statement, methods, ethics, limitations, future work |

---

## Tech Stack

| Layer | Technology |
|------|------------|
| Framework | Next.js 16 (App Router) + TypeScript 5 |
| Styling | Tailwind CSS 4 + shadcn/ui (New York) |
| 3D rendering | 3Dmol.js (CDN) |
| Molecule data | PubChem PUG REST API |
| Cheminformatics | Custom rule-based engine (`src/lib/chem/`) — SMILES parser, property calculator, fingerprint/similarity, safety rules, generator |
| Charts | Recharts |
| Animation | Framer Motion |
| State | Zustand (persisted to localStorage) |
| AI | `z-ai-web-dev-sdk` LLM (server-side, grounded in molecule context) |
| Markdown | react-markdown |

> **RDKit / FastAPI / Supabase:** The brief mentions these as optional. This
> environment runs bun-based mini-services, so a Python RDKit backend isn't
> deployable here. Instead, a **rule-based cheminformatics engine** (clearly
> labelled "RDKit not connected") provides validation, properties, conformers,
> similarity and generation. The API is structured so an RDKit backend can be
> swapped in later. The notebook uses `localStorage` instead of Supabase.

---

## Cheminformatics Engine (`src/lib/chem/`)

A from-scratch, rule-based engine — **not RDKit**, labelled everywhere:

- **`smiles.ts`** — SMILES parser → molecular graph (atoms, bonds, rings, charges, implicit H). Handles organic subset, bracket atoms, bonds, branches, ring closures, aromatic atoms.
- **`properties.ts`** — MW, exact mass, LogP (atomic contributions), TPSA (Ertl contributions), HBD/HBA, rotatable bonds, ring count, Fsp3, molar refractivity, Lipinski/Veber drug-likeness, green-chemistry score. Each property carries a **confidence label** (high/medium/low).
- **`similarity.ts`** — Path-based structural fingerprint + Tanimoto similarity against a ~30-molecule curated reference set.
- **`safety.ts`** — Hazardous-category pattern detection (multiple nitro = explosive, azides, peroxides, controlled-substance backbones, organophosphates) + blocked query terms. Blocks and refuses; never instructs.
- **`generator.ts`** — 4 generation modes (fragment builder, mutation, goal-based design, SELFIES placeholder) + candidate ranking (validity, novelty, similarity, stability, safety, synthetic difficulty, research potential, goal match).
- **`validate-graph.ts`** — Expanded validity checks: per-atom valency, octet, aromaticity, ring strain, radicals, charge balance, stability estimate, with suggested fixes.
- **`conformer.ts`** — Rough 3D layout from SMILES (NOT energy-minimised).

---

## Backend API Routes

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/pubchem/search` | GET | PubChem PUG REST proxy (name/formula/SMILES/CID) |
| `/api/molecule/validate` | POST | Rule-based validity check |
| `/api/molecule/generate` | POST | Generate & rank candidates (4 modes) |
| `/api/molecule/properties` | POST | Predict molecular properties |
| `/api/molecule/conformer` | POST | Generate rough 3D SDF |
| `/api/reaction/predict` | POST | Fetch a reaction template |
| `/api/similarity/search` | POST | Tanimoto similarity search |
| `/api/report/export` | POST | Log a compiled report (client prints to PDF) |
| `/api/safety/check` | POST | Hazardous-category safety check |
| `/api/tutor` | POST | AI tutor (grounded in molecule context) |

All routes return `engine: 'rule-based-frontend'` and `rdkit: false` so the UI
can label results honestly.

---

## Safety System

- ❌ Does **not** generate explosives, toxins, or controlled substances
- ❌ Does **not** provide dangerous or illegal synthesis instructions
- ⚠️ Flags hazardous functional-group categories (nitro, azide, peroxide, organophosphate, vinyl halide)
- 📚 Keeps all reaction explanations educational and safe
- 🔬 Marks every prediction as unverified; encourages teacher/lab supervision

---

## Fallback Behavior

Every backend feature degrades gracefully with honest messaging:
- "RDKit backend not connected" · "Using basic validation only" ·
  "Prediction unavailable" · "PubChem data unavailable" · "This result is estimated"

---

## Getting Started

```bash
bun install
bun run dev      # http://localhost:3000 (port 3000)
bun run lint
```

Defaults to **dark mode**; toggle from the sidebar. All data persists in
`localStorage` (key: `chemverse-research-lab`).

---

## Project Structure

```
src/
├── app/api/                    # 10 backend routes
│   ├── molecule/{validate,generate,properties,conformer}/
│   ├── pubchem/search/
│   ├── reaction/predict/
│   ├── similarity/search/
│   ├── report/export/
│   ├── safety/check/
│   └── tutor/
├── components/chemverse/
│   ├── views/                  # 14 views (landing, dashboard, visualizer, ...)
│   ├── app-shell.tsx · sidebar.tsx · molecule-viewer.tsx · ...
│   └── nav.ts                  # 14 grouped nav items
└── lib/
    ├── chem/                   # cheminformatics engine
    │   ├── smiles.ts · properties.ts · similarity.ts
    │   ├── safety.ts · generator.ts · validate-graph.ts · conformer.ts
    ├── pubchem.ts · chemistry.ts · reactions.ts · store.ts · types.ts
```

---

## Limitations (honestly stated in-app)

- No RDKit — per-atom formal charges, full Hückel aromaticity, and 3D strain need a structure-aware engine.
- Property estimates (LogP, TPSA, MR) are rough atomic-contribution approximations, not measured or QM values.
- Similarity search covers ~30 curated molecules, not the full PubChem database.
- Conformer generation produces a rough layout, not an energy-minimised 3D structure.
- Notebook and stats persist only in this browser.

---

## Future Research Goals

- Integrate RDKit (Python/FastAPI) for true structure validation, SMILES canonicalisation, ETKDG conformers, and substructure search
- Add Supabase auth so notebooks sync across devices
- SELFIES-based generative AI molecular design
- Interactive 2D mechanism drawing with animated curved arrows
- Expand the reaction library (pericyclic, organometallic, electrochemistry)

---

## References

- [PubChem PUG REST](https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest)
- [3Dmol.js](https://3dmol.csb.pitt.edu/)
- Lipinski C. A. (1997) — Rule of Five
- Ertl P. et al. (2000) — TPSA atom contributions
- Wildman S. A. & Crippen G. M. (1999) — LogP atomic contributions

Built as a university-portfolio science-education project. Curricular alignments
(JEE / NEET / SAT / AP) are the author's interpretation for study purposes.
