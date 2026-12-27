const questionGroups = [
  // QUESTIONS 1–10: ATOMIC STRUCTURE AND PERIODICITY
  [
    ["The atomic number of an element is equal to the number of:", ["Protons in its nucleus", "Neutrons in its nucleus", "Protons and neutrons", "Electrons and neutrons"], 0, "Atomic number is the number of protons in the nucleus of an atom."],
    ["Isotopes of the same element have:", ["Different numbers of protons", "The same number of protons but different numbers of neutrons", "The same mass numbers", "Different atomic numbers"], 1, "Isotopes have identical proton numbers but different neutron numbers."],
    ["The maximum number of electrons that can occupy the second principal energy level is:", ["2", "4", "8", "18"], 2, "The maximum electron capacity of a shell is given by 2n². For n = 2, this is 8."],
    ["Which quantum number describes the shape of an atomic orbital?", ["Principal quantum number", "Magnetic quantum number", "Spin quantum number", "Azimuthal quantum number"], 3, "The azimuthal quantum number, l, determines the subshell and orbital shape."],
    ["The maximum number of electrons in a p subshell is:", ["6", "2", "10", "14"], 0, "A p subshell contains three orbitals, each holding two electrons, giving six electrons."],
    ["According to the Aufbau principle, electrons occupy:", ["The highest energy orbitals first", "The lowest available energy orbitals first", "Only p orbitals", "Orbitals randomly"], 1, "The Aufbau principle states that electrons fill lower-energy orbitals before higher-energy orbitals."],
    ["Hund's rule states that electrons occupy orbitals of equal energy:", ["In pairs before occupying separate orbitals", "Only after all shells are full", "Singly with parallel spins before pairing", "With opposite spins in every orbital first"], 2, "Hund's rule favours maximum unpaired electrons with parallel spins in degenerate orbitals before pairing."],
    ["Which of the following is the correct electronic configuration of sodium (atomic number 11)?", ["1s² 2s² 2p⁵", "1s² 2s² 2p⁶ 3s²", "1s² 2s² 2p⁴ 3s³", "1s² 2s² 2p⁶ 3s¹"], 3, "Sodium has 11 electrons arranged as 1s² 2s² 2p⁶ 3s¹."],
    ["Across a period from left to right, atomic radius generally:", ["Decreases", "Increases", "Remains constant", "First doubles"], 0, "Increasing nuclear charge across a period generally pulls electrons closer to the nucleus."],
    ["Which element has the highest electronegativity?", ["Oxygen", "Fluorine", "Chlorine", "Nitrogen"], 1, "Fluorine is the most electronegative element on the periodic table."],
  ],

  // QUESTIONS 11–20: CHEMICAL BONDING AND MOLECULAR STRUCTURE
  [
    ["An ionic bond is formed mainly through:", ["Sharing of electrons", "Sharing of protons", "Transfer of electrons", "Transfer of neutrons"], 2, "Ionic bonding involves electron transfer, producing oppositely charged ions that attract."],
    ["A covalent bond involves:", ["Transfer of neutrons", "Attraction between ions only", "Loss of all valence electrons", "Sharing of electron pairs"], 3, "Covalent bonds form when atoms share electron pairs."],
    ["Which compound is predominantly ionic?", ["NaCl", "CH₄", "CO₂", "NH₃"], 0, "Sodium chloride consists of Na⁺ and Cl⁻ ions held together by electrostatic attraction."],
    ["The shape of a methane (CH₄) molecule is:", ["Trigonal planar", "Tetrahedral", "Linear", "Bent"], 1, "Four bonding electron pairs around carbon produce a tetrahedral molecular shape."],
    ["The bond angle in a perfect tetrahedral molecule is approximately:", ["90°", "120°", "109.5°", "180°"], 2, "The ideal tetrahedral bond angle is approximately 109.5°."],
    ["The molecular shape of carbon dioxide (CO₂) is:", ["Bent", "Trigonal pyramidal", "Tetrahedral", "Linear"], 3, "The central carbon has two regions of electron density and no lone pairs, producing a linear shape."],
    ["The shape of an ammonia (NH₃) molecule is:", ["Trigonal pyramidal", "Trigonal planar", "Linear", "Tetrahedral"], 0, "Ammonia has three bonding pairs and one lone pair around nitrogen, giving a trigonal pyramidal shape."],
    ["Which molecule is polar?", ["CO₂", "H₂O", "CH₄", "BF₃"], 1, "Water has a bent shape, so its O–H bond dipoles do not cancel."],
    ["A sigma bond is formed by:", ["Sideways overlap of p orbitals only", "Transfer of electrons", "Head-on overlap of orbitals", "Attraction between separate ions"], 2, "Sigma bonds result from head-on overlap of atomic orbitals along the internuclear axis."],
    ["A double covalent bond consists of:", ["Two sigma bonds", "Two pi bonds", "One pi bond only", "One sigma bond and one pi bond"], 3, "A double bond contains one sigma bond and one pi bond."],
  ],

  // QUESTIONS 21–30: STATES OF MATTER AND GAS LAWS
  [
    ["Boyle's law states that, at constant temperature, the pressure of a fixed mass of gas is:", ["Inversely proportional to its volume", "Directly proportional to its volume", "Equal to its temperature", "Independent of its volume"], 0, "Boyle's law gives P ∝ 1/V at constant temperature and fixed amount of gas."],
    ["Charles's law states that, at constant pressure, the volume of a fixed amount of gas is directly proportional to its:", ["Pressure", "Absolute temperature", "Density", "Molar mass"], 1, "Charles's law states that gas volume is proportional to absolute temperature at constant pressure."],
    ["The ideal gas equation is:", ["P = nRT", "PV = RT²", "PV = nRT", "P/V = nRT"], 2, "The ideal gas equation relates pressure, volume, amount, gas constant and absolute temperature."],
    ["The SI unit of pressure is:", ["Atmosphere", "Torr", "Bar", "Pascal"], 3, "The pascal (Pa) is the SI unit of pressure."],
    ["At constant temperature, if the volume of a gas is halved, its pressure will:", ["Double", "Be halved", "Remain unchanged", "Become zero"], 0, "Boyle's law states that pressure and volume are inversely proportional at constant temperature."],
    ["Absolute zero on the Celsius scale is approximately:", ["0°C", "-100°C", "-273.15°C", "273.15°C"], 2, "Absolute zero is 0 K, equivalent to approximately -273.15°C."],
    ["Which state of matter has a definite volume but no definite shape?", ["Gas", "Liquid", "Plasma", "None of these"], 1, "A liquid has a definite volume but takes the shape of its container."],
    ["The process by which a liquid changes into a gas at its surface is called:", ["Freezing", "Condensation", "Sublimation", "Evaporation"], 3, "Evaporation occurs when molecules escape from the surface of a liquid into the gas phase."],
    ["The direct conversion of a solid into a gas is called:", ["Sublimation", "Condensation", "Melting", "Freezing"], 0, "Sublimation is the direct transition from solid to gas without passing through the liquid state."],
    ["According to Avogadro's law, equal volumes of gases at the same temperature and pressure contain equal numbers of:", ["Atoms only", "Mass units", "Molecules", "Neutrons"], 2, "Avogadro's law states that equal gas volumes at the same temperature and pressure contain equal numbers of molecules."],
  ],

  // QUESTIONS 31–40: SOLUTIONS AND CONCENTRATION
  [
    ["A solution is best described as:", ["A heterogeneous mixture", "A homogeneous mixture of two or more substances", "A pure element", "A compound that cannot be separated"], 1, "A solution is a homogeneous mixture in which the components are uniformly distributed."],
    ["The substance that dissolves another substance in a solution is the:", ["Solute", "Precipitate", "Suspension", "Solvent"], 3, "The solvent is the component that dissolves the solute."],
    ["The substance dissolved in a solvent is called the:", ["Solute", "Solvent", "Catalyst", "Indicator"], 0, "The solute is the substance distributed in the solvent to form a solution."],
    ["Molarity is defined as the number of moles of solute per:", ["Kilogram of solvent", "Litre of solution", "Litre of solvent only", "Gram of solution"], 1, "Molarity is the number of moles of solute divided by the volume of solution in litres."],
    ["What is the molarity of a solution containing 0.5 mole of solute in 2 litres of solution?", ["2.0 M", "1.0 M", "0.25 M", "4.0 M"], 2, "Molarity = moles/volume = 0.5/2 = 0.25 M."],
    ["A solution containing the maximum amount of dissolved solute at a specified temperature is:", ["Dilute", "Unsaturated", "Supersaturated", "Saturated"], 3, "A saturated solution contains the maximum equilibrium amount of solute at the specified conditions."],
    ["Dilution of a solution involves:", ["Adding more solvent", "Adding more solute", "Removing all solvent", "Changing the chemical identity of the solute"], 0, "Dilution reduces concentration by adding solvent while keeping the amount of solute constant."],
    ["Which expression is commonly used in dilution calculations?", ["PV = nRT", "M₁V₁ = M₂V₂", "E = mc²", "q = mc"], 1, "The dilution equation M₁V₁ = M₂V₂ applies when the amount of solute remains unchanged."],
    ["The concentration expressed as moles of solute per kilogram of solvent is called:", ["Molarity", "Normality", "Molality", "Mole fraction"], 2, "Molality is defined as moles of solute per kilogram of solvent."],
    ["The mole fraction of a component is the ratio of:", ["Its mass to total mass", "Its volume to total volume", "Its concentration to density", "Its moles to total moles in the mixture"], 3, "Mole fraction is the moles of a component divided by the total moles of all components."],
  ],

  // QUESTIONS 41–50: CHEMICAL KINETICS
  [
    ["Chemical kinetics is the study of:", ["Rates of chemical reactions", "Atomic masses only", "The colours of compounds", "The shapes of crystals only"], 0, "Chemical kinetics examines reaction rates and the factors affecting them."],
    ["The rate of a chemical reaction can be measured by the:", ["Colour of the container only", "Change in concentration per unit time", "Mass of the container", "Volume of the laboratory"], 1, "Reaction rate is commonly expressed as the change in concentration of a reactant or product per unit time."],
    ["Which factor generally increases the rate of a reaction?", ["Decreasing temperature", "Reducing reactant concentration", "Increasing temperature", "Removing all reactants"], 2, "Increasing temperature generally raises particle kinetic energy and the fraction of effective collisions."],
    ["A catalyst increases reaction rate by:", ["Increasing the mass of products", "Changing the equilibrium constant", "Being permanently consumed", "Providing an alternative pathway with lower activation energy"], 3, "A catalyst provides a reaction pathway with lower activation energy."],
    ["Activation energy is the:", ["Minimum energy required for a reaction to occur", "Total energy of all products", "Energy released by every reaction", "Energy stored in the container"], 0, "Activation energy is the minimum energy barrier that reacting particles must overcome."],
    ["The collision theory states that a reaction occurs when particles collide with:", ["Any speed and any orientation", "Sufficient energy and suitable orientation", "Zero kinetic energy", "Identical masses only"], 1, "Effective collisions require sufficient energy and an appropriate orientation."],
    ["A reaction that occurs rapidly is said to have:", ["A very low concentration in every case", "No activation energy", "A high reaction rate", "No molecular collisions"], 2, "A high reaction rate means reactants are converted into products quickly."],
    ["For a first-order reaction, the rate is directly proportional to:", ["The square of concentration", "The square root of concentration", "The reciprocal of concentration", "The concentration of one reactant raised to the first power"], 3, "For a first-order reaction, rate = k[A]."],
    ["The unit of the rate constant for a first-order reaction is:", ["s⁻¹", "mol dm⁻³ s⁻¹", "dm³ mol⁻¹ s⁻¹", "mol² dm⁻⁶"], 0, "For a first-order reaction, the rate constant has units of reciprocal time, such as s⁻¹."],
    ["The half-life of a first-order reaction is:", ["Dependent on initial concentration", "Independent of initial concentration", "Always equal to one second", "Equal to the activation energy"], 1, "For a first-order reaction, t½ = 0.693/k, so it does not depend on initial concentration."],
  ],

  // QUESTIONS 51–60: CHEMICAL EQUILIBRIUM
  [
    ["Chemical equilibrium is established when:", ["The reaction stops completely", "All reactants are consumed", "Forward and reverse reaction rates become equal", "The concentrations of reactants and products become equal"], 2, "At dynamic equilibrium, forward and reverse reactions continue at equal rates."],
    ["At dynamic equilibrium, the concentrations of reactants and products:", ["Must be equal", "Must be zero", "Continue changing rapidly", "Remain constant over time"], 3, "At equilibrium, concentrations remain constant, although the forward and reverse reactions continue."],
    ["The equilibrium constant is affected by changes in:", ["Temperature", "The amount of catalyst", "The surface area of a solid", "The size of the reaction vessel alone"], 0, "For a given reaction, the equilibrium constant changes with temperature."],
    ["A catalyst added to a system at equilibrium:", ["Shifts equilibrium to the right", "Does not change the equilibrium position", "Shifts equilibrium to the left", "Changes the equilibrium constant"], 1, "A catalyst speeds up both forward and reverse reactions equally and does not alter the equilibrium position."],
    ["Le Chatelier's principle predicts that a system at equilibrium responds to a disturbance by:", ["Stopping all reactions", "Increasing the disturbance", "Shifting in a direction that opposes the disturbance", "Changing the identities of the elements"], 2, "A system at equilibrium shifts to partially counteract an imposed change."],
    ["For an exothermic forward reaction, increasing temperature generally shifts equilibrium:", ["Towards the products", "Nowhere under any circumstances", "Towards the side with more gas molecules", "Towards the reactants"], 3, "Heat behaves like a product in an exothermic forward reaction, so adding heat favours the reverse direction."],
    ["For the reaction N₂(g) + 3H₂(g) ⇌ 2NH₃(g), increasing pressure at constant temperature favours:", ["Formation of ammonia", "Formation of nitrogen and hydrogen", "No side under any circumstances", "Decomposition of all gases"], 0, "The product side has fewer gas moles, so increased pressure favours ammonia formation."],
    ["For a reaction aA + bB ⇌ cC, the equilibrium expression Kc is:", ["[A]ᵃ[B]ᵇ/[C]ᶜ", "[C]ᶜ/([A]ᵃ[B]ᵇ)", "[A][B][C]", "[A] + [B] + [C]"], 1, "The equilibrium expression is the product concentrations raised to their coefficients divided by the corresponding reactant terms."],
    ["Pure solids are omitted from equilibrium constant expressions because:", ["They do not react", "They are always gases", "Their activities are treated as constant", "Their concentrations are always zero"], 2, "The activity of a pure solid is constant and is incorporated into the equilibrium constant."],
    ["If Q is less than K for a reaction mixture, the reaction will proceed net in the:", ["Reverse direction", "Neither direction", "Direction that lowers product concentration", "Forward direction"], 3, "When Q < K, the mixture has too few products relative to equilibrium and proceeds forward."],
  ],

  // QUESTIONS 61–70: ACIDS, BASES AND pH
  [
    ["According to the Brønsted–Lowry theory, an acid is a:", ["Proton donor", "Proton acceptor", "Electron-pair donor", "Neutron donor"], 0, "A Brønsted–Lowry acid donates a proton (H⁺)."],
    ["According to the Brønsted–Lowry theory, a base is a:", ["Proton donor", "Proton acceptor", "Neutron acceptor", "Substance that must contain oxygen"], 1, "A Brønsted–Lowry base accepts a proton."],
    ["The pH of a neutral aqueous solution at 25°C is approximately:", ["0", "14", "7", "1"], 2, "At 25°C, neutral water has equal hydrogen and hydroxide ion concentrations and a pH of 7."],
    ["A solution with pH 3 is:", ["Neutral", "Alkaline", "Strongly basic", "Acidic"], 3, "A pH below 7 indicates an acidic solution at 25°C."],
    ["The pH of a solution is defined as:", ["-log₁₀[H⁺]", "log₁₀[OH⁻]", "[H⁺] × [OH⁻]", "-log₁₀[OH⁻]"], 0, "pH is the negative base-10 logarithm of hydrogen ion activity, commonly approximated using concentration in dilute solutions."],
    ["If the hydrogen ion concentration is 1 × 10⁻⁴ mol dm⁻³, the pH is:", ["10", "4", "7", "14"], 1, "pH = -log₁₀(10⁻⁴) = 4."],
    ["Which of the following is a strong acid?", ["Ethanoic acid", "Carbonic acid", "Hydrochloric acid", "Citric acid"], 2, "Hydrochloric acid ionises essentially completely in dilute aqueous solution."],
    ["Which of the following is a weak acid?", ["Hydrochloric acid", "Nitric acid", "Perchloric acid", "Ethanoic acid"], 3, "Ethanoic acid ionises only partially in water."],
    ["The reaction between an acid and a base to form salt and water is called:", ["Neutralisation", "Oxidation", "Polymerisation", "Sublimation"], 0, "Neutralisation is the reaction of an acid with a base, commonly producing salt and water."],
    ["A substance used to indicate the endpoint of an acid-base titration is called:", ["A solvent", "An indicator", "A catalyst", "A precipitate"], 1, "An acid-base indicator changes colour over a particular pH range."],
  ],

  // QUESTIONS 71–80: REDOX AND ELECTROCHEMISTRY
  [
    ["Oxidation is defined as:", ["Gain of electrons", "Gain of neutrons", "Loss of electrons", "Loss of protons"], 2, "Oxidation involves the loss of electrons."],
    ["Reduction is defined as:", ["Loss of electrons", "Gain of oxygen only", "Loss of hydrogen only", "Gain of electrons"], 3, "Reduction involves the gain of electrons."],
    ["The oxidation number of an element in its uncombined elemental form is:", ["Zero", "+1", "-1", "+2"], 0, "An element in its free, uncombined form has oxidation number zero."],
    ["The usual oxidation number of oxygen in most compounds is:", ["+1", "-2", "+2", "-1"], 1, "Oxygen usually has an oxidation number of -2, with some exceptions such as peroxides."],
    ["In a redox reaction, the oxidising agent is the species that:", ["Loses electrons and is oxidised", "Does not participate", "Gains electrons and is reduced", "Always supplies oxygen"], 2, "An oxidising agent accepts electrons and is itself reduced."],
    ["In an electrochemical cell, oxidation takes place at the:", ["Cathode", "Salt bridge", "Electrolyte only", "Anode"], 3, "Oxidation occurs at the anode in both galvanic and electrolytic cells."],
    ["Reduction takes place at the:", ["Cathode", "Anode", "Salt bridge", "External wire"], 0, "Reduction occurs at the cathode."],
    ["In a galvanic cell, chemical energy is converted into:", ["Heat energy only", "Electrical energy", "Sound energy", "Nuclear energy"], 1, "A galvanic cell produces electrical energy from a spontaneous redox reaction."],
    ["The main function of a salt bridge in a galvanic cell is to:", ["Supply electrons to the anode", "Stop all ion movement", "Maintain electrical neutrality by allowing ion movement", "Increase the mass of the electrodes"], 2, "The salt bridge permits ion movement that maintains charge balance in the two half-cells."],
    ["The standard electrode potential is commonly measured relative to the:", ["Copper electrode", "Zinc electrode", "Silver electrode", "Standard hydrogen electrode"], 3, "Standard electrode potentials are referenced to the standard hydrogen electrode, assigned 0.00 V."],
  ],

  // QUESTIONS 81–90: THERMOCHEMISTRY
  [
    ["Thermochemistry deals with:", ["Heat changes accompanying chemical reactions", "The speed of light", "The classification of plants", "The shapes of crystals only"], 0, "Thermochemistry studies heat absorbed or released during chemical and physical changes."],
    ["An exothermic reaction:", ["Absorbs heat from the surroundings", "Releases heat to the surroundings", "Has no energy change", "Cannot occur spontaneously"], 1, "Exothermic reactions release heat, giving a negative enthalpy change."],
    ["An endothermic reaction:", ["Always releases light", "Has a negative enthalpy change", "Absorbs heat from the surroundings", "Cannot involve chemical bonds"], 2, "Endothermic reactions absorb heat and have a positive enthalpy change."],
    ["The standard enthalpy change of formation is the enthalpy change when:", ["One mole of any compound decomposes", "One mole of water evaporates", "One mole of a substance burns completely", "One mole of a compound forms from its elements in their standard states"], 3, "Standard enthalpy of formation refers to forming one mole of a compound from its elements in their standard states."],
    ["The standard enthalpy of formation of an element in its standard state is:", ["Zero", "+1 kJ mol⁻¹", "-1 kJ mol⁻¹", "Always positive"], 0, "By convention, the standard enthalpy of formation of an element in its standard state is zero."],
    ["Hess's law states that the total enthalpy change of a reaction is:", ["Dependent on the reaction pathway", "Independent of the pathway taken", "Always zero", "Equal to the activation energy"], 1, "Enthalpy is a state function, so the overall change depends only on initial and final states."],
    ["The SI unit of molar enthalpy change is commonly:", ["Joule per second", "Newton per metre", "kJ mol⁻¹", "Kilogram per mole"], 2, "Molar enthalpy change is commonly expressed in kilojoules per mole."],
    ["The heat absorbed or released by a substance during a temperature change can be calculated using:", ["PV = nRT", "E = hv", "pH = -log[H⁺]", "q = mcΔT"], 3, "The equation q = mcΔT relates heat, mass, specific heat capacity and temperature change."],
    ["If 100 g of water is heated through 10°C, using a specific heat capacity of 4.2 J g⁻¹ °C⁻¹, the heat absorbed is:", ["4,200 J", "420 J", "42 J", "42,000 J"], 0, "q = mcΔT = 100 × 4.2 × 10 = 4,200 J."],
    ["Bond breaking in a chemical reaction is generally:", ["Exothermic", "Endothermic", "Always energy-neutral", "Unrelated to energy"], 1, "Energy must be supplied to overcome the attractive forces holding bonded atoms together."],
  ],

  // QUESTIONS 91–100: ORGANIC CHEMISTRY AND ENVIRONMENTAL CHEMISTRY
  [
    ["The ability of carbon to form long chains and rings is called:", ["Isomerism", "Polymerisation", "Catenation", "Neutralisation"], 2, "Catenation is the ability of an element, especially carbon, to bond to itself to form chains and rings."],
    ["The general formula of an open-chain alkane is:", ["CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙHₙ", "CₙH₂ₙ₊₂"], 3, "Acyclic alkanes have the general molecular formula CₙH₂ₙ₊₂."],
    ["Which of the following is an alkene?", ["Ethene", "Ethane", "Methane", "Propane"], 0, "Ethene contains a carbon-carbon double bond and belongs to the alkene family."],
    ["The functional group of alcohols is:", ["-COOH", "-OH", "-CHO", "-NH₂"], 1, "Alcohols contain the hydroxyl functional group, -OH."],
    ["The functional group of carboxylic acids is:", ["-OH", "-NH₂", "-COOH", "-CO-"], 2, "Carboxylic acids contain the carboxyl group, -COOH."],
    ["The simplest alkane is:", ["Ethane", "Propane", "Butane", "Methane"], 3, "Methane, CH₄, is the simplest alkane."],
    ["Complete combustion of a hydrocarbon in sufficient oxygen produces:", ["Carbon dioxide and water", "Carbon monoxide only", "Carbon and hydrogen", "Nitrogen and water"], 0, "Complete combustion of hydrocarbons produces carbon dioxide and water."],
    ["A polymer is a substance made up of:", ["Single isolated atoms only", "Many repeating molecular units called monomers", "Only metal ions", "One molecule of water"], 1, "Polymers are large molecules formed from repeating units called monomers."],
    ["Which gas is a major contributor to the enhanced greenhouse effect?", ["Helium", "Neon", "Carbon dioxide", "Argon"], 2, "Carbon dioxide is a major greenhouse gas that contributes to human-driven climate change."],
    ["Acid rain is mainly associated with atmospheric emissions of:", ["Oxygen and hydrogen", "Helium and neon", "Nitrogen and argon", "Sulphur dioxide and nitrogen oxides"], 3, "Sulphur dioxide and nitrogen oxides can react in the atmosphere to form acids that contribute to acid deposition."],
  ],
];

const courseQuestions = questionGroups.flat().map(
  ([question, options, answer, explanation]) => ({
    question,
    options,
    answer,
    explanation,
  })
);

export default courseQuestions;