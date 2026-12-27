const questionGroups = [
  // GROUP 1: PLANT STRUCTURE AND PHYSIOLOGY (1–10)
  [
    ["Which tissue is mainly responsible for transporting water in vascular plants?", ["Phloem", "Xylem", "Epidermis", "Cortex"], 1, "Xylem transports water and dissolved mineral salts from the roots to other parts of the plant."],
    ["Which plant tissue transports manufactured food?", ["Xylem", "Cambium", "Phloem", "Palisade"], 2, "Phloem transports sugars and other organic substances throughout the plant."],
    ["The tiny openings found mainly on the surface of leaves are called?", ["Lenticels", "Stomata", "Hydathodes", "Root hairs"], 1, "Stomata are pores that allow gaseous exchange and water vapour loss."],
    ["Which cells control the opening and closing of stomata?", ["Epidermal cells", "Guard cells", "Palisade cells", "Companion cells"], 1, "Guard cells regulate the size of the stomatal opening."],
    ["The loss of water vapour from aerial parts of plants is called?", ["Respiration", "Translocation", "Transpiration", "Photosynthesis"], 2, "Transpiration is the loss of water vapour from plant surfaces, especially through stomata."],
    ["Which part of the plant absorbs most water from the soil?", ["Stem", "Leaves", "Root hairs", "Flowers"], 2, "Root hairs provide a large surface area for absorbing water and mineral ions."],
    ["The growth of a plant shoot towards light is known as?", ["Geotropism", "Phototropism", "Hydrotropism", "Thigmotropism"], 1, "Phototropism is directional growth in response to light."],
    ["Which plant hormone is strongly associated with cell elongation?", ["Auxin", "Ethylene", "Abscisic acid", "Cytokinin"], 0, "Auxin promotes cell elongation, especially in young shoots."],
    ["The movement of manufactured food through a plant is called?", ["Transpiration", "Translocation", "Diffusion", "Osmosis"], 1, "Translocation is the movement of organic nutrients through the phloem."],
    ["Which mineral element is an important component of chlorophyll?", ["Calcium", "Magnesium", "Sodium", "Chlorine"], 1, "Magnesium is found at the centre of the chlorophyll molecule."]
  ],

  // GROUP 2: PHOTOSYNTHESIS AND PLANT NUTRITION (11–20)
  [
    ["Photosynthesis mainly takes place in which cell organelle?", ["Mitochondrion", "Nucleus", "Chloroplast", "Ribosome"], 2, "Chloroplasts contain chlorophyll and are the main sites of photosynthesis."],
    ["Which gas is absorbed by green plants during photosynthesis?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], 2, "Plants absorb carbon dioxide as a raw material for photosynthesis."],
    ["Which gas is released during photosynthesis?", ["Carbon dioxide", "Oxygen", "Nitrogen", "Methane"], 1, "Oxygen is released when water molecules are split during the light-dependent reactions."],
    ["What is the main product of photosynthesis?", ["Glucose", "Protein", "Urea", "Lactic acid"], 0, "Photosynthesis produces carbohydrates, initially in the form of sugars."],
    ["Which pigment absorbs light energy for photosynthesis?", ["Haemoglobin", "Melanin", "Chlorophyll", "Keratin"], 2, "Chlorophyll absorbs light energy needed for photosynthesis."],
    ["Which of the following is NOT required directly as a raw material for photosynthesis?", ["Water", "Carbon dioxide", "Oxygen", "Light energy"], 2, "Oxygen is a product of photosynthesis, not a raw material."],
    ["The light-dependent stage of photosynthesis occurs in the?", ["Stroma", "Thylakoid membranes", "Cytoplasm", "Mitochondrial matrix"], 1, "The light-dependent reactions occur on the thylakoid membranes."],
    ["The Calvin cycle occurs in the?", ["Stroma", "Thylakoid lumen", "Nucleus", "Cell wall"], 0, "The Calvin cycle takes place in the stroma of the chloroplast."],
    ["Which factor can limit the rate of photosynthesis?", ["Carbon dioxide concentration", "Light intensity", "Temperature", "All of the above"], 3, "Light, carbon dioxide and temperature can each limit photosynthetic rate."],
    ["Plants store excess glucose mainly in the form of?", ["Glycogen", "Starch", "Cellulose", "Lactose"], 1, "Starch is the principal storage carbohydrate in plants."]
  ],

  // GROUP 3: ANIMAL NUTRITION AND DIGESTION (21–30)
  [
    ["The process by which organisms obtain and use food is called?", ["Excretion", "Nutrition", "Respiration", "Circulation"], 1, "Nutrition involves obtaining and using nutrients for energy, growth and repair."],
    ["Which nutrient is the body's main immediate source of energy?", ["Carbohydrates", "Vitamins", "Minerals", "Water"], 0, "Carbohydrates are commonly broken down to provide energy."],
    ["Which enzyme begins the digestion of starch in the mouth?", ["Pepsin", "Amylase", "Lipase", "Trypsin"], 1, "Salivary amylase begins starch digestion in the mouth."],
    ["Protein digestion begins mainly in the?", ["Mouth", "Stomach", "Large intestine", "Rectum"], 1, "Pepsin in the stomach begins the chemical digestion of proteins."],
    ["Which substance emulsifies fats in the small intestine?", ["Saliva", "Bile", "Pepsin", "Insulin"], 1, "Bile breaks large fat globules into smaller droplets, increasing the surface area for lipase."],
    ["Most absorption of digested nutrients occurs in the?", ["Stomach", "Small intestine", "Oesophagus", "Large intestine"], 1, "The small intestine has villi and microvilli that provide a large absorptive surface."],
    ["The finger-like projections in the small intestine are called?", ["Alveoli", "Villi", "Nephrons", "Cilia"], 1, "Villi increase the surface area available for nutrient absorption."],
    ["Which organ produces bile?", ["Pancreas", "Liver", "Gall bladder", "Stomach"], 1, "The liver produces bile, which is stored and concentrated in the gall bladder."],
    ["Which enzyme breaks down fats into fatty acids and glycerol?", ["Amylase", "Lipase", "Pepsin", "Maltase"], 1, "Lipase catalyses the breakdown of fats."],
    ["Which vitamin is essential for normal blood clotting?", ["Vitamin A", "Vitamin C", "Vitamin K", "Vitamin D"], 2, "Vitamin K is required for the production of several blood-clotting factors."]
  ],

  // GROUP 4: RESPIRATION AND ENERGY PRODUCTION (31–40)
  [
    ["Cellular respiration is the process by which cells?", ["Produce light", "Release energy from food", "Absorb minerals", "Produce chlorophyll"], 1, "Cellular respiration releases usable energy from organic molecules such as glucose."],
    ["Which organelle is the main site of aerobic respiration?", ["Ribosome", "Mitochondrion", "Golgi apparatus", "Lysosome"], 1, "Mitochondria contain the machinery for most stages of aerobic respiration."],
    ["Which gas is required for aerobic respiration?", ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], 1, "Oxygen acts as the final electron acceptor in the electron transport chain."],
    ["What is the main energy currency of the cell?", ["DNA", "ATP", "RNA", "Glucose"], 1, "ATP stores and transfers energy for cellular activities."],
    ["Glycolysis takes place in the?", ["Nucleus", "Cytoplasm", "Mitochondrial matrix", "Chloroplast"], 1, "Glycolysis occurs in the cytoplasm of the cell."],
    ["The complete aerobic breakdown of glucose produces?", ["Carbon dioxide, water and ATP", "Oxygen and starch", "Protein and water", "Urea and oxygen"], 0, "Aerobic respiration produces carbon dioxide, water and energy captured in ATP."],
    ["Anaerobic respiration occurs in the absence of?", ["Glucose", "Oxygen", "Enzymes", "Water"], 1, "Anaerobic respiration releases energy without using oxygen."],
    ["In human muscle cells, anaerobic respiration produces?", ["Ethanol", "Lactic acid", "Urea", "Oxygen"], 1, "When oxygen supply is insufficient, muscle cells can produce lactate."],
    ["Which process produces the greatest amount of ATP during aerobic respiration?", ["Glycolysis", "Electron transport and oxidative phosphorylation", "Fermentation", "Diffusion"], 1, "Most ATP in aerobic respiration is generated through oxidative phosphorylation."],
    ["The folds of the inner mitochondrial membrane are called?", ["Cristae", "Grana", "Thylakoids", "Villi"], 0, "Cristae increase the surface area available for reactions involved in ATP production."]
  ],

  // GROUP 5: TRANSPORT AND CIRCULATORY SYSTEM (41–50)
  [
    ["Which component of blood transports oxygen?", ["Platelets", "Red blood cells", "White blood cells", "Plasma proteins"], 1, "Red blood cells contain haemoglobin, which binds and transports oxygen."],
    ["Which blood component is mainly responsible for fighting infections?", ["Red blood cells", "Platelets", "White blood cells", "Plasma"], 2, "White blood cells defend the body against pathogens and other foreign substances."],
    ["Which component of blood helps in clotting?", ["Platelets", "Neurons", "Red blood cells", "Lymphocytes"], 0, "Platelets help initiate the process of blood clotting."],
    ["Which blood vessels carry blood away from the heart?", ["Veins", "Arteries", "Capillaries", "Venules"], 1, "Arteries carry blood away from the heart."],
    ["Which blood vessels have walls that are generally one cell thick?", ["Arteries", "Veins", "Capillaries", "Aorta"], 2, "Capillary walls are very thin, allowing exchange of substances with tissues."],
    ["Which chamber of the heart pumps oxygenated blood to the body?", ["Right atrium", "Right ventricle", "Left atrium", "Left ventricle"], 3, "The left ventricle pumps oxygenated blood into the aorta and systemic circulation."],
    ["The natural pacemaker of the human heart is the?", ["AV valve", "Sinoatrial node", "Aorta", "Septum"], 1, "The sinoatrial node initiates the electrical impulses that regulate the heartbeat."],
    ["Which type of circulation carries blood between the heart and lungs?", ["Systemic circulation", "Pulmonary circulation", "Portal circulation", "Coronary circulation"], 1, "Pulmonary circulation transports blood between the heart and the lungs."],
    ["The liquid portion of blood is called?", ["Serum only", "Plasma", "Lymphocyte", "Haemoglobin"], 1, "Plasma is the liquid component in which blood cells and other substances are suspended."],
    ["Which blood group is commonly described as the universal red-cell donor when Rh factor is considered?", ["AB positive", "O negative", "A positive", "B negative"], 1, "O negative red blood cells lack A, B and Rh(D) antigens, making them widely compatible for emergency red-cell transfusion."]
  ],

  // GROUP 6: EXCRETION AND HOMEOSTASIS (51–60)
  [
    ["The removal of metabolic waste products from the body is called?", ["Digestion", "Excretion", "Assimilation", "Ingestion"], 1, "Excretion removes waste products produced by metabolic activities."],
    ["Which organ is primarily responsible for filtering blood and producing urine?", ["Liver", "Kidney", "Lung", "Pancreas"], 1, "The kidneys filter blood and regulate water, salts and waste levels."],
    ["The functional unit of the kidney is the?", ["Neuron", "Nephron", "Alveolus", "Villus"], 1, "A nephron carries out filtration, reabsorption and secretion during urine formation."],
    ["Which nitrogenous waste is mainly excreted by humans?", ["Ammonia", "Urea", "Uric acid", "Creatine"], 1, "Humans convert toxic ammonia into urea in the liver, and the kidneys excrete it."],
    ["Which hormone increases water reabsorption in the kidneys?", ["Insulin", "ADH", "Adrenaline", "Thyroxine"], 1, "Antidiuretic hormone increases water reabsorption in the kidney collecting ducts."],
    ["The maintenance of a stable internal environment is known as?", ["Evolution", "Homeostasis", "Mutation", "Translocation"], 1, "Homeostasis maintains relatively stable internal conditions despite external changes."],
    ["Which organ removes carbon dioxide from the blood?", ["Kidney", "Lungs", "Stomach", "Spleen"], 1, "Carbon dioxide diffuses from blood into the alveoli and is exhaled."],
    ["The removal of excess salts and water through the skin occurs mainly through?", ["Sweating", "Digestion", "Photosynthesis", "Blood clotting"], 0, "Sweat contains water and dissolved salts and helps regulate body temperature."],
    ["Which part of the nephron is primarily involved in ultrafiltration?", ["Glomerulus", "Collecting duct", "Loop of Henle", "Distal convoluted tubule"], 0, "Blood pressure drives filtration of small molecules from the glomerular capillaries into Bowman's capsule."],
    ["Which organ converts excess amino-acid nitrogen into urea?", ["Heart", "Liver", "Lungs", "Pancreas"], 1, "The liver carries out deamination and converts much of the resulting ammonia into urea."]
  ],

  // GROUP 7: NERVOUS AND ENDOCRINE SYSTEMS (61–70)
  [
    ["The basic structural and functional unit of the nervous system is the?", ["Nephron", "Neuron", "Alveolus", "Osteocyte"], 1, "A neuron is a specialised cell that transmits nerve impulses."],
    ["Which part of a neuron receives signals from other cells?", ["Axon", "Dendrites", "Myelin sheath", "Axon terminal"], 1, "Dendrites receive signals and conduct them towards the cell body."],
    ["The gap between two communicating neurons is called the?", ["Synapse", "Node", "Ganglion", "Cerebellum"], 0, "A synapse is the junction where a signal passes from one neuron to another cell."],
    ["Which part of the brain is mainly responsible for balance and coordination?", ["Cerebrum", "Cerebellum", "Medulla oblongata", "Hypothalamus"], 1, "The cerebellum coordinates voluntary movement, balance and posture."],
    ["Which part of the nervous system controls many involuntary activities such as heartbeat?", ["Somatic nervous system", "Autonomic nervous system", "Skeletal system", "Sensory organs"], 1, "The autonomic nervous system regulates involuntary functions of internal organs."],
    ["A rapid, automatic response to a stimulus is called a?", ["Voluntary action", "Reflex action", "Learned habit", "Hormonal response"], 1, "A reflex action is a rapid and automatic response that often protects the body."],
    ["Which gland produces insulin?", ["Thyroid", "Pancreas", "Adrenal gland", "Pituitary"], 1, "Beta cells in the pancreatic islets produce insulin."],
    ["Which hormone helps regulate blood glucose by lowering its concentration?", ["Glucagon", "Insulin", "Adrenaline", "Cortisol"], 1, "Insulin promotes glucose uptake and storage, lowering blood glucose."],
    ["Which gland is often called the master gland of the endocrine system?", ["Thyroid", "Pituitary", "Pancreas", "Adrenal"], 1, "The pituitary releases hormones that regulate several other endocrine glands."],
    ["Which hormone is released during situations of acute stress and prepares the body for rapid action?", ["Insulin", "Adrenaline", "Melatonin", "Oestrogen"], 1, "Adrenaline prepares the body for the fight-or-flight response."]
  ],

  // GROUP 8: REPRODUCTION AND DEVELOPMENT (71–80)
  [
    ["The fusion of male and female gametes is called?", ["Pollination", "Fertilisation", "Germination", "Budding"], 1, "Fertilisation is the fusion of gametes to form a zygote."],
    ["The male gamete in humans is the?", ["Ovum", "Sperm cell", "Zygote", "Embryo"], 1, "The sperm cell is the male reproductive cell."],
    ["Where are sperm cells produced in the human male reproductive system?", ["Prostate gland", "Seminiferous tubules", "Urinary bladder", "Vas deferens"], 1, "Sperm production takes place in the seminiferous tubules of the testes."],
    ["Where does fertilisation normally occur in humans?", ["Uterus", "Oviduct", "Vagina", "Cervix"], 1, "Fertilisation normally occurs in the fallopian tube, commonly in its ampulla."],
    ["Which organ supports the development of the human embryo and foetus?", ["Ovary", "Uterus", "Kidney", "Liver"], 1, "The uterus provides the environment in which the embryo and foetus develop."],
    ["Which hormone maintains the uterine lining during early pregnancy?", ["Insulin", "Progesterone", "Adrenaline", "Thyroxine"], 1, "Progesterone helps maintain the endometrium during pregnancy."],
    ["The release of an egg from an ovary is called?", ["Menstruation", "Ovulation", "Implantation", "Fertilisation"], 1, "Ovulation is the release of a mature egg from an ovary."],
    ["The attachment of an early embryo to the uterine lining is known as?", ["Germination", "Implantation", "Pollination", "Meiosis"], 1, "Implantation occurs when the developing blastocyst attaches to the endometrium."],
    ["Which type of cell division produces gametes?", ["Mitosis", "Meiosis", "Binary fission", "Budding"], 1, "Meiosis reduces chromosome number by half to produce haploid reproductive cells."],
    ["In flowering plants, pollen grains are produced in the?", ["Stigma", "Anther", "Ovary", "Sepal"], 1, "The anther contains pollen sacs where pollen grains develop."]
  ],

  // GROUP 9: GENETICS AND EVOLUTION (81–90)
  [
    ["The branch of biology concerned with heredity and variation is called?", ["Ecology", "Genetics", "Anatomy", "Physiology"], 1, "Genetics studies heredity, genes and variation in organisms."],
    ["The basic unit of heredity is the?", ["Cell", "Gene", "Tissue", "Organ"], 1, "A gene is a sequence of DNA that contributes to inherited characteristics."],
    ["DNA stands for?", ["Deoxyribonucleic acid", "Dinucleic acid", "Deoxyribose nitrogen acid", "Dinitrogen acid"], 0, "DNA is short for deoxyribonucleic acid."],
    ["Where are chromosomes mainly located in a typical human body cell?", ["Cell wall", "Nucleus", "Ribosome", "Cytoplasm only"], 1, "Most human chromosomes are located in the cell nucleus."],
    ["How many chromosomes are normally found in a human somatic cell?", ["23", "44", "46", "48"], 2, "Human somatic cells normally contain 46 chromosomes arranged in 23 pairs."],
    ["Different forms of the same gene are called?", ["Alleles", "Gametes", "Tissues", "Chromatids"], 0, "Alleles are alternative forms of a gene found at the same genetic locus."],
    ["An organism with two identical alleles for a particular gene is described as?", ["Heterozygous", "Homozygous", "Hybrid", "Mutant"], 1, "A homozygous organism has two identical alleles at a gene locus."],
    ["The observable characteristics of an organism are known as its?", ["Genotype", "Phenotype", "Karyotype", "Genome"], 1, "Phenotype refers to observable traits resulting from genetic and environmental influences."],
    ["The process by which populations become better adapted to their environment over generations is called?", ["Digestion", "Natural selection", "Respiration", "Transpiration"], 1, "Natural selection favours inherited traits that improve survival and reproductive success."],
    ["A sudden heritable change in genetic material is called?", ["Mutation", "Osmosis", "Diffusion", "Fertilisation"], 0, "A mutation is a change in DNA that may be inherited if it occurs in reproductive cells."]
  ],

  // GROUP 10: ECOLOGY AND ENVIRONMENTAL BIOLOGY (91–100)
  [
    ["The study of interactions between organisms and their environment is called?", ["Genetics", "Ecology", "Histology", "Embryology"], 1, "Ecology examines relationships between organisms and their living and non-living surroundings."],
    ["A group of organisms of the same species living in a particular area is called a?", ["Community", "Population", "Ecosystem", "Biome"], 1, "A population consists of members of the same species occupying a particular area."],
    ["All the populations of different species living and interacting in an area form a?", ["Community", "Species", "Habitat", "Niche"], 0, "A community consists of interacting populations of different species."],
    ["The physical place where an organism lives is its?", ["Niche", "Habitat", "Trophic level", "Food chain"], 1, "A habitat is the natural environment in which an organism lives."],
    ["Organisms that manufacture their own food are called?", ["Consumers", "Decomposers", "Producers", "Parasites"], 2, "Producers, such as green plants, make organic food using light or chemical energy."],
    ["Which organisms break down dead organic matter and recycle nutrients?", ["Herbivores", "Decomposers", "Carnivores", "Producers"], 1, "Decomposers such as bacteria and fungi break down dead material and release nutrients."],
    ["A sequence showing the transfer of energy from one organism to another is called a?", ["Food chain", "Water cycle", "Carbon sink", "Population pyramid"], 0, "A food chain shows feeding relationships and energy transfer between organisms."],
    ["Which ecological pyramid is always upright in terms of energy?", ["Pyramid of numbers", "Pyramid of biomass", "Pyramid of energy", "Pyramid of population"], 2, "Energy decreases at successive trophic levels, so the energy pyramid is always upright."],
    ["The gradual change in species composition of a community over time is called?", ["Mutation", "Ecological succession", "Migration", "Competition"], 1, "Ecological succession is the gradual development and change of ecological communities."],
    ["Which of the following is a major consequence of deforestation?", ["Increased biodiversity", "Soil erosion", "Reduced carbon dioxide", "Increased forest cover"], 1, "Removing trees exposes soil to erosion and can cause habitat loss and biodiversity decline."]
  ]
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