// Shared chemistry types for ChemVerse

export interface PubChemPropertyResponse {
  PropertyTable?: {
    Properties?: Array<{
      CID?: number
      MolecularFormula?: string
      MolecularWeight?: string
      IUPACName?: string
      CanonicalSMILES?: string
      IsomericSMILES?: string
      ConnectivitySMILES?: string
      InChIKey?: string
    }>
  }
}

export interface PubChemSynonymsResponse {
  InformationList?: {
    Information?: Array<{
      CID?: number
      Synonym?: string[]
    }>
  }
}

export interface MoleculeData {
  cid: number | null
  name: string
  query: string
  formula: string | null
  molecularWeight: string | null
  iupacName: string | null
  canonicalSmiles: string | null
  inChIKey: string | null
  synonyms: string[]
  sdf3d: string | null
  sdf2d: string | null
  image2dUrl: string | null
  source: 'pubchem' | 'fallback'
}

export type ViewMode = 'ball-stick' | 'spacefill' | 'wireframe' | 'stick'

export type NotebookEntryType =
  | 'molecule'
  | 'reaction'
  | 'generated'
  | 'prediction'
  | 'question'
  | 'note'

export interface SavedItem {
  id: string
  type: NotebookEntryType
  name: string
  formula: string | null
  snapshot: string | null // data URL screenshot or placeholder note
  notes: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  dateSaved: string // ISO string
  smiles?: string | null
  cid?: number | null
  // research-lab extensions
  origin?: string
  properties?: Record<string, unknown>
  validity?: { verdict: string; confidence: number }
  similarity?: { possiblyNovel: boolean; nearest?: string; nearestSim?: number }
  goalMatch?: number
  tags?: string[]
}

// Reaction simulation types
export interface ReactionStep {
  title: string
  description: string
  arrow?: string // curved-arrow electron movement description
}

export interface EnergyPoint {
  label: string
  energy: number // arbitrary relative energy units
}

export interface ReactionTemplate {
  id: string
  title: string
  category: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  summary: string
  reactants: { name: string; formula: string }[]
  products: { name: string; formula: string }[]
  balancedEquation: string
  conditions: string
  mechanism: ReactionStep[]
  electronMovement: string
  energyProfile: EnergyPoint[]
  studentMistakes: string[]
  practiceQuestion: {
    question: string
    options: string[]
    correctIndex: number
    explanation: string
  }
  tags: string[]
}

// Molecule validity checker
export interface ValidationCheck {
  label: string
  status: 'pass' | 'warn' | 'fail' | 'info'
  detail: string
}

export interface ValidationResult {
  input: string
  inputType: 'formula' | 'smiles' | 'unknown'
  parsedFormula: string | null
  validity: 'valid' | 'suspicious' | 'invalid' | 'unknown'
  checks: ValidationCheck[]
  notes: string
}
