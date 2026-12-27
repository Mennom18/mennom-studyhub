
const chm252Questions = [
  {
    question: "What is physical chemistry primarily concerned with?",
    options: ["The physical principles governing chemical systems", "The classification of living organisms", "The study of geological formations", "The history of chemical industries"],
    answer: 0,
    explanation: "Physical chemistry applies principles of physics to understand the properties, behaviour and transformations of chemical systems."
  },
  {
    question: "Which of the following is a fundamental thermodynamic property?",
    options: ["Enthalpy", "Colour", "Odour", "Shape"],
    answer: 0,
    explanation: "Enthalpy is a thermodynamic state function used to describe heat changes at constant pressure."
  },
  {
    question: "The SI unit of energy is:",
    options: ["Newton", "Joule", "Pascal", "Kelvin"],
    answer: 1,
    explanation: "The joule (J) is the SI unit of energy."
  },
  {
    question: "Which instrument is commonly used to measure temperature?",
    options: ["Barometer", "Thermometer", "Calorimeter", "Manometer"],
    answer: 1,
    explanation: "A thermometer measures temperature."
  },
  {
    question: "The SI unit of temperature is:",
    options: ["Celsius", "Fahrenheit", "Kelvin", "Joule"],
    answer: 2,
    explanation: "The kelvin (K) is the SI base unit of thermodynamic temperature."
  },
  {
    question: "Absolute zero is approximately:",
    options: ["0°C", "-100°C", "-273.15°C", "100°C"],
    answer: 2,
    explanation: "Absolute zero is 0 K, equivalent to approximately -273.15°C."
  },
  {
    question: "Which law states that energy cannot be created or destroyed?",
    options: ["First law of thermodynamics", "Second law of thermodynamics", "Boyle's law", "Raoult's law"],
    answer: 0,
    explanation: "The first law of thermodynamics expresses conservation of energy."
  },
  {
    question: "The first law of thermodynamics is commonly expressed as:",
    options: ["ΔU = q + w", "PV = nRT", "E = mc² only", "ΔG = ΔH + TΔS"],
    answer: 0,
    explanation: "Using the chemistry sign convention, the change in internal energy equals heat supplied to the system plus work done on the system."
  },
  {
    question: "In thermodynamics, a system is:",
    options: ["The part of the universe selected for study", "Everything outside the universe", "Only the surrounding air", "A measuring instrument"],
    answer: 0,
    explanation: "A thermodynamic system is the specific portion of matter or space chosen for investigation."
  },
  {
    question: "Everything outside a thermodynamic system is called:",
    options: ["The boundary", "The surroundings", "The internal energy", "The state function"],
    answer: 1,
    explanation: "The surroundings include everything external to the system that may interact with it."
  },
  {
    question: "A closed thermodynamic system can exchange:",
    options: ["Matter but not energy", "Energy but not matter", "Neither matter nor energy", "Both matter and energy without restriction"],
    answer: 1,
    explanation: "A closed system can exchange energy with its surroundings but does not exchange matter."
  },
  {
    question: "An isolated system exchanges:",
    options: ["Only heat", "Only matter", "Neither matter nor energy", "Both matter and energy"],
    answer: 2,
    explanation: "An ideal isolated system exchanges neither matter nor energy with its surroundings."
  },
  {
    question: "An open system can exchange:",
    options: ["Matter and energy", "Energy only", "Matter only", "Neither matter nor energy"],
    answer: 0,
    explanation: "An open system allows both matter and energy to cross its boundary."
  },
  {
    question: "Which of the following is a state function?",
    options: ["Heat", "Work", "Internal energy", "Path length"],
    answer: 2,
    explanation: "Internal energy depends only on the thermodynamic state, not on the path used to reach it."
  },
  {
    question: "Which of the following is a path function?",
    options: ["Pressure", "Temperature", "Heat", "Internal energy"],
    answer: 2,
    explanation: "Heat depends on the process or path followed between two thermodynamic states."
  },
  {
    question: "The enthalpy of a system is defined as:",
    options: ["H = U + PV", "H = U - PV", "H = PV - U", "H = U/T"],
    answer: 0,
    explanation: "Enthalpy is defined as internal energy plus the product of pressure and volume."
  },
  {
    question: "At constant pressure, the heat exchanged by a system is equal to its change in:",
    options: ["Internal energy only", "Enthalpy", "Entropy only", "Volume only"],
    answer: 1,
    explanation: "For a process at constant pressure with only pressure-volume work, heat exchanged equals the enthalpy change."
  },
  {
    question: "An exothermic reaction is one that:",
    options: ["Absorbs heat from the surroundings", "Releases heat to the surroundings", "Has no energy change", "Always requires sunlight"],
    answer: 1,
    explanation: "An exothermic reaction releases heat, generally producing a negative enthalpy change."
  },
  {
    question: "An endothermic reaction is characterised by:",
    options: ["Release of heat", "Absorption of heat", "Zero temperature under all conditions", "Formation of no products"],
    answer: 1,
    explanation: "An endothermic reaction absorbs heat from its surroundings and generally has a positive enthalpy change."
  },
  {
    question: "The enthalpy change of an exothermic reaction is generally:",
    options: ["Positive", "Negative", "Always zero", "Undefined"],
    answer: 1,
    explanation: "An exothermic reaction releases heat, so its enthalpy change is negative."
  },
  {
    question: "The enthalpy change of an endothermic reaction is generally:",
    options: ["Negative", "Positive", "Always zero", "Independent of the reaction"],
    answer: 1,
    explanation: "An endothermic reaction absorbs heat, so its enthalpy change is positive."
  },
  {
    question: "Hess's law is based on the fact that enthalpy is:",
    options: ["A path function", "A state function", "A temperature scale", "A chemical catalyst"],
    answer: 1,
    explanation: "Because enthalpy is a state function, the total enthalpy change depends only on the initial and final states."
  },
  {
    question: "According to Hess's law, the overall enthalpy change is:",
    options: ["The sum of the enthalpy changes of individual steps", "Always equal to zero", "Always positive", "Dependent only on reaction speed"],
    answer: 0,
    explanation: "The enthalpy change for a reaction can be calculated by adding the enthalpy changes of suitable intermediate reactions."
  },
  {
    question: "Standard enthalpy changes are normally measured under specified standard conditions, commonly including a pressure of:",
    options: ["1 bar", "10 bar", "100 bar", "1000 bar"],
    answer: 0,
    explanation: "The modern standard pressure is 1 bar, although older sources often use 1 atmosphere."
  },
  {
    question: "The standard enthalpy of formation of an element in its standard state is:",
    options: ["100 kJ mol⁻¹", "Zero", "Always negative", "Always positive"],
    answer: 1,
    explanation: "By convention, the standard enthalpy of formation of an element in its standard state is zero."
  },
  {
    question: "The standard enthalpy of combustion refers to the enthalpy change when:",
    options: ["One mole of a substance burns completely in oxygen under standard conditions", "One mole of a substance dissolves in water", "One mole of a substance freezes", "One mole of a substance evaporates"],
    answer: 0,
    explanation: "Standard enthalpy of combustion is the enthalpy change when one mole of a substance undergoes complete combustion in oxygen under standard conditions."
  },
  {
    question: "What is calorimetry?",
    options: ["Measurement of heat changes", "Measurement of electrical resistance", "Measurement of pressure only", "Measurement of atomic number"],
    answer: 0,
    explanation: "Calorimetry is the experimental measurement of heat transferred during physical or chemical processes."
  },
  {
    question: "Which instrument is used in calorimetry?",
    options: ["Calorimeter", "Barometer", "Spectroscope", "Voltmeter"],
    answer: 0,
    explanation: "A calorimeter is designed to measure heat exchanged during a process."
  },
  {
    question: "The heat gained or lost by a substance can be calculated using:",
    options: ["q = mcΔT", "PV = nRT", "F = ma", "E = hv"],
    answer: 0,
    explanation: "The equation q = mcΔT relates heat transfer to mass, specific heat capacity and temperature change."
  },
  {
    question: "In the equation q = mcΔT, the symbol c represents:",
    options: ["Concentration", "Specific heat capacity", "Velocity", "Pressure"],
    answer: 1,
    explanation: "Specific heat capacity is the energy needed to raise the temperature of a unit mass of a substance by one kelvin."
  },
  {
    question: "The SI unit of specific heat capacity is:",
    options: ["J kg⁻¹ K⁻¹", "J mol⁻¹", "kg m⁻³", "Pa s"],
    answer: 0,
    explanation: "Specific heat capacity is measured in joules per kilogram per kelvin."
  },
  {
    question: "If 100 g of water is heated through 10°C, and its specific heat capacity is 4.2 J g⁻¹ °C⁻¹, the heat absorbed is:",
    options: ["420 J", "840 J", "4200 J", "42,000 J"],
    answer: 2,
    explanation: "q = mcΔT = 100 × 4.2 × 10 = 4200 J."
  },
  {
    question: "What is the main purpose of a bomb calorimeter?",
    options: ["Measuring heat of combustion at constant volume", "Measuring pressure at constant temperature", "Measuring electrical conductivity", "Measuring molecular mass directly"],
    answer: 0,
    explanation: "A bomb calorimeter is commonly used to measure combustion heat at constant volume."
  },
  {
    question: "The heat capacity of a system is the amount of heat required to:",
    options: ["Raise its temperature by one kelvin", "Reduce its mass by one kilogram", "Change its pressure to zero", "Double its volume in every case"],
    answer: 0,
    explanation: "Heat capacity is the heat required to raise the temperature of an entire system by one kelvin."
  },
  {
    question: "The second law of thermodynamics introduces the concept of:",
    options: ["Entropy", "Atomic number", "Molecular formula", "Electronegativity"],
    answer: 0,
    explanation: "The second law describes the direction of spontaneous processes and introduces entropy as a central thermodynamic quantity."
  },
  {
    question: "Entropy is commonly associated with:",
    options: ["Energy dispersal and the number of accessible microscopic arrangements", "Only the mass of a substance", "The number of protons in an atom", "The colour of a solution"],
    answer: 0,
    explanation: "Entropy is a thermodynamic state function related to energy dispersal and the number of accessible microstates."
  },
  {
    question: "The SI unit of molar entropy is:",
    options: ["J mol⁻¹ K⁻¹", "J kg⁻¹", "Pa mol⁻¹", "K mol⁻¹"],
    answer: 0,
    explanation: "Molar entropy is expressed in joules per mole per kelvin."
  },
  {
    question: "For a spontaneous process in an isolated system, the total entropy:",
    options: ["Decreases", "Increases", "Must remain zero", "Has no relationship to the process"],
    answer: 1,
    explanation: "The second law states that the total entropy of an isolated system increases during a spontaneous process."
  },
  {
    question: "Which process generally increases the entropy of a substance?",
    options: ["Melting of a solid", "Freezing of a liquid", "Condensation of a gas", "Crystallisation from a solution"],
    answer: 0,
    explanation: "Melting generally increases molecular freedom and the number of accessible arrangements."
  },
  {
    question: "Which physical state generally has the greatest entropy for the same substance under comparable conditions?",
    options: ["Solid", "Liquid", "Gas", "All have equal entropy"],
    answer: 2,
    explanation: "Gases generally have greater entropy than liquids and solids because their particles have more accessible arrangements and freedom of motion."
  },
  {
    question: "The Gibbs free energy is defined as:",
    options: ["G = H - TS", "G = H + TS", "G = U + PV", "G = PV - TS"],
    answer: 0,
    explanation: "Gibbs free energy is enthalpy minus temperature multiplied by entropy."
  },
  {
    question: "At constant temperature and pressure, a process is thermodynamically spontaneous when:",
    options: ["ΔG is positive", "ΔG is negative", "ΔG is always zero", "ΔH is always positive"],
    answer: 1,
    explanation: "A negative Gibbs free-energy change indicates a spontaneous process at constant temperature and pressure."
  },
  {
    question: "At equilibrium, the Gibbs free-energy change for an infinitesimal process is:",
    options: ["Negative", "Positive", "Zero", "Always infinite"],
    answer: 2,
    explanation: "At equilibrium, the system has no net driving force for further change and ΔG is zero."
  },
  {
    question: "The relationship between Gibbs free energy, enthalpy and entropy is:",
    options: ["ΔG = ΔH - TΔS", "ΔG = ΔH + TΔS", "ΔG = TΔH - ΔS", "ΔG = ΔH / TΔS"],
    answer: 0,
    explanation: "The Gibbs equation relates the free-energy change to enthalpy change, temperature and entropy change."
  },
  {
    question: "A reaction with negative ΔH and positive ΔS is:",
    options: ["Spontaneous at all temperatures under the stated conditions", "Non-spontaneous at all temperatures", "Spontaneous only at low temperature", "Spontaneous only at high temperature"],
    answer: 0,
    explanation: "Both terms favour a negative ΔG, so the reaction is thermodynamically spontaneous at all temperatures where the signs remain valid."
  },
  {
    question: "A reaction with positive ΔH and negative ΔS is:",
    options: ["Spontaneous at all temperatures", "Non-spontaneous at all temperatures under the stated conditions", "Spontaneous only at high temperatures", "Always at equilibrium"],
    answer: 1,
    explanation: "Both the positive enthalpy and negative entropy contributions make ΔG positive at all temperatures."
  },
  {
    question: "A reaction with positive ΔH and positive ΔS is favoured by:",
    options: ["Low temperature", "High temperature", "Every temperature equally", "Zero pressure only"],
    answer: 1,
    explanation: "At sufficiently high temperature, the favourable positive entropy term can outweigh the positive enthalpy term."
  },
  {
    question: "A reaction with negative ΔH and negative ΔS is favoured by:",
    options: ["High temperature", "Low temperature", "All temperatures equally", "No temperature"],
    answer: 1,
    explanation: "At low temperature, the favourable negative enthalpy term can dominate the unfavourable negative entropy term."
  },
  {
    question: "Chemical equilibrium is reached when:",
    options: ["The forward reaction stops", "The reverse reaction stops", "Forward and reverse reaction rates are equal", "All reactants have disappeared"],
    answer: 2,
    explanation: "Dynamic equilibrium occurs when the forward and reverse reaction rates are equal."
  },
  {
    question: "At dynamic equilibrium, the concentrations of reactants and products:",
    options: ["Must be equal", "Remain constant with time", "Must both be zero", "Increase continuously"],
    answer: 1,
    explanation: "At equilibrium, the concentrations remain constant because the forward and reverse reactions proceed at equal rates."
  },
  {
    question: "The equilibrium constant Kc is expressed in terms of:",
    options: ["Equilibrium concentrations", "Initial masses only", "Reaction time only", "Temperature change only"],
    answer: 0,
    explanation: "Kc is written using the equilibrium concentrations of products and reactants, each raised to their stoichiometric coefficients."
  },
  {
    question: "For the reaction aA + bB ⇌ cC + dD, the concentration equilibrium expression is:",
    options: ["[C]^c[D]^d / [A]^a[B]^b", "[A]^a[B]^b / [C]^c[D]^d", "[A][B][C][D]", "[C + D] / [A + B]"],
    answer: 0,
    explanation: "The equilibrium expression places product concentrations over reactant concentrations, with each term raised to its balanced equation coefficient."
  },
  {
    question: "Pure solids are omitted from the usual equilibrium constant expression because their:",
    options: ["Activities are treated as constant", "Mass is always zero", "Concentrations are infinite", "Chemical identities change"],
    answer: 0,
    explanation: "The activity of a pure solid is taken as unity, so it does not appear in the equilibrium expression."
  },
  {
    question: "The equilibrium constant of a reaction depends on:",
    options: ["Temperature", "Catalyst only", "Initial concentration only", "Surface area only"],
    answer: 0,
    explanation: "For a specified reaction, the equilibrium constant changes with temperature."
  },
  {
    question: "A catalyst affects chemical equilibrium by:",
    options: ["Changing the equilibrium constant", "Changing the equilibrium composition permanently", "Increasing the rates of forward and reverse reactions", "Stopping the reverse reaction"],
    answer: 2,
    explanation: "A catalyst speeds up both directions of a reversible reaction and helps equilibrium be reached faster without changing its position."
  },
  {
    question: "Le Chatelier's principle predicts that a system at equilibrium responds to a disturbance by:",
    options: ["Opposing the disturbance", "Increasing the disturbance without limit", "Stopping all reactions", "Destroying all products"],
    answer: 0,
    explanation: "A system at equilibrium shifts in a direction that tends to counteract an imposed change."
  },
  {
    question: "For an exothermic forward reaction, increasing temperature generally shifts equilibrium:",
    options: ["Towards products", "Towards reactants", "In no direction", "Only towards a catalyst"],
    answer: 1,
    explanation: "Heat behaves like a product in an exothermic forward reaction, so increasing temperature favours the reverse direction."
  },
  {
    question: "For a gaseous equilibrium, increasing pressure generally favours the side with:",
    options: ["More gas molecules", "Fewer gas molecules", "More solid particles", "More catalysts"],
    answer: 1,
    explanation: "An increase in pressure generally favours the side with fewer moles of gas, if the numbers of gaseous moles differ."
  },
  {
    question: "What is the effect of adding more reactant to a system at equilibrium?",
    options: ["The equilibrium may shift towards products", "The reaction must stop", "The equilibrium constant becomes zero", "The temperature must decrease"],
    answer: 0,
    explanation: "Adding a reactant generally shifts equilibrium towards products as the system responds to the concentration increase."
  },
  {
    question: "The rate of a chemical reaction is commonly measured by:",
    options: ["Change in concentration per unit time", "Total mass of the laboratory", "Number of atoms in the periodic table", "Colour of the container"],
    answer: 0,
    explanation: "Reaction rate is measured as the change in concentration of a reactant or product per unit time."
  },
  {
    question: "The SI unit of reaction rate when concentration is expressed in mol m⁻³ is:",
    options: ["mol m⁻³ s⁻¹", "mol s", "m³ mol⁻¹", "J mol⁻¹"],
    answer: 0,
    explanation: "Reaction rate has units of concentration divided by time."
  },
  {
    question: "The rate law for a reaction relates its rate to:",
    options: ["Reactant concentrations raised to experimentally determined powers", "Product colour only", "The total mass of the container", "The number of catalysts in the laboratory"],
    answer: 0,
    explanation: "A rate law expresses reaction rate as a constant multiplied by reactant concentrations raised to experimentally determined orders."
  },
  {
    question: "The order of a reaction is:",
    options: ["The sum of the powers of concentration terms in the rate law", "Always equal to the number of products", "Always equal to the balanced equation coefficient sum", "The time taken to finish a reaction"],
    answer: 0,
    explanation: "Overall reaction order is the sum of the exponents of the concentration terms in the experimentally determined rate law."
  },
  {
    question: "For a first-order reaction, the rate is directly proportional to:",
    options: ["The first power of reactant concentration", "The square of reactant concentration", "The cube of reactant concentration", "The inverse of temperature only"],
    answer: 0,
    explanation: "A first-order rate law has the form rate = k[A]."
  },
  {
    question: "For a zero-order reaction, the rate is:",
    options: ["Independent of reactant concentration", "Directly proportional to concentration", "Proportional to concentration squared", "Always zero"],
    answer: 0,
    explanation: "A zero-order rate law has the form rate = k, so the rate is independent of reactant concentration."
  },
  {
    question: "For a second-order reaction involving one reactant, the rate law may be:",
    options: ["Rate = k[A]", "Rate = k[A]²", "Rate = k", "Rate = k/[A]"],
    answer: 1,
    explanation: "A second-order reaction involving one reactant can have a rate law proportional to the square of its concentration."
  },
  {
    question: "The rate constant of a reaction is generally affected by:",
    options: ["Temperature", "The initial volume of the notebook", "The colour of the reaction vessel only", "The number of students observing it"],
    answer: 0,
    explanation: "The rate constant changes with temperature and is also affected by catalysts and reaction conditions."
  },
  {
    question: "The Arrhenius equation is:",
    options: ["k = Ae^(-Ea/RT)", "PV = nRT", "q = mcΔT", "G = H + TS"],
    answer: 0,
    explanation: "The Arrhenius equation relates the rate constant to temperature, activation energy and the pre-exponential factor."
  },
  {
    question: "In the Arrhenius equation, Ea represents:",
    options: ["Activation energy", "Enthalpy", "Entropy", "Equilibrium concentration"],
    answer: 0,
    explanation: "Ea is the activation energy, the energy barrier associated with the reaction pathway."
  },
  {
    question: "A catalyst increases reaction rate mainly by:",
    options: ["Providing an alternative pathway with lower activation energy", "Increasing the enthalpy of products", "Changing the equilibrium constant", "Increasing the mass of reactants"],
    answer: 0,
    explanation: "A catalyst provides an alternative reaction pathway with a lower activation energy."
  },
  {
    question: "The half-life of a first-order reaction is:",
    options: ["Independent of initial concentration", "Directly proportional to initial concentration", "Always zero", "Equal to the reaction order"],
    answer: 0,
    explanation: "For a first-order reaction, t½ = 0.693/k and does not depend on initial concentration."
  },
  {
    question: "The half-life of a first-order reaction is given by:",
    options: ["0.693/k", "k/0.693", "1/k²", "2k"],
    answer: 0,
    explanation: "The first-order half-life expression is t½ = ln 2/k, approximately 0.693/k."
  },
  {
    question: "For a zero-order reaction, the half-life is:",
    options: ["[A]0/(2k)", "0.693/k", "1/k[A]0", "Independent of initial concentration"],
    answer: 0,
    explanation: "For a zero-order reaction, t½ = [A]0/(2k), so the half-life depends on initial concentration."
  },
  {
    question: "Which factor generally increases reaction rate?",
    options: ["Increasing temperature", "Reducing effective collisions", "Removing all reactants", "Always decreasing surface area"],
    answer: 0,
    explanation: "Increasing temperature generally increases molecular kinetic energy and the fraction of collisions with sufficient energy to react."
  },
  {
    question: "Increasing the surface area of a solid reactant generally:",
    options: ["Increases reaction rate", "Always decreases reaction rate", "Has no possible effect", "Changes the atomic number"],
    answer: 0,
    explanation: "A greater surface area exposes more particles for collision, which can increase reaction rate."
  },
  {
    question: "The kinetic theory of gases assumes that gas particles:",
    options: ["Move continuously and randomly", "Remain fixed in a lattice", "Have no kinetic energy", "Are all strongly attracted to each other"],
    answer: 0,
    explanation: "Kinetic theory describes gas particles as being in continuous random motion."
  },
  {
    question: "According to the ideal gas model, the volume occupied by individual gas particles is:",
    options: ["Negligible compared with the container volume", "Equal to the container volume", "Always greater than the container volume", "Infinite"],
    answer: 0,
    explanation: "The ideal gas model assumes that the actual volume of individual particles is negligible compared with the container volume."
  },
  {
    question: "The ideal gas equation is:",
    options: ["PV = nRT", "P = nVRT", "V = PnRT", "PV = R/T"],
    answer: 0,
    explanation: "The ideal gas equation relates pressure, volume, amount of gas and absolute temperature."
  },
  {
    question: "In PV = nRT, R represents:",
    options: ["Universal gas constant", "Reaction rate", "Radius of an atom", "Relative atomic mass"],
    answer: 0,
    explanation: "R is the universal gas constant."
  },
  {
    question: "The value of the universal gas constant is approximately:",
    options: ["8.314 J mol⁻¹ K⁻¹", "9.81 J mol⁻¹ K⁻¹", "6.022 J mol⁻¹ K⁻¹", "1.602 J mol⁻¹ K⁻¹"],
    answer: 0,
    explanation: "The molar gas constant is approximately 8.314 J mol⁻¹ K⁻¹."
  },
  {
    question: "Boyle's law states that at constant temperature, the pressure of a fixed amount of gas is:",
    options: ["Directly proportional to volume", "Inversely proportional to volume", "Independent of volume", "Equal to its mass"],
    answer: 1,
    explanation: "Boyle's law states that pressure is inversely proportional to volume at constant temperature for a fixed amount of gas."
  },
  {
    question: "Charles's law states that at constant pressure, gas volume is directly proportional to:",
    options: ["Absolute temperature", "Pressure", "Molecular mass", "Density only"],
    answer: 0,
    explanation: "Charles's law relates gas volume directly to absolute temperature at constant pressure."
  },
  {
    question: "Avogadro's law states that equal volumes of gases at the same temperature and pressure contain equal numbers of:",
    options: ["Molecules", "Protons", "Neutrons", "Grams"],
    answer: 0,
    explanation: "Avogadro's law states that equal gas volumes at the same temperature and pressure contain equal numbers of molecules."
  },
  {
    question: "The average kinetic energy of ideal gas particles is proportional to:",
    options: ["Absolute temperature", "Pressure only", "Volume only", "Molar mass"],
    answer: 0,
    explanation: "The average translational kinetic energy of ideal gas particles is directly proportional to absolute temperature."
  },
  {
    question: "Real gases deviate most from ideal behaviour at:",
    options: ["High temperature and low pressure", "Low temperature and high pressure", "High temperature and high volume", "Zero molecular attraction"],
    answer: 1,
    explanation: "Real gases show the greatest deviation from ideal behaviour at low temperatures and high pressures, where intermolecular forces and particle volumes become significant."
  },
  {
    question: "The compressibility factor Z is defined as:",
    options: ["PV/nRT", "nRT/PV", "PVT/n", "RT/PV"],
    answer: 0,
    explanation: "The compressibility factor is Z = PV/nRT and equals 1 for an ideal gas."
  },
  {
    question: "For an ideal gas, the compressibility factor is:",
    options: ["Zero", "One", "Two", "Infinite"],
    answer: 1,
    explanation: "An ideal gas obeys PV = nRT, so its compressibility factor Z equals 1."
  },
  {
    question: "The van der Waals equation corrects for:",
    options: ["Intermolecular attractions and molecular volume", "Only gas colour", "Only molecular shape", "Only the number of neutrons"],
    answer: 0,
    explanation: "The van der Waals equation includes corrections for finite molecular size and intermolecular attractive forces."
  },
  {
    question: "In the van der Waals equation, parameter a accounts for:",
    options: ["Intermolecular attractions", "Molecular volume", "Temperature alone", "The number of molecules"],
    answer: 0,
    explanation: "The parameter a accounts for attractive forces between gas molecules."
  },
  {
    question: "In the van der Waals equation, parameter b accounts for:",
    options: ["Molecular volume or excluded volume", "Intermolecular attraction", "Heat capacity", "Entropy"],
    answer: 0,
    explanation: "The parameter b corrects for the finite size of gas molecules."
  },
  {
    question: "The critical temperature of a gas is the temperature above which:",
    options: ["The gas cannot be liquefied by pressure alone", "The gas becomes a solid immediately", "Its molecules stop moving", "Its pressure must be zero"],
    answer: 0,
    explanation: "Above the critical temperature, a gas cannot be liquefied by pressure alone."
  },
  {
    question: "The critical pressure is the minimum pressure required to liquefy a gas at its:",
    options: ["Critical temperature", "Absolute zero", "Boiling point at one atmosphere", "Freezing point"],
    answer: 0,
    explanation: "Critical pressure is the pressure required to liquefy a substance at its critical temperature."
  },
  {
    question: "The vapour pressure of a liquid generally increases when:",
    options: ["Temperature increases", "Temperature decreases", "The liquid is removed", "Its molecular mass becomes zero"],
    answer: 0,
    explanation: "Increasing temperature raises the fraction of molecules with enough energy to escape into the vapour phase."
  },
  {
    question: "Boiling occurs when the vapour pressure of a liquid becomes equal to:",
    options: ["External pressure", "Its density", "Its surface tension", "Its molecular mass"],
    answer: 0,
    explanation: "A liquid boils when its vapour pressure equals the external pressure."
  },
  {
    question: "The normal boiling point of a liquid is measured at an external pressure of:",
    options: ["1 atmosphere", "1 pascal", "10 atmospheres", "Zero pressure"],
    answer: 0,
    explanation: "The normal boiling point is defined at a pressure of one standard atmosphere."
  },
  {
    question: "Raoult's law relates the partial vapour pressure of a component to:",
    options: ["Its mole fraction in an ideal solution", "Its atomic number", "Its melting point only", "The colour of the solution"],
    answer: 0,
    explanation: "For an ideal solution, the partial vapour pressure of a component equals its mole fraction multiplied by the vapour pressure of the pure component."
  },
  {
    question: "An ideal solution is one that obeys:",
    options: ["Raoult's law over the entire composition range", "Boyle's law only", "Charles's law only", "The first law of motion"],
    answer: 0,
    explanation: "An ideal solution obeys Raoult's law throughout its composition range."
  },
  {
    question: "A solution that shows a positive deviation from Raoult's law has:",
    options: ["Higher vapour pressure than predicted by Raoult's law", "Lower vapour pressure than predicted", "No vapour pressure", "Exactly zero intermolecular interactions"],
    answer: 0,
    explanation: "Positive deviation occurs when unlike molecular interactions are relatively weaker, producing a higher vapour pressure than ideal behaviour predicts."
  },
  {
    question: "A solution that shows a negative deviation from Raoult's law has:",
    options: ["Higher vapour pressure than predicted", "Lower vapour pressure than predicted", "No liquid phase", "No intermolecular forces"],
    answer: 1,
    explanation: "Negative deviation occurs when unlike molecular interactions are relatively stronger, lowering vapour pressure below the ideal prediction."
  },
  {
    question: "Colligative properties depend mainly on:",
    options: ["The number of dissolved solute particles", "The colour of the solute", "The chemical name of the solvent only", "The shape of the container"],
    answer: 0,
    explanation: "Colligative properties depend primarily on the number of solute particles relative to solvent particles."
  },
  {
    question: "Which of the following is a colligative property?",
    options: ["Elevation of boiling point", "Colour intensity", "Electrical conductivity only", "Molecular shape"],
    answer: 0,
    explanation: "Boiling-point elevation is a colligative property because it depends on the concentration of dissolved particles."
  },
  {
    question: "The lowering of vapour pressure of a solvent by a non-volatile solute is:",
    options: ["A colligative property", "A nuclear reaction", "A type of metallic bonding", "A chemical combustion process"],
    answer: 0,
    explanation: "Vapour-pressure lowering depends on the relative number of solute particles in the solution."
  },
  {
    question: "The elevation in boiling point is represented by:",
    options: ["ΔTb = Kb m", "ΔTb = Kf m", "π = CRT", "PV = nRT"],
    answer: 0,
    explanation: "For a dilute solution of a non-electrolyte, boiling-point elevation is ΔTb = Kb m."
  },
  {
    question: "The depression in freezing point is represented by:",
    options: ["ΔTf = Kf m", "ΔTf = Kb m", "π = nRT", "q = mcΔT"],
    answer: 0,
    explanation: "For a dilute solution of a non-electrolyte, freezing-point depression is ΔTf = Kf m."
  },
  {
    question: "Osmotic pressure for a dilute ideal solution is expressed as:",
    options: ["π = CRT", "π = Kf m", "π = Kb m", "π = PV"],
    answer: 0,
    explanation: "The van't Hoff equation for dilute ideal solutions is π = CRT, where C is molar concentration."
  },
  {
    question: "Osmosis is the movement of solvent through a semipermeable membrane from:",
    options: ["Lower solute concentration to higher solute concentration", "Higher solute concentration to lower solute concentration", "A gas to a solid", "A region of high pressure to zero pressure only"],
    answer: 0,
    explanation: "In osmosis, solvent moves through a semipermeable membrane towards the solution with higher solute concentration."
  },
  {
    question: "The van't Hoff factor accounts for:",
    options: ["The number of particles produced or present in solution", "The colour of the solvent", "The pressure of the atmosphere only", "The mass of the container"],
    answer: 0,
    explanation: "The van't Hoff factor accounts for the effective number of dissolved particles, including effects of dissociation or association."
  },
  {
    question: "An electrolyte solution may show a larger colligative effect than expected for the same formal concentration because:",
    options: ["The electrolyte dissociates into ions", "The solvent disappears", "Its particles have no charge", "The temperature becomes absolute zero"],
    answer: 0,
    explanation: "Dissociation can increase the number of independently moving solute particles in solution."
  },
  {
    question: "Which concentration unit is defined as moles of solute per kilogram of solvent?",
    options: ["Molarity", "Molality", "Mole fraction", "Normality"],
    answer: 1,
    explanation: "Molality is the number of moles of solute per kilogram of solvent."
  },
  {
    question: "Molarity is defined as:",
    options: ["Moles of solute per litre of solution", "Moles of solute per kilogram of solvent", "Mass of solute per gram of solution", "Moles of solvent per litre of solute"],
    answer: 0,
    explanation: "Molarity is the number of moles of solute divided by the volume of the solution in litres."
  },
  {
    question: "Which concentration unit is generally independent of temperature?",
    options: ["Molarity", "Molality", "Volume percentage", "Volume-based concentration"],
    answer: 1,
    explanation: "Molality is based on mass rather than volume, so it is not directly affected by temperature-related volume changes."
  },
  {
    question: "The mole fraction of a component is:",
    options: ["Moles of that component divided by total moles", "Mass divided by volume", "Moles divided by temperature", "Volume divided by pressure"],
    answer: 0,
    explanation: "Mole fraction is the amount of a component divided by the total amount of all components in the mixture."
  },
  {
    question: "The sum of the mole fractions of all components in a mixture is:",
    options: ["Zero", "One", "Ten", "Equal to the total mass"],
    answer: 1,
    explanation: "The mole fractions of all components add up to one."
  },
  {
    question: "A solution contains 2 moles of solute in 1 litre of solution. Its molarity is:",
    options: ["0.5 M", "1 M", "2 M", "3 M"],
    answer: 2,
    explanation: "Molarity = moles / volume = 2 mol / 1 L = 2 M."
  },
  {
    question: "What is the molality of a solution containing 0.5 mole of solute in 2 kg of solvent?",
    options: ["0.25 mol kg⁻¹", "0.5 mol kg⁻¹", "1 mol kg⁻¹", "4 mol kg⁻¹"],
    answer: 0,
    explanation: "Molality = 0.5 / 2 = 0.25 mol kg⁻¹."
  },
  {
    question: "The pH of a neutral aqueous solution at 25°C is approximately:",
    options: ["0", "5", "7", "14"],
    answer: 2,
    explanation: "At 25°C, a neutral aqueous solution has equal hydrogen and hydroxide ion concentrations and a pH of approximately 7."
  },
  {
    question: "The pH of a solution is defined as:",
    options: ["-log10[H+]", "log10[OH-]", "[H+] × [OH-]", "1/[H+]"],
    answer: 0,
    explanation: "pH is defined as the negative base-ten logarithm of hydrogen ion activity; concentration is commonly used as an approximation in dilute solutions."
  },
  {
    question: "A solution with pH 3 is:",
    options: ["Acidic", "Neutral", "Alkaline", "A pure metal"],
    answer: 0,
    explanation: "At 25°C, a pH below 7 indicates an acidic aqueous solution."
  },
  {
    question: "A solution with pH 11 is:",
    options: ["Strongly acidic", "Neutral", "Alkaline", "Always a salt"],
    answer: 2,
    explanation: "At 25°C, a pH above 7 indicates an alkaline aqueous solution."
  },
  {
    question: "The ionic product of water at 25°C is approximately:",
    options: ["1.0 × 10⁻¹⁴", "1.0 × 10⁻⁷", "1.0 × 10⁷", "1.0 × 10⁻¹"],
    answer: 0,
    explanation: "At 25°C, Kw = [H+][OH-] is approximately 1.0 × 10⁻¹⁴."
  },
  {
    question: "For a dilute aqueous solution at 25°C, pH + pOH equals:",
    options: ["7", "10", "14", "21"],
    answer: 2,
    explanation: "At 25°C, pH + pOH = pKw = 14."
  },
  {
    question: "A strong acid is one that:",
    options: ["Ionises essentially completely in water", "Never reacts with water", "Has a pH of exactly 7", "Contains no hydrogen"],
    answer: 0,
    explanation: "Strong acids ionise essentially completely in aqueous solution."
  },
  {
    question: "Which of the following is a strong acid?",
    options: ["Ethanoic acid", "Hydrochloric acid", "Carbonic acid", "Citric acid"],
    answer: 1,
    explanation: "Hydrochloric acid is a common strong acid that ionises essentially completely in water."
  },
  {
    question: "A weak acid is one that:",
    options: ["Ionises partially in water", "Cannot dissolve in water", "Has no hydrogen atoms", "Always has a pH above 7"],
    answer: 0,
    explanation: "Weak acids establish an equilibrium between their unionised molecules and ions in aqueous solution."
  },
  {
    question: "Which of the following is a weak acid?",
    options: ["HCl", "HNO3", "CH3COOH", "HClO4"],
    answer: 2,
    explanation: "Ethanoic acid, CH3COOH, is a weak acid that ionises partially in water."
  },
  {
    question: "The acid dissociation constant Ka measures:",
    options: ["The extent of acid ionisation", "The density of a metal", "The speed of evaporation only", "The molecular mass of an acid"],
    answer: 0,
    explanation: "Ka is an equilibrium constant that describes the dissociation of a weak acid."
  },
  {
    question: "A larger Ka value generally indicates:",
    options: ["A stronger acid", "A weaker acid", "A neutral salt only", "A lower concentration in every case"],
    answer: 0,
    explanation: "A larger acid dissociation constant indicates greater ionisation and generally stronger acid behaviour."
  },
  {
    question: "The conjugate base of hydrochloric acid is:",
    options: ["H3O+", "Cl-", "OH-", "Na+"],
    answer: 1,
    explanation: "When hydrochloric acid donates a proton, it forms chloride ion, Cl-."
  },
  {
    question: "A buffer solution resists changes in:",
    options: ["pH", "Mass", "Molecular formula", "Atomic number"],
    answer: 0,
    explanation: "A buffer contains a weak acid and its conjugate base, or a weak base and its conjugate acid, and resists pH changes."
  },
  {
    question: "Which combination can form an acidic buffer?",
    options: ["Weak acid and its conjugate base", "Strong acid and strong base in equal amounts", "Pure water and sodium chloride", "A strong acid alone"],
    answer: 0,
    explanation: "An acidic buffer commonly consists of a weak acid and a soluble salt containing its conjugate base."
  },
  {
    question: "The Henderson-Hasselbalch equation for an acidic buffer is:",
    options: ["pH = pKa + log([A-]/[HA])", "pH = pKa - log([A-]/[HA])", "pH = [HA] × [A-]", "pH = 14 + pKa"],
    answer: 0,
    explanation: "The Henderson-Hasselbalch equation relates buffer pH to pKa and the ratio of conjugate base to weak acid."
  },
  {
    question: "When the concentrations of a weak acid and its conjugate base are equal, the buffer pH is:",
    options: ["Equal to pKa", "Equal to 14", "Always zero", "Equal to pKb"],
    answer: 0,
    explanation: "When [A-] equals [HA], the logarithmic term is zero, so pH equals pKa."
  },
  {
    question: "The common ion effect generally:",
    options: ["Suppresses the ionisation of a weak electrolyte", "Increases all ionisation without limit", "Destroys equilibrium", "Changes the atomic number"],
    answer: 0,
    explanation: "Adding an ion already present in an equilibrium generally shifts the equilibrium to suppress further ionisation."
  },
  {
    question: "Solubility product Ksp is used to describe:",
    options: ["The equilibrium of a sparingly soluble ionic solid with its ions", "The speed of a gas reaction", "The boiling point of a pure liquid", "The energy of an electron shell"],
    answer: 0,
    explanation: "Ksp is the equilibrium constant associated with dissolution of a sparingly soluble ionic solid."
  },
  {
    question: "If the ionic product exceeds Ksp, precipitation is generally:",
    options: ["Favoured", "Impossible", "Always reversed", "Independent of concentration"],
    answer: 0,
    explanation: "When the ionic product is greater than Ksp, the solution is supersaturated and precipitation is thermodynamically favoured."
  },
  {
    question: "A solution is unsaturated with respect to a sparingly soluble salt when:",
    options: ["Its ionic product is below Ksp", "Its ionic product is above Ksp", "Its ionic product equals Ksp", "All its solvent has evaporated"],
    answer: 0,
    explanation: "An ionic product below Ksp indicates that more solute can dissolve before saturation is reached."
  },
  {
    question: "The common ion effect can reduce the solubility of:",
    options: ["A sparingly soluble salt", "Every gas equally", "All metals in every solvent", "Pure water only"],
    answer: 0,
    explanation: "Adding a common ion shifts the dissolution equilibrium towards the undissolved solid, reducing solubility."
  },
  {
    question: "Electrochemistry is concerned with the relationship between:",
    options: ["Chemical reactions and electrical energy", "Sound and light only", "Pressure and volume only", "Atomic mass and colour"],
    answer: 0,
    explanation: "Electrochemistry studies chemical processes involving electron transfer and their relationship with electrical energy."
  },
  {
    question: "Oxidation is defined as:",
    options: ["Loss of electrons", "Gain of electrons", "Gain of neutrons", "Loss of protons only"],
    answer: 0,
    explanation: "Oxidation is the loss of electrons by a species."
  },
  {
    question: "Reduction is defined as:",
    options: ["Loss of electrons", "Gain of electrons", "Loss of neutrons", "Gain of protons only"],
    answer: 1,
    explanation: "Reduction is the gain of electrons by a species."
  },
  {
    question: "An oxidising agent is a species that:",
    options: ["Accepts electrons and is reduced", "Donates electrons and is oxidised", "Never participates in electron transfer", "Always loses protons"],
    answer: 0,
    explanation: "An oxidising agent accepts electrons from another species and is itself reduced."
  },
  {
    question: "A reducing agent is a species that:",
    options: ["Accepts electrons", "Donates electrons and is oxidised", "Cannot react with oxygen", "Always gains protons"],
    answer: 1,
    explanation: "A reducing agent donates electrons to another species and is itself oxidised."
  },
  {
    question: "A galvanic cell converts:",
    options: ["Chemical energy into electrical energy", "Electrical energy into sound energy only", "Heat into nuclear energy", "Light into mass"],
    answer: 0,
    explanation: "A galvanic or voltaic cell uses a spontaneous redox reaction to generate electrical energy."
  },
  {
    question: "In a galvanic cell, oxidation occurs at the:",
    options: ["Anode", "Cathode", "Salt bridge", "Voltmeter"],
    answer: 0,
    explanation: "Oxidation occurs at the anode in both galvanic and electrolytic cells."
  },
  {
    question: "In a galvanic cell, reduction occurs at the:",
    options: ["Anode", "Cathode", "Salt bridge", "External wire"],
    answer: 1,
    explanation: "Reduction occurs at the cathode."
  },
  {
    question: "In a galvanic cell, electrons flow through the external circuit from:",
    options: ["Anode to cathode", "Cathode to anode", "Salt bridge to anode", "Electrolyte to salt bridge only"],
    answer: 0,
    explanation: "Electrons are released at the anode during oxidation and travel through the external circuit to the cathode."
  },
  {
    question: "The main function of a salt bridge is to:",
    options: ["Maintain electrical neutrality by allowing ion migration", "Supply electrons directly to the cathode", "Stop all ion movement", "Increase the mass of electrodes"],
    answer: 0,
    explanation: "A salt bridge allows ions to migrate between half-cells, maintaining electrical neutrality and completing the internal circuit."
  },
  {
    question: "The standard hydrogen electrode has a standard electrode potential defined as:",
    options: ["0.00 V", "1.00 V", "-1.00 V", "100 V"],
    answer: 0,
    explanation: "The standard hydrogen electrode is assigned a standard electrode potential of exactly zero volts."
  },
  {
    question: "The Nernst equation relates electrode potential to:",
    options: ["Concentrations or activities of reacting species", "The colour of the electrode", "The mass of the salt bridge", "The number of laboratory workers"],
    answer: 0,
    explanation: "The Nernst equation accounts for how electrode potential changes with the activities or concentrations of species in a redox system."
  },
  {
    question: "A positive standard cell potential for a galvanic cell generally indicates that the cell reaction is:",
    options: ["Spontaneous under standard conditions", "Non-spontaneous under standard conditions", "At absolute zero", "Impossible to balance"],
    answer: 0,
    explanation: "A positive standard cell potential corresponds to a negative standard Gibbs free-energy change for the cell reaction."
  },
  {
    question: "The relationship between standard Gibbs free-energy change and standard cell potential is:",
    options: ["ΔG° = -nFE°cell", "ΔG° = nFE°cell", "ΔG° = E°cell/nF", "ΔG° = nF/E°cell"],
    answer: 0,
    explanation: "For an electrochemical cell, the standard Gibbs free-energy change equals minus the number of transferred electrons multiplied by Faraday's constant and the standard cell potential."
  },
  {
    question: "Faraday's constant is approximately:",
    options: ["96,485 C mol⁻¹", "8.314 C mol⁻¹", "6.022 C mol⁻¹", "1.602 C mol⁻¹"],
    answer: 0,
    explanation: "Faraday's constant is approximately 96,485 coulombs per mole of electrons."
  },
  {
    question: "Electrolysis involves:",
    options: ["Using electrical energy to drive a non-spontaneous chemical reaction", "Generating electricity from a spontaneous reaction only", "Measuring heat capacity", "Increasing the pressure of a gas"],
    answer: 0,
    explanation: "Electrolysis uses an external electrical source to drive a non-spontaneous chemical change."
  },
  {
    question: "In an electrolytic cell, the anode is:",
    options: ["Positive", "Negative", "Always neutral", "Absent"],
    answer: 0,
    explanation: "The anode in an electrolytic cell is connected to the positive terminal of the external power source."
  },
  {
    question: "In an electrolytic cell, the cathode is:",
    options: ["Positive", "Negative", "Always neutral", "Absent"],
    answer: 1,
    explanation: "The cathode in an electrolytic cell is connected to the negative terminal of the external power source."
  },
  {
    question: "Which quantity is measured in coulombs?",
    options: ["Electrical charge", "Pressure", "Temperature", "Volume"],
    answer: 0,
    explanation: "The coulomb is the SI unit of electrical charge."
  },
  {
    question: "The quantity of electricity passed through an electrolysis cell is calculated using:",
    options: ["Q = It", "Q = mcΔT", "Q = PV", "Q = nRT"],
    answer: 0,
    explanation: "Electrical charge equals current multiplied by time."
  },
  {
    question: "If a current of 2 A flows for 10 seconds, the charge passed is:",
    options: ["5 C", "10 C", "20 C", "40 C"],
    answer: 2,
    explanation: "Q = It = 2 × 10 = 20 C."
  },
  {
    question: "The amount of substance deposited during electrolysis is related to:",
    options: ["The charge passed and the electron stoichiometry", "The colour of the electrolyte only", "The shape of the beaker only", "The number of electrodes alone"],
    answer: 0,
    explanation: "Faraday's laws relate the amount of substance deposited to the electrical charge passed and the number of electrons required per ion."
  },
  {
    question: "Which of the following is a colligative property?",
    options: ["Osmotic pressure", "Surface colour", "Molecular geometry", "Atomic number"],
    answer: 0,
    explanation: "Osmotic pressure depends on the number of dissolved solute particles and is therefore a colligative property."
  },
  {
    question: "A phase is defined as:",
    options: ["A physically distinct and homogeneous part of a system", "A type of chemical catalyst", "A measurement of reaction speed", "A unit of electrical charge"],
    answer: 0,
    explanation: "A phase is a physically distinct, homogeneous and mechanically separable portion of a system."
  },
  {
    question: "A phase diagram shows the relationship between:",
    options: ["Physical states of a substance and variables such as temperature and pressure", "Atomic number and colour", "Reaction time and sound", "Mass and electrical resistance only"],
    answer: 0,
    explanation: "A phase diagram displays the conditions under which different phases of a substance are stable."
  },
  {
    question: "The triple point is the condition at which:",
    options: ["Solid, liquid and gas coexist in equilibrium", "Only solid exists", "Only gas exists", "A substance has no mass"],
    answer: 0,
    explanation: "At the triple point, the solid, liquid and gaseous phases coexist in equilibrium."
  },
  {
    question: "The critical point marks the end of the:",
    options: ["Liquid-gas coexistence curve", "Solid-liquid boundary only", "Atomic structure", "Chemical formula"],
    answer: 0,
    explanation: "At the critical point, the distinction between liquid and gas disappears."
  },
  {
    question: "The rate of diffusion of a gas is related to its molar mass by Graham's law, which states that rate is inversely proportional to:",
    options: ["The square root of molar mass", "The square of molar mass", "Molar mass itself", "The cube of molar mass"],
    answer: 0,
    explanation: "Graham's law states that the rate of diffusion or effusion is inversely proportional to the square root of molar mass under comparable conditions."
  },
  {
    question: "Which gas diffuses faster under the same conditions?",
    options: ["Hydrogen", "Oxygen", "Carbon dioxide", "Sulfur dioxide"],
    answer: 0,
    explanation: "Hydrogen has the lowest molar mass among these gases and therefore diffuses fastest under comparable conditions."
  },
  {
    question: "Surface tension is caused mainly by:",
    options: ["Cohesive forces between liquid molecules", "The absence of molecular attraction", "Nuclear forces between atoms", "Electrical current in the liquid"],
    answer: 0,
    explanation: "Surface tension arises from cohesive intermolecular forces that give the liquid surface a tendency to minimise its area."
  },
  {
    question: "Viscosity is a measure of a fluid's:",
    options: ["Resistance to flow", "Electrical charge", "Atomic number", "Heat of formation"],
    answer: 0,
    explanation: "Viscosity describes a fluid's resistance to flow or deformation."
  },
  {
    question: "For many liquids, viscosity generally decreases when:",
    options: ["Temperature increases", "Temperature decreases", "Pressure becomes zero", "Molecular attractions become infinitely strong"],
    answer: 0,
    explanation: "Increasing temperature generally reduces the viscosity of liquids because molecules can move past one another more easily."
  },
  {
    question: "The Gibbs phase rule for a non-reacting system is:",
    options: ["F = C - P + 2", "F = C + P - 2", "F = P - C + 2", "F = C × P"],
    answer: 0,
    explanation: "The Gibbs phase rule states that degrees of freedom F equal components C minus phases P plus two for a non-reacting system."
  },
  {
    question: "In the Gibbs phase rule, F represents:",
    options: ["Degrees of freedom", "Faraday's constant", "Freezing point", "Frequency"],
    answer: 0,
    explanation: "F is the number of independent intensive variables that can be changed without changing the number of phases in equilibrium."
  },
  {
    question: "In the Gibbs phase rule, P represents:",
    options: ["Pressure", "Number of phases", "Number of products", "Power"],
    answer: 1,
    explanation: "P represents the number of phases present in the system."
  },
  {
    question: "In the Gibbs phase rule, C represents:",
    options: ["Heat capacity", "Number of components", "Concentration only", "The speed of light"],
    answer: 1,
    explanation: "C represents the minimum number of chemically independent components needed to describe the composition of all phases."
  },
  {
    question: "For a one-component system with one phase, the degrees of freedom under the Gibbs phase rule are:",
    options: ["0", "1", "2", "3"],
    answer: 2,
    explanation: "F = C - P + 2 = 1 - 1 + 2 = 2."
  },
  {
    question: "For a one-component system at its triple point, the degrees of freedom are:",
    options: ["0", "1", "2", "3"],
    answer: 0,
    explanation: "F = 1 - 3 + 2 = 0, so the triple point is invariant."
  },
  {
    question: "Which of the following is an example of a phase transition?",
    options: ["Melting", "Oxidation number assignment", "Electron configuration", "Nuclear fission"],
    answer: 0,
    explanation: "Melting is a physical phase transition from solid to liquid."
  },
  {
    question: "The heat required to convert a unit mass of a solid into liquid at its melting point without changing temperature is called:",
    options: ["Latent heat of fusion", "Specific heat capacity", "Heat of combustion", "Heat of neutralisation"],
    answer: 0,
    explanation: "Latent heat of fusion is the heat needed to convert a solid into liquid at its melting point without a temperature change."
  },
  {
    question: "The heat required to convert a liquid into vapour at its boiling point without changing temperature is called:",
    options: ["Latent heat of vaporisation", "Latent heat of fusion", "Heat capacity", "Enthalpy of formation"],
    answer: 0,
    explanation: "Latent heat of vaporisation is the heat required to change a liquid into vapour at constant temperature."
  },
  {
    question: "Which of the following is a spontaneous physical process under ordinary conditions?",
    options: ["Heat flowing from a hot object to a colder object", "Heat flowing spontaneously from a cold object to a hotter object", "A gas compressing itself without external influence", "A broken glass assembling itself"],
    answer: 0,
    explanation: "Heat naturally flows from a hotter body to a colder body, consistent with the second law of thermodynamics."
  },
  {
    question: "Which statement about thermodynamic equilibrium is correct?",
    options: ["The system has no net macroscopic driving force for change", "All molecular motion stops", "All chemical substances disappear", "The temperature must be absolute zero"],
    answer: 0,
    explanation: "At thermodynamic equilibrium, the system has no net macroscopic driving force for spontaneous change, although microscopic motion may continue."
  },
  {
    question: "Which of the following is a transport property?",
    options: ["Viscosity", "Enthalpy of formation", "Gibbs free energy", "Standard entropy"],
    answer: 0,
    explanation: "Viscosity is a transport property describing resistance to fluid flow."
  },
  {
    question: "Thermal conductivity measures a material's ability to:",
    options: ["Conduct heat", "Conduct sound only", "Dissolve in water", "Undergo oxidation"],
    answer: 0,
    explanation: "Thermal conductivity measures the ability of a material to transfer heat through conduction."
  },
  {
    question: "Which statement best describes chemical kinetics?",
    options: ["The study of reaction rates and mechanisms", "The study of atomic nuclei only", "The classification of minerals", "The measurement of colour intensity only"],
    answer: 0,
    explanation: "Chemical kinetics investigates how fast reactions occur and the mechanisms through which they proceed."
  },
  {
    question: "The molecularity of an elementary reaction refers to:",
    options: ["The number of reacting species participating in that elementary step", "The total number of products in the overall equation", "The total mass of the reactants", "The reaction temperature only"],
    answer: 0,
    explanation: "Molecularity is the number of reacting species involved in a single elementary reaction step."
  },
  {
    question: "Which statement about molecularity and reaction order is correct?",
    options: ["Molecularity applies to an elementary step, while order is determined experimentally", "They are always identical for every overall reaction", "Reaction order must always be an integer", "Molecularity is measured in seconds"],
    answer: 0,
    explanation: "Molecularity describes an elementary step, while reaction order comes from the experimentally established rate law."
  },
  {
    question: "The rate-determining step in a reaction mechanism is generally:",
    options: ["The slowest elementary step", "The fastest elementary step", "The last product formed", "The step with the highest product concentration"],
    answer: 0,
    explanation: "The slowest step often controls the overall reaction rate and is called the rate-determining step."
  },
  {
    question: "An activation complex is:",
    options: ["A high-energy arrangement of atoms near the top of the reaction energy barrier", "A stable final product", "A type of solvent", "A permanent catalyst"],
    answer: 0,
    explanation: "The activation complex or transition state is a short-lived, high-energy arrangement along a reaction pathway."
  },
  {
    question: "The activation energy of a reaction is:",
    options: ["The energy barrier that reactants must overcome to reach the transition state", "The total mass of the products", "The heat capacity of the solvent", "The energy of a photon only"],
    answer: 0,
    explanation: "Activation energy is the energy barrier separating reactants from the transition state along a reaction pathway."
  },
  {
    question: "Which graph is commonly used to determine the order of a reaction?",
    options: ["Concentration-time or transformed concentration-time plots", "A map of the laboratory", "A periodic table only", "A diagram of molecular colour"],
    answer: 0,
    explanation: "Integrated rate-law plots, such as [A] versus time, ln[A] versus time and 1/[A] versus time, help identify reaction order."
  },
  {
    question: "For a first-order reaction, a plot of ln[A] against time gives:",
    options: ["A straight line with slope -k", "A straight line with slope +k", "A circle", "A horizontal line for all reactions"],
    answer: 0,
    explanation: "The integrated first-order rate law is ln[A] = ln[A]0 - kt, so the slope is -k."
  },
  {
    question: "For a zero-order reaction, a plot of concentration against time gives:",
    options: ["A straight line with slope -k", "A straight line with slope +k", "A circle", "A vertical line"],
    answer: 0,
    explanation: "The integrated zero-order rate law is [A] = [A]0 - kt, giving a straight line with slope -k."
  },
  {
    question: "For a second-order reaction involving one reactant, a plot of 1/[A] against time gives:",
    options: ["A straight line with slope k", "A straight line with slope -k", "A horizontal line", "A parabola in every case"],
    answer: 0,
    explanation: "The integrated second-order rate law is 1/[A] = 1/[A]0 + kt, giving a straight line with slope k."
  },
  {
    question: "Which statement about equilibrium and reaction rate is correct?",
    options: ["At equilibrium, forward and reverse reaction rates are equal", "At equilibrium, both reaction rates are zero", "At equilibrium, only products react", "At equilibrium, the catalyst is consumed"],
    answer: 0,
    explanation: "Chemical equilibrium is dynamic: both forward and reverse reactions continue at equal rates."
  },
  {
    question: "The equilibrium constant Kp is expressed in terms of:",
    options: ["Partial pressures of gaseous species", "Masses of solid substances only", "Liquid volumes only", "Reaction times"],
    answer: 0,
    explanation: "Kp is the equilibrium constant written using the partial pressures of gaseous reactants and products."
  },
  {
    question: "For a gaseous reaction, the relationship between Kp and Kc is:",
    options: ["Kp = Kc(RT)^Δn", "Kp = Kc/(RT)^Δn", "Kp = Kc + RT", "Kp = Kc - RT"],
    answer: 0,
    explanation: "For ideal gases, Kp = Kc(RT)^Δn, where Δn is the difference between gaseous product and reactant stoichiometric amounts."
  },
  {
    question: "If the number of moles of gaseous products equals the number of moles of gaseous reactants, then:",
    options: ["Kp = Kc", "Kp = 0", "Kc = 0", "Kp is infinite"],
    answer: 0,
    explanation: "When Δn equals zero, (RT)^Δn equals one, so Kp equals Kc."
  },
  {
    question: "Which of the following can change the value of an equilibrium constant?",
    options: ["Changing temperature", "Adding a catalyst", "Adding an inert gas at constant volume", "Changing the amount of a pure solid"],
    answer: 0,
    explanation: "The equilibrium constant for a given reaction changes with temperature."
  },
  {
    question: "A reaction quotient Q is used to:",
    options: ["Compare the current composition with the equilibrium condition", "Measure molecular mass", "Calculate atomic radius", "Determine the colour of a gas"],
    answer: 0,
    explanation: "The reaction quotient has the same form as the equilibrium expression but uses the current concentrations or pressures."
  },
  {
    question: "If Q is less than K, the reaction tends to proceed:",
    options: ["In the forward direction towards products", "In the reverse direction towards reactants", "In neither direction under any circumstances", "Only when a catalyst is removed"],
    answer: 0,
    explanation: "When Q is less than K, the system tends to form more products until equilibrium is reached."
  },
  {
    question: "If Q is greater than K, the reaction tends to proceed:",
    options: ["In the forward direction", "In the reverse direction towards reactants", "Only by evaporation", "Only after the temperature becomes zero"],
    answer: 1,
    explanation: "When Q exceeds K, the system tends to consume products and form reactants."
  },
  {
    question: "Which of the following is an intensive property?",
    options: ["Temperature", "Mass", "Volume", "Total internal energy"],
    answer: 0,
    explanation: "An intensive property does not depend on the amount of material present."
  },
  {
    question: "Which of the following is an extensive property?",
    options: ["Pressure", "Temperature", "Volume", "Density"],
    answer: 2,
    explanation: "Volume depends on the amount of material present and is therefore extensive."
  },
  {
    question: "Density is defined as:",
    options: ["Mass divided by volume", "Volume divided by mass", "Mass multiplied by temperature", "Pressure divided by time"],
    answer: 0,
    explanation: "Density is the mass of a substance per unit volume."
  },
  {
    question: "The SI unit of pressure is:",
    options: ["Pascal", "Joule", "Newton", "Kelvin"],
    answer: 0,
    explanation: "The pascal (Pa) is the SI unit of pressure and equals one newton per square metre."
  },
  {
    question: "Pressure is defined as:",
    options: ["Force per unit area", "Mass per unit volume", "Energy per unit time", "Distance per unit time"],
    answer: 0,
    explanation: "Pressure is the normal force acting per unit area."
  },
  {
    question: "Which of the following is the correct relationship between Celsius and Kelvin temperature?",
    options: ["K = °C + 273.15", "K = °C - 273.15", "K = 2°C", "K = °C / 273.15"],
    answer: 0,
    explanation: "Kelvin temperature is obtained by adding 273.15 to the Celsius temperature."
  },
  {
    question: "A temperature of 27°C is approximately equal to:",
    options: ["246 K", "273 K", "300 K", "327 K"],
    answer: 2,
    explanation: "K = 27 + 273.15 = 300.15 K, approximately 300 K."
  },
  {
    question: "The term thermochemistry refers to the study of:",
    options: ["Heat changes accompanying chemical reactions and physical transformations", "The structure of planets", "The classification of animals", "The movement of ocean currents"],
    answer: 0,
    explanation: "Thermochemistry studies heat absorbed or released during chemical reactions and physical changes."
  },
  {
    question: "The enthalpy of neutralisation refers to the heat change when:",
    options: ["An acid and a base react to form one mole of water under specified conditions", "A gas is compressed", "A solid melts", "A liquid evaporates"],
    answer: 0,
    explanation: "The enthalpy of neutralisation is the enthalpy change when an acid and base react to form one mole of water under specified conditions."
  },
  {
    question: "The standard enthalpy of atomisation is the enthalpy change when:",
    options: ["One mole of gaseous atoms is formed from an element in its standard state", "One mole of liquid freezes", "One mole of gas dissolves", "One mole of water evaporates"],
    answer: 0,
    explanation: "Standard enthalpy of atomisation is defined for the formation of one mole of gaseous atoms from an element in its standard state."
  },
  {
    question: "The bond dissociation enthalpy of a bond is usually determined for:",
    options: ["Gaseous molecules", "Only aqueous solutions", "Only solid metals", "Only liquid mixtures"],
    answer: 0,
    explanation: "Bond dissociation enthalpy is defined for breaking a specified bond in gaseous molecules."
  },
  {
    question: "Which statement about average bond enthalpies is correct?",
    options: ["They are mean values for a bond type across different molecular environments", "They are always identical in every molecule", "They are measured in kilograms", "They describe only ionic lattice energies"],
    answer: 0,
    explanation: "Average bond enthalpies are approximate mean values because the strength of a particular bond can vary with its molecular environment."
  },
  {
    question: "The enthalpy change of a reaction can be estimated using bond enthalpies by:",
    options: ["Energy required to break bonds minus energy released when bonds form", "Energy released by breaking bonds plus energy absorbed by forming bonds", "Adding atomic numbers", "Multiplying all bond lengths"],
    answer: 0,
    explanation: "The approximate reaction enthalpy equals the total energy required to break reactant bonds minus the energy released when product bonds form."
  },
  {
    question: "Which statement best describes an ideal gas?",
    options: ["A hypothetical gas whose particles have negligible volume and no intermolecular forces", "A gas made only of oxygen", "A gas that cannot be compressed", "A gas with stationary molecules"],
    answer: 0,
    explanation: "An ideal gas is a model in which particles have negligible volume and no intermolecular attractions or repulsions except during collisions."
  },
  {
    question: "The mean free path of a gas molecule is:",
    options: ["The average distance travelled between successive collisions", "The total volume of the container", "The mass of one molecule", "The distance between two planets"],
    answer: 0,
    explanation: "Mean free path is the average distance a gas molecule travels between successive collisions."
  },
  {
    question: "Which factor generally decreases the mean free path of gas molecules?",
    options: ["Increasing pressure at constant temperature", "Reducing pressure", "Increasing container volume at fixed amount and temperature", "Removing gas molecules"],
    answer: 0,
    explanation: "Increasing pressure at constant temperature raises molecular number density and generally reduces the mean free path."
  },
  {
    question: "The root-mean-square speed of ideal gas molecules increases when:",
    options: ["Absolute temperature increases", "Molar mass increases at fixed temperature", "Temperature decreases", "All molecules become stationary"],
    answer: 0,
    explanation: "The root-mean-square speed is proportional to the square root of absolute temperature."
  },
  {
    question: "At the same temperature, which gas has the highest root-mean-square speed?",
    options: ["Hydrogen", "Oxygen", "Carbon dioxide", "Sulfur dioxide"],
    answer: 0,
    explanation: "At the same temperature, lighter gases have greater root-mean-square speeds. Hydrogen has the lowest molar mass among these choices."
  },
  {
    question: "The root-mean-square speed of an ideal gas is expressed as:",
    options: ["u(rms) = √(3RT/M)", "u(rms) = √(RT/3M)", "u(rms) = 3RTM", "u(rms) = M/RT"],
    answer: 0,
    explanation: "The root-mean-square speed is the square root of 3RT divided by the molar mass."
  },
  {
    question: "The Maxwell-Boltzmann distribution describes the distribution of gas molecules according to their:",
    options: ["Speeds or kinetic energies", "Colours", "Atomic numbers", "Electrical charges only"],
    answer: 0,
    explanation: "The Maxwell-Boltzmann distribution describes how molecular speeds or kinetic energies are distributed in a gas."
  },
  {
    question: "When temperature increases, the Maxwell-Boltzmann speed distribution generally becomes:",
    options: ["Broader with a lower peak shifted towards higher speeds", "Narrower with a higher peak shifted towards lower speeds", "Unchanged", "A vertical straight line"],
    answer: 0,
    explanation: "At higher temperatures, the distribution spreads out and its most probable speed increases."
  },
  {
    question: "Which of the following best describes a reversible process in thermodynamics?",
    options: ["An ideal process that can be reversed by an infinitesimal change in conditions", "A process that can never be reversed", "A process that always produces heat", "A process that occurs only in solids"],
    answer: 0,
    explanation: "A reversible process is an ideal limiting process that can be reversed by an infinitesimal change in external conditions, leaving no net change in system and surroundings."
  },
  {
    question: "An irreversible process is commonly associated with:",
    options: ["Finite gradients and dissipative effects", "Perfect equilibrium at every instant", "No entropy production", "Infinite slowness in all cases"],
    answer: 0,
    explanation: "Irreversible processes involve effects such as friction, free expansion or finite temperature and pressure gradients."
  },
  {
    question: "For an ideal reversible isothermal expansion of an ideal gas, the internal energy change is:",
    options: ["Zero", "Always positive", "Always negative", "Infinite"],
    answer: 0,
    explanation: "The internal energy of an ideal gas depends only on temperature, so it does not change during an isothermal process."
  },
  {
    question: "For an ideal gas undergoing an isothermal process, the change in enthalpy is:",
    options: ["Zero", "Always positive", "Always negative", "Equal to the pressure"],
    answer: 0,
    explanation: "The enthalpy of an ideal gas depends only on temperature, so its change is zero during an isothermal process."
  },
  {
    question: "In an adiabatic process:",
    options: ["No heat is exchanged with the surroundings", "Temperature must remain constant", "Pressure must remain constant", "No work can be done"],
    answer: 0,
    explanation: "An adiabatic process has zero heat transfer between the system and surroundings."
  },
  {
    question: "For an ideal gas undergoing free expansion into a vacuum in an insulated container, the change in internal energy is:",
    options: ["Zero", "Positive", "Negative", "Always infinite"],
    answer: 0,
    explanation: "For free expansion into a vacuum, no work is done; in an insulated container no heat is exchanged, so ΔU = 0."
  },
  {
    question: "Which of the following is a correct statement about the third law of thermodynamics?",
    options: ["The entropy of a perfect crystal approaches zero as temperature approaches absolute zero", "Energy can be created from nothing", "All gases become ideal at room temperature", "Entropy is always negative"],
    answer: 0,
    explanation: "The third law states that the entropy of a perfect crystalline substance approaches zero as its temperature approaches absolute zero."
  },
  {
    question: "Which quantity is a measure of the disorder or energy dispersal of a thermodynamic system?",
    options: ["Entropy", "Pressure", "Density", "Molar mass"],
    answer: 0,
    explanation: "Entropy is a thermodynamic state function related to the number of accessible microstates and energy dispersal."
  },
  {
    question: "The change in entropy for a reversible process is given by:",
    options: ["dS = δqrev/T", "dS = Tδqrev", "dS = PV", "dS = mcΔT"],
    answer: 0,
    explanation: "For a reversible heat transfer, the differential entropy change is the reversible heat divided by absolute temperature."
  },
  {
    question: "Which of the following is a correct unit for entropy?",
    options: ["J K⁻¹", "J mol⁻¹", "Pa", "kg m⁻³"],
    answer: 0,
    explanation: "Entropy is measured in joules per kelvin; molar entropy is measured in joules per mole per kelvin."
  },
  {
    question: "Which statement about Gibbs free energy is correct?",
    options: ["It is useful for predicting spontaneity at constant temperature and pressure", "It is a measure of atomic number", "It is always positive", "It applies only to ideal gases"],
    answer: 0,
    explanation: "Gibbs free energy provides a spontaneity criterion for processes at constant temperature and pressure."
  },
  {
    question: "At constant temperature and pressure, a reaction with ΔG = 0 is:",
    options: ["At equilibrium", "Always spontaneous in the forward direction", "Always spontaneous in the reverse direction", "Impossible"],
    answer: 0,
    explanation: "A zero Gibbs free-energy change indicates equilibrium under the stated conditions."
  },
  {
    question: "For a spontaneous reaction at constant temperature and pressure, the Gibbs free-energy change is:",
    options: ["Less than zero", "Greater than zero", "Always equal to one", "Always infinite"],
    answer: 0,
    explanation: "A negative ΔG indicates a thermodynamically spontaneous process under constant temperature and pressure."
  },
  {
    question: "Which statement about thermodynamic spontaneity is correct?",
    options: ["A spontaneous reaction may still be slow", "Every spontaneous reaction is fast", "A catalyst determines whether ΔG is negative", "Spontaneity depends only on colour"],
    answer: 0,
    explanation: "Thermodynamic spontaneity concerns the direction of a process, while kinetics determines how quickly it occurs."
  },
  {
    question: "The relationship between Gibbs free-energy change and equilibrium constant is:",
    options: ["ΔG° = -RT ln K", "ΔG° = RT ln K", "ΔG° = K/RT", "ΔG° = R + T + K"],
    answer: 0,
    explanation: "For a reaction at standard conditions, ΔG° = -RT ln K."
  },
  {
    question: "If the equilibrium constant K is greater than one, the standard Gibbs free-energy change is:",
    options: ["Negative", "Positive", "Zero in every case", "Undefined"],
    answer: 0,
    explanation: "When K is greater than one, ln K is positive, making ΔG° negative."
  },
  {
    question: "If the equilibrium constant K is less than one, the standard Gibbs free-energy change is:",
    options: ["Negative", "Positive", "Always zero", "Always infinite"],
    answer: 1,
    explanation: "When K is less than one, ln K is negative, making ΔG° positive."
  },
  {
    question: "Which of the following best describes chemical potential?",
    options: ["The partial molar Gibbs free energy of a component", "The total mass of a system", "The temperature of a pure solid", "The pressure of a vacuum"],
    answer: 0,
    explanation: "Chemical potential is the partial molar Gibbs free energy and describes how Gibbs free energy changes as the amount of a component changes."
  },
  {
    question: "The chemical potential of a component is important in determining:",
    options: ["The direction of mass transfer and phase equilibrium", "Only the colour of a substance", "Only the number of neutrons", "The shape of a laboratory flask"],
    answer: 0,
    explanation: "Chemical potential governs the tendency of matter to move between phases or regions and is central to equilibrium."
  },
  {
    question: "A chemical system is at phase equilibrium when the chemical potential of each component is:",
    options: ["Equal across all phases in which it is present", "Zero in every phase", "Always negative", "Equal to its atomic number"],
    answer: 0,
    explanation: "At phase equilibrium, the chemical potential of each component is equal in all phases where that component is present."
  },
  {
    question: "Which of the following best describes a homogeneous mixture?",
    options: ["A mixture with uniform composition throughout", "A mixture with visibly separate layers", "A pure element only", "A mixture that contains only solids"],
    answer: 0,
    explanation: "A homogeneous mixture has uniform composition and properties throughout a single phase."
  },
  {
    question: "Which of the following best describes a heterogeneous mixture?",
    options: ["A mixture with non-uniform composition or multiple phases", "A pure substance only", "A single uniform phase in every case", "A gas containing one type of atom only"],
    answer: 0,
    explanation: "A heterogeneous mixture has non-uniform composition or contains distinct phases."
  },
  {
    question: "The partial pressure of a gas in a mixture is the pressure it would exert if:",
    options: ["It alone occupied the same volume at the same temperature", "It were converted into a solid", "Its molecules stopped moving", "The container had zero volume"],
    answer: 0,
    explanation: "Dalton's law defines partial pressure as the pressure a component gas would exert alone in the same volume at the same temperature."
  },
  {
    question: "Dalton's law of partial pressures states that the total pressure of a gas mixture equals:",
    options: ["The sum of the partial pressures", "The product of the partial pressures", "The difference between all partial pressures", "The average molecular mass"],
    answer: 0,
    explanation: "The total pressure of a mixture of non-reacting gases is the sum of their individual partial pressures."
  },
  {
    question: "Which of the following best explains why gases are compressible?",
    options: ["There are large spaces between gas particles", "Gas particles are fixed in position", "Gas particles have no mass", "Gas particles are joined by strong covalent bonds"],
    answer: 0,
    explanation: "Gas particles are separated by relatively large distances, allowing the gas volume to be reduced under pressure."
  },
  {
    question: "Which of the following is the correct relationship between pressure and number density for an ideal gas at constant temperature?",
    options: ["Pressure is directly proportional to number density", "Pressure is inversely proportional to number density", "Pressure is independent of number density", "Pressure is always zero"],
    answer: 0,
    explanation: "For an ideal gas, pressure is proportional to the number of particles per unit volume at a fixed temperature."
  },
  {
    question: "Which property of a liquid is responsible for its tendency to rise in a narrow tube when adhesive forces exceed cohesive forces?",
    options: ["Capillary action", "Radioactivity", "Osmosis", "Electrolysis"],
    answer: 0,
    explanation: "Capillary action occurs when adhesive and cohesive forces cause a liquid to rise or fall in a narrow tube."
  },
  {
    question: "Which of the following is a correct description of an azeotrope?",
    options: ["A liquid mixture that boils at a constant composition", "A pure metal with no melting point", "A gas that cannot be compressed", "A solid solution containing only one atom"],
    answer: 0,
    explanation: "An azeotrope is a liquid mixture that boils at a constant composition, with vapour having the same composition as the liquid at the azeotropic point."
  },
  {
    question: "Which of the following is a correct statement about a catalyst?",
    options: ["It changes the reaction pathway and lowers activation energy", "It changes the overall reaction enthalpy", "It is always consumed completely", "It changes the equilibrium constant"],
    answer: 0,
    explanation: "A catalyst provides an alternative pathway with lower activation energy and is regenerated in the overall catalytic cycle."
  },
  {
    question: "Which of the following is an example of heterogeneous catalysis?",
    options: ["Hydrogenation of an alkene on a solid nickel surface", "An acid-catalysed reaction in a single liquid phase", "A reaction between two gases without a catalyst", "Dissolution of salt in water"],
    answer: 0,
    explanation: "Heterogeneous catalysis occurs when the catalyst and reactants are in different phases, such as gaseous hydrogen and an alkene reacting on solid nickel."
  },
  {
    question: "Which of the following is an example of homogeneous catalysis?",
    options: ["Acid-catalysed ester hydrolysis in aqueous solution", "Hydrogenation on solid nickel", "Ammonia synthesis on an iron surface", "Decomposition on a solid catalyst"],
    answer: 0,
    explanation: "In acid-catalysed ester hydrolysis in solution, the catalyst and reactants are in the same liquid phase."
  },
  {
    question: "The reaction mechanism is:",
    options: ["The sequence of elementary steps by which a reaction occurs", "The final colour of a product", "The total mass of the reaction vessel", "The temperature of the laboratory"],
    answer: 0,
    explanation: "A reaction mechanism describes the sequence of elementary steps through which reactants are converted into products."
  },
  {
    question: "An intermediate in a reaction mechanism is:",
    options: ["A species formed in one step and consumed in a later step", "A final product that never reacts", "A catalyst that is never regenerated", "A solvent that cannot participate"],
    answer: 0,
    explanation: "A reaction intermediate is formed during one elementary step and consumed in a subsequent step."
  },
  {
    question: "A catalyst is different from a reaction intermediate because a catalyst:",
    options: ["Is consumed in one step and regenerated in a later step", "Is always a final product", "Cannot participate in the mechanism", "Must be a gas"],
    answer: 0,
    explanation: "A catalyst participates in the reaction mechanism but is regenerated by the end of the catalytic cycle."
  },
  {
    question: "Which of the following best describes a photochemical reaction?",
    options: ["A reaction initiated or driven by light absorption", "A reaction occurring only in darkness", "A reaction involving only sound waves", "A reaction that cannot change chemical bonds"],
    answer: 0,
    explanation: "Photochemical reactions involve absorption of light energy that produces excited states and can initiate chemical transformations."
  },
  {
    question: "The energy of a photon is given by:",
    options: ["E = hν", "E = mcΔT", "E = PV", "E = nRT"],
    answer: 0,
    explanation: "Photon energy equals Planck's constant multiplied by the frequency of the radiation."
  },
  {
    question: "The relationship between wavelength and frequency of electromagnetic radiation is:",
    options: ["c = λν", "c = λ/ν", "c = λ + ν", "c = λν²"],
    answer: 0,
    explanation: "The speed of light equals wavelength multiplied by frequency."
  },
  {
    question: "Which type of electromagnetic radiation has the highest frequency?",
    options: ["Radio waves", "Microwaves", "Visible light", "Gamma rays"],
    answer: 3,
    explanation: "Gamma rays have higher frequencies and energies than the other listed types of electromagnetic radiation."
  },
  {
    question: "Which statement about molecular spectroscopy is correct?",
    options: ["It studies the interaction of electromagnetic radiation with matter", "It measures only the mass of a liquid", "It is used only for measuring pressure", "It does not involve energy transitions"],
    answer: 0,
    explanation: "Spectroscopy examines how matter absorbs, emits or scatters electromagnetic radiation."
  },
  {
    question: "Infrared spectroscopy is particularly useful for identifying:",
    options: ["Molecular vibrations and functional groups", "The number of neutrons in a nucleus", "The exact mass of every isotope", "The boiling point of all liquids"],
    answer: 0,
    explanation: "Infrared absorption bands correspond to molecular vibrational transitions and help identify functional groups."
  },
  {
    question: "Ultraviolet-visible spectroscopy mainly involves:",
    options: ["Electronic transitions", "Nuclear spin transitions only", "Molecular rotation only", "Mechanical vibrations of a container"],
    answer: 0,
    explanation: "UV-visible spectroscopy measures electronic transitions, often involving valence electrons."
  },
  {
    question: "The Beer-Lambert law relates absorbance to:",
    options: ["Concentration and path length", "Pressure and volume only", "Mass and temperature only", "Molecular speed and time"],
    answer: 0,
    explanation: "Beer-Lambert law states that absorbance is proportional to concentration and the optical path length."
  },
  {
    question: "The Beer-Lambert law is commonly written as:",
    options: ["A = εlc", "A = PV", "A = mcΔT", "A = nRT"],
    answer: 0,
    explanation: "Absorbance A equals molar absorptivity ε multiplied by path length l and concentration c."
  },
  {
    question: "A spectrophotometer is used to measure:",
    options: ["Absorbance or transmittance of light by a sample", "The mass of a solid directly", "The electrical charge of an ion only", "The pressure of a gas only"],
    answer: 0,
    explanation: "A spectrophotometer measures how much light a sample absorbs or transmits at selected wavelengths."
  },
  {
    question: "Which of the following is a common application of physical chemistry?",
    options: ["Understanding reaction rates and energy changes", "Classifying animal species only", "Mapping continents only", "Studying historical languages only"],
    answer: 0,
    explanation: "Physical chemistry helps explain reaction kinetics, thermodynamics, equilibrium, molecular structure and material properties."
  }
];

export default chm252Questions;
