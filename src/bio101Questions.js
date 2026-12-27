const bio101Questions = [
  // CELL BIOLOGY — 1–10
  {
    question: "What is the basic structural and functional unit of life?",
    options: ["Tissue", "Cell", "Organ", "System"],
    answer: 1,
    explanation: "The cell is the basic structural and functional unit of life."
  },
  {
    question: "Which organelle is commonly called the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondrion", "Golgi body"],
    answer: 2,
    explanation: "Mitochondria produce most of the energy used by the cell."
  },
  {
    question: "Which organelle controls most activities of a typical eukaryotic cell?",
    options: ["Nucleus", "Vacuole", "Lysosome", "Cell wall"],
    answer: 0,
    explanation: "The nucleus contains genetic material and regulates cell activities."
  },
  {
    question: "Which structure controls the movement of substances into and out of a cell?",
    options: ["Cell wall", "Cell membrane", "Nucleolus", "Cytoplasm"],
    answer: 1,
    explanation: "The cell membrane is selectively permeable and regulates movement of substances."
  },
  {
    question: "Which organelle is responsible for protein synthesis?",
    options: ["Ribosome", "Mitochondrion", "Vacuole", "Chloroplast"],
    answer: 0,
    explanation: "Ribosomes are the sites where proteins are synthesised."
  },
  {
    question: "Which structure is present in plant cells but generally absent in animal cells?",
    options: ["Cell membrane", "Cytoplasm", "Cell wall", "Nucleus"],
    answer: 2,
    explanation: "Plant cells have a cellulose cell wall, which animal cells lack."
  },
  {
    question: "What is the jelly-like substance that fills much of the cell called?",
    options: ["Cytoplasm", "Cellulose", "Chlorophyll", "Chromosome"],
    answer: 0,
    explanation: "The cytoplasm contains organelles and is the site of many cellular reactions."
  },
  {
    question: "Which organelle contains chlorophyll?",
    options: ["Mitochondrion", "Chloroplast", "Ribosome", "Lysosome"],
    answer: 1,
    explanation: "Chloroplasts contain chlorophyll, which absorbs light for photosynthesis."
  },
  {
    question: "Which organelle modifies, sorts and packages proteins?",
    options: ["Golgi apparatus", "Nucleus", "Centriole", "Vacuole"],
    answer: 0,
    explanation: "The Golgi apparatus modifies and packages proteins for transport."
  },
  {
    question: "Which structure contains the genetic material of a cell?",
    options: ["Cell wall", "DNA", "Cell sap", "Starch"],
    answer: 1,
    explanation: "DNA contains the genetic instructions used by living organisms."
  },

  // BIOMOLECULES — 11–20
  {
    question: "Which of these is a carbohydrate?",
    options: ["Glucose", "Haemoglobin", "Cholesterol", "Keratin"],
    answer: 0,
    explanation: "Glucose is a simple carbohydrate used by cells as an energy source."
  },
  {
    question: "Which element is found in all proteins?",
    options: ["Nitrogen", "Sodium", "Chlorine", "Iron"],
    answer: 0,
    explanation: "Proteins contain nitrogen in addition to carbon, hydrogen and oxygen."
  },
  {
    question: "What are the basic building blocks of proteins?",
    options: ["Fatty acids", "Amino acids", "Simple sugars", "Nucleotides"],
    answer: 1,
    explanation: "Proteins are made from chains of amino acids."
  },
  {
    question: "Which food substance is the body's main immediate source of energy?",
    options: ["Carbohydrate", "Vitamin", "Mineral salt", "Water"],
    answer: 0,
    explanation: "Carbohydrates are broken down to provide energy for cellular activities."
  },
  {
    question: "Which of these is a lipid?",
    options: ["Starch", "Oil", "Glucose", "Glycogen"],
    answer: 1,
    explanation: "Oils and fats are lipids that store energy and form cell structures."
  },
  {
    question: "Which test is commonly used to detect starch?",
    options: ["Benedict's test", "Iodine test", "Biuret test", "Ethanol test"],
    answer: 1,
    explanation: "Iodine solution turns blue-black in the presence of starch."
  },
  {
    question: "Which reagent is commonly used to test for reducing sugars?",
    options: ["Benedict's solution", "Iodine solution", "Biuret reagent", "Limewater"],
    answer: 0,
    explanation: "Benedict's solution can detect reducing sugars when heated with the sample."
  },
  {
    question: "Which reagent is used to test for proteins?",
    options: ["Iodine solution", "Biuret reagent", "Ethanol", "Limewater"],
    answer: 1,
    explanation: "Biuret reagent gives a violet or purple colour when proteins are present."
  },
  {
    question: "Which nutrient is particularly important for growth and tissue repair?",
    options: ["Protein", "Water", "Fibre", "Vitamin C"],
    answer: 0,
    explanation: "Proteins provide amino acids needed for growth and tissue repair."
  },
  {
    question: "Which substance is an important solvent in living organisms?",
    options: ["Water", "Starch", "Cellulose", "Fat"],
    answer: 0,
    explanation: "Water dissolves many substances and provides a medium for biological reactions."
  },

  // ENZYMES — 21–25
  {
    question: "What are enzymes?",
    options: ["Biological catalysts", "Stored fats", "Mineral salts", "Waste products"],
    answer: 0,
    explanation: "Enzymes are biological catalysts that speed up chemical reactions."
  },
  {
    question: "Most enzymes are made up of which type of molecule?",
    options: ["Protein", "Carbohydrate", "Lipid", "Water"],
    answer: 0,
    explanation: "Most enzymes are proteins with specific three-dimensional structures."
  },
  {
    question: "What happens to most enzymes at very high temperatures?",
    options: ["They become permanently stronger", "They may become denatured", "They turn into carbohydrates", "They stop being proteins"],
    answer: 1,
    explanation: "High temperatures can alter an enzyme's shape and active site, causing denaturation."
  },
  {
    question: "Which enzyme breaks down starch into smaller sugars?",
    options: ["Lipase", "Amylase", "Protease", "Pepsin"],
    answer: 1,
    explanation: "Amylase catalyses the breakdown of starch."
  },
  {
    question: "Which factor can affect the rate of enzyme activity?",
    options: ["Temperature", "Colour of the container only", "Shape of the laboratory table", "Sound in the room"],
    answer: 0,
    explanation: "Temperature, pH and substrate concentration can affect enzyme activity."
  },

  // GENETICS AND CELL DIVISION — 26–35
  {
    question: "Which molecule carries hereditary information?",
    options: ["DNA", "Water", "Glucose", "Starch"],
    answer: 0,
    explanation: "DNA stores the hereditary information of organisms."
  },
  {
    question: "What is a gene?",
    options: ["A segment of DNA that influences a characteristic", "A type of cell membrane", "A food nutrient", "A digestive organ"],
    answer: 0,
    explanation: "A gene is a section of DNA that contains information used to produce a functional product."
  },
  {
    question: "Where are chromosomes found in a typical eukaryotic cell?",
    options: ["Nucleus", "Cell wall", "Vacuole", "Cell membrane"],
    answer: 0,
    explanation: "Chromosomes are located in the nucleus of eukaryotic cells."
  },
  {
    question: "What is heredity?",
    options: ["Transfer of characteristics from parents to offspring", "Movement of organisms", "Breakdown of food", "Loss of water from leaves"],
    answer: 0,
    explanation: "Heredity is the transmission of genetic characteristics from parents to offspring."
  },
  {
    question: "What is variation in biology?",
    options: ["Differences among individuals of the same species", "The disappearance of all organisms", "The process of digestion", "The movement of water"],
    answer: 0,
    explanation: "Variation refers to differences in characteristics among individuals."
  },
  {
    question: "Which type of cell division produces two genetically similar daughter cells?",
    options: ["Meiosis", "Mitosis", "Fertilisation", "Pollination"],
    answer: 1,
    explanation: "Mitosis normally produces two daughter cells with the same chromosome number as the parent cell."
  },
  {
    question: "Which type of cell division produces cells with half the usual chromosome number?",
    options: ["Mitosis", "Meiosis", "Budding", "Binary fission"],
    answer: 1,
    explanation: "Meiosis reduces the chromosome number by half to produce haploid cells."
  },
  {
    question: "What is the usual chromosome number in a normal human body cell?",
    options: ["23", "44", "46", "48"],
    answer: 2,
    explanation: "Most human body cells contain 46 chromosomes arranged in 23 pairs."
  },
  {
    question: "What is fertilisation?",
    options: ["Fusion of male and female gametes", "Division of a leaf", "Breakdown of glucose", "Formation of a seed coat"],
    answer: 0,
    explanation: "Fertilisation is the fusion of male and female gametes to form a zygote."
  },
  {
    question: "What is an allele?",
    options: ["An alternative form of a gene", "A type of tissue", "A cell organelle", "A digestive enzyme"],
    answer: 0,
    explanation: "Alleles are different versions of the same gene."
  },

  // CLASSIFICATION — 36–45
  {
    question: "What is biological classification?",
    options: ["Grouping organisms based on shared characteristics", "Measuring rainfall", "Studying only human behaviour", "Producing food"],
    answer: 0,
    explanation: "Classification organises organisms into groups based on their similarities and relationships."
  },
  {
    question: "Who is commonly known as the father of modern taxonomy?",
    options: ["Charles Darwin", "Gregor Mendel", "Carolus Linnaeus", "Louis Pasteur"],
    answer: 2,
    explanation: "Carolus Linnaeus developed the system of naming and classifying organisms widely used in biology."
  },
  {
    question: "What is taxonomy?",
    options: ["The science of naming and classifying organisms", "The study of weather", "The study of rocks", "The study of planets"],
    answer: 0,
    explanation: "Taxonomy deals with the identification, naming and classification of organisms."
  },
  {
    question: "Which is the largest commonly used taxonomic category?",
    options: ["Species", "Genus", "Family", "Kingdom"],
    answer: 3,
    explanation: "Kingdom is a broader taxonomic category than family, genus and species."
  },
  {
    question: "Which is the basic unit of biological classification?",
    options: ["Kingdom", "Species", "Class", "Order"],
    answer: 1,
    explanation: "Species is the basic unit of classification."
  },
  {
    question: "The scientific naming of organisms using two names is called:",
    options: ["Ecology", "Binomial nomenclature", "Evolution", "Physiology"],
    answer: 1,
    explanation: "Binomial nomenclature gives each species a two-part scientific name."
  },
  {
    question: "In a scientific name, which part comes first?",
    options: ["Species name", "Family name", "Genus name", "Order name"],
    answer: 2,
    explanation: "The genus name comes first, followed by the specific epithet."
  },
  {
    question: "Which of these is a vertebrate?",
    options: ["Earthworm", "Snail", "Fish", "Cockroach"],
    answer: 2,
    explanation: "Fish are vertebrates because they possess a backbone."
  },
  {
    question: "Which group of animals has feathers?",
    options: ["Mammals", "Birds", "Reptiles", "Amphibians"],
    answer: 1,
    explanation: "Feathers are a defining feature of birds."
  },
  {
    question: "Which of these organisms belongs to the fungi?",
    options: ["Mushroom", "Fern", "Amoeba", "Grasshopper"],
    answer: 0,
    explanation: "Mushrooms are fungi that obtain nutrients by absorption."
  },

  // ECOLOGY — 46–55
  {
    question: "The study of organisms and their environment is called:",
    options: ["Genetics", "Anatomy", "Ecology", "Physiology"],
    answer: 2,
    explanation: "Ecology studies relationships between organisms and their environment."
  },
  {
    question: "What is an ecosystem?",
    options: ["Only the animals in an area", "Living organisms interacting with their physical environment", "Only the soil in a forest", "A group of identical cells"],
    answer: 1,
    explanation: "An ecosystem includes living communities and the non-living environment with which they interact."
  },
  {
    question: "Which of these is a biotic component of an ecosystem?",
    options: ["Sunlight", "Water", "Grass", "Temperature"],
    answer: 2,
    explanation: "Grass is a living organism and therefore a biotic component."
  },
  {
    question: "Which of these is an abiotic factor?",
    options: ["Fungi", "Temperature", "Bacteria", "Trees"],
    answer: 1,
    explanation: "Abiotic factors are non-living environmental components such as temperature and light."
  },
  {
    question: "What is a population in ecology?",
    options: ["All organisms on Earth", "Members of the same species living in an area", "All different species in a forest", "Only non-living things"],
    answer: 1,
    explanation: "A population consists of individuals of the same species occupying a particular area."
  },
  {
    question: "What is a community in ecology?",
    options: ["All populations of different species living and interacting in an area", "One individual organism", "Only one plant species", "The non-living environment only"],
    answer: 0,
    explanation: "A community consists of populations of different species living and interacting in an area."
  },
  {
    question: "Which organisms are known as producers in most food chains?",
    options: ["Green plants", "Carnivores", "Decomposers", "Parasites"],
    answer: 0,
    explanation: "Green plants produce organic food through photosynthesis."
  },
  {
    question: "Which organisms break down dead organic matter?",
    options: ["Producers", "Decomposers", "Herbivores", "Primary consumers"],
    answer: 1,
    explanation: "Decomposers such as many bacteria and fungi break down dead organic matter."
  },
  {
    question: "What does a food chain show?",
    options: ["The feeding relationship between organisms", "The age of organisms", "The size of a habitat", "The movement of clouds"],
    answer: 0,
    explanation: "A food chain shows how energy and nutrients pass between organisms through feeding."
  },
  {
    question: "What is a habitat?",
    options: ["The natural place where an organism lives", "The scientific name of an organism", "A type of chromosome", "The food produced by plants"],
    answer: 0,
    explanation: "A habitat is the natural environment in which an organism lives."
  },

  // PHOTOSYNTHESIS AND PLANT BIOLOGY — 56–65
  {
    question: "Which process do green plants use to manufacture food?",
    options: ["Respiration", "Photosynthesis", "Digestion", "Fermentation"],
    answer: 1,
    explanation: "Photosynthesis uses light energy to manufacture sugars from carbon dioxide and water."
  },
  {
    question: "Which gas is absorbed by green plants during photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    answer: 2,
    explanation: "Plants absorb carbon dioxide, which is used in the production of carbohydrates."
  },
  {
    question: "Which gas is released during photosynthesis?",
    options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Methane"],
    answer: 1,
    explanation: "Oxygen is released as a by-product of photosynthesis."
  },
  {
    question: "Which green pigment absorbs light energy for photosynthesis?",
    options: ["Haemoglobin", "Chlorophyll", "Melanin", "Keratin"],
    answer: 1,
    explanation: "Chlorophyll absorbs light energy needed for photosynthesis."
  },
  {
    question: "Which part of a plant mainly absorbs water from the soil?",
    options: ["Flower", "Root", "Fruit", "Leaf"],
    answer: 1,
    explanation: "Roots, especially root hairs, absorb water and mineral salts from the soil."
  },
  {
    question: "Which tissue transports water and mineral salts in plants?",
    options: ["Phloem", "Epidermis", "Xylem", "Cortex"],
    answer: 2,
    explanation: "Xylem transports water and dissolved mineral salts from the roots."
  },
  {
    question: "Which tissue transports manufactured food in plants?",
    options: ["Xylem", "Phloem", "Cork", "Epidermis"],
    answer: 1,
    explanation: "Phloem transports sugars and other organic substances around the plant."
  },
  {
    question: "What is transpiration?",
    options: ["Loss of water vapour from aerial parts of a plant", "Absorption of food by roots", "Production of seeds", "Breakdown of starch"],
    answer: 0,
    explanation: "Transpiration is the loss of water vapour from plant surfaces, mainly through stomata."
  },
  {
    question: "Which structures mainly regulate gas exchange in leaves?",
    options: ["Stomata", "Root caps", "Petals", "Seeds"],
    answer: 0,
    explanation: "Stomata are pores that regulate gas exchange and water vapour loss."
  },
  {
    question: "Which plant organ is mainly responsible for reproduction in flowering plants?",
    options: ["Root", "Stem", "Flower", "Leaf"],
    answer: 2,
    explanation: "Flowers contain the reproductive structures of flowering plants."
  },

  // ANIMAL BIOLOGY — 66–75
  {
    question: "Animals with a backbone are called:",
    options: ["Vertebrates", "Invertebrates", "Arthropods", "Molluscs"],
    answer: 0,
    explanation: "Vertebrates possess a vertebral column or backbone."
  },
  {
    question: "Which of these is an invertebrate?",
    options: ["Dog", "Fish", "Earthworm", "Lizard"],
    answer: 2,
    explanation: "An earthworm is an invertebrate because it has no backbone."
  },
  {
    question: "Which group of animals feeds its young with milk?",
    options: ["Birds", "Mammals", "Reptiles", "Fish"],
    answer: 1,
    explanation: "Female mammals possess mammary glands that produce milk for their young."
  },
  {
    question: "Which organ pumps blood around the human body?",
    options: ["Liver", "Lungs", "Heart", "Kidney"],
    answer: 2,
    explanation: "The heart pumps blood through the circulatory system."
  },
  {
    question: "Which organ is primarily responsible for gas exchange in humans?",
    options: ["Stomach", "Lungs", "Kidney", "Pancreas"],
    answer: 1,
    explanation: "The lungs contain alveoli where oxygen and carbon dioxide are exchanged."
  },
  {
    question: "Which organ filters blood and produces urine?",
    options: ["Heart", "Kidney", "Stomach", "Spleen"],
    answer: 1,
    explanation: "The kidneys filter blood, remove wastes and help regulate water and salt balance."
  },
  {
    question: "Which blood cells are mainly responsible for transporting oxygen?",
    options: ["White blood cells", "Red blood cells", "Platelets", "Plasma cells"],
    answer: 1,
    explanation: "Red blood cells contain haemoglobin, which transports oxygen."
  },
  {
    question: "Which blood components help in clotting?",
    options: ["Red blood cells", "Platelets", "Plasma water", "Neurons"],
    answer: 1,
    explanation: "Platelets help form clots that reduce blood loss after injury."
  },
  {
    question: "Which system coordinates and controls many body activities?",
    options: ["Digestive system", "Nervous system", "Skeletal system", "Reproductive system"],
    answer: 1,
    explanation: "The nervous system receives information and coordinates responses."
  },
  {
    question: "Which structure connects muscles to bones?",
    options: ["Ligament", "Tendon", "Cartilage", "Nerve"],
    answer: 1,
    explanation: "Tendons connect muscles to bones."
  },

  // NUTRITION AND DIGESTION — 76–83
  {
    question: "What is nutrition?",
    options: ["The process by which organisms obtain and use food", "The movement of blood only", "The removal of urine", "The production of sound"],
    answer: 0,
    explanation: "Nutrition involves obtaining and using nutrients for energy, growth and maintenance."
  },
  {
    question: "Which vitamin is important for normal vision?",
    options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin K"],
    answer: 0,
    explanation: "Vitamin A is essential for normal vision and healthy body tissues."
  },
  {
    question: "Deficiency of vitamin C can cause which disease?",
    options: ["Rickets", "Scurvy", "Night blindness", "Goitre"],
    answer: 1,
    explanation: "Vitamin C deficiency can cause scurvy."
  },
  {
    question: "Which mineral is important for the formation of haemoglobin?",
    options: ["Calcium", "Iron", "Iodine", "Sodium"],
    answer: 1,
    explanation: "Iron is required to make haemoglobin, the oxygen-carrying pigment in red blood cells."
  },
  {
    question: "Which organ produces bile?",
    options: ["Stomach", "Liver", "Pancreas", "Small intestine"],
    answer: 1,
    explanation: "The liver produces bile, which helps in the digestion of fats."
  },
  {
    question: "Where does most absorption of digested nutrients occur in humans?",
    options: ["Stomach", "Small intestine", "Large intestine", "Oesophagus"],
    answer: 1,
    explanation: "The small intestine has a large surface area adapted for nutrient absorption."
  },
  {
    question: "What is the main function of the large intestine?",
    options: ["Absorption of much of the remaining water and formation of faeces", "Production of bile", "Pumping blood", "Filtering air"],
    answer: 0,
    explanation: "The large intestine absorbs remaining water and helps form faeces."
  },
  {
    question: "Which enzyme helps digest proteins in the stomach?",
    options: ["Amylase", "Pepsin", "Lipase", "Maltase"],
    answer: 1,
    explanation: "Pepsin is a stomach enzyme that breaks proteins into smaller peptides."
  },

  // RESPIRATION — 84–89
  {
    question: "What is cellular respiration?",
    options: ["The release of energy from food inside cells", "The movement of leaves", "The absorption of minerals", "The production of seeds"],
    answer: 0,
    explanation: "Cellular respiration releases energy from organic molecules for cellular activities."
  },
  {
    question: "Which gas is commonly used in aerobic respiration?",
    options: ["Nitrogen", "Oxygen", "Carbon monoxide", "Methane"],
    answer: 1,
    explanation: "Aerobic respiration uses oxygen to release energy from food molecules."
  },
  {
    question: "Which substance is broken down during cellular respiration to release energy?",
    options: ["Glucose", "Chlorophyll", "Cellulose only", "Water only"],
    answer: 0,
    explanation: "Glucose is a major fuel molecule used in cellular respiration."
  },
  {
    question: "Where does glycolysis take place in a eukaryotic cell?",
    options: ["Cytoplasm", "Nucleus", "Golgi apparatus", "Cell wall"],
    answer: 0,
    explanation: "Glycolysis takes place in the cytoplasm."
  },
  {
    question: "Which organelle is the main site of aerobic respiration in eukaryotic cells?",
    options: ["Ribosome", "Mitochondrion", "Chloroplast", "Lysosome"],
    answer: 1,
    explanation: "Most stages of aerobic respiration after glycolysis occur in mitochondria."
  },
  {
    question: "What is anaerobic respiration?",
    options: ["Energy release without oxygen", "Energy release only in sunlight", "The absorption of water", "The production of chlorophyll"],
    answer: 0,
    explanation: "Anaerobic respiration releases energy without using oxygen."
  },

  // REPRODUCTION — 90–95
  {
    question: "What is reproduction?",
    options: ["The process by which organisms produce offspring", "The process of obtaining oxygen", "The removal of waste", "The movement of blood"],
    answer: 0,
    explanation: "Reproduction is the biological process through which organisms produce new individuals."
  },
  {
    question: "Which type of reproduction involves only one parent and no fusion of gametes?",
    options: ["Sexual reproduction", "Asexual reproduction", "Cross-pollination", "Fertilisation"],
    answer: 1,
    explanation: "Asexual reproduction involves one parent and does not require fusion of gametes."
  },
  {
    question: "What is pollination?",
    options: ["Transfer of pollen from anther to stigma", "Fusion of sperm and egg", "Formation of roots", "Germination of a seed"],
    answer: 0,
    explanation: "Pollination is the transfer of pollen grains from the anther to the stigma of a flower."
  },
  {
    question: "Which part of a flower produces pollen grains?",
    options: ["Stigma", "Anther", "Ovary", "Sepal"],
    answer: 1,
    explanation: "The anther produces pollen grains containing the male reproductive cells."
  },
  {
    question: "Which part of a flower contains ovules?",
    options: ["Petal", "Anther", "Ovary", "Filament"],
    answer: 2,
    explanation: "The ovary contains ovules, which can develop into seeds after fertilisation."
  },
  {
    question: "What is the first stage in the development of a seed into a seedling?",
    options: ["Pollination", "Germination", "Transpiration", "Photosynthesis"],
    answer: 1,
    explanation: "Germination is the process by which a seed begins to grow into a seedling."
  },

  // EVOLUTION AND ADAPTATION — 96–100
  {
    question: "What is evolution?",
    options: ["Change in inherited characteristics of populations over generations", "The daily movement of animals", "The growth of one individual only", "The breakdown of food"],
    answer: 0,
    explanation: "Evolution involves changes in inherited characteristics of populations over generations."
  },
  {
    question: "Who proposed the theory of evolution by natural selection?",
    options: ["Gregor Mendel", "Charles Darwin", "Carolus Linnaeus", "Robert Hooke"],
    answer: 1,
    explanation: "Charles Darwin is widely associated with the theory of evolution by natural selection."
  },
  {
    question: "What is natural selection?",
    options: ["The process by which inherited traits affecting survival and reproduction become more or less common", "The deliberate selection of food by humans", "The movement of organisms from one place to another", "The production of identical cells"],
    answer: 0,
    explanation: "Natural selection occurs when heritable differences affect survival and reproductive success."
  },
  {
    question: "What is adaptation?",
    options: ["An inherited feature that helps an organism survive or reproduce", "A temporary change in mood", "The removal of all genetic variation", "The process of digestion"],
    answer: 0,
    explanation: "An adaptation is an inherited characteristic that improves survival or reproductive success in a particular environment."
  },
  {
    question: "Which of these is an example of structural adaptation?",
    options: ["The webbed feet of a duck", "A learned song", "A temporary increase in heartbeat", "An animal searching for food"],
    answer: 0,
    explanation: "Webbed feet are a physical feature that helps ducks swim."
  }
];

export default bio101Questions;