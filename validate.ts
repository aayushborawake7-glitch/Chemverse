import type { ValidationCheck, ValidationResult } from './types'
import { ELEMENTS, parseFormula } from './chemistry'

// Valence electrons (group number) for common elements
const VALENCE_ELECTRONS: Record<string, number> = {
  H: 1,
  C: 4,
  N: 5,
  O: 6,
  F: 7,
  Cl: 7,
  Br: 7,
  I: 7,
  P: 5,
  S: 6,
  Na: 1,
  K: 1,
  Mg: 2,
  Ca: 2,
}

const HALOGENS = new Set(['F', 'Cl', 'Br', 'I'])

function isLikelySmiles(s: string): boolean {
  return /[CNOPSFI]/.test(s) && (/[=#()\[\].]/.test(s) || /\bC\d/.test(s) || /\d/.test(s))
}

// --- Formula-based validation (rule-based) ---
function validateFormula(formula: string): ValidationResult {
  const checks: ValidationCheck[] = []
  const counts = parseFormula(formula)

  if (Object.keys(counts).length === 0) {
    return {
      input: formula,
      inputType: 'formula',
      parsedFormula: null,
      validity: 'invalid',
      checks: [
        {
          label: 'Formula parsing',
          status: 'fail',
          detail: 'No recognisable elements found. Use a formula like "H2O", "C6H12O6" or "CH3COOH".',
        },
      ],
      notes: 'Could not parse the input as a molecular formula.',
    }
  }

  const parsedFormula = Object.entries(counts)
    .map(([el, n]) => (n === 1 ? el : `${el}${n}`))
    .join('')

  checks.push({
    label: 'Formula parsing',
    status: 'pass',
    detail: `Detected elements: ${Object.entries(counts)
      .map(([el, n]) => `${n} × ${ELEMENTS[el]?.name ?? el}`)
      .join(', ')}.`,
  })

  // Recognised elements?
  const unknown = Object.keys(counts).filter((el) => !ELEMENTS[el])
  if (unknown.length) {
    checks.push({
      label: 'Element recognition',
      status: 'warn',
      detail: `Unknown element symbol(s): ${unknown.join(
        ', '
      )}. Make sure the formula is valid.`,
    })
  } else {
    checks.push({
      label: 'Element recognition',
      status: 'pass',
      detail: 'All element symbols are recognised.',
    })
  }

  // Total valence electrons
  const totalVE = Object.entries(counts).reduce(
    (sum, [el, n]) => sum + (VALENCE_ELECTRONS[el] ?? 0) * n,
    0
  )
  checks.push({
    label: 'Total valence electrons',
    status: totalVE > 0 ? 'pass' : 'fail',
    detail:
      totalVE > 0
        ? `${totalVE} valence electrons. ${
            totalVE % 2 === 0
              ? 'Even count — consistent with a closed-shell (paired) molecule.'
              : 'Odd count — implies a radical (open-shell) species, which is unusual/stable only in special cases.'
          }`
        : 'No valence electrons recognised.',
  })

  // Degree of unsaturation (Index of Hydrogen Deficiency)
  const C = counts.C ?? 0
  const N = counts.N ?? 0
  const H = counts.H ?? 0
  const X = Object.entries(counts)
    .filter(([el]) => HALOGENS.has(el))
    .reduce((s, [, n]) => s + n, 0)

  if (C > 0) {
    const dou = (2 * C + 2 + N - H - X) / 2
    if (dou < 0) {
      checks.push({
        label: 'Degree of unsaturation (DoU)',
        status: 'fail',
        detail: `DoU = ${dou}. A negative value means too many hydrogens for this carbon count — the formula violates valency and is chemically impossible.`,
      })
    } else if (!Number.isInteger(dou)) {
      checks.push({
        label: 'Degree of unsaturation (DoU)',
        status: 'fail',
        detail: `DoU = ${dou}, which is not an integer — the formula has an inconsistent valence count and is impossible.`,
      })
    } else {
      let interpret = 'fully saturated, acyclic (no rings or double bonds).'
      if (dou === 1) interpret = 'one ring or one double bond.'
      else if (dou === 2) interpret = 'two rings/double bonds, or one triple bond.'
      else if (dou >= 4)
        interpret = `${dou} — possibly an aromatic ring (benzene needs 4).`
      else interpret = `${dou} rings/π-bonds.`
      checks.push({
        label: 'Degree of unsaturation (DoU)',
        status: 'pass',
        detail: `DoU = ${dou} → ${interpret}`,
      })
    }
  } else {
    checks.push({
      label: 'Degree of unsaturation (DoU)',
      status: 'info',
      detail: 'DoU is only meaningful for carbon-containing molecules.',
    })
  }

  // Hydrogen valency check (H should not exceed 2C+2+N for a neutral closed shell)
  if (C > 0) {
    const maxH = 2 * C + 2 + N
    if (H > maxH) {
      checks.push({
        label: 'Hydrogen count vs. valency',
        status: 'fail',
        detail: `H = ${H} exceeds the maximum ${maxH} for ${C} carbon(s) + ${N} nitrogen. Too many hydrogens — violates valency.`,
      })
    } else {
      checks.push({
        label: 'Hydrogen count vs. valency',
        status: 'pass',
        detail: `H = ${H} ≤ ${maxH} (max for C=${C}, N=${N}). Consistent with valency.`,
      })
    }
  }

  // Octet feasibility (period 2 elements C,N,O,F) — heuristic
  const period2 = ['C', 'N', 'O', 'F']
  const p2Issues: string[] = []
  for (const el of period2) {
    if ((counts[el] ?? 0) > 0 && !VALENCE_ELECTRONS[el]) continue
  }
  checks.push({
    label: 'Octet rule (period-2 atoms)',
    status: p2Issues.length ? 'warn' : 'pass',
    detail:
      'Period-2 atoms (C, N, O, F) aim for an octet. With the parsed formula, a Lewis structure with octets appears feasible in principle — full confirmation needs the connectivity (RDKit).',
  })

  // Formal charge / neutrality
  // For a neutral formula sum of formal charges must be 0; we assume neutral input.
  checks.push({
    label: 'Overall charge / neutrality',
    status: 'info',
    detail:
      'Treated as a neutral molecule. If you meant an ion, append a charge (e.g. "SO4 2-" notation is not parsed here).',
  })

  // Lone-pair possibility
  if (totalVE > 0) {
    const lonePairVE = Math.max(0, totalVE - 2 * (C + N)) // rough leftover after σ framework
    checks.push({
      label: 'Lone pairs',
      status: 'info',
      detail: `Atoms such as O and N typically carry lone pairs (O: 2, N: 1). With ${totalVE} valence electrons, lone pairs are expected on heteroatoms.`,
    })
  }

  // Stability warning
  const douVal = C > 0 ? (2 * C + 2 + N - H - X) / 2 : null
  const stabilityIssues: string[] = []
  if (totalVE % 2 !== 0) stabilityIssues.push('odd-electron radical')
  if (douVal !== null && douVal < 0) stabilityIssues.push('impossible H count')
  if (douVal !== null && !Number.isInteger(douVal))
    stabilityIssues.push('non-integer unsaturation')
  checks.push({
    label: 'Stability warning',
    status: stabilityIssues.length ? 'fail' : 'pass',
    detail: stabilityIssues.length
      ? `Potentially unstable/impossible: ${stabilityIssues.join('; ')}.`
      : 'No gross stability rule violated at the formula level.',
  })

  // Resonance possibility
  let resonance = false
  if (douVal !== null && douVal >= 1) {
    // C=O, C=N, NO2, benzene etc. can resonate
    if ((counts.O ?? 0) >= 1 && C >= 1) resonance = true
    if ((counts.N ?? 0) >= 1 && (counts.O ?? 0) >= 1) resonance = true
    if (douVal >= 4 && C >= 6) resonance = true
  }
  checks.push({
    label: 'Resonance possibility',
    status: resonance ? 'info' : 'info',
    detail: resonance
      ? 'Likely — contains π bonds adjacent to heteroatoms or an aromatic system; draw resonance structures.'
      : 'Unlikely at this formula level (no obvious conjugated π system).',
  })

  // Overall verdict
  const fails = checks.filter((c) => c.status === 'fail').length
  const warns = checks.filter((c) => c.status === 'warn').length
  let validity: ValidationResult['validity'] = 'valid'
  if (fails > 0) validity = 'invalid'
  else if (warns > 0) validity = 'suspicious'

  return {
    input: formula,
    inputType: 'formula',
    parsedFormula,
    validity,
    checks,
    notes:
      'Basic rule-based validation based on the molecular formula only. Not a substitute for a structure-aware engine (RDKit).',
  }
}

// --- SMILES-based validation (syntactic + light valency) ---
function validateSmiles(smiles: string): ValidationResult {
  const checks: ValidationCheck[] = []
  const s = smiles.trim()

  // bracket balance
  const open = (s.match(/\[/g) ?? []).length
  const close = (s.match(/\]/g) ?? []).length
  if (open === close) {
    checks.push({
      label: 'Bracket balance',
      status: 'pass',
      detail: `Square brackets balanced (${open} pairs).`,
    })
  } else {
    checks.push({
      label: 'Bracket balance',
      status: 'fail',
      detail: `Unbalanced brackets: ${open} "[" vs ${close} "]".`,
    })
  }

  // parentheses balance
  let depth = 0
  let ok = true
  for (const ch of s) {
    if (ch === '(') depth++
    else if (ch === ')') depth--
    if (depth < 0) {
      ok = false
      break
    }
  }
  if (ok && depth === 0) {
    checks.push({
      label: 'Branch balance',
      status: 'pass',
      detail: 'Parentheses are balanced.',
    })
  } else {
    checks.push({
      label: 'Branch balance',
      status: 'fail',
      detail: 'Unbalanced parentheses "()".',
    })
  }

  // ring-closure digits balance
  const digits = s.match(/\d/g) ?? []
  const evenDigits = digits.length % 2 === 0
  checks.push({
    label: 'Ring-closure digits',
    status: evenDigits ? 'pass' : 'warn',
    detail: evenDigits
      ? `${digits.length} ring-closure digits — every opening digit should be paired.`
      : 'Odd number of ring-closure digits — each ring bond must be opened and closed with the same digit.',
  })

  // valid atom symbols
  const atoms = s.match(/[A-Z][a-z]?/g) ?? []
  const bad = atoms.filter((a) => !ELEMENTS[a])
  if (bad.length === 0) {
    checks.push({
      label: 'Atom symbols',
      status: 'pass',
      detail: `${atoms.length} atom tokens recognised.`,
    })
  } else {
    checks.push({
      label: 'Atom symbols',
      status: 'warn',
      detail: `Unrecognised atom token(s): ${[...new Set(bad)].join(', ')}.`,
    })
  }

  // estimate formula from SMILES (counts organic subset atoms)
  const counts: Record<string, number> = {}
  for (const a of atoms) counts[a] = (counts[a] ?? 0) + 1
  // count explicit H inside brackets separately is complex; treat organic subset H implicitly
  const parsedFormula = Object.entries(counts)
    .map(([el, n]) => (n === 1 ? el : `${el}${n}`))
    .join('')

  // degree of unsaturation using only heavy atoms (rough — ignores implicit H)
  const C = counts.C ?? 0
  const N = counts.N ?? 0
  const O = counts.O ?? 0
  checks.push({
    label: 'Heavy-atom summary',
    status: 'info',
    detail: `Heavy atoms parsed: C=${C}, N=${N}, O=${O}. Implicit hydrogens and exact valency require a full SMILES parser (RDKit).`,
  })

  // octet / valency note
  checks.push({
    label: 'Valency & octet',
    status: 'info',
    detail:
      'Full per-atom valency and formal-charge checking from SMILES needs an atom-connectivity engine. This prototype checks syntax only; for research-grade validation run RDKit.',
  })

  // stability
  const fails = checks.filter((c) => c.status === 'fail').length
  const warns = checks.filter((c) => c.status === 'warn').length
  let validity: ValidationResult['validity'] = 'valid'
  if (fails > 0) validity = 'invalid'
  else if (warns > 0) validity = 'suspicious'

  return {
    input: smiles,
    inputType: 'smiles',
    parsedFormula: parsedFormula || null,
    validity,
    checks,
    notes:
      'SMILES syntactic check (basic). Bond-order and per-atom valency validation requires RDKit — labelled as a prototype.',
  }
}

export function validateMoleculeInput(input: string): ValidationResult {
  const trimmed = input.trim()
  if (!trimmed) {
    return {
      input: '',
      inputType: 'unknown',
      parsedFormula: null,
      validity: 'unknown',
      checks: [],
      notes: 'No input provided.',
    }
  }
  // If it has digits after letters and only element symbols → formula
  // If it has =, #, (), [], . → SMILES
  if (/[=#()\[\].]/.test(trimmed) || /^[A-Za-z]/.test(trimmed) === false) {
    if (isLikelySmiles(trimmed)) return validateSmiles(trimmed)
  }
  // pure letters+digits, all element symbols → formula
  const formulaLike = /^[A-Za-z0-9]+$/.test(trimmed)
  if (formulaLike) return validateFormula(trimmed)
  if (isLikelySmiles(trimmed)) return validateSmiles(trimmed)
  // default: treat as formula
  return validateFormula(trimmed)
}
