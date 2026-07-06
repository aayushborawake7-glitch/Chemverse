import type { ReactionTemplate } from './types'

export const REACTIONS: ReactionTemplate[] = [
  {
    id: 'neutralization',
    title: 'Acid–Base Neutralization',
    category: 'Acid–Base',
    difficulty: 'Beginner',
    summary:
      'A strong acid reacts with a strong base to form a salt and water — the net ionic reaction is simply H+ + OH− → H2O.',
    reactants: [
      { name: 'Hydrochloric acid', formula: 'HCl' },
      { name: 'Sodium hydroxide', formula: 'NaOH' },
    ],
    products: [
      { name: 'Sodium chloride', formula: 'NaCl' },
      { name: 'Water', formula: 'H2O' },
    ],
    balancedEquation: 'HCl(aq) + NaOH(aq) → NaCl(aq) + H2O(l)',
    conditions:
      'Aqueous solution, room temperature. ΔH ≈ −57.1 kJ mol⁻¹ (strong acid + strong base).',
    mechanism: [
      {
        title: 'Dissociation',
        description:
          'HCl and NaOH are strong electrolytes; they are already fully dissociated: HCl → H⁺ + Cl⁻, NaOH → Na⁺ + OH⁻.',
        arrow: 'No covalent bond breaking needed — ions are free in solution.',
      },
      {
        title: 'Proton transfer',
        description:
          'The oxonium/hydronium ion H₃O⁺ donates a proton to OH⁻. The H–O bond of H₃O⁺ breaks heterolytically; the lone pair on OH⁻ forms the new O–H bond of water.',
        arrow: 'Curved arrow from an OH⁻ lone pair → H of H₃O⁺; second arrow from O–H bond → O.',
      },
      {
        title: 'Salt remains',
        description:
          'Na⁺ and Cl⁻ are spectator ions — they stay dissolved. The net ionic equation is H⁺(aq) + OH⁻(aq) → H2O(l).',
      },
    ],
    electronMovement:
      'This is a Brønsted proton transfer. The base (OH⁻) uses a lone pair to attack the acidic proton; the bonding electron pair of the old O–H bond returns to oxygen, neutralising the charge.',
    energyProfile: [
      { label: 'Reactants', energy: 0 },
      { label: 'Transition state', energy: 18 },
      { label: 'Products', energy: -57 },
    ],
    studentMistakes: [
      'Forgetting that the salt stays as dissociated ions — no "NaCl molecule" forms in solution.',
      'Writing H⁺ instead of H₃O⁺; free protons do not exist in water.',
      'Assuming weak acids give the same ΔH — only strong acid + strong base gives ≈ −57 kJ mol⁻¹.',
    ],
    practiceQuestion: {
      question:
        'When 100 mL of 0.5 M HCl is mixed with 100 mL of 0.5 M NaOH, the temperature rises. What is the limiting reagent and how much water forms?',
      options: [
        'NaOH is limiting; 0.025 mol H2O forms',
        'HCl is limiting; 0.05 mol H2O forms',
        'Neither is limiting; 0.05 mol H2O forms',
        'HCl is limiting; 0.025 mol H2O forms',
      ],
      correctIndex: 2,
      explanation:
        'Moles HCl = 0.100 × 0.5 = 0.05 mol; moles NaOH = 0.05 mol. The 1:1 stoichiometry means neither is in excess, so 0.05 mol of H2O forms.',
    },
    tags: ['JEE', 'NEET', 'SAT', 'AP', 'thermochemistry'],
  },
  {
    id: 'combustion-methane',
    title: 'Combustion of Methane',
    category: 'Redox / Combustion',
    difficulty: 'Beginner',
    summary:
      'Complete combustion of methane releases a large amount of heat, producing CO2 and H2O. Carbon is oxidised (−4 → +4) and oxygen is reduced (0 → −2).',
    reactants: [
      { name: 'Methane', formula: 'CH4' },
      { name: 'Oxygen', formula: 'O2' },
    ],
    products: [
      { name: 'Carbon dioxide', formula: 'CO2' },
      { name: 'Water', formula: 'H2O' },
    ],
    balancedEquation: 'CH4(g) + 2 O2(g) → CO2(g) + 2 H2O(g)',
    conditions:
      'Ignition / spark, excess oxygen for complete combustion. ΔH ≈ −890 kJ mol⁻¹.',
    mechanism: [
      {
        title: 'Radical initiation',
        description:
          'A spark homolytically cleaves O2 into oxygen radicals. Methane C–H bonds are then attacked, generating methyl radicals (CH3•).',
        arrow: 'Single-barbed (fishhook) arrows show homolytic cleavage — one electron to each atom.',
      },
      {
        title: 'Propagation',
        description:
          'Methyl radicals react with O2 to form formaldehyde, formyl and hydroxyl radicals. The chain is branched, releasing heat rapidly.',
      },
      {
        title: 'Termination & oxidation',
        description:
          'Radicals combine and are fully oxidised to CO2 and H2O. With insufficient O2, partial combustion gives CO (and possibly C) instead.',
      },
    ],
    electronMovement:
      'Combustion is a free-radical redox chain. Carbon goes from oxidation state −4 in CH4 to +4 in CO2 (loses 8 e⁻); each O atom goes from 0 in O2 to −2 (gains 2 e⁻ per O).',
    energyProfile: [
      { label: 'Reactants', energy: 0 },
      { label: 'Ignition barrier', energy: 35 },
      { label: 'Products', energy: -890 },
    ],
    studentMistakes: [
      'Forgetting to balance oxygen atoms first — water needs a 2 in front.',
      'Confusing complete (CO2) with incomplete (CO/C) combustion when O2 is limited.',
      'Quoting ΔH per mole of O2 instead of per mole of CH4.',
    ],
    practiceQuestion: {
      question:
        'How many moles of O2 are required for the complete combustion of 2.5 mol of CH4, and what volume is that at STP?',
      options: ['2.5 mol O2 = 56 L', '5 mol O2 = 112 L', '10 mol O2 = 224 L', '1.25 mol O2 = 28 L'],
      correctIndex: 1,
      explanation:
        '1 mol CH4 needs 2 mol O2, so 2.5 mol CH4 needs 5.0 mol O2. At STP (1 mol = 22.4 L) that is 5 × 22.4 = 112 L.',
    },
    tags: ['JEE', 'NEET', 'SAT', 'AP', 'stoichiometry', 'redox'],
  },
  {
    id: 'esterification',
    title: 'Fischer Esterification',
    category: 'Organic — Condensation',
    difficulty: 'Intermediate',
    summary:
      'A carboxylic acid reacts with an alcohol under acid catalysis to form an ester and water. It is a reversible, equilibrium-limited reaction.',
    reactants: [
      { name: 'Acetic acid', formula: 'CH3COOH' },
      { name: 'Ethanol', formula: 'C2H5OH' },
    ],
    products: [
      { name: 'Ethyl acetate', formula: 'CH3COOC2H5' },
      { name: 'Water', formula: 'H2O' },
    ],
    balancedEquation: 'CH3COOH + C2H5OH  ⇌  CH3COOC2H5 + H2O',
    conditions:
      'Concentrated H2SO4 catalyst, reflux (~80–110 °C), excess alcohol or water removal drives the equilibrium forward.',
    mechanism: [
      {
        title: 'Protonation of carbonyl',
        description:
          'H⁺ protonates the carbonyl oxygen of the carboxylic acid, making the carbon more electrophilic.',
        arrow: 'Curved arrow: lone pair on =O → H⁺.',
      },
      {
        title: 'Nucleophilic addition',
        description:
          'The alcohol oxygen attacks the activated carbonyl carbon, forming a tetrahedral intermediate with two –OH groups and one –OR group.',
        arrow: 'Curved arrow: alcohol O lone pair → carbonyl C; π electrons → O.',
      },
      {
        title: 'Proton transfer',
        description:
          'A proton is shuttled so that one –OH becomes a good leaving group (–OH2⁺).',
      },
      {
        title: 'Elimination & deprotonation',
        description:
          'Water leaves, reforming the C=O, and loss of H⁺ gives the neutral ester.',
        arrow: 'Curved arrow: C–OH2⁺ bond → leaves as H2O; then O–H bond → O to give ester.',
      },
    ],
    electronMovement:
      'Acid catalysis turns the poor –OH leaving group into neutral water. The nucleophilic alcohol attacks the electrophilic carbonyl carbon; the π bond temporarily breaks and reforms after water departs.',
    energyProfile: [
      { label: 'Reactants', energy: 0 },
      { label: 'TS1 (protonation + addition)', energy: 40 },
      { label: 'Tetrahedral intermediate', energy: 20 },
      { label: 'TS2 (water leaves)', energy: 48 },
      { label: 'Products (ester + H2O)', energy: 5 },
    ],
    studentMistakes: [
      'Drawing the alcohol attacking before the carbonyl is protonated (the carbonyl C is not electrophilic enough).',
      'Forgetting the reaction is reversible — equilibrium, not completion.',
      'Using base catalyst with the acid — that would deprotonate the acid and stop the reaction.',
    ],
    practiceQuestion: {
      question:
        'In Fischer esterification, which oxygen atom of the ester originally comes from the alcohol?',
      options: [
        'The carbonyl oxygen (C=O)',
        'The single-bonded alkoxy oxygen (C–O–R)',
        'Neither — both come from the acid',
        'Both oxygens come from the alcohol',
      ],
      correctIndex: 1,
      explanation:
        'Isotope-labelling experiments (using ¹⁸O-alcohol) show the alkoxy O in the ester originates from the alcohol; the carbonyl O stays from the acid, and the acid –OH leaves as water.',
    },
    tags: ['JEE', 'NEET', 'AP', 'organic', 'equilibrium'],
  },
  {
    id: 'alkene-addition',
    title: 'Electrophilic Addition to an Alkene',
    category: 'Organic — Addition',
    difficulty: 'Intermediate',
    summary:
      'Bromine adds across the C=C double bond of ethene via a cyclic bromonium ion to give 1,2-dibromoethane. The reaction decolourises bromine water — a classic alkene test.',
    reactants: [
      { name: 'Ethene', formula: 'C2H4' },
      { name: 'Bromine', formula: 'Br2' },
    ],
    products: [{ name: '1,2-Dibromoethane', formula: 'C2H4Br2' }],
    balancedEquation: 'CH2=CH2 + Br2 → CH2Br–CH2Br',
    conditions:
      'Room temperature, in an inert solvent (CCl4 or bromine water). No catalyst needed — the π bond is nucleophilic enough.',
    mechanism: [
      {
        title: 'π bond attacks Br2',
        description:
          'The electron-rich C=C π bond attacks one Br of Br2, polarising the Br–Br bond. Br–Br breaks heterolytically.',
        arrow: 'Curved arrow: C=C π → Br; Br–Br bond → Br⁻.',
      },
      {
        title: 'Bromonium ion forms',
        description:
          'A three-membered cyclic bromonium ion intermediate forms, with Br bridging both carbons. The other Br⁻ is released as the counter-ion.',
      },
      {
        title: 'Backside attack',
        description:
          'Br⁻ attacks one carbon from the side opposite the bromonium bridge (anti, backside), opening the ring and giving anti addition.',
        arrow: 'Curved arrow: Br⁻ lone pair → backside of C; C–Br bridge bond → Br.',
      },
    ],
    electronMovement:
      'The alkene π bond is the nucleophile; Br2 is the electrophile. Formation of the bridged bromonium ion forces the second Br⁻ to attack from the opposite face, so the two bromines end up anti (trans) to each other.',
    energyProfile: [
      { label: 'Reactants', energy: 0 },
      { label: 'TS1 (bromonium formation)', energy: 30 },
      { label: 'Bromonium intermediate', energy: 18 },
      { label: 'TS2 (ring opening)', energy: 28 },
      { label: 'Products', energy: -45 },
    ],
    studentMistakes: [
      'Drawing the two bromines adding syn (same side) — bromonium ion forces anti addition.',
      'Skipping the bromonium intermediate and forming a free carbocation (that would give a racemic mix, not the observed anti stereochemistry).',
      'Forgetting this is a test for unsaturation — bromine water decolourises only with C=C/C≡C.',
    ],
    practiceQuestion: {
      question:
        'When ethene reacts with Br2, the stereochemistry of the product is best described as:',
      options: ['Syn addition', 'Anti addition', 'Random — no stereocontrol', 'Markovnikov addition'],
      correctIndex: 1,
      explanation:
        'The cyclic bromonium ion blocks one face of the alkene; Br⁻ must attack from the opposite face, giving anti addition across the double bond.',
    },
    tags: ['JEE', 'NEET', 'AP', 'organic', 'stereochemistry'],
  },
  {
    id: 'sn1-sn2',
    title: 'SN1 vs SN2 Comparison',
    category: 'Organic — Substitution',
    difficulty: 'Advanced',
    summary:
      'Nucleophilic substitution follows two limiting pathways: SN1 (two steps via a carbocation, favoured by tertiary substrates) and SN2 (one concerted step, favoured by methyl/primary substrates).',
    reactants: [
      { name: 'tert-Butyl chloride (SN1)', formula: '(CH3)3CCl' },
      { name: 'Bromomethane (SN2)', formula: 'CH3Br' },
    ],
    products: [
      { name: 'tert-Butanol', formula: '(CH3)3COH' },
      { name: 'Methanol', formula: 'CH3OH' },
    ],
    balancedEquation:
      'SN1: (CH3)3CCl + H2O → (CH3)3COH + HCl\nSN2: CH3Br + OH⁻ → CH3OH + Br⁻',
    conditions:
      'SN1: polar protic solvent (water/ethanol), weak nucleophile. SN2: polar aprotic solvent (acetone/DMF), strong nucleophile, high [nucleophile].',
    mechanism: [
      {
        title: 'SN1 — Step 1: ionisation',
        description:
          'The C–Cl bond breaks heterolytically to give a planar tertiary carbocation and Cl⁻. This is the slow, rate-determining step.',
        arrow: 'Curved arrow: C–Cl bond → Cl, leaving (CH3)3C⁺.',
      },
      {
        title: 'SN1 — Step 2: nucleophilic capture',
        description:
          'Water attacks the flat carbocation from either face, giving a racemic (if chiral) product after deprotonation. Rate = k[substrate] — first order.',
      },
      {
        title: 'SN2 — concerted backside attack',
        description:
          'OH⁻ attacks the carbon opposite the leaving group. The C–Br bond breaks as the C–O bond forms, passing through a single pentacoordinate transition state. Rate = k[substrate][nucleophile] — second order.',
        arrow: 'Curved arrow: OH⁻ lone pair → C (backside); C–Br bond → Br.',
      },
    ],
    electronMovement:
      'SN1: the leaving group departs with the bonding pair first; the nucleophile attacks the empty p-orbital later. SN2: bond-making and bond-breaking happen simultaneously in one transition state — the nucleophile donates a lone pair as the leaving group takes the bonding pair.',
    energyProfile: [
      { label: 'SN1 reactants', energy: 0 },
      { label: 'SN1 ionisation TS', energy: 55 },
      { label: 'SN1 carbocation', energy: 30 },
      { label: 'SN1 product', energy: -15 },
      { label: 'SN2 reactants', energy: 5 },
      { label: 'SN2 concerted TS', energy: 40 },
      { label: 'SN2 product', energy: -20 },
    ],
    studentMistakes: [
      'Using a primary halide for SN1 — primary carbocations are too unstable; it will go SN2.',
      'Using a bulky nucleophile (e.g. tert-butoxide) and expecting SN2 — bulky bases give elimination (E2) instead.',
      'Forgetting SN1 gives racemisation (both faces) while SN2 gives inversion (Walden inversion).',
      'Confusing the rate laws: SN1 is unimolecular (1st order), SN2 is bimolecular (2nd order).',
    ],
    practiceQuestion: {
      question:
        'Which set of conditions favours an SN2 reaction on 1-bromobutane?',
      options: [
        'Dilute solution, weak nucleophile, polar protic solvent',
        'High [CN⁻], polar aprotic solvent (DMSO), primary substrate',
        'Strong heat, bulky base (t-BuOK)',
        'Aqueous ethanol, weak nucleophile, tertiary substrate',
      ],
      correctIndex: 1,
      explanation:
        'SN2 is favoured by a strong, unhindered nucleophile (CN⁻), a polar aprotic solvent (DMSO) that does not solvate the nucleophile, and a primary substrate with little steric hindrance.',
    },
    tags: ['JEE', 'NEET', 'AP', 'organic', 'kinetics', 'mechanism'],
  },
  {
    id: 'precipitation',
    title: 'Precipitation Reaction',
    category: 'Aqueous — Double Displacement',
    difficulty: 'Beginner',
    summary:
      'When two soluble salts exchange ions, an insoluble product may form and drop out of solution as a precipitate. Silver nitrate + sodium chloride gives a white precipitate of AgCl.',
    reactants: [
      { name: 'Silver nitrate', formula: 'AgNO3' },
      { name: 'Sodium chloride', formula: 'NaCl' },
    ],
    products: [
      { name: 'Silver chloride', formula: 'AgCl' },
      { name: 'Sodium nitrate', formula: 'NaNO3' },
    ],
    balancedEquation: 'AgNO3(aq) + NaCl(aq) → AgCl(s) ↓ + NaNO3(aq)',
    conditions:
      'Aqueous solutions mixed at room temperature. AgCl is insoluble (Ksp ≈ 1.8 × 10⁻¹⁰).',
    mechanism: [
      {
        title: 'Dissociation',
        description:
          'Both salts are strong electrolytes: AgNO3 → Ag⁺ + NO3⁻; NaCl → Na⁺ + Cl⁻.',
      },
      {
        title: 'Ion pairing & nucleation',
        description:
          'Ag⁺ and Cl⁻ attract strongly. When the ion product [Ag⁺][Cl⁻] exceeds Ksp, a stable nucleus of AgCl forms.',
        arrow: 'Electrostatic attraction — Ag⁺ (soft acid) binds Cl⁻ (soft base) strongly.',
      },
      {
        title: 'Crystal growth',
        description:
          'More Ag⁺/Cl⁻ ions join the nucleus, growing a white curdy precipitate. Na⁺ and NO3⁻ are spectator ions.',
      },
    ],
    electronMovement:
      'No covalent bonds break or form — this is an ionic/metathesis reaction driven by the very low solubility product of AgCl. The precipitate removes Ag⁺ and Cl⁻ from solution, pulling the equilibrium forward.',
    energyProfile: [
      { label: 'Reactants (dissolved ions)', energy: 0 },
      { label: 'Nucleation TS', energy: 12 },
      { label: 'Precipitate formed', energy: -65 },
    ],
    studentMistakes: [
      'Forgetting the (s) state symbol on AgCl — the precipitate is the whole point.',
      'Writing "AgCl2" or balancing charges wrongly; AgCl is 1:1.',
      'Missing that Na⁺ and NO3⁻ are spectators — the net ionic equation is Ag⁺ + Cl⁻ → AgCl(s).',
    ],
    practiceQuestion: {
      question:
        '25 mL of 0.10 M AgNO3 is mixed with excess NaCl. What mass of AgCl precipitates? (Molar mass AgCl ≈ 143.5 g mol⁻¹)',
      options: ['0.359 g', '0.717 g', '0.179 g', '1.435 g'],
      correctIndex: 0,
      explanation:
        'Moles Ag⁺ = 0.025 × 0.10 = 0.0025 mol. With excess Cl⁻, all Ag⁺ precipitates: 0.0025 × 143.5 = 0.359 g AgCl.',
    },
    tags: ['JEE', 'NEET', 'SAT', 'AP', 'stoichiometry', 'solubility'],
  },
  {
    id: 'redox',
    title: 'Redox — Zinc Displaces Copper',
    category: 'Redox — Metal Displacement',
    difficulty: 'Intermediate',
    summary:
      'Zinc metal reduces aqueous copper(II) ions to copper metal while zinc itself is oxidised to Zn²⁺. The reaction is spontaneous (E°cell = +1.10 V).',
    reactants: [
      { name: 'Zinc', formula: 'Zn' },
      { name: 'Copper(II) sulfate', formula: 'CuSO4' },
    ],
    products: [
      { name: 'Zinc sulfate', formula: 'ZnSO4' },
      { name: 'Copper', formula: 'Cu' },
    ],
    balancedEquation: 'Zn(s) + CuSO4(aq) → ZnSO4(aq) + Cu(s)',
    conditions:
      'Room temperature, aqueous. Standard cell potential E°(Cu²⁺/Cu) − E°(Zn²⁺/Zn) = +0.34 − (−0.76) = +1.10 V.',
    mechanism: [
      {
        title: 'Oxidation at the anode (Zn)',
        description:
          'Each Zn atom loses two electrons: Zn → Zn²⁺ + 2e⁻. Zinc is oxidised; its oxidation state rises 0 → +2.',
        arrow: 'Electrons travel through the metal/external path.',
      },
      {
        title: 'Reduction at the cathode (Cu²⁺)',
        description:
          'Cu²⁺ ions in solution accept two electrons each and deposit as copper metal: Cu²⁺ + 2e⁻ → Cu. Oxidation state +2 → 0.',
        arrow: 'Curved arrow: electrons → Cu²⁺.',
      },
      {
        title: 'Net result',
        description:
          'Blue Cu²⁺ solution fades as copper plates out and Zn dissolves. SO4²⁻ is a spectator ion.',
      },
    ],
    electronMovement:
      'Two electrons move from Zn (anode, oxidation) to Cu²⁺ (cathode, reduction). Because E°cell is positive, ΔG° = −nFE° < 0, so the reaction is spontaneous.',
    energyProfile: [
      { label: 'Reactants', energy: 0 },
      { label: 'Activation barrier', energy: 20 },
      { label: 'Products', energy: -212 },
    ],
    studentMistakes: [
      'Confusing which metal is oxidised — the more reactive metal (higher in the activity series, more negative E°) is oxidised.',
      'Forgetting to balance electrons when combining half-reactions (×2 and ×1 here, or ×1 and ×1 for Zn/Cu).',
      'Ignoring spectator ions — SO4²⁻ does not change.',
    ],
    practiceQuestion: {
      question:
        'Given E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V, what is ΔG° for Zn + Cu²⁺ → Zn²⁺ + Cu? (F = 96500 C mol⁻¹, n = 2)',
      options: ['−212 kJ mol⁻¹', '+212 kJ mol⁻¹', '−106 kJ mol⁻¹', '+106 kJ mol⁻¹'],
      correctIndex: 0,
      explanation:
        'E°cell = 0.34 − (−0.76) = +1.10 V. ΔG° = −nFE° = −2 × 96500 × 1.10 = −212300 J ≈ −212 kJ mol⁻¹. Negative ⇒ spontaneous.',
    },
    tags: ['JEE', 'NEET', 'AP', 'electrochemistry', 'redox'],
  },
  {
    id: 'oxidation-alcohols',
    title: 'Oxidation of Alcohols',
    category: 'Organic — Oxidation',
    difficulty: 'Intermediate',
    summary:
      'Primary alcohols oxidise to aldehydes then carboxylic acids; secondary alcohols oxidise to ketones; tertiary alcohols resist oxidation under mild conditions.',
    reactants: [
      { name: 'Ethanol (1° alcohol)', formula: 'C2H5OH' },
      { name: 'Acidified dichromate', formula: 'K2Cr2O7/H+' },
    ],
    products: [
      { name: 'Acetic acid', formula: 'CH3COOH' },
      { name: 'Cr³⁺ (green)', formula: 'Cr³⁺' },
    ],
    balancedEquation:
      '3 CH3CH2OH + 2 Cr2O7²⁻ + 16 H⁺ → 3 CH3COOH + 4 Cr³⁺ + 11 H2O',
    conditions:
      'Acidified potassium dichromate(VI), warm. Orange Cr2O7²⁻ turns green Cr³⁺. Use distillation to stop at the aldehyde; reflux to reach the acid.',
    mechanism: [
      {
        title: 'Chromate ester formation',
        description:
          'The alcohol oxygen attacks Cr(VI), displacing water and forming a chromate ester intermediate. This activates the C–H bond for removal.',
        arrow: 'Curved arrow: alcohol O lone pair → Cr; Cr–O bond → O.',
      },
      {
        title: 'E2-like elimination',
        description:
          'A base (water) abstracts the α-hydrogen while the Cr–O bond breaks, delivering the carbonyl and reducing Cr(VI) → Cr(IV).',
        arrow: 'Curved arrow: base → α-H; C–H → C=O; Cr–O → Cr.',
      },
      {
        title: 'Further oxidation',
        description:
          'A primary alcohol first gives an aldehyde; with excess oxidant and water, the aldehyde hydrate is oxidised again to the carboxylic acid.',
      },
    ],
    electronMovement:
      'Oxidation = loss of C–H and gain of C=O. The carbon oxidation state rises: –1 (1° alcohol) → +1 (aldehyde) → +3 (carboxylic acid). Chromium is reduced (Cr⁶⁺ → Cr³⁺), gaining 3 electrons per Cr.',
    energyProfile: [
      { label: 'Reactants', energy: 0 },
      { label: 'Chromate ester TS', energy: 35 },
      { label: 'Aldehyde intermediate', energy: -8 },
      { label: 'Hydrate TS', energy: 30 },
      { label: 'Carboxylic acid', energy: -40 },
    ],
    studentMistakes: [
      'Forgetting that tertiary alcohols do NOT oxidise under these conditions (no α-H).',
      'Confusing "distil to stop at aldehyde" vs "reflux to reach acid".',
      'Missing the colour change: orange dichromate → green Cr³⁺ is the classic test for 1°/2° alcohols.',
    ],
    practiceQuestion: {
      question:
        'A colourless alcohol X, on warming with acidified K2Cr2O7, turns the solution green but gives no silver mirror with Tollens\' reagent after careful oxidation. X is most likely:',
      options: [
        'A primary alcohol fully oxidised to a carboxylic acid',
        'A secondary alcohol oxidised to a ketone',
        'A tertiary alcohol (no reaction)',
        'An aldehyde',
      ],
      correctIndex: 1,
      explanation:
        'No Tollens\' positive means no aldehyde; the green colour means oxidation did occur → a secondary alcohol oxidised to a ketone (ketones do not react with Tollens\' reagent).',
    },
    tags: ['JEE', 'NEET', 'AP', 'organic', 'redox'],
  },
  {
    id: 'reduction-carbonyls',
    title: 'Reduction of Carbonyl Compounds',
    category: 'Organic — Reduction',
    difficulty: 'Intermediate',
    summary:
      'Aldehydes and ketones are reduced to 1° and 2° alcohols by NaBH4 (mild) or LiAlH4 (strong). Carboxylic acids and esters need the stronger LiAlH4.',
    reactants: [
      { name: 'Acetone (ketone)', formula: 'CH3COCH3' },
      { name: 'Sodium borohydride', formula: 'NaBH4' },
    ],
    products: [{ name: 'Isopropanol (2° alcohol)', formula: 'CH3CH(OH)CH3' }],
    balancedEquation: 'CH3COCH3 + NaBH4 → CH3CH(OH)CH3  (BH3 by-product)',
    conditions:
      'NaBH4 in methanol/ethanol, 0–25 °C. NaBH4 is mild and chemoselective for aldehydes/ketones; it does NOT reduce esters or carboxylic acids.',
    mechanism: [
      {
        title: 'Hydride delivery',
        description:
          'A hydride (H⁻) from BH4⁻ attacks the electrophilic carbonyl carbon. The C=O π bond breaks, pushing electrons onto oxygen to form an alkoxide.',
        arrow: 'Curved arrow: B–H → C (carbonyl); C=O π → O.',
      },
      {
        title: 'Alkoxide intermediate',
        description:
          'The tetrahedral alkoxide is bound to boron; further hydride transfers can occur until all four B–H are used.',
      },
      {
        title: 'Aqueous work-up',
        description:
          'Water or dilute acid protonates the alkoxide to give the alcohol. The O–H bond forms; the C–H (from hydride) is already in place.',
        arrow: 'Curved arrow: alkoxide O → H of H2O.',
      },
    ],
    electronMovement:
      'Reduction = gain of C–H. The carbonyl carbon (oxidation state +2 in ketone) is reduced to the alcohol carbon (+0). NaBH4 is the hydride donor; the hydride is the nucleophile.',
    energyProfile: [
      { label: 'Reactants', energy: 0 },
      { label: 'Hydride TS', energy: 22 },
      { label: 'Alkoxide', energy: -25 },
      { label: 'Alcohol (after work-up)', energy: -38 },
    ],
    studentMistakes: [
      'Using NaBH4 to reduce an ester or carboxylic acid — it will not work; use LiAlH4 (then aqueous work-up).',
      'Forgetting the aqueous/acid work-up — without it you isolate an alkoxide, not the alcohol.',
      'Confusing selectivity: LiAlH4 reduces almost everything; NaBH4 only aldehydes/ketones.',
    ],
    practiceQuestion: {
      question:
        'Which reagent will selectively reduce a ketone in a molecule that ALSO contains an ester group?',
      options: [
        'LiAlH4 in dry ether',
        'NaBH4 in methanol',
        'H2 / Pd-C',
        'Zn / HCl',
      ],
      correctIndex: 1,
      explanation:
        'NaBH4 is chemoselective: it reduces aldehydes and ketones but leaves esters and carboxylic acids untouched. LiAlH4 would reduce both the ketone and the ester.',
    },
    tags: ['JEE', 'NEET', 'AP', 'organic', 'reduction'],
  },
  {
    id: 'electrophilic-aromatic',
    title: 'Electrophilic Aromatic Substitution (Nitration)',
    category: 'Organic — Aromatic',
    difficulty: 'Advanced',
    summary:
      'Benzene reacts with the nitronium ion (NO2⁺, generated from HNO3/H2SO4) to give nitrobenzene. The aromatic π system acts as a nucleophile; substitution (not addition) preserves aromaticity.',
    reactants: [
      { name: 'Benzene', formula: 'C6H6' },
      { name: 'Nitric acid + sulfuric acid', formula: 'HNO3/H2SO4' },
    ],
    products: [{ name: 'Nitrobenzene', formula: 'C6H5NO2' }],
    balancedEquation: 'C6H6 + HNO3 → C6H5NO2 + H2O   (H2SO4 catalyst)',
    conditions:
      'Concentrated HNO3 / H2SO4, 50–60 °C. Higher temperatures give multiple nitration. The –NO2 group is deactivating and meta-directing.',
    mechanism: [
      {
        title: 'Generate the electrophile',
        description:
          'H2SO4 protonates HNO3; loss of water gives the nitronium ion NO2⁺, a strong electrophile.',
        arrow: 'Curved arrow: HNO3 O → H (of H2SO4); O–H → O; N–OH2⁺ → leaves as H2O.',
      },
      {
        title: 'Attack on the ring (σ-complex / Wheland)',
        description:
          'A pair of π electrons from benzene attacks NO2⁺, forming a resonance-stabilised carbocation (the σ-complex / arenium ion). Aromaticity is temporarily lost.',
        arrow: 'Curved arrow: ring π → N of NO2⁺.',
      },
      {
        title: 'Restore aromaticity',
        description:
          'A base (HSO4⁻ or H2O) removes the proton from the sp³ carbon that bears NO2; the electrons return to the ring, re-forming the aromatic π system.',
        arrow: 'Curved arrow: base → ring H; C–H → ring (re-form π).',
      },
    ],
    electronMovement:
      'Benzene\'s π system is the nucleophile; NO2⁺ is the electrophile. Formation of the σ-complex costs aromaticity, but deprotonation restores it — that is why substitution is favoured over addition.',
    energyProfile: [
      { label: 'Reactants', energy: 0 },
      { label: 'σ-complex (Wheland)', energy: 40 },
      { label: 'Products', energy: -12 },
    ],
    studentMistakes: [
      'Drawing addition (H and NO2 adding across the ring) instead of substitution — aromaticity must be restored.',
      'Forgetting that NO2 is meta-directing and deactivating, so a second nitration is harder and goes meta.',
      'Mixing up the electrophile: it is NO2⁺, not HNO3 itself.',
    ],
    practiceQuestion: {
      question:
        'In the nitration of benzene, which species is the actual electrophile that attacks the ring?',
      options: ['HNO3', 'NO2⁻', 'NO2⁺ (nitronium)', 'H2SO4'],
      correctIndex: 2,
      explanation:
        'Sulfuric acid protonates nitric acid and dehydrates it to the nitronium ion NO2⁺, the active electrophile. HNO3 alone is too weak an electrophile to attack benzene.',
    },
    tags: ['JEE', 'NEET', 'AP', 'organic', 'aromatic', 'mechanism'],
  },
  {
    id: 'polymerization',
    title: 'Addition Polymerization (Ethene → Polyethene)',
    category: 'Polymer Chemistry',
    difficulty: 'Intermediate',
    summary:
      'Ethene undergoes chain-growth addition polymerization under pressure and a radical or Ziegler–Natta catalyst to give polythene, a long saturated chain. The π bond converts to a σ-bonded backbone.',
    reactants: [
      { name: 'Ethene (n monomers)', formula: 'CH2=CH2' },
      { name: 'Catalyst / initiator', formula: 'R• or Z-N' },
    ],
    products: [{ name: 'Polythene', formula: '(–CH2–CH2–)n' }],
    balancedEquation: 'n  CH2=CH2  →  (–CH2–CH2–)n',
    conditions:
      'Radical: high pressure (1000–3000 atm), O2/peroxide initiator, 150–300 °C. Ziegler–Natta: TiCl4/AlEt3, mild T & P, gives high-density polythene.',
    mechanism: [
      {
        title: 'Initiation',
        description:
          'A radical (from peroxide) or a metal-alkyl adds across the C=C, generating a reactive chain end (radical or organometallic).',
        arrow: 'Single-barbed (fishhook) arrow: R• → C=C.',
      },
      {
        title: 'Propagation',
        description:
          'The chain-end radical attacks another monomer\'s π bond, extending the chain by one –CH2–CH2– unit and regenerating the radical at the new chain end.',
        arrow: 'Single-barbed arrow: chain-end • → next C=C.',
      },
      {
        title: 'Termination',
        description:
          'Two radicals combine (coupling) or disproportionate (H transfer) to give a dead polymer chain.',
      },
    ],
    electronMovement:
      'Addition polymerization converts one π bond per monomer into two σ bonds linking monomers. Radical mechanism uses single-barbed (fishhook) arrows; no small molecule is lost (contrast with condensation polymers like nylon/polyester).',
    energyProfile: [
      { label: 'Monomers + initiator', energy: 0 },
      { label: 'Initiation TS', energy: 25 },
      { label: 'Propagating chain', energy: -30 },
      { label: 'Dead polymer', energy: -45 },
    ],
    studentMistakes: [
      'Confusing addition (no by-product) with condensation polymerization (releases H2O).',
      'Writing "n" only on the product — both sides must show n monomers → repeat unit.',
      'Forgetting that LDPE (radical, branched) and HDPE (Ziegler–Natta, linear) differ in properties due to chain branching.',
    ],
    practiceQuestion: {
      question:
        'Which statement correctly distinguishes addition from condensation polymerization?',
      options: [
        'Addition polymers release water; condensation polymers do not',
        'Addition polymers form without a small-molecule by-product; condensation polymers release a small molecule like H2O',
        'Addition polymers always contain ester links',
        'Condensation polymers require a C=C in the monomer',
      ],
      correctIndex: 1,
      explanation:
        'Addition polymerization joins monomers through π-bond opening with no loss of atoms; condensation polymerization (e.g. polyesters, polyamides) releases a small molecule such as water or HCl.',
    },
    tags: ['JEE', 'NEET', 'AP', 'polymer', 'mechanism'],
  },
]

export function getReaction(id: string): ReactionTemplate | undefined {
  return REACTIONS.find((r) => r.id === id)
}
