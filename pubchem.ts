import type {
  MoleculeData,
  PubChemPropertyResponse,
  PubChemSynonymsResponse,
} from './types'

const PUBCHEM = 'https://pubchem.ncbi.nlm.nih.gov/rest/pug'

async function fetchJson<T>(url: string, timeoutMs = 12000): Promise<T | null> {
  const ctrl = new AbortController()
  const t = setTimeout(() => ctrl.abort(), timeoutMs)
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { Accept: 'application/json' },
    })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  } finally {
    clearTimeout(t)
  }
}

async function fetchText(url: string, timeoutMs = 12000): Promise<string | null> {
  const ctrl = new AbortController()
  const t = setTimeout(() => ctrl.abort(), timeoutMs)
  try {
    const res = await fetch(url, { signal: ctrl.signal })
    if (!res.ok) return null
    return await res.text()
  } catch {
    return null
  } finally {
    clearTimeout(t)
  }
}

function looksLikeSmiles(s: string): boolean {
  // crude SMILES heuristic: contains bond/atom symbols typical of SMILES
  return /[CNOPSFIcnopsfiB]/.test(s) && /[=#()\[\]]|\bC\d|\bC[CNOPSF]/.test(s)
}

async function getPropertiesBy(
  namespace: 'name' | 'smiles' | 'cid',
  value: string
): Promise<{
  cid: number | null
  formula: string | null
  mw: string | null
  iupac: string | null
  smiles: string | null
  inchikey: string | null
} | null> {
  const props =
    'MolecularFormula,MolecularWeight,IUPACName,CanonicalSMILES,IsomericSMILES,ConnectivitySMILES,InChIKey'
  let url: string
  if (namespace === 'cid') {
    url = `${PUBCHEM}/compound/cid/${encodeURIComponent(
      value
    )}/property/${props}/JSON`
  } else {
    url = `${PUBCHEM}/compound/${namespace}/${encodeURIComponent(
      value
    )}/property/${props}/JSON`
  }
  const data = await fetchJson<PubChemPropertyResponse>(url)
  const p = data?.PropertyTable?.Properties?.[0]
  if (!p) return null
  return {
    cid: p.CID ?? null,
    formula: p.MolecularFormula ?? null,
    mw: p.MolecularWeight ?? null,
    iupac: p.IUPACName ?? null,
    smiles: p.CanonicalSMILES ?? p.IsomericSMILES ?? p.ConnectivitySMILES ?? null,
    inchikey: p.InChIKey ?? null,
  }
}

async function getSynonyms(cid: number): Promise<string[]> {
  const data = await fetchJson<PubChemSynonymsResponse>(
    `${PUBCHEM}/compound/cid/${cid}/synonyms/JSON`
  )
  const syns = data?.InformationList?.Information?.[0]?.Synonym ?? []
  // trim and de-duplicate, keep first 12
  const seen = new Set<string>()
  const out: string[] = []
  for (const s of syns) {
    const v = String(s).trim()
    if (!v || seen.has(v.toLowerCase())) continue
    seen.add(v.toLowerCase())
    out.push(v)
    if (out.length >= 12) break
  }
  return out
}

async function get3DSdf(cid: number): Promise<string | null> {
  return fetchText(`${PUBCHEM}/compound/cid/${cid}/SDF?record_type=3d`)
}

// --- Fallback dataset (curated, real geometry for common molecules) ---
// Used only when PubChem is unreachable. Clearly labeled as fallback.
const FALLBACK: Record<
  string,
  {
    name: string
    formula: string
    mw: string
    iupac: string
    smiles: string
    synonyms: string[]
    sdf3d: string | null
  }
> = {
  water: {
    name: 'Water',
    formula: 'H2O',
    mw: '18.015',
    iupac: 'oxidane',
    smiles: 'O',
    synonyms: ['Water', 'H2O', 'Dihydrogen oxide', 'Oxidane', 'Aqua'],
    sdf3d: `water
     RDKit          3D

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.1173 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.7572   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000   -0.7572   -0.4692 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
M  END
$$$$`,
  },
  methane: {
    name: 'Methane',
    formula: 'CH4',
    mw: '16.043',
    iupac: 'methane',
    smiles: 'C',
    synonyms: ['Methane', 'CH4', 'Marsh gas', 'Methyl hydride'],
    sdf3d: `methane
     RDKit          3D

  5  4  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.6289    0.6289    0.6289 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.6289   -0.6289   -0.6289 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6289    0.6289   -0.6289 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.6289   -0.6289    0.6289 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
  1  5  1  0
M  END
$$$$`,
  },
  benzene: {
    name: 'Benzene',
    formula: 'C6H6',
    mw: '78.114',
    iupac: 'benzene',
    smiles: 'c1ccccc1',
    synonyms: ['Benzene', 'C6H6', 'Benzol', 'Cyclohexatriene'],
    sdf3d: `benzene
     RDKit          3D

 12 12  0  0  0  0  0  0  0  0999 V2000
    1.4000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.7000    1.2124    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7000    1.2124    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -1.4000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
   -0.7000   -1.2124    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.7000   -1.2124    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    2.4800    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2400    2.1495    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2400    2.1495    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.4800    0.0000    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.2400   -2.1495    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.2400   -2.1495    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  2  3  1  0
  3  4  2  0
  4  5  1  0
  5  6  2  0
  6  1  1  0
  1  7  1  0
  2  8  1  0
  3  9  1  0
  4 10  1  0
  5 11  1  0
  6 12  1  0
M  END
$$$$`,
  },
  ammonia: {
    name: 'Ammonia',
    formula: 'H3N',
    mw: '17.031',
    iupac: 'azane',
    smiles: 'N',
    synonyms: ['Ammonia', 'NH3', 'Azane', 'Spirit of hartshorn'],
    sdf3d: `ammonia
     RDKit          3D

  4  3  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.1161 N   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.9397   -0.2716 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.8138   -0.4698   -0.2716 H   0  0  0  0  0  0  0  0  0  0  0  0
   -0.8138   -0.4698   -0.2716 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  1  3  1  0
  1  4  1  0
M  END
$$$$`,
  },
  'carbon dioxide': {
    name: 'Carbon Dioxide',
    formula: 'CO2',
    mw: '44.009',
    iupac: 'carbon dioxide',
    smiles: 'O=C=O',
    synonyms: ['Carbon dioxide', 'CO2', 'Dry ice', 'Carbonic anhydride'],
    sdf3d: `carbon dioxide
     RDKit          3D

  3  2  0  0  0  0  0  0  0  0999 V2000
    0.0000    0.0000    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000    1.1600 O   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.0000   -1.1600 O   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  2  0
  1  3  2  0
M  END
$$$$`,
  },
  ethanol: {
    name: 'Ethanol',
    formula: 'C2H6O',
    mw: '46.069',
    iupac: 'ethanol',
    smiles: 'CCO',
    synonyms: ['Ethanol', 'Ethyl alcohol', 'Alcohol', 'Grain alcohol'],
    sdf3d: `ethanol
     RDKit          3D

  9  8  0  0  0  0  0  0  0  0999 V2000
   -1.2304    0.0217    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.0000    0.6264    0.0000 C   0  0  0  0  0  0  0  0  0  0  0  0
    0.9019   -0.3006    0.0000 O   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3182    0.6408    0.8859 H   0  0  0  0  0  0  0  0  0  0  0  0
   -1.3182    0.6408   -0.8859 H   0  0  0  0  0  0  0  0  0  0  0  0
   -2.0636   -0.7857    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0848    1.2791    0.8819 H   0  0  0  0  0  0  0  0  0  0  0  0
    0.0848    1.2791   -0.8819 H   0  0  0  0  0  0  0  0  0  0  0  0
    1.7417    0.2067    0.0000 H   0  0  0  0  0  0  0  0  0  0  0  0
  1  2  1  0
  2  3  1  0
  1  4  1  0
  1  5  1  0
  1  6  1  0
  2  7  1  0
  2  8  1  0
  3  9  1  0
M  END
$$$$`,
  },
  caffeine: {
    name: 'Caffeine',
    formula: 'C8H10N4O2',
    mw: '194.194',
    iupac: '1,3,7-trimethylpurine-2,6-dione',
    smiles: 'Cn1c(=O)c2c(ncn2C)n(C)c1=O',
    synonyms: ['Caffeine', '1,3,7-Trimethylxanthine', 'Theine', 'Guaranine'],
    sdf3d: null, // too large to hand-build accurately; PubChem provides it
  },
  aspirin: {
    name: 'Aspirin',
    formula: 'C9H8O4',
    mw: '180.158',
    iupac: '2-acetyloxybenzoic acid',
    smiles: 'CC(=O)Oc1ccccc1C(=O)O',
    synonyms: ['Aspirin', 'Acetylsalicylic acid', '2-acetoxybenzoic acid'],
    sdf3d: null,
  },
  glucose: {
    name: 'Glucose',
    formula: 'C6H12O6',
    mw: '180.156',
    iupac: '(3R,4S,5S,6R)-6-(hydroxymethyl)oxane-2,3,4,5-tetrol',
    smiles: 'OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O',
    synonyms: ['Glucose', 'Dextrose', 'Grape sugar', 'Blood sugar'],
    sdf3d: null,
  },
}

function fallbackFor(query: string): MoleculeData | null {
  const key = query.trim().toLowerCase()
  const fb =
    FALLBACK[key] ??
    Object.values(FALLBACK).find(
      (f) =>
        f.name.toLowerCase() === key ||
        f.formula.toLowerCase() === key ||
        f.smiles.toLowerCase() === key
    )
  if (!fb) return null
  return {
    cid: null,
    name: fb.name,
    query,
    formula: fb.formula,
    molecularWeight: fb.mw,
    iupacName: fb.iupac,
    canonicalSmiles: fb.smiles,
    inChIKey: null,
    synonyms: fb.synonyms,
    sdf3d: fb.sdf3d,
    sdf2d: null,
    image2dUrl: null,
    source: 'fallback',
  }
}

export async function fetchMolecule(query: string): Promise<MoleculeData> {
  const trimmed = query.trim()
  if (!trimmed) throw new Error('Empty query')

  const smilesInput = looksLikeSmiles(trimmed)

  // Try by name or SMILES
  const ns = smilesInput ? 'smiles' : 'name'
  const props = await getPropertiesBy(ns, trimmed)

  if (props && props.cid) {
    const [synonyms, sdf3d] = await Promise.all([
      getSynonyms(props.cid),
      get3DSdf(props.cid),
    ])
    return {
      cid: props.cid,
      name: trimmed,
      query: trimmed,
      formula: props.formula,
      molecularWeight: props.mw,
      iupacName: props.iupac,
      canonicalSmiles: props.smiles,
      inChIKey: props.inchikey,
      synonyms: synonyms.length ? synonyms : [trimmed],
      sdf3d,
      sdf2d: null,
      image2dUrl: `${PUBCHEM}/compound/cid/${props.cid}/PNG`,
      source: 'pubchem',
    }
  }

  // Fallback: maybe input was a SMILES that PubChem rejected; try as name
  if (smilesInput) {
    const props2 = await getPropertiesBy('name', trimmed)
    if (props2 && props2.cid) {
      const [synonyms, sdf3d] = await Promise.all([
        getSynonyms(props2.cid),
        get3DSdf(props2.cid),
      ])
      return {
        cid: props2.cid,
        name: props2.iupac ?? trimmed,
        query: trimmed,
        formula: props2.formula,
        molecularWeight: props2.mw,
        iupacName: props2.iupac,
        canonicalSmiles: props2.smiles,
        inChIKey: props2.inchikey,
        synonyms: synonyms.length ? synonyms : [trimmed],
        sdf3d,
        sdf2d: null,
        image2dUrl: `${PUBCHEM}/compound/cid/${props2.cid}/PNG`,
        source: 'pubchem',
      }
    }
  }

  // Use curated fallback if available
  const fb = fallbackFor(trimmed)
  if (fb) return fb

  throw new Error(
    `No compound found for "${trimmed}". Try a common name like water, ethanol, benzene, caffeine, aspirin, or glucose.`
  )
}
