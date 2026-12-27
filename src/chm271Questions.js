
const chm271Questions = [
  {
    question: "Which element is the principal element in organic compounds?",
    options: ["Oxygen", "Carbon", "Nitrogen", "Sulfur"],
    answer: 1,
    explanation: "Carbon is the principal element in organic compounds because of its ability to form stable covalent bonds with itself and other elements."
  },
  {
    question: "The ability of carbon atoms to bond with one another to form chains and rings is called:",
    options: ["Isomerism", "Catenation", "Polymerisation", "Hydrogenation"],
    answer: 1,
    explanation: "Catenation is the ability of an element, especially carbon, to form covalent bonds with atoms of the same element."
  },
  {
    question: "What is the atomic number of carbon?",
    options: ["4", "6", "8", "12"],
    answer: 1,
    explanation: "Carbon has six protons in its nucleus, giving it an atomic number of 6."
  },
  {
    question: "How many covalent bonds does carbon normally form in stable organic compounds?",
    options: ["One", "Two", "Three", "Four"],
    answer: 3,
    explanation: "Carbon is tetravalent and normally forms four covalent bonds."
  },
  {
    question: "Which type of bond is formed by the sharing of one pair of electrons?",
    options: ["Ionic bond", "Single covalent bond", "Double covalent bond", "Triple covalent bond"],
    answer: 1,
    explanation: "A single covalent bond consists of one shared pair of electrons between two atoms."
  },
  {
    question: "Which of the following is a saturated hydrocarbon?",
    options: ["Ethene", "Ethyne", "Ethane", "Benzene"],
    answer: 2,
    explanation: "Ethane contains only carbon-carbon single bonds and is therefore a saturated hydrocarbon."
  },
  {
    question: "The general formula of an acyclic alkane is:",
    options: ["CnH2n", "CnH2n+2", "CnH2n-2", "CnHn"],
    answer: 1,
    explanation: "Acyclic alkanes have the general formula CnH2n+2."
  },
  {
    question: "What is the molecular formula of methane?",
    options: ["CH2", "CH3", "CH4", "C2H6"],
    answer: 2,
    explanation: "Methane is the simplest alkane and has one carbon atom bonded to four hydrogen atoms."
  },
  {
    question: "Which of the following is the simplest alkene?",
    options: ["Methane", "Ethene", "Ethyne", "Propane"],
    answer: 1,
    explanation: "Ethene, C2H4, is the simplest alkene because a carbon-carbon double bond requires at least two carbon atoms."
  },
  {
    question: "The functional group of an alkene is:",
    options: ["Carbon-carbon single bond", "Carbon-carbon double bond", "Carbon-carbon triple bond", "Hydroxyl group"],
    answer: 1,
    explanation: "Alkenes are unsaturated hydrocarbons characterised by at least one carbon-carbon double bond."
  },
  {
    question: "What is the general formula of an acyclic alkyne containing one triple bond?",
    options: ["CnH2n+2", "CnH2n", "CnH2n-2", "CnH2n-4"],
    answer: 2,
    explanation: "Acyclic alkynes with one triple bond have the general formula CnH2n-2."
  },
  {
    question: "Which of these compounds is an alkyne?",
    options: ["C2H6", "C2H4", "C2H2", "CH4"],
    answer: 2,
    explanation: "C2H2 is ethyne, which contains a carbon-carbon triple bond."
  },
  {
    question: "The IUPAC name of CH3CH2CH3 is:",
    options: ["Ethane", "Propane", "Butane", "Pentane"],
    answer: 1,
    explanation: "The compound has three carbon atoms in a continuous chain and is named propane."
  },
  {
    question: "What is the IUPAC name of CH3CH2CH2CH3?",
    options: ["Propane", "Butane", "Pentane", "2-Methylpropane"],
    answer: 1,
    explanation: "A straight-chain alkane containing four carbon atoms is called butane."
  },
  {
    question: "Which prefix represents five carbon atoms in IUPAC nomenclature?",
    options: ["But-", "Pent-", "Hex-", "Hept-"],
    answer: 1,
    explanation: "The prefix pent- indicates a parent chain containing five carbon atoms."
  },
  {
    question: "What is the IUPAC name of CH3CH(CH3)CH3?",
    options: ["Butane", "2-Methylpropane", "2-Methylbutane", "Propane"],
    answer: 1,
    explanation: "The longest chain contains three carbon atoms, with a methyl substituent on carbon 2."
  },
  {
    question: "Which rule is used to select the parent chain in basic IUPAC naming of branched alkanes?",
    options: ["Choose the shortest chain", "Choose the longest continuous carbon chain", "Choose the chain with the most hydrogen atoms", "Choose any chain"],
    answer: 1,
    explanation: "The longest continuous carbon chain is generally selected as the parent chain."
  },
  {
    question: "What is the correct name for CH3CH2OH?",
    options: ["Methanol", "Ethanol", "Propanol", "Ethanal"],
    answer: 1,
    explanation: "CH3CH2OH contains two carbon atoms and a hydroxyl group, so its IUPAC name is ethanol."
  },
  {
    question: "Which functional group characterises alcohols?",
    options: ["-CHO", "-COOH", "-OH", "-NH2"],
    answer: 2,
    explanation: "Alcohols contain a hydroxyl group, represented as -OH, attached to a saturated carbon atom."
  },
  {
    question: "Which functional group is present in aldehydes?",
    options: ["-COOH", "-CHO", "-OH", "-COO-"],
    answer: 1,
    explanation: "Aldehydes contain a terminal carbonyl group bonded to at least one hydrogen atom, represented as -CHO."
  },
  {
    question: "Which functional group characterises carboxylic acids?",
    options: ["Hydroxyl only", "Carbonyl only", "Carboxyl group", "Amino group"],
    answer: 2,
    explanation: "Carboxylic acids contain the carboxyl functional group, -COOH."
  },
  {
    question: "What is the IUPAC name of HCOOH?",
    options: ["Ethanoic acid", "Methanoic acid", "Propanoic acid", "Methanol"],
    answer: 1,
    explanation: "HCOOH is the simplest carboxylic acid and is named methanoic acid."
  },
  {
    question: "Which compound is commonly known as acetic acid?",
    options: ["Methanoic acid", "Ethanoic acid", "Propanoic acid", "Butanoic acid"],
    answer: 1,
    explanation: "Acetic acid is the common name for ethanoic acid, CH3COOH."
  },
  {
    question: "The functional group of ketones is:",
    options: ["-CHO", "-CO-", "-COOH", "-NH2"],
    answer: 1,
    explanation: "Ketones contain a carbonyl group, C=O, bonded to two carbon-containing groups."
  },
  {
    question: "What is the simplest ketone?",
    options: ["Methanal", "Ethanal", "Propanone", "Butanone"],
    answer: 2,
    explanation: "Propanone, also called acetone, is the simplest ketone because the carbonyl carbon must be bonded to two carbon groups."
  },
  {
    question: "Which functional group is characteristic of ethers?",
    options: ["R-O-R'", "R-COOH", "R-CHO", "R-NH2"],
    answer: 0,
    explanation: "Ethers contain an oxygen atom bonded to two carbon-containing groups, represented by R-O-R'."
  },
  {
    question: "Which functional group is found in primary amines?",
    options: ["-OH", "-NH2", "-COOH", "-CHO"],
    answer: 1,
    explanation: "A primary amine contains an amino group, -NH2, attached to a carbon-containing group."
  },
  {
    question: "Which of the following is an aromatic hydrocarbon?",
    options: ["Ethane", "Propene", "Benzene", "Ethyne"],
    answer: 2,
    explanation: "Benzene is the simplest aromatic hydrocarbon and contains a six-carbon conjugated ring."
  },
  {
    question: "How many carbon atoms are present in a benzene molecule?",
    options: ["4", "5", "6", "8"],
    answer: 2,
    explanation: "Benzene has the molecular formula C6H6 and contains six carbon atoms."
  },
  {
    question: "What is the molecular formula of benzene?",
    options: ["C6H12", "C6H6", "C6H14", "C5H6"],
    answer: 1,
    explanation: "Benzene has the molecular formula C6H6."
  },
  {
    question: "What is the hybridisation of carbon atoms in methane?",
    options: ["sp", "sp2", "sp3", "dsp2"],
    answer: 2,
    explanation: "The carbon atom in methane is sp3 hybridised and forms four equivalent sigma bonds."
  },
  {
    question: "What is the approximate bond angle in methane?",
    options: ["90 degrees", "109.5 degrees", "120 degrees", "180 degrees"],
    answer: 1,
    explanation: "Methane has a tetrahedral geometry with bond angles of approximately 109.5 degrees."
  },
  {
    question: "What is the hybridisation of each carbon atom in ethene?",
    options: ["sp", "sp2", "sp3", "sp3d"],
    answer: 1,
    explanation: "Each carbon atom in ethene is sp2 hybridised, giving a trigonal planar arrangement around each carbon."
  },
  {
    question: "What is the approximate bond angle around each carbon atom in ethene?",
    options: ["90 degrees", "109.5 degrees", "120 degrees", "180 degrees"],
    answer: 2,
    explanation: "The sp2-hybridised carbon atoms in ethene have approximately trigonal planar geometry and bond angles of 120 degrees."
  },
  {
    question: "What is the hybridisation of carbon atoms in ethyne?",
    options: ["sp", "sp2", "sp3", "d2sp3"],
    answer: 0,
    explanation: "The carbon atoms in ethyne are sp hybridised, producing a linear arrangement."
  },
  {
    question: "What is the bond angle in ethyne?",
    options: ["90 degrees", "109.5 degrees", "120 degrees", "180 degrees"],
    answer: 3,
    explanation: "Ethyne has a linear molecular arrangement with a bond angle of 180 degrees."
  },
  {
    question: "A sigma bond is formed by:",
    options: ["Sideways overlap of p orbitals", "Head-on overlap of orbitals", "Transfer of electrons", "Complete loss of electrons"],
    answer: 1,
    explanation: "A sigma bond results from head-on overlap of atomic or hybrid orbitals along the internuclear axis."
  },
  {
    question: "A pi bond is formed through:",
    options: ["Head-on overlap", "Sideways overlap of parallel p orbitals", "Electron transfer", "Ionic attraction"],
    answer: 1,
    explanation: "A pi bond forms through sideways overlap of parallel p orbitals above and below the internuclear axis."
  },
  {
    question: "How many sigma and pi bonds are present in a carbon-carbon double bond?",
    options: ["Two sigma bonds", "Two pi bonds", "One sigma and one pi bond", "One sigma and two pi bonds"],
    answer: 2,
    explanation: "A carbon-carbon double bond consists of one sigma bond and one pi bond."
  },
  {
    question: "How many sigma and pi bonds are present in a carbon-carbon triple bond?",
    options: ["Three sigma bonds", "One sigma and two pi bonds", "Two sigma and one pi bond", "Three pi bonds"],
    answer: 1,
    explanation: "A carbon-carbon triple bond consists of one sigma bond and two pi bonds."
  },
  {
    question: "Compounds with the same molecular formula but different structural arrangements are called:",
    options: ["Isotopes", "Structural isomers", "Polymers", "Homologues"],
    answer: 1,
    explanation: "Structural isomers have the same molecular formula but different connectivity of atoms."
  },
  {
    question: "Which pair represents structural isomers?",
    options: ["Methane and ethane", "Ethanol and dimethyl ether", "Ethene and ethyne", "Propane and butane"],
    answer: 1,
    explanation: "Ethanol and dimethyl ether both have the molecular formula C2H6O but different atom connectivity."
  },
  {
    question: "The phenomenon in which compounds have the same molecular formula but different spatial arrangements is called:",
    options: ["Catenation", "Stereoisomerism", "Cracking", "Combustion"],
    answer: 1,
    explanation: "Stereoisomers have the same connectivity but differ in the three-dimensional arrangement of their atoms."
  },
  {
    question: "Which type of isomerism can arise from restricted rotation around a carbon-carbon double bond?",
    options: ["Chain isomerism", "Geometrical isomerism", "Functional group isomerism", "Position isomerism"],
    answer: 1,
    explanation: "Restricted rotation around a carbon-carbon double bond can produce geometrical isomers, commonly described as cis-trans or E-Z isomers."
  },
  {
    question: "A carbon atom attached to four different groups is known as:",
    options: ["An achiral carbon", "A chiral centre", "A carbonyl carbon", "A bridgehead carbon"],
    answer: 1,
    explanation: "A tetrahedral carbon attached to four different substituents is a chiral centre and may give rise to enantiomers."
  },
  {
    question: "Enantiomers are:",
    options: ["Identical molecules", "Non-superimposable mirror images", "Different constitutional isomers", "Molecules with different molecular formulas"],
    answer: 1,
    explanation: "Enantiomers are stereoisomers that are non-superimposable mirror images of each other."
  },
  {
    question: "A racemic mixture contains:",
    options: ["Only one enantiomer", "Equal amounts of two enantiomers", "Only achiral molecules", "Two constitutional isomers"],
    answer: 1,
    explanation: "A racemic mixture contains equal quantities of two enantiomers and is optically inactive because their rotations cancel."
  },
  {
    question: "Which of the following is a characteristic reaction of alkanes?",
    options: ["Electrophilic addition", "Free-radical substitution", "Nucleophilic addition", "Esterification"],
    answer: 1,
    explanation: "Alkanes commonly undergo substitution reactions, particularly free-radical halogenation."
  },
  {
    question: "The reaction of methane with chlorine in the presence of ultraviolet light is an example of:",
    options: ["Addition", "Free-radical substitution", "Condensation", "Hydrolysis"],
    answer: 1,
    explanation: "Ultraviolet light initiates free-radical chlorination of methane, in which hydrogen atoms are successively replaced by chlorine."
  },
  {
    question: "Which reagent is commonly used to test for carbon-carbon unsaturation?",
    options: ["Sodium chloride solution", "Bromine water", "Dilute sodium hydroxide", "Ammonia solution"],
    answer: 1,
    explanation: "Bromine water is decolourised by many alkenes and alkynes through addition reactions, indicating unsaturation."
  },
  {
    question: "The addition of hydrogen to an alkene is known as:",
    options: ["Hydration", "Hydrogenation", "Halogenation", "Oxidation"],
    answer: 1,
    explanation: "Hydrogenation adds hydrogen across a carbon-carbon double bond, usually with a metal catalyst such as nickel, palladium or platinum."
  },
  {
    question: "Which catalyst is commonly used in the hydrogenation of vegetable oils?",
    options: ["Nickel", "Sodium chloride", "Calcium carbonate", "Copper sulfate"],
    answer: 0,
    explanation: "Finely divided nickel is commonly used as a catalyst in the hydrogenation of vegetable oils."
  },
  {
    question: "The addition of water across a carbon-carbon double bond is called:",
    options: ["Hydrogenation", "Hydration", "Halogenation", "Dehydrogenation"],
    answer: 1,
    explanation: "Hydration adds the elements of water across a double bond, commonly producing an alcohol under suitable conditions."
  },
  {
    question: "According to Markovnikov's rule, during the addition of HX to an unsymmetrical alkene, hydrogen generally attaches to the carbon:",
    options: ["With fewer hydrogen atoms", "With more hydrogen atoms", "With more carbon atoms", "That is part of a carbonyl group"],
    answer: 1,
    explanation: "In the usual ionic addition of HX, hydrogen attaches to the double-bond carbon that already has more hydrogen atoms, while X attaches to the more substituted carbon."
  },
  {
    question: "Which reaction converts an alkene into an alkane?",
    options: ["Hydrogenation", "Dehydration", "Esterification", "Polymerisation"],
    answer: 0,
    explanation: "Hydrogenation adds hydrogen across the carbon-carbon double bond, converting an alkene into an alkane."
  },
  {
    question: "The polymerisation of ethene produces:",
    options: ["Polypropene", "Polyethene", "Polyvinyl chloride", "Polystyrene"],
    answer: 1,
    explanation: "Many ethene molecules join through addition polymerisation to form polyethene."
  },
  {
    question: "The small molecules that join together to form a polymer are called:",
    options: ["Isomers", "Monomers", "Catalysts", "Solvents"],
    answer: 1,
    explanation: "Monomers are small molecular units that chemically combine to form larger polymer molecules."
  },
  {
    question: "Which type of reaction is typical of alkenes?",
    options: ["Electrophilic addition", "Free-radical substitution only", "Neutralisation", "Precipitation"],
    answer: 0,
    explanation: "The electron-rich carbon-carbon double bond in alkenes commonly undergoes electrophilic addition reactions."
  },
  {
    question: "Which of the following compounds is most likely to undergo electrophilic aromatic substitution?",
    options: ["Methane", "Benzene", "Ethane", "Ethyne"],
    answer: 1,
    explanation: "Benzene commonly undergoes electrophilic aromatic substitution while retaining its aromatic ring system."
  },
  {
    question: "Nitration of benzene commonly uses:",
    options: ["Dilute hydrochloric acid only", "Concentrated nitric acid and concentrated sulfuric acid", "Sodium hydroxide and water", "Ethanol and sodium"],
    answer: 1,
    explanation: "The nitrating mixture of concentrated nitric acid and concentrated sulfuric acid generates the nitronium ion, the electrophile in benzene nitration."
  },
  {
    question: "The electrophile involved in the nitration of benzene is:",
    options: ["NO3-", "NO2+", "NH4+", "OH-"],
    answer: 1,
    explanation: "The nitronium ion, NO2+, is the electrophile that attacks the benzene ring during nitration."
  },
  {
    question: "Which reagent is commonly used in the bromination of benzene?",
    options: ["Bromine with iron(III) bromide", "Bromine water alone", "Sodium bromide solution", "Hydrogen bromide only"],
    answer: 0,
    explanation: "Bromine and a Lewis acid catalyst such as iron(III) bromide are commonly used for electrophilic bromination of benzene."
  },
  {
    question: "Why is benzene unusually stable compared with a hypothetical cyclohexatriene?",
    options: ["It contains ionic bonds", "Its pi electrons are delocalised", "It contains no hydrogen", "It has only single bonds"],
    answer: 1,
    explanation: "Benzene is stabilised by delocalisation of its six pi electrons over the ring, giving aromatic stabilisation."
  },
  {
    question: "A compound is generally considered aromatic when it is cyclic, planar, fully conjugated and contains:",
    options: ["4n pi electrons", "4n + 2 pi electrons", "Only sigma electrons", "An odd number of carbon atoms"],
    answer: 1,
    explanation: "Hückel's rule states that a planar, cyclic, fully conjugated system is aromatic when it contains 4n + 2 pi electrons."
  },
  {
    question: "Which of the following is a common property of many low-molecular-mass organic compounds?",
    options: ["They are always ionic", "They often have relatively low boiling points compared with ionic salts", "They are all soluble in water", "They cannot burn"],
    answer: 1,
    explanation: "Many small molecular organic compounds have relatively low boiling points because their molecules are held together by intermolecular forces rather than extended ionic lattices."
  },
  {
    question: "Which intermolecular force is particularly important between molecules containing O-H groups?",
    options: ["Metallic bonding", "Hydrogen bonding", "Ionic bonding only", "Nuclear attraction"],
    answer: 1,
    explanation: "O-H groups can form hydrogen bonds, which influence properties such as boiling point and solubility."
  },
  {
    question: "Why does ethanol have a higher boiling point than ethane of comparable molecular size?",
    options: ["Ethanol is ionic", "Ethanol forms hydrogen bonds", "Ethane forms stronger hydrogen bonds", "Ethanol has no intermolecular forces"],
    answer: 1,
    explanation: "Ethanol molecules form intermolecular hydrogen bonds through their hydroxyl groups, increasing the energy required to separate them."
  },
  {
    question: "Which of these compounds is generally most soluble in water?",
    options: ["Hexane", "Benzene", "Ethanol", "Octane"],
    answer: 2,
    explanation: "Ethanol is highly soluble in water because its hydroxyl group can form hydrogen bonds with water molecules."
  },
  {
    question: "The separation of organic compounds based on differences in boiling points is called:",
    options: ["Crystallisation", "Distillation", "Filtration", "Sublimation"],
    answer: 1,
    explanation: "Distillation separates liquid mixtures using differences in volatility and boiling points."
  },
  {
    question: "Which technique is particularly useful for separating components of a mixture based on their different interactions with stationary and mobile phases?",
    options: ["Chromatography", "Decantation", "Simple filtration", "Neutralisation"],
    answer: 0,
    explanation: "Chromatography separates substances according to their different affinities for stationary and mobile phases."
  },
  {
    question: "In thin-layer chromatography, the stationary phase is commonly:",
    options: ["Water", "Silica gel", "Ethanol vapour", "Nitrogen gas"],
    answer: 1,
    explanation: "Silica gel is a common polar stationary phase used in thin-layer chromatography."
  },
  {
    question: "In chromatography, the Rf value is calculated as:",
    options: ["Distance travelled by solvent divided by distance travelled by solute", "Distance travelled by solute divided by distance travelled by solvent front", "Mass of solute divided by mass of solvent", "Time divided by temperature"],
    answer: 1,
    explanation: "The Rf value is the distance travelled by the compound divided by the distance travelled by the solvent front, measured from the same origin."
  },
  {
    question: "Which process involves breaking large hydrocarbon molecules into smaller molecules?",
    options: ["Cracking", "Hydrogenation", "Esterification", "Polymerisation"],
    answer: 0,
    explanation: "Cracking breaks larger hydrocarbon molecules into smaller alkanes and alkenes using heat, catalysts, or both."
  },
  {
    question: "Complete combustion of a hydrocarbon in excess oxygen produces:",
    options: ["Carbon monoxide and hydrogen", "Carbon dioxide and water", "Carbon and oxygen", "Methane and nitrogen"],
    answer: 1,
    explanation: "Complete combustion of hydrocarbons in sufficient oxygen produces carbon dioxide and water."
  },
  {
    question: "Incomplete combustion of hydrocarbons may produce:",
    options: ["Only carbon dioxide", "Carbon monoxide and soot", "Only hydrogen", "Only water"],
    answer: 1,
    explanation: "When oxygen is insufficient, incomplete combustion may produce carbon monoxide and solid carbon particles (soot)."
  },
  {
    question: "The oxidation of a primary alcohol under controlled conditions can produce:",
    options: ["An aldehyde", "An alkane", "An ether only", "An alkene only"],
    answer: 0,
    explanation: "Controlled oxidation of a primary alcohol can produce an aldehyde, while further oxidation may produce a carboxylic acid."
  },
  {
    question: "Oxidation of a secondary alcohol generally produces:",
    options: ["An aldehyde", "A ketone", "An alkane", "An ester"],
    answer: 1,
    explanation: "Secondary alcohols are oxidised to ketones under suitable conditions."
  },
  {
    question: "Which compound is formed when ethanol is oxidised completely under suitable conditions?",
    options: ["Ethanoic acid", "Ethene", "Ethane", "Methanal"],
    answer: 0,
    explanation: "Ethanol is a primary alcohol and can be oxidised to ethanoic acid under sufficiently strong oxidation conditions."
  },
  {
    question: "The reaction between a carboxylic acid and an alcohol to form an ester is called:",
    options: ["Hydrogenation", "Esterification", "Halogenation", "Cracking"],
    answer: 1,
    explanation: "Esterification is the reaction of a carboxylic acid with an alcohol to produce an ester and water, commonly with acid catalysis."
  },
  {
    question: "Which products are formed during the esterification of ethanoic acid with ethanol?",
    options: ["Ethene and water", "Ethyl ethanoate and water", "Ethanal and hydrogen", "Methane and oxygen"],
    answer: 1,
    explanation: "Ethanoic acid reacts with ethanol to form ethyl ethanoate and water."
  },
  {
    question: "The characteristic smell of many esters is often described as:",
    options: ["Fruity", "Metallic", "Odourless in every case", "Strongly alkaline"],
    answer: 0,
    explanation: "Many esters have pleasant fruity odours and are used in flavourings and perfumes."
  },
  {
    question: "Hydrolysis of an ester under acidic conditions produces:",
    options: ["An alkane and oxygen", "A carboxylic acid and an alcohol", "An aldehyde and hydrogen", "An amine and water"],
    answer: 1,
    explanation: "Acid-catalysed ester hydrolysis reverses esterification, producing a carboxylic acid and an alcohol."
  },
  {
    question: "Saponification is the alkaline hydrolysis of:",
    options: ["Alkanes", "Esters", "Alkenes", "Aromatic rings"],
    answer: 1,
    explanation: "Saponification is the alkaline hydrolysis of esters, especially fats and oils, producing carboxylate salts and alcohols."
  },
  {
    question: "Which of the following is a common characteristic of carboxylic acids?",
    options: ["They can donate a proton", "They are always neutral", "They cannot form hydrogen bonds", "They contain a carbon-carbon triple bond"],
    answer: 0,
    explanation: "Carboxylic acids are Brønsted-Lowry acids because they can donate a proton from their carboxyl group."
  },
  {
    question: "Which of the following is generally more acidic?",
    options: ["Ethanol", "Ethanoic acid", "Ethane", "Ethene"],
    answer: 1,
    explanation: "Ethanoic acid is significantly more acidic than ethanol, alkanes or alkenes because its conjugate base is stabilised by resonance."
  },
  {
    question: "The reaction of an alkyl halide with aqueous sodium hydroxide can produce:",
    options: ["An alcohol", "An alkane only", "A carboxylic acid", "An ester"],
    answer: 0,
    explanation: "Aqueous hydroxide ions can replace the halogen in an alkyl halide through nucleophilic substitution, producing an alcohol."
  },
  {
    question: "In a nucleophilic substitution reaction, a nucleophile:",
    options: ["Accepts an electron pair", "Donates an electron pair", "Always loses a proton", "Acts only as a free radical"],
    answer: 1,
    explanation: "A nucleophile is an electron-rich species that donates an electron pair to form a new covalent bond."
  },
  {
    question: "Which of the following is a good example of a nucleophile?",
    options: ["OH-", "H+", "BF3", "AlCl3"],
    answer: 0,
    explanation: "Hydroxide ion, OH-, has a negative charge and available electron pairs, allowing it to act as a nucleophile."
  },
  {
    question: "The SN2 reaction generally involves:",
    options: ["Two-step formation of a carbocation", "A one-step concerted substitution", "A free-radical chain only", "No bond breaking"],
    answer: 1,
    explanation: "SN2 substitution occurs in one concerted step, with nucleophilic attack and leaving-group departure occurring together."
  },
  {
    question: "The rate of a typical SN2 reaction depends on:",
    options: ["Substrate concentration only", "Nucleophile concentration only", "Both substrate and nucleophile concentrations", "Temperature only"],
    answer: 2,
    explanation: "The rate law for a typical SN2 reaction is second order overall: rate = k[substrate][nucleophile]."
  },
  {
    question: "An SN1 reaction commonly involves the formation of:",
    options: ["A carbocation intermediate", "A carbanion intermediate", "A metal hydride", "A carbon-carbon triple bond"],
    answer: 0,
    explanation: "The leaving group departs first in a typical SN1 reaction, producing a carbocation intermediate."
  },
  {
    question: "The rate of a typical SN1 reaction depends primarily on:",
    options: ["Nucleophile concentration", "Substrate concentration", "Both concentrations equally", "Solvent mass only"],
    answer: 1,
    explanation: "The slow, rate-determining ionisation step in an SN1 reaction involves the substrate, so its rate is first order in substrate concentration."
  },
  {
    question: "Which type of alkyl halide generally favours an SN1 reaction?",
    options: ["Methyl halide", "Primary alkyl halide", "Tertiary alkyl halide", "All alkyl halides equally"],
    answer: 2,
    explanation: "Tertiary alkyl halides generally favour SN1 reactions because tertiary carbocations are relatively stabilised by alkyl groups."
  },
  {
    question: "Which type of alkyl halide generally favours an SN2 reaction?",
    options: ["Methyl or primary alkyl halide", "Tertiary alkyl halide", "Highly hindered tertiary halide", "Any substrate equally"],
    answer: 0,
    explanation: "Methyl and primary alkyl halides generally favour SN2 reactions because they provide less steric hindrance to nucleophilic attack."
  },
  {
    question: "An elimination reaction involving the removal of a hydrogen atom and a leaving group from adjacent carbon atoms commonly produces:",
    options: ["An alkene", "An alcohol only", "An ether only", "A carboxylic acid"],
    answer: 0,
    explanation: "Elimination of a hydrogen atom and a leaving group from adjacent carbon atoms can form a carbon-carbon double bond."
  },
  {
    question: "Dehydration of ethanol under suitable conditions produces:",
    options: ["Ethane", "Ethene", "Ethanoic acid", "Methane"],
    answer: 1,
    explanation: "Dehydration removes water from ethanol, producing ethene under suitable conditions."
  },
  {
    question: "Which reagent is commonly used to distinguish an aldehyde from many ketones?",
    options: ["Tollens' reagent", "Sodium chloride", "Dilute sodium hydroxide alone", "Bromine water"],
    answer: 0,
    explanation: "Tollens' reagent is commonly used to test for aldehydes, which can reduce silver(I) ions to metallic silver."
  },
  {
    question: "A positive Tollens' test commonly produces:",
    options: ["A blue solution", "A silver mirror", "A green precipitate", "A red gas"],
    answer: 1,
    explanation: "An aldehyde reduces the silver complex in Tollens' reagent to metallic silver, which can form a silver mirror."
  },
  {
    question: "Which reagent is commonly used to test for the presence of a carbonyl group in aldehydes and ketones?",
    options: ["2,4-Dinitrophenylhydrazine", "Sodium chloride", "Bromine water only", "Litmus paper"],
    answer: 0,
    explanation: "2,4-Dinitrophenylhydrazine, commonly called 2,4-DNPH, reacts with aldehydes and ketones to form yellow, orange or red hydrazone precipitates."
  },
  {
    question: "Which of the following compounds contains a carbonyl group?",
    options: ["Ethane", "Propanone", "Methane", "Ethene"],
    answer: 1,
    explanation: "Propanone is a ketone and contains a carbonyl group, C=O."
  },
  {
    question: "Which statement best describes the difference between aldehydes and ketones?",
    options: ["Aldehydes contain no oxygen", "Aldehydes have a terminal carbonyl group, while ketones have an internal carbonyl group", "Ketones contain no carbonyl group", "Aldehydes are always aromatic"],
    answer: 1,
    explanation: "Aldehydes have a carbonyl carbon bonded to at least one hydrogen, while ketone carbonyl carbons are bonded to two carbon groups."
  },
  {
    question: "Which of the following is an example of a haloalkane?",
    options: ["CH3Cl", "CH3OH", "CH3COOH", "CH3NH2"],
    answer: 0,
    explanation: "CH3Cl is chloromethane, a haloalkane in which a hydrogen atom of methane is replaced by chlorine."
  },
  {
    question: "The bond between carbon and chlorine in a typical alkyl chloride is:",
    options: ["Non-polar covalent", "Polar covalent", "Metallic", "Purely ionic"],
    answer: 1,
    explanation: "Chlorine is more electronegative than carbon, making the carbon-chlorine bond polar covalent."
  },
  {
    question: "Which of the following is the correct IUPAC name for CH3CH2CH2OH?",
    options: ["Propan-1-ol", "Propan-2-ol", "Ethanol", "Butan-1-ol"],
    answer: 0,
    explanation: "The hydroxyl group is attached to carbon 1 of a three-carbon chain, so the compound is propan-1-ol."
  },
  {
    question: "What is the correct IUPAC name for CH3CHO?",
    options: ["Methanal", "Ethanal", "Propanal", "Ethanol"],
    answer: 1,
    explanation: "CH3CHO is an aldehyde containing two carbon atoms and is named ethanal."
  },
  {
    question: "What is the correct IUPAC name for CH3COCH3?",
    options: ["Propanal", "Propanone", "Butanone", "Ethanoic acid"],
    answer: 1,
    explanation: "CH3COCH3 is a three-carbon ketone called propanone."
  },
  {
    question: "What is the correct IUPAC name for CH3CH2COOH?",
    options: ["Methanoic acid", "Ethanoic acid", "Propanoic acid", "Butanoic acid"],
    answer: 2,
    explanation: "The carboxylic acid contains three carbon atoms, so it is named propanoic acid."
  },
  {
    question: "Which of the following best describes a homologous series?",
    options: ["Compounds with unrelated structures", "A family of compounds with the same functional group and a common general formula", "Compounds with identical molecular formulas", "A mixture of different elements"],
    answer: 1,
    explanation: "Members of a homologous series share a functional group and general formula, and successive members usually differ by a CH2 unit."
  },
  {
    question: "Successive members of a homologous series differ by:",
    options: ["CH3", "CH2", "OH", "COOH"],
    answer: 1,
    explanation: "Successive members of a homologous series usually differ by one methylene unit, CH2."
  },
  {
    question: "Which of the following is a common use of ethanol?",
    options: ["As a solvent", "As a metal", "As a radioactive isotope", "As an inorganic salt"],
    answer: 0,
    explanation: "Ethanol is widely used as a solvent in laboratories, pharmaceuticals, cosmetics and other products."
  },
  {
    question: "Which statement about organic compounds is correct?",
    options: ["All organic compounds are naturally occurring", "Organic compounds may be obtained from natural or synthetic sources", "All organic compounds dissolve in water", "Organic compounds contain no covalent bonds"],
    answer: 1,
    explanation: "Organic compounds occur naturally and can also be synthesised artificially in laboratories and industries."
  },
  {
    question: "Which of the following is a major reason carbon forms a very large number of compounds?",
    options: ["It has no valence electrons", "It forms stable covalent bonds and can catenate", "It is a noble gas", "It forms only ionic bonds"],
    answer: 1,
    explanation: "Carbon's tetravalency, ability to form stable covalent bonds, and catenation make an enormous variety of organic structures possible."
  }
];

export default chm271Questions;
