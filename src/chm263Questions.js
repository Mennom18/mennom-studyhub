
const chm263Questions = [
  // INTRODUCTION TO ANALYTICAL CHEMISTRY — 1–10
  {
    question: "What is the primary aim of analytical chemistry?",
    options: ["To identify and determine the amount of substances in a sample", "To manufacture plastics", "To study only chemical reactions", "To produce energy"],
    answer: 0,
    explanation: "Analytical chemistry identifies the substances present in a sample and determines their quantities."
  },
  {
    question: "Which branch of analytical chemistry deals with identifying the substances present in a sample?",
    options: ["Quantitative analysis", "Qualitative analysis", "Thermodynamic analysis", "Kinetic analysis"],
    answer: 1,
    explanation: "Qualitative analysis establishes the identity of chemical substances in a sample."
  },
  {
    question: "Which branch of analytical chemistry determines how much of a substance is present?",
    options: ["Qualitative analysis", "Structural analysis", "Quantitative analysis", "Descriptive analysis"],
    answer: 2,
    explanation: "Quantitative analysis measures the amount or concentration of a substance."
  },
  {
    question: "The substance or material being analysed is called the:",
    options: ["Solvent", "Sample", "Indicator", "Reagent"],
    answer: 1,
    explanation: "A sample is the portion of material taken for chemical examination."
  },
  {
    question: "In analytical chemistry, an analyte is:",
    options: ["The substance being determined", "The laboratory equipment", "The container used for analysis", "The liquid used for washing"],
    answer: 0,
    explanation: "An analyte is the particular chemical component whose identity or concentration is being investigated."
  },
  {
    question: "Which of the following is an example of quantitative analysis?",
    options: ["Identifying a blue precipitate", "Determining the percentage of iron in an ore", "Observing the smell of a liquid", "Identifying the colour of a salt"],
    answer: 1,
    explanation: "Determining the percentage of iron involves measuring the amount of a component in a sample."
  },
  {
    question: "Which of these is a common application of analytical chemistry?",
    options: ["Testing drinking water for contaminants", "Predicting lottery numbers", "Measuring the speed of sound only", "Constructing electrical cables"],
    answer: 0,
    explanation: "Analytical chemistry is widely used to identify and measure contaminants in water."
  },
  {
    question: "A method used to determine the chemical composition of a sample is known as:",
    options: ["Analytical method", "Mechanical method", "Geometrical method", "Electrical wiring method"],
    answer: 0,
    explanation: "An analytical method is a procedure used to obtain information about a sample's chemical composition."
  },
  {
    question: "Which property is most important when selecting an analytical method?",
    options: ["The colour of the laboratory walls", "The purpose of the analysis and nature of the sample", "The analyst's favourite instrument", "The shape of the laboratory building"],
    answer: 1,
    explanation: "The analytical objective, sample properties, required accuracy and available resources guide method selection."
  },
  {
    question: "Which of the following best describes a matrix in analytical chemistry?",
    options: ["The main substance being measured", "All components of a sample other than the analyte", "A type of balance", "A standard solution only"],
    answer: 1,
    explanation: "The matrix consists of the other substances in a sample that surround or accompany the analyte."
  },

  // QUALITATIVE AND QUANTITATIVE ANALYSIS — 11–18
  {
    question: "Which observation may provide evidence of a chemical reaction during qualitative analysis?",
    options: ["Formation of a precipitate", "Increase in the size of the container", "Change in the laboratory furniture", "Movement of the analyst"],
    answer: 0,
    explanation: "Precipitate formation can indicate that an insoluble product has formed during a chemical reaction."
  },
  {
    question: "A precipitate is best described as:",
    options: ["A gas released from a solution", "An insoluble solid formed in a solution", "A liquid that evaporates immediately", "A dissolved metal ion"],
    answer: 1,
    explanation: "A precipitate is an insoluble solid produced when substances react in solution."
  },
  {
    question: "Which technique is commonly used to separate a solid precipitate from a liquid?",
    options: ["Filtration", "Distillation", "Crystallisation only", "Sublimation"],
    answer: 0,
    explanation: "Filtration separates an insoluble solid from a liquid using a porous medium."
  },
  {
    question: "Which method is commonly used to determine the concentration of an acid using a standard base?",
    options: ["Titration", "Sublimation", "Decantation", "Magnetic separation"],
    answer: 0,
    explanation: "Acid-base titration determines an unknown concentration by reacting the acid with a standard base."
  },
  {
    question: "Which analytical technique measures the mass of a substance to determine its amount?",
    options: ["Gravimetric analysis", "Colorimetry", "Conductometry", "Potentiometry"],
    answer: 0,
    explanation: "Gravimetric analysis determines an analyte's quantity through accurate mass measurements."
  },
  {
    question: "Which technique measures the absorption of light by a sample?",
    options: ["Spectrophotometry", "Gravimetry", "Filtration", "Distillation"],
    answer: 0,
    explanation: "Spectrophotometry measures how much light a sample absorbs at selected wavelengths."
  },
  {
    question: "What is the main difference between qualitative and quantitative analysis?",
    options: ["One identifies substances while the other measures their amounts", "Both only measure temperature", "One uses glassware while the other does not", "There is no difference"],
    answer: 0,
    explanation: "Qualitative analysis identifies what is present, while quantitative analysis determines how much is present."
  },
  {
    question: "Which of the following is an instrumental analytical method?",
    options: ["Spectrophotometry", "Simple visual inspection only", "Manual sorting", "Decantation"],
    answer: 0,
    explanation: "Spectrophotometry uses an instrument to measure the interaction of light with matter."
  },

  // ACCURACY, PRECISION AND ERRORS — 19–28
  {
    question: "Accuracy refers to the:",
    options: ["Closeness of a measured value to the accepted value", "Closeness of repeated measurements to one another", "Number of measurements taken", "Size of the sample container"],
    answer: 0,
    explanation: "Accuracy describes how close a measurement is to the accepted or true value."
  },
  {
    question: "Precision refers to the:",
    options: ["Closeness of repeated measurements to one another", "Closeness to a theoretical maximum only", "Colour of the solution", "Amount of solvent used"],
    answer: 0,
    explanation: "Precision describes the agreement among repeated measurements made under specified conditions."
  },
  {
    question: "Which type of error produces results that are consistently too high or too low?",
    options: ["Random error", "Systematic error", "Gross error only", "Rounding error only"],
    answer: 1,
    explanation: "Systematic errors introduce a consistent bias in one direction."
  },
  {
    question: "Random errors are generally associated with:",
    options: ["Unpredictable variations in measurements", "A constant calibration mistake", "A deliberately incorrect calculation", "A permanently damaged label"],
    answer: 0,
    explanation: "Random errors arise from unpredictable variations in measurement conditions and observations."
  },
  {
    question: "A balance that consistently reads 0.20 g too high introduces:",
    options: ["A systematic error", "A random error only", "No error", "A sampling method"],
    answer: 0,
    explanation: "A consistent positive reading bias is a systematic measurement error."
  },
  {
    question: "The absolute error is the:",
    options: ["Difference between a measured value and the accepted value, expressed as a magnitude", "Ratio of two concentrations", "Sum of all sample masses", "Number of repeated experiments"],
    answer: 0,
    explanation: "Absolute error is the magnitude of the difference between a measured result and the accepted value."
  },
  {
    question: "Percentage error is calculated by:",
    options: ["Dividing the absolute error by the accepted value and multiplying by 100", "Multiplying the accepted value by the sample mass", "Adding the error to the measured value", "Dividing the sample volume by its temperature"],
    answer: 0,
    explanation: "Percentage error expresses absolute error relative to the accepted value as a percentage."
  },
  {
    question: "Which action can help reduce random error?",
    options: ["Taking repeated measurements and calculating their mean", "Ignoring unusual readings without investigation", "Using an uncalibrated instrument", "Changing the method after every reading"],
    answer: 0,
    explanation: "Repeated measurements can reduce the influence of random variation when a suitable average is calculated."
  },
  {
    question: "A measurement that is very precise but not accurate is likely to:",
    options: ["Give closely grouped results that are consistently biased", "Give results close to the true value every time", "Have no measurement variation", "Be free from systematic error"],
    answer: 0,
    explanation: "Precision can be high even when a systematic error causes all measurements to differ from the accepted value."
  },
  {
    question: "Why should analytical instruments be calibrated?",
    options: ["To improve the reliability of measurements", "To change the chemical identity of samples", "To increase sample contamination", "To avoid recording results"],
    answer: 0,
    explanation: "Calibration checks or establishes the relationship between an instrument's response and known reference values."

  },

  // SAMPLING AND SAMPLE PREPARATION — 29–36
  {
    question: "Sampling is the process of:",
    options: ["Selecting a portion of material for analysis", "Destroying the entire sample", "Changing an analyte into a solvent", "Cleaning the laboratory floor"],
    answer: 0,
    explanation: "Sampling involves selecting a portion intended to represent the larger material being investigated."
  },
  {
    question: "A representative sample is one that:",
    options: ["Reflects the composition of the bulk material", "Contains only the largest particles", "Is always the smallest possible sample", "Has been exposed to air for several days"],
    answer: 0,
    explanation: "A representative sample should reflect the relevant composition and characteristics of the bulk material."
  },
  {
    question: "Why is proper sample preparation important?",
    options: ["It helps make the sample suitable for reliable analysis", "It guarantees that every result is zero", "It changes every analyte into water", "It removes the need for instruments"],
    answer: 0,
    explanation: "Sample preparation can improve homogeneity, remove interferences and make the sample compatible with the chosen method."
  },
  {
    question: "Which process reduces a solid sample into smaller particles?",
    options: ["Grinding", "Titration", "Distillation", "Decantation"],
    answer: 0,
    explanation: "Grinding reduces particle size and can help improve sample homogeneity."
  },
  {
    question: "What is the purpose of homogenising a sample?",
    options: ["To make its composition more uniform", "To increase its contamination", "To separate all its chemical elements", "To change its colour"],
    answer: 0,
    explanation: "Homogenisation makes the sample more uniform so that a portion taken for analysis is more representative."
  },
  {
    question: "Which of the following can contaminate an analytical sample?",
    options: ["Using dirty sampling equipment", "Using clean containers", "Following a documented sampling procedure", "Properly sealing the sample"],
    answer: 0,
    explanation: "Dirty sampling equipment may introduce foreign substances and alter the sample's composition."
  },
  {
    question: "Why should some samples be stored in airtight containers?",
    options: ["To prevent contact with air and reduce changes in composition", "To increase evaporation", "To encourage contamination", "To make the sample heavier"],
    answer: 0,
    explanation: "Airtight storage can protect samples from atmospheric moisture, oxygen and other environmental effects."
  },
  {
    question: "A blank sample is commonly used to:",
    options: ["Assess background contributions from reagents or the analytical procedure", "Replace every unknown sample", "Increase the analyte concentration", "Determine the colour of laboratory glassware"],
    answer: 0,
    explanation: "A blank helps identify signals or contamination contributed by reagents, solvents or the analytical procedure rather than the analyte."

  },

  // SOLUTIONS AND CONCENTRATION — 37–48
  {
    question: "A solution is:",
    options: ["A homogeneous mixture of two or more substances", "A mixture containing only insoluble solids", "A pure element", "A substance that must be gaseous"],
    answer: 0,
    explanation: "A solution is a homogeneous mixture in which one or more solutes are distributed in a solvent."
  },
  {
    question: "The substance that dissolves another substance in a solution is called the:",
    options: ["Solvent", "Precipitate", "Analyte", "Indicator"],
    answer: 0,
    explanation: "The solvent is the medium in which the solute dissolves."
  },
  {
    question: "The substance dissolved in a solvent is called the:",
    options: ["Solute", "Burette", "Residue", "Electrode"],
    answer: 0,
    explanation: "A solute is the substance dissolved in a solvent to form a solution."
  },
  {
    question: "Molarity is defined as the number of:",
    options: ["Moles of solute per litre of solution", "Grams of solvent per kilogram of solute", "Litres of solute per mole of solvent", "Atoms per gram of solution"],
    answer: 0,
    explanation: "Molarity is the amount of solute in moles divided by the total solution volume in litres."
  },
  {
    question: "What is the molarity of a solution containing 0.5 mol of solute in 1.0 L of solution?",
    options: ["0.25 M", "0.50 M", "1.50 M", "2.00 M"],
    answer: 1,
    explanation: "Molarity = moles ÷ volume in litres = 0.5 ÷ 1.0 = 0.50 M."
  },
  {
    question: "How many moles are present in 2.0 L of a 0.25 M solution?",
    options: ["0.125 mol", "0.50 mol", "1.00 mol", "2.25 mol"],
    answer: 1,
    explanation: "Moles = molarity × volume = 0.25 × 2.0 = 0.50 mol."
  },
  {
    question: "What is the molar mass of sodium chloride, NaCl? (Na = 23, Cl = 35.5)",
    options: ["35.5 g/mol", "46.0 g/mol", "58.5 g/mol", "60.0 g/mol"],
    answer: 2,
    explanation: "The molar mass is 23 + 35.5 = 58.5 g/mol."
  },
  {
    question: "How many grams of NaCl are required to prepare 1.0 L of a 1.0 M solution? (Molar mass = 58.5 g/mol)",
    options: ["29.25 g", "58.5 g", "117.0 g", "5.85 g"],
    answer: 1,
    explanation: "One litre of a 1.0 M solution contains 1.0 mole. Mass = 1.0 × 58.5 = 58.5 g."
  },
  {
    question: "Which expression is commonly used for dilution calculations?",
    options: ["C1V1 = C2V2", "PV = nRT", "E = mc²", "F = ma"],
    answer: 0,
    explanation: "For a dilution with no loss of solute, the initial concentration-volume product equals the final concentration-volume product."
  },
  {
    question: "What volume of 2.0 M stock solution is needed to prepare 100 mL of 0.5 M solution?",
    options: ["10 mL", "25 mL", "50 mL", "75 mL"],
    answer: 1,
    explanation: "Using C1V1 = C2V2, V1 = (0.5 × 100) ÷ 2.0 = 25 mL."
  },
  {
    question: "A solution containing a relatively small amount of solute is generally described as:",
    options: ["Dilute", "Saturated", "Supersaturated", "Concentrated"],
    answer: 0,
    explanation: "A dilute solution contains a relatively low amount of solute compared with the amount of solution."
  },
  {
    question: "What does ppm commonly represent in dilute aqueous analysis?",
    options: ["Parts per million", "Particles per metre", "Pressure per mole", "Percentage per molecule"],
    answer: 0,
    explanation: "PPM means parts per million and is commonly used to express very low concentrations."

  },

  // CHEMICAL EQUILIBRIUM — 49–56
  {
    question: "A chemical equilibrium is established when:",
    options: ["The forward and reverse reaction rates are equal", "All reactants have disappeared", "The reaction has stopped completely", "The products have evaporated"],
    answer: 0,
    explanation: "At dynamic equilibrium, forward and reverse reactions continue at equal rates, so concentrations remain constant."
  },
  {
    question: "The equilibrium constant for a reaction is affected by:",
    options: ["Temperature", "The colour of the reaction vessel", "The size of the laboratory", "The name of the catalyst"],
    answer: 0,
    explanation: "For a given reaction, the equilibrium constant changes with temperature."
  },
  {
    question: "According to Le Chatelier's principle, a system at equilibrium responds to a disturbance by:",
    options: ["Shifting in a direction that opposes the disturbance", "Always stopping the reaction", "Destroying all products", "Increasing every concentration equally"],
    answer: 0,
    explanation: "A system at equilibrium shifts in a direction that tends to counteract an imposed change."
  },
  {
    question: "For the reaction N2 + 3H2 ⇌ 2NH3, increasing the pressure at constant temperature generally favours:",
    options: ["The formation of ammonia", "The formation of nitrogen and hydrogen", "No side of the reaction under any conditions", "The disappearance of all gases"],
    answer: 0,
    explanation: "The product side contains fewer gas moles, so increased pressure favours ammonia formation."
  },
  {
    question: "A catalyst affects a system at equilibrium by:",
    options: ["Increasing the rates of forward and reverse reactions without changing the equilibrium constant", "Changing the equilibrium constant", "Increasing only the product concentration permanently", "Stopping the reverse reaction"],
    answer: 0,
    explanation: "A catalyst speeds up both directions and helps equilibrium be reached faster, but it does not change the equilibrium position."
  },
  {
    question: "The equilibrium expression for a reaction is based on:",
    options: ["The concentrations or activities of products and reactants at equilibrium", "The colour of the reactants", "The mass of the reaction vessel", "The speed of stirring only"],
    answer: 0,
    explanation: "The equilibrium expression relates product and reactant activities, with powers given by their stoichiometric coefficients."
  },
  {
    question: "For a weak acid in water, the acid dissociation constant is represented by:",
    options: ["Ka", "Kw only", "Ksp only", "Kf only"],
    answer: 0,
    explanation: "Ka is the equilibrium constant describing the dissociation of an acid in water."
  },
  {
    question: "The solubility product constant is commonly represented by:",
    options: ["Ksp", "Ka", "Kb", "pH"],
    answer: 0,
    explanation: "Ksp is the equilibrium constant associated with the dissolution of a sparingly soluble ionic solid."

  },

  // ACIDS, BASES AND pH — 57–68
  {
    question: "According to the Arrhenius definition, an acid produces which ion in aqueous solution?",
    options: ["H+", "OH−", "Na+", "Cl− only"],
    answer: 0,
    explanation: "An Arrhenius acid increases the concentration of hydrogen ions in aqueous solution."
  },
  {
    question: "According to the Arrhenius definition, a base produces which ion in aqueous solution?",
    options: ["H+", "OH−", "Cl−", "NO3−"],
    answer: 1,
    explanation: "An Arrhenius base increases the concentration of hydroxide ions in aqueous solution."
  },
  {
    question: "A Brønsted-Lowry acid is a:",
    options: ["Proton donor", "Proton acceptor", "Neutron donor", "Electron acceptor only"],
    answer: 0,
    explanation: "A Brønsted-Lowry acid donates a proton to another species."
  },
  {
    question: "A Brønsted-Lowry base is a:",
    options: ["Proton donor", "Proton acceptor", "Source of neutrons", "Metallic element only"],
    answer: 1,
    explanation: "A Brønsted-Lowry base accepts a proton."
  },
  {
    question: "What is the pH of a neutral aqueous solution at 25°C?",
    options: ["0", "5", "7", "14"],
    answer: 2,
    explanation: "At 25°C, a neutral aqueous solution has pH 7 because hydrogen and hydroxide ion concentrations are equal."
  },
  {
    question: "A solution with a pH of 3 is:",
    options: ["Acidic", "Neutral", "Alkaline", "Always saturated"],
    answer: 0,
    explanation: "At 25°C, pH values below 7 indicate acidic solutions."
  },
  {
    question: "Which expression defines pH?",
    options: ["−log10[H+]", "log10[OH−]", "[H+] × [OH−]", "−log10[Na+]"],
    answer: 0,
    explanation: "pH is the negative base-10 logarithm of hydrogen ion activity, often approximated using concentration in dilute solutions."
  },
  {
    question: "What is the pH of a solution with a hydrogen ion concentration of 1.0 × 10−3 mol/L?",
    options: ["1", "2", "3", "11"],
    answer: 2,
    explanation: "pH = −log10(1.0 × 10−3) = 3."
  },
  {
    question: "Which of the following is a strong acid?",
    options: ["Hydrochloric acid", "Ethanoic acid", "Carbonic acid", "Hydrocyanic acid"],
    answer: 0,
    explanation: "Hydrochloric acid is a strong acid that dissociates almost completely in dilute aqueous solution."
  },
  {
    question: "Which of these is a weak acid?",
    options: ["Hydrochloric acid", "Nitric acid", "Ethanoic acid", "Perchloric acid"],
    answer: 2,
    explanation: "Ethanoic acid partially ionises in water and is classified as a weak acid."
  },
  {
    question: "A buffer solution resists changes in:",
    options: ["pH when small amounts of acid or base are added", "Volume when heated", "Mass when weighed", "Colour under all conditions"],
    answer: 0,
    explanation: "A buffer contains a suitable acid-base pair that limits pH changes when small amounts of acid or base are introduced."
  },
  {
    question: "Which pair can form an acidic buffer?",
    options: ["Ethanoic acid and sodium ethanoate", "Hydrochloric acid and sodium chloride", "Sodium hydroxide and potassium hydroxide", "Sodium chloride and potassium chloride"],
    answer: 0,
    explanation: "A weak acid and its conjugate base, such as ethanoic acid and sodium ethanoate, form an acidic buffer."

  },

  // TITRATION AND INDICATORS — 69–80
  {
    question: "Titration is a technique used to determine:",
    options: ["An unknown concentration using a solution of known concentration", "The colour of a solid only", "The melting point of every substance", "The mass of an empty beaker"],
    answer: 0,
    explanation: "Titration uses a measured volume of a standard solution to determine the concentration of an analyte."
  },
  {
    question: "The solution of accurately known concentration used in a titration is called the:",
    options: ["Standard solution", "Unknown solution", "Suspension", "Colloid"],
    answer: 0,
    explanation: "A standard solution has a known concentration and is used as a reference in quantitative analysis."
  },
  {
    question: "Which apparatus is commonly used to deliver measured variable volumes of titrant?",
    options: ["Burette", "Beaker", "Watch glass", "Evaporating dish"],
    answer: 0,
    explanation: "A burette allows accurate delivery and measurement of variable volumes during titration."
  },
  {
    question: "Which apparatus is commonly used to measure a fixed accurate volume of solution for titration?",
    options: ["Volumetric pipette", "Test tube", "Funnel", "Conical flask"],
    answer: 0,
    explanation: "A volumetric pipette is designed to transfer a specific volume accurately."
  },
  {
    question: "The solution being analysed is commonly placed in a:",
    options: ["Conical flask", "Drying oven", "Desiccator only", "Crucible"],
    answer: 0,
    explanation: "The analyte solution is commonly placed in a conical flask, where it can be mixed during titration."
  },
  {
    question: "The endpoint of a titration is usually indicated by:",
    options: ["A visible change such as an indicator colour change", "The breaking of the burette", "The disappearance of the flask", "A change in the room temperature"],
    answer: 0,
    explanation: "The endpoint is the observed signal, often an indicator colour change, that tells the analyst when to stop the titration."
  },
  {
    question: "The equivalence point of a titration occurs when:",
    options: ["Reactants have combined in the stoichiometric proportions of the balanced equation", "The indicator is first added", "The burette becomes empty", "The solution reaches boiling point"],
    answer: 0,
    explanation: "At the equivalence point, the amount of titrant added is chemically equivalent to the analyte according to the reaction stoichiometry."
  },
  {
    question: "Which indicator is commonly suitable for a strong acid-strong base titration?",
    options: ["Phenolphthalein or methyl orange", "Starch only", "Litmus paper only", "Universal indicator in every case"],
    answer: 0,
    explanation: "The pH change near the equivalence point is steep, so several indicators, including phenolphthalein and methyl orange, can be suitable."
  },
  {
    question: "Phenolphthalein is generally:",
    options: ["Colourless in acidic solution and pink in alkaline solution", "Pink in acidic solution and colourless in alkaline solution", "Blue in all solutions", "Yellow in neutral solution only"],
    answer: 0,
    explanation: "Phenolphthalein is colourless below its transition range and pink in sufficiently alkaline solution."
  },
  {
    question: "Methyl orange is generally red in:",
    options: ["Acidic solution", "Strongly alkaline solution", "All neutral solutions", "Pure ethanol only"],
    answer: 0,
    explanation: "Methyl orange appears red in acidic conditions and yellow in alkaline conditions."
  },
  {
    question: "A concordant titre refers to:",
    options: ["Titration volumes that agree closely with one another", "The first rough titre only", "The volume of water in a wash bottle", "A measurement of sample mass"],
    answer: 0,
    explanation: "Concordant titres are repeated titre values that fall within an acceptable range of agreement."
  },
  {
    question: "Why is the burette rinsed with the titrant before use?",
    options: ["To prevent residual water from diluting the titrant", "To make the burette heavier", "To change the titrant's identity", "To remove the graduation marks"],
    answer: 0,
    explanation: "Rinsing with the titrant removes residual water that could otherwise alter its concentration."

  },

  // VOLUMETRIC ANALYSIS AND CALCULATIONS — 81–88
  {
    question: "In a simple 1:1 acid-base reaction, one mole of acid reacts with:",
    options: ["One mole of base", "Two moles of base in every case", "Half a mole of base in every case", "No base"],
    answer: 0,
    explanation: "For a reaction with a 1:1 stoichiometric ratio, one mole of acid reacts with one mole of base."
  },
  {
    question: "What volume of 0.1 M NaOH contains 0.005 mol of NaOH?",
    options: ["5 mL", "25 mL", "50 mL", "100 mL"],
    answer: 2,
    explanation: "Volume = moles ÷ concentration = 0.005 ÷ 0.1 = 0.05 L, which is 50 mL."
  },
  {
    question: "A 25.0 mL sample of 0.1 M HCl is neutralised by 0.1 M NaOH. What volume of NaOH is required?",
    options: ["12.5 mL", "25.0 mL", "50.0 mL", "100.0 mL"],
    answer: 1,
    explanation: "HCl and NaOH react in a 1:1 ratio. Equal concentrations therefore require equal volumes."
  },
  {
    question: "What is the number of moles in 20 mL of a 0.5 M solution?",
    options: ["0.001 mol", "0.010 mol", "0.025 mol", "0.100 mol"],
    answer: 1,
    explanation: "Convert 20 mL to 0.020 L. Moles = 0.5 × 0.020 = 0.010 mol."
  },
  {
    question: "Which unit is commonly used to express molar concentration?",
    options: ["mol/L", "kg/m", "m/s", "J/K"],
    answer: 0,
    explanation: "Molar concentration is commonly expressed in moles per litre, or mol/L."
  },
  {
    question: "What is the main purpose of a rough titration?",
    options: ["To estimate the endpoint volume before accurate repeat titrations", "To replace all accurate measurements", "To determine the mass of the pipette", "To calibrate the thermometer"],
    answer: 0,
    explanation: "A rough titration gives an approximate titre and helps the analyst approach the endpoint carefully in subsequent runs."
  },
  {
    question: "Why should the burette reading be taken at eye level?",
    options: ["To minimise parallax error", "To increase the liquid density", "To change the endpoint", "To reduce the solution concentration"],
    answer: 0,
    explanation: "Reading at eye level reduces parallax error when observing the meniscus."
  },
  {
    question: "For most colourless aqueous solutions in a burette, the reading is taken at the:",
    options: ["Bottom of the meniscus", "Top of the meniscus", "Side of the burette", "Top of the liquid column only"],
    answer: 0,
    explanation: "The bottom of the meniscus is normally read for clear, colourless aqueous solutions."

  },

  // GRAVIMETRIC ANALYSIS — 89–94
  {
    question: "Gravimetric analysis is based mainly on the measurement of:",
    options: ["Mass", "Electrical resistance", "Light intensity", "Sound frequency"],
    answer: 0,
    explanation: "Gravimetric analysis determines the amount of an analyte from accurate mass measurements."
  },
  {
    question: "In precipitation gravimetry, the analyte is commonly converted into:",
    options: ["A sparingly soluble compound of known composition", "A coloured gas only", "A volatile solvent", "An unknown mixture of liquids"],
    answer: 0,
    explanation: "The analyte is converted into a precipitate with known composition that can be separated and weighed."
  },
  {
    question: "Why is a precipitate washed during gravimetric analysis?",
    options: ["To remove soluble impurities adhering to it", "To increase the amount of analyte artificially", "To change its chemical formula", "To make it dissolve completely"],
    answer: 0,
    explanation: "Washing removes soluble impurities and residual reagents from the precipitate."
  },
  {
    question: "Why is a precipitate dried or ignited before weighing when required by the method?",
    options: ["To obtain a stable material of known composition and remove moisture or volatile substances", "To increase its water content", "To make the balance inaccurate", "To dissolve the precipitate"],
    answer: 0,
    explanation: "Drying or ignition removes moisture or volatile components and may convert the precipitate into a stable weighing form."
  },
  {
    question: "Which apparatus is commonly used to heat a solid sample strongly?",
    options: ["Crucible", "Burette", "Pipette", "Separating funnel"],
    answer: 0,
    explanation: "A crucible is designed to hold materials during strong heating."
  },
  {
    question: "A desiccator is used mainly to:",
    options: ["Keep substances dry by protecting them from atmospheric moisture", "Measure solution volume", "Deliver titrant", "Determine pH directly"],
    answer: 0,
    explanation: "A desiccator provides a dry environment for cooling and storing moisture-sensitive materials."

  },

  // PRECIPITATION AND COMPLEXOMETRIC TITRATIONS — 95–97
  {
    question: "Precipitation titration is based on the formation of:",
    options: ["A sparingly soluble solid", "A gas in every reaction", "A polymer only", "A radioactive isotope"],
    answer: 0,
    explanation: "Precipitation titrations involve reactions that produce a sparingly soluble compound."
  },
  {
    question: "Which reagent is commonly used to determine chloride ions by the Mohr method?",
    options: ["Silver nitrate", "Sodium hydroxide", "Hydrochloric acid", "Potassium permanganate"],
    answer: 0,
    explanation: "The Mohr method uses silver nitrate to precipitate chloride as silver chloride."
  },
  {
    question: "EDTA is commonly used in complexometric titrations because it:",
    options: ["Forms stable complexes with many metal ions", "Acts only as a strong acid", "Always forms insoluble gases", "Destroys all metal ions"],
    answer: 0,
    explanation: "EDTA is a chelating ligand that forms stable complexes with many metal ions."

  },

  // INSTRUMENTAL METHODS AND LABORATORY SAFETY — 98–100
  {
    question: "Beer-Lambert law relates absorbance to:",
    options: ["Concentration and path length", "Mass and temperature only", "Pressure and volume only", "Density and viscosity only"],
    answer: 0,
    explanation: "Beer-Lambert law states that absorbance is proportional to concentration and the optical path length under suitable conditions."
  },
  {
    question: "Which instrument is commonly used to measure the pH of a solution electronically?",
    options: ["pH meter", "Analytical balance", "Burette", "Colorimeter only"],
    answer: 0,
    explanation: "A pH meter uses an electrode system to measure the pH of a solution."
  },
  {
    question: "Which is the safest practice when handling concentrated acids in the laboratory?",
    options: ["Wear appropriate protective equipment and add acid to water when dilution is required", "Taste the acid to identify it", "Pour water rapidly into concentrated acid", "Handle the acid with bare hands"],
    answer: 0,
    explanation: "Concentrated acids are corrosive. Appropriate protective equipment and careful dilution procedures reduce the risk of splashing and injury."
  }
];

export default chm263Questions;
