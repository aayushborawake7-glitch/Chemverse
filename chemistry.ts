import type { MoleculeData } from './types'

// --- Element reference data (Pauling electronegativity, typical valency) ---
export interface ElementInfo {
  symbol: string
  name: string
  valency: number // most common valency
  electronegativity: number | null
  color: string // CPK-ish hex for 3Dmol fallback
}

export const ELEMENTS: Record<string, ElementInfo> = {
  H: { symbol: 'H', name: 'Hydrogen', valency: 1, electronegativity: 2.2, color: '#ffffff' },
  C: { symbol: 'C', name: 'Carbon', valency: 4, electronegativity: 2.55, color: '#909090' },
  N: { symbol: 'N', name: 'Nitrogen', valency: 3, electronegativity: 3.04, color: '#3050f8' },
  O: { symbol: 'O', name: 'Oxygen', valency: 2, electronegativity: 3.44, color: '#ff0d0d' },
  F: { symbol: 'F', name: 'Fluorine', valency: 1, electronegativity: 3.98, color: '#90e050' },
  P: { symbol: 'P', name: 'Phosphorus', valency: 3, electronegativity: 2.19, color: '#ff8000' },
  S: { symbol: 'S', name: 'Sulfur', valency: 2, electronegativity: 2.58, color: '#ffff30' },
  Cl: { symbol: 'Cl', name: 'Chlorine', valency: 1, electronegativity: 3.16, color: '#1ff01f' },
  Br: { symbol: 'Br', name: 'Bromine', valency: 1, electronegativity: 2.96, color: '#a62929' },
  I: { symbol: 'I', name: 'Iodine', valency: 1, electronegativity: 2.66, color: '#940094' },
  Na: { symbol: 'Na', name: 'Sodium', valency: 1, electronegativity: 0.93, color: '#ab5cf2' },
  K: { symbol: 'K', name: 'Potassium', valency: 1, electronegativity: 0.82, color: '#8f40d4' },
  Mg: { symbol: 'Mg', name: 'Magnesium', valency: 2, electronegativity: 1.31, color: '#8aff00' },
  Ca: { symbol: 'Ca', name: 'Calcium', valency: 2, electronegativity: 1.0, color: '#3dff00' },
  Fe: { symbol: 'Fe', name: 'Iron', valency: 3, electronegativity: 1.83, color: '#e06633' },
  Cu: { symbol: 'Cu', name: 'Copper', valency: 2, electronegativity: 1.9, color: '#c88033' },
  Zn: { symbol: 'Zn', name: 'Zinc', valency: 2, electronegativity: 1.65, color: '#7d80b0' },
}

// --- Formula parsing ---
export function parseFormula(formula: string): Record<string, number> {
  const counts: Record<string, number> = {}
  if (!formula) return counts
  // Match element symbol (capital + optional lowercase) followed by optional number
  const re = /([A-Z][a-z]?)(\d*)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(formula)) !== null) {
    const sym = m[1]
    const n = m[2] ? parseInt(m[2], 10) : 1
    if (sym && ELEMENTS[sym]) {
      counts[sym] = (counts[sym] ?? 0) + n
    }
  }
  return counts
}

export interface FunctionalGroup {
  name: string
  pattern: RegExp
  note: string
}

export const FUNCTIONAL_GROUPS: FunctionalGroup[] = [
  { name: 'Carboxylic acid', pattern: /C\(=O\)O(?!\w)/, note: '–COOH; weakly acidic, forms esters with alcohols.' },
  { name: 'Ester', pattern: /C\(=O\)OC/, note: '–COO–; fruity-smelling, formed by esterification.' },
  { name: 'Amide', pattern: /C\(=O\)N/, note: '–CONH–; planar, resonance-stabilised.' },
  { name: 'Aldehyde', pattern: /C\(=O\)\[?H\]?|C=O(?![a-zA-Z])/, note: '–CHO; terminal carbonyl, easily oxidised.' },
  { name: 'Ketone', pattern: /C\(=O\)C/, note: 'C=O flanked by two carbons; polar, does not oxidise easily.' },
  { name: 'Alcohol', pattern: /(?<!C\(=O\)[OC])CO|(?<!C\(=O\)[OC])\[?O\]?H/, note: '–OH; hydrogen-bond donor, polar.' },
  { name: 'Primary amine', pattern: /(?<![CN])N(?![a-z])/, note: '–NH2; basic, nucleophilic.' },
  { name: 'Alkene (C=C)', pattern: /C=C|c1.*c1/, note: 'Carbon–carbon double bond; undergoes addition.' },
  { name: 'Alkyne (C≡C)', pattern: /C#C/, note: 'Carbon–carbon triple bond; linear, sp hybridised.' },
  { name: 'Aromatic ring', pattern: /c1[^c]*c[^c]*c[^c]*c[^c]*c[^c]*1|c1ccccc1/, note: 'Delocalised π system; substitution favoured over addition.' },
  { name: 'Ether', pattern: /COC/, note: 'C–O–C; polar but no H-bond donor.' },
  { name: 'Nitro', pattern: /\[N\+\]\(=O\)\[O-\]|N\(=O\)=O/, note: '–NO2; strongly electron-withdrawing.' },
  { name: 'Halide', pattern: /F|Cl|Br|I/, note: 'Carbon–halogen bond; leaving group in substitution.' },
]

export function detectFunctionalGroups(smiles: string | null): string[] {
  if (!smiles) return []
  const found: string[] = []
  for (const g of FUNCTIONAL_GROUPS) {
    if (g.pattern.test(smiles) && !found.includes(g.name)) found.push(g.name)
  }
  return found
}

// --- Known-molecule reference (accurate geometry/hybridisation/polarity) ---
interface KnownAnalysis {
  polarity: string
  hybridization: string
  geometry: string
  bonding: string
  student: string
}
const KNOWN: Record<string, KnownAnalysis> = {
  water: {
    polarity: 'Polar (bent, O–H bonds with large dipole)',
    hybridization: 'sp3 (oxygen)',
    geometry: 'Bent, ~104.5° (two bonding pairs + two lone pairs on O)',
    bonding: 'Two O–H single bonds. Oxygen has two lone pairs that compress the H–O–H angle below the ideal tetrahedral 109.5°.',
    student: 'Water is bent because oxygen keeps two lone pairs to itself. Those lone pairs push the hydrogens closer, making the molecule polar — which is why water dissolves so many things.',
  },
  methane: {
    polarity: 'Nonpolar (symmetric tetrahedron, dipoles cancel)',
    hybridization: 'sp3 (carbon)',
    geometry: 'Tetrahedral, 109.5°',
    bonding: 'Four equivalent C–H single bonds arranged tetrahedrally around carbon.',
    student: 'Methane is a perfect tetrahedron — four hydrogens evenly spaced around one carbon. Because it is so symmetric, the small C–H dipoles cancel out, so methane is nonpolar.',
  },
  ammonia: {
    polarity: 'Polar (trigonal pyramidal, lone pair on N)',
    hybridization: 'sp3 (nitrogen)',
    geometry: 'Trigonal pyramidal, ~107° (one lone pair)',
    bonding: 'Three N–H bonds + one lone pair on nitrogen. The lone pair pushes the bonds down into a pyramid.',
    student: 'Ammonia looks like a pyramid with nitrogen at the top. A lone pair sits on nitrogen, making the molecule polar and giving it its characteristic basic smell.',
  },
  'carbon dioxide': {
    polarity: 'Nonpolar (linear, two C=O dipoles cancel)',
    hybridization: 'sp (carbon)',
    geometry: 'Linear, 180°',
    bonding: 'Two C=O double bonds in a straight line. Each bond is polar but the equal and opposite dipoles cancel.',
    student: 'Carbon dioxide is a straight line: O=C=O. Even though each C=O bond is polar, they point in opposite directions and cancel, so the whole molecule is nonpolar.',
  },
  benzene: {
    polarity: 'Nonpolar (symmetric planar ring)',
    hybridization: 'sp2 (all six carbons)',
    geometry: 'Planar hexagonal, 120° bond angles',
    bonding: 'Six C–C bonds with delocalised π electrons (resonance). Each carbon is sp2 with a p-orbital contributing to the aromatic π system.',
    student: 'Benzene is a flat hexagon. Its six π electrons are shared all around the ring (resonance), which makes benzene unusually stable and is why it prefers substitution over addition.',
  },
  ethanol: {
    polarity: 'Polar (–OH group dominates)',
    hybridization: 'sp3 (both C and O)',
    geometry: 'Tetrahedral around C and O (bent at O)',
    bonding: 'C–C, C–O, O–H bonds. The O–H bond lets ethanol hydrogen-bond, so it mixes with water.',
    student: 'Ethanol has a polar –OH "head" and a nonpolar carbon "tail". The –OH lets it hydrogen-bond with water, which is why alcohol dissolves in water so well.',
  },
  ethene: {
    polarity: 'Nonpolar (planar, symmetric)',
    hybridization: 'sp2 (both carbons)',
    geometry: 'Planar, ~120°',
    bonding: 'One C=C double bond (one σ + one π) and four C–H bonds. The π bond locks the molecule planar.',
    student: 'Ethene is flat. Its double bond is made of one σ bond and one π bond, and the π bond stops rotation, keeping the molecule planar.',
  },
  ethyne: {
    polarity: 'Nonpolar (linear, symmetric)',
    hybridization: 'sp (both carbons)',
    geometry: 'Linear, 180°',
    bonding: 'One C≡C triple bond (one σ + two π). The sp hybridisation makes it linear.',
    student: 'Ethyne (acetylene) is a straight line. Its triple bond is one σ plus two π bonds, and the sp hybrid carbons force a 180° angle.',
  },
  methanol: {
    polarity: 'Polar (–OH group)',
    hybridization: 'sp3',
    geometry: 'Tetrahedral around C; bent around O',
    bonding: 'C–O and O–H bonds; hydrogen-bond donor/acceptor.',
    student: 'Methanol is like methane with one H swapped for –OH. The –OH makes it polar and water-soluble, but toxic.',
  },
  glucose: {
    polarity: 'Highly polar (five –OH groups)',
    hybridization: 'sp3 (ring carbons and oxygens)',
    geometry: 'Chair/pyranose ring (6-membered)',
    bonding: 'Cyclic hemiacetal; multiple O–H groups give extensive hydrogen bonding.',
    student: 'Glucose mostly exists as a 6-membered ring with five –OH groups. All those –OH groups let it hydrogen-bond, so glucose dissolves easily in water.',
  },
  caffeine: {
    polarity: 'Moderately polar (carbonyls + ring nitrogens)',
    hybridization: 'sp2 (fused aromatic purine ring)',
    geometry: 'Planar fused bicyclic ring',
    bonding: 'Purine ring with two carbonyls and three N-methyl groups; conjugated π system.',
    student: 'Caffeine has a flat fused-ring system (a purine) with carbonyls and nitrogens. Its moderate polarity lets it cross into the brain and block adenosine receptors.',
  },
  aspirin: {
    polarity: 'Polar (carboxylic acid + ester)',
    hybridization: 'sp2 (ring + carbonyls), sp3 (methyl)',
    geometry: 'Planar aromatic ring with ester and acid substituents',
    bonding: 'Benzene ring bearing an acetyl ester (–OCOCH3) and a carboxylic acid (–COOH).',
    student: 'Aspirin is a benzene ring with two groups: an ester and a carboxylic acid. The acid is what irritates the stomach; the ester blocks an enzyme that makes pain signals.',
  },
}

export interface MoleculeAnalysis {
  functionalGroups: string[]
  polarity: string
  hybridization: string
  geometry: string
  bondingExplanation: string
  studentExplanation: string
  safetyNotes: string[]
  estimated: boolean
}

// Conservative safety notes based on element/function-group presence
function safetyNotesFor(mol: MoleculeData, groups: string[]): string[] {
  const notes: string[] = []
  const f = (mol.formula ?? '').toLowerCase()
  const s = (mol.canonicalSmiles ?? '').toLowerCase()

  if (groups.includes('Carboxylic acid') || groups.includes('Aldehyde')) {
    notes.push('Contains a reactive carbonyl/acid group — handle as a mild irritant; wear gloves.')
  }
  if (groups.includes('Alcohol') && f.includes('c')) {
    notes.push('Alcohols are flammable — keep away from open flames.')
  }
  if (/\b(benzene|c6h6|aromatic)\b/i.test(mol.name) || s.startsWith('c1')) {
    notes.push('Aromatic solvents such as benzene are carcinogenic — avoid inhalation and skin contact.')
  }
  if (/[FI]/.test(f) && /(F|I)/.test(mol.formula ?? '')) {
    notes.push('Contains halogen — check specific halogen compound hazards before handling.')
  }
  if (groups.includes('Nitro')) {
    notes.push('Nitro compounds can be energetic/explosive — treat as potentially hazardous.')
  }
  if (/\b(caffeine)\b/i.test(mol.name)) {
    notes.push('Caffeine is a stimulant; the pure compound is toxic in high doses.')
  }
  if (notes.length === 0) {
    notes.push('No specific hazard rule matched. Always consult the SDS and PubChem safety data before handling any chemical.')
  }
  notes.push('Note: these are rule-based hints, not a substitute for the official Safety Data Sheet (SDS).')
  return notes
}

function estimateFromFormula(
  mol: MoleculeData,
  groups: string[]
): KnownAnalysis {
  const counts = parseFormula(mol.formula ?? '')
  const hasO = (counts.O ?? 0) > 0
  const hasN = (counts.N ?? 0) > 0
  const onlyCH = Object.keys(counts).every((k) => k === 'C' || k === 'H')
  const isSymmetricSmall =
    (counts.C === 1 && (counts.H ?? 0) === 4) || // methane
    (counts.C === 1 && (counts.O ?? 0) === 2) // CO2

  let polarity = 'Estimated: polar (contains electronegative atoms / asymmetric bonds)'
  if (onlyCH) polarity = 'Estimated: nonpolar (hydrocarbons are generally nonpolar)'
  else if (isSymmetricSmall) polarity = 'Estimated: nonpolar (symmetric, dipoles cancel)'

  let hybridization = 'Estimated: sp3 for saturated single-bonded centres'
  if (groups.includes('Alkene (C=C)') || groups.includes('Aromatic ring')) {
    hybridization = 'Estimated: sp2 at unsaturated/aromatic carbons'
  } else if (groups.includes('Alkyne (C≡C)')) {
    hybridization = 'Estimated: sp at triple-bonded carbons'
  }

  let geometry = 'Estimated from formula — confirm with the 3D structure above'
  if (onlyCH) geometry = 'Estimated: tetrahedral carbons (saturated hydrocarbon)'
  if (hasO && counts.H && counts.H >= 1 && counts.O === 1 && (counts.C ?? 0) <= 1) {
    geometry = 'Estimated: bent around oxygen (two lone pairs)'
  }

  const bonding = `The formula ${
    mol.formula ?? '—'
  } contains ${Object.entries(counts)
    .map(([k, v]) => `${v} × ${ELEMENTS[k]?.name ?? k}`)
    .join(', ')}. Bonding is described by ${
    onlyCH ? 'nonpolar covalent C–H bonds' : 'covalent bonds with polar character where electronegative atoms are present'
  }${hasO || hasN ? ' and hydrogen-bonding capability via O/N' : ''}.`

  const student = `This molecule (${
    mol.formula ?? '—'
  }) is built from ${Object.entries(counts)
    .map(([k, v]) => `${v} ${ELEMENTS[k]?.name ?? k}${v > 1 ? ' atoms' : ' atom'}`)
    .join(', ')}. ${
    onlyCH
      ? 'Being a hydrocarbon it is nonpolar and does not mix well with water.'
      : hasO || hasN
        ? 'It contains electronegative atoms (O/N), so it is likely polar and can hydrogen-bond with water.'
        : ''
  }`

  return { polarity, hybridization, geometry, bonding, student }
}

export function analyzeMolecule(mol: MoleculeData): MoleculeAnalysis {
  const groups = detectFunctionalGroups(mol.canonicalSmiles)
  const key = mol.name.toLowerCase()
  const known = KNOWN[key] ?? KNOWN[(mol.formula ?? '').toLowerCase()]

  const base = known ?? estimateFromFormula(mol, groups)

  return {
    functionalGroups: groups,
    polarity: base.polarity,
    hybridization: base.hybridization,
    geometry: base.geometry,
    bondingExplanation: base.bonding,
    studentExplanation: base.student,
    safetyNotes: safetyNotesFor(mol, groups),
    estimated: !known,
  }
}
