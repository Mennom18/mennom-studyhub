const questionGroups = [
  // QUESTIONS 1–10: ANIMAL HUSBANDRY
  [
    ["Animal husbandry is the branch of agriculture concerned with:", ["Rearing and management of farm animals", "Mining mineral resources", "Growing ornamental plants only", "Processing petroleum"], 0, "Animal husbandry involves breeding, feeding, housing and managing livestock."],
    ["Which of the following is a ruminant animal?", ["Pig", "Cattle", "Chicken", "Rabbit"], 1, "Cattle are ruminants because they have a specialised stomach with four compartments."],
    ["The stomach compartment where microbial fermentation mainly occurs in cattle is the:", ["Abomasum", "Omasum", "Rumen", "Reticulum"], 2, "The rumen is the largest stomach compartment and the main site of microbial fermentation."],
    ["Which of these animals is classified as a monogastric animal?", ["Sheep", "Goat", "Cattle", "Pig"], 3, "Pigs have a simple, single-chambered stomach and are classified as monogastric animals."],
    ["The scientific term for the rearing of poultry is:", ["Aviculture", "Apiculture", "Sericulture", "Aquaculture"], 0, "Aviculture refers to the keeping and breeding of birds, including domestic poultry."],
    ["Which of the following is a common poultry breed used for egg production?", ["Broiler", "White Leghorn", "Cobb 500", "Ross 308"], 1, "White Leghorn chickens are widely used as commercial egg-laying birds."],
    ["Broiler chickens are primarily reared for:", ["Egg production", "Feather production", "Meat production", "Milk production"], 2, "Broilers are poultry breeds selected for rapid growth and meat production."],
    ["The period during which a female animal carries its developing young is called:", ["Lactation", "Incubation", "Ovulation", "Gestation"], 3, "Gestation is the period of pregnancy between conception and birth."],
    ["The process of giving birth in cattle is called:", ["Calving", "Lambing", "Farrowing", "Kidding"], 0, "Calving is the term used for childbirth in cattle."],
    ["The process of giving birth in pigs is known as:", ["Kidding", "Farrowing", "Calving", "Lambing"], 1, "Farrowing refers to the birth of piglets by a sow."],
  ],

  // QUESTIONS 11–20: LIVESTOCK FEEDING AND MANAGEMENT
  [
    ["A balanced animal ration contains:", ["Only carbohydrates", "Only proteins and fats", "All essential nutrients in appropriate proportions", "Only water and minerals"], 2, "A balanced ration supplies the nutrients required for maintenance, growth and production."],
    ["Which nutrient is primarily required for tissue growth and repair in animals?", ["Carbohydrate", "Water", "Fat", "Protein"], 3, "Proteins supply amino acids needed for body tissue development and repair."],
    ["The main function of carbohydrates in animal diets is to provide:", ["Energy", "Antibodies", "Bones", "Hormones"], 0, "Carbohydrates are an important source of energy for livestock."],
    ["Which of these is a common source of protein in livestock feed?", ["Cassava peel", "Soybean meal", "Salt", "Water"], 1, "Soybean meal is a protein-rich ingredient commonly used in animal feeds."],
    ["A deficiency of calcium in laying birds can result in:", ["Increased egg size", "Improved feather growth", "Weak or thin eggshells", "Excessive body fat"], 2, "Calcium is required for eggshell formation and bone development."],
    ["The main purpose of providing clean drinking water to livestock is to:", ["Replace all feed nutrients", "Prevent all diseases", "Increase feed wastage", "Maintain hydration and normal body functions"], 3, "Water is essential for digestion, temperature regulation and other physiological processes."],
    ["The practice of keeping animals in a well-managed enclosure is known as:", ["Housing", "Grazing", "Dipping", "Branding"], 0, "Livestock housing provides shelter and supports proper animal management."],
    ["A major purpose of vaccination in livestock is to:", ["Increase animal weight immediately", "Prevent specific infectious diseases", "Replace proper feeding", "Eliminate the need for sanitation"], 1, "Vaccination stimulates immunity against specific infectious diseases."],
    ["The removal of horns from young farm animals is called:", ["Castration", "Deworming", "Disbudding", "Dipping"], 2, "Disbudding prevents horn growth by destroying the horn-producing tissue in young animals."],
    ["Castration in male livestock involves:", ["Removing the tail", "Trimming the hooves", "Removing the horns", "Preventing the normal function of the testes"], 3, "Castration involves removing or disabling the testes to prevent reproduction and influence management."],
  ],

  // QUESTIONS 21–30: ANIMAL BREEDING AND REPRODUCTION
  [
    ["The mating of closely related animals is called:", ["Inbreeding", "Crossbreeding", "Outbreeding", "Hybridisation"], 0, "Inbreeding involves mating animals that are genetically related."],
    ["Crossbreeding involves mating:", ["Animals of the same litter only", "Animals belonging to different breeds of the same species", "Only wild animals", "Animals of different species in every case"], 1, "Crossbreeding combines different breeds within the same species."],
    ["The main purpose of artificial insemination is to:", ["Prevent fertilisation", "Reduce genetic improvement", "Introduce semen into the female reproductive tract without natural mating", "Stop animal reproduction permanently"], 2, "Artificial insemination allows controlled breeding using collected and processed semen."],
    ["The female reproductive cell is called the:", ["Sperm", "Zygote", "Embryo", "Ovum"], 3, "The ovum is the female gamete."],
    ["Fertilisation in mammals usually occurs in the:", ["Oviduct or fallopian tube", "Uterus", "Vagina", "Cervix"], 0, "In mammals, fertilisation commonly takes place in the oviduct."],
    ["The hormone mainly responsible for milk production is:", ["Oestrogen", "Prolactin", "Testosterone", "Adrenaline"], 1, "Prolactin stimulates milk production in the mammary glands."],
    ["The hormone responsible for milk ejection or let-down is:", ["Insulin", "Thyroxine", "Oxytocin", "Glucagon"], 2, "Oxytocin causes contraction of cells around mammary alveoli, releasing milk."],
    ["The first milk produced by a mammal after giving birth is called:", ["Serum", "Plasma", "Lactose", "Colostrum"], 3, "Colostrum is rich in antibodies and nutrients that support newborn animals."],
    ["The young one of a sheep is called a:", ["Lamb", "Calf", "Kid", "Piglet"], 0, "A young sheep is called a lamb."],
    ["The young one of a goat is called a:", ["Calf", "Kid", "Lamb", "Foal"], 1, "A young goat is known as a kid."],
  ],

  // QUESTIONS 31–40: LIVESTOCK DISEASES AND PARASITES
  [
    ["A disease that can spread from animals to humans is called:", ["Genetic disease", "Nutritional disease", "Zoonotic disease", "Deficiency disease"], 2, "Zoonotic diseases are infections that can be transmitted between animals and humans."],
    ["Which of the following is a bacterial disease of cattle?", ["Newcastle disease", "Avian influenza", "African swine fever", "Bovine tuberculosis"], 3, "Bovine tuberculosis is caused by bacteria belonging to the Mycobacterium tuberculosis complex."],
    ["Newcastle disease mainly affects:", ["Poultry", "Cattle", "Goats", "Fish"], 0, "Newcastle disease is a highly contagious viral disease of birds, particularly poultry."],
    ["Foot-and-mouth disease commonly affects:", ["Only humans", "Cloven-hoofed animals", "Only poultry", "Only fish"], 1, "Foot-and-mouth disease affects cloven-hoofed animals such as cattle, sheep, goats and pigs."],
    ["Which of the following is an external parasite of livestock?", ["Tapeworm", "Liver fluke", "Tick", "Roundworm"], 2, "Ticks live on the external surface of animals and feed on their blood."],
    ["An example of an internal parasite is:", ["Louse", "Tick", "Mite", "Roundworm"], 3, "Roundworms live inside the digestive tract or other tissues of their hosts."],
    ["The removal of internal worms from livestock using appropriate medicines is called:", ["Deworming", "Dipping", "Branding", "Debeaking"], 0, "Deworming involves administering suitable anthelmintic medicines to control internal parasites."],
    ["Quarantine in livestock management means:", ["Allowing sick animals to mix with healthy animals", "Separating animals to prevent the spread of disease", "Feeding animals only once a week", "Stopping all farm activities"], 1, "Quarantine isolates animals that may introduce or spread infectious diseases."],
    ["A common sign of illness in livestock is:", ["Normal feeding behaviour", "Normal activity", "Loss of appetite", "Steady weight gain"], 2, "Loss of appetite can indicate illness, although proper diagnosis requires further examination."],
    ["The best first response when an animal shows signs of a serious infectious disease is to:", ["Sell it immediately", "Allow it to mix with the herd", "Give random medicines", "Isolate it and seek veterinary assistance"], 3, "Isolation and veterinary assessment help reduce disease transmission and ensure appropriate treatment."],
  ],

  // QUESTIONS 41–50: CROP PESTS AND DISEASES
  [
    ["An organism that damages crops and reduces their yield is called a:", ["Pest", "Pollinator", "Decomposer", "Beneficial organism"], 0, "Agricultural pests damage crops or compete with them, reducing productivity."],
    ["Which insect is a major pest of stored grains?", ["Butterfly", "Weevil", "Dragonfly", "Honeybee"], 1, "Grain weevils feed on stored cereals and can cause significant post-harvest losses."],
    ["The maize stem borer mainly damages the:", ["Roots of cassava", "Fruits of tomatoes", "Stems and growing tissues of maize", "Leaves of cocoa only"], 2, "Stem borers tunnel into maize stems and may damage growing points and developing cobs."],
    ["Aphids damage crops mainly by:", ["Cutting roots underground", "Eating large holes in fruits", "Destroying farm tools", "Sucking plant sap"], 3, "Aphids feed on plant sap and may also transmit plant viruses."],
    ["Which of these is a fungal crop disease?", ["Rust disease", "Cassava mosaic disease", "Bacterial wilt", "Maize streak disease"], 0, "Rust diseases are caused by fungal pathogens."],
    ["Cassava mosaic disease is caused by:", ["A fungus", "A virus", "A mineral deficiency", "A nematode"], 1, "Cassava mosaic disease is caused by viruses transmitted mainly by whiteflies and infected planting materials."],
    ["The practice of removing and destroying infected plant parts is known as:", ["Irrigation", "Mulching", "Sanitation", "Grafting"], 2, "Field sanitation removes infected plant materials and helps reduce sources of infection."],
    ["A pesticide specifically used to control fungi is called a:", ["Herbicide", "Insecticide", "Rodenticide", "Fungicide"], 3, "Fungicides are chemicals or biological products used to manage fungal diseases."],
    ["A herbicide is used to control:", ["Weeds", "Rodents", "Fungal diseases", "Bacterial diseases"], 0, "Herbicides are substances used to kill or suppress unwanted plants."],
    ["Integrated pest management aims to:", ["Depend entirely on chemical pesticides", "Combine suitable methods to keep pest populations below damaging levels", "Eliminate every insect in the environment", "Avoid monitoring crop pests"], 1, "Integrated pest management combines biological, cultural, physical and carefully selected chemical control methods."],
  ],

  // QUESTIONS 51–60: FARM MACHINERY AND EQUIPMENT
  [
    ["A tractor is mainly used on a farm to:", ["Provide mechanical power for farm operations", "Measure soil pH", "Store harvested seeds", "Test milk quality"], 0, "Tractors provide power for pulling implements and operating various farm equipment."],
    ["The implement used for turning and breaking soil during primary tillage is the:", ["Sprayer", "Plough", "Planter", "Harvester"], 1, "A plough turns and breaks the soil during primary tillage."],
    ["A harrow is commonly used to:", ["Harvest fruits", "Transport livestock", "Break soil clods and prepare a finer seedbed", "Measure rainfall"], 2, "Harrowing breaks clods, levels soil and helps prepare a suitable seedbed."],
    ["A planter is used for:", ["Applying veterinary drugs", "Harvesting mature crops", "Drying grains", "Placing seeds in the soil"], 3, "Planters place seeds at appropriate depths and spacing."],
    ["A combine harvester performs which combination of operations?", ["Reaping, threshing and cleaning", "Ploughing, planting and irrigation", "Weeding, spraying and pruning", "Milking, feeding and watering"], 0, "A combine harvester combines harvesting operations such as cutting, threshing and cleaning grain."],
    ["A knapsack sprayer is used for:", ["Ploughing farmland", "Applying liquid pesticides or fertilisers", "Transporting harvested maize", "Measuring soil moisture"], 1, "Knapsack sprayers apply liquid agricultural chemicals over crops."],
    ["The main function of a seed drill is to:", ["Remove weeds", "Harvest roots", "Sow seeds at controlled depth and spacing", "Cut down trees"], 2, "Seed drills place seeds in rows at controlled depths and spacing."],
    ["A wheelbarrow is commonly used for:", ["Measuring temperature", "Milking cattle", "Applying fertiliser mechanically", "Transporting materials over short distances"], 3, "A wheelbarrow helps move soil, manure, harvested produce and other materials."],
    ["Regular lubrication of farm machinery helps to:", ["Reduce friction and wear", "Increase corrosion", "Damage moving parts", "Increase unnecessary heat"], 0, "Lubrication reduces friction between moving parts and helps prevent premature wear."],
    ["Before operating a tractor, the operator should:", ["Ignore warning signs", "Inspect the machine and check its safety systems", "Allow untrained people to operate it", "Remove all protective guards"], 1, "Pre-operation inspection helps identify faults and reduce the risk of accidents."],
  ],

  // QUESTIONS 61–70: IRRIGATION, DRAINAGE AND WATER MANAGEMENT
  [
    ["Irrigation is the artificial application of water to:", ["Agricultural land or crops", "Stored machinery", "Farm buildings only", "Harvested grains"], 0, "Irrigation supplies water to crops when natural rainfall is insufficient."],
    ["Which irrigation method applies water directly around individual plants through small outlets?", ["Flood irrigation", "Drip irrigation", "Furrow irrigation", "Basin irrigation"], 1, "Drip irrigation delivers water slowly near plant roots through emitters."],
    ["Sprinkler irrigation applies water by:", ["Flooding the entire farm continuously", "Digging deep trenches", "Spraying water into the air so it falls like rainfall", "Pouring water manually into every plant"], 2, "Sprinkler systems distribute water through nozzles in a manner similar to rainfall."],
    ["Furrow irrigation involves:", ["Applying water through overhead pipes only", "Using water vapour", "Growing crops without soil", "Allowing water to flow through channels between crop rows"], 3, "Furrow irrigation directs water through small channels between rows of crops."],
    ["Drainage in agriculture refers to:", ["Removal of excess water from farmland", "Addition of excess fertiliser", "Storage of harvested grains", "Planting crops in rows"], 0, "Drainage removes excess surface or subsurface water from agricultural land."],
    ["Waterlogging occurs when:", ["Soil contains no moisture", "Soil pores become excessively filled with water", "Plants receive too much sunlight", "The soil becomes completely dry"], 1, "Waterlogging occurs when excess water fills soil pores and limits oxygen availability to roots."],
    ["One major effect of waterlogging on crop roots is:", ["Improved oxygen supply", "Increased root respiration", "Oxygen deficiency", "Complete prevention of nutrient movement"], 2, "Waterlogging reduces oxygen availability, impairing root respiration and growth."],
    ["Mulching helps conserve soil water by:", ["Increasing evaporation", "Removing soil cover", "Exposing roots", "Reducing direct evaporation from the soil surface"], 3, "Mulch covers the soil and reduces moisture loss through evaporation."],
    ["The most suitable time to irrigate a crop generally depends on:", ["Crop water requirements, soil moisture and weather", "The colour of the farm fence", "The number of farm buildings", "The market price of tractors"], 0, "Irrigation scheduling should consider crop needs, soil moisture and climatic conditions."],
    ["Excessive irrigation may cause:", ["Improved soil aeration in every case", "Waterlogging and nutrient leaching", "Permanent elimination of pests", "Complete prevention of erosion"], 1, "Over-irrigation can saturate soils and wash soluble nutrients below the root zone."],
  ],

  // QUESTIONS 71–80: FORESTRY AND FISHERIES
  [
    ["Forestry is concerned with the:", ["Establishment, management and conservation of forests", "Production of cement", "Manufacture of plastics", "Breeding of poultry only"], 0, "Forestry involves managing forest resources for ecological, economic and social benefits."],
    ["The deliberate planting of trees to establish a forest is called:", ["Deforestation", "Afforestation", "Desertification", "Overgrazing"], 1, "Afforestation is the establishment of forest cover on land that was not recently forested."],
    ["Replanting trees in an area where a forest has been removed is called:", ["Urbanisation", "Desertification", "Reforestation", "Mining"], 2, "Reforestation restores tree cover on land that previously supported forest."],
    ["Which of the following is an important environmental benefit of forests?", ["Increasing soil erosion", "Reducing biodiversity", "Increasing atmospheric pollution", "Providing habitats and storing carbon"], 3, "Forests support biodiversity, store carbon and help regulate environmental processes."],
    ["The uncontrolled removal of forest vegetation is known as:", ["Deforestation", "Afforestation", "Agroforestry", "Pruning"], 0, "Deforestation involves the removal or conversion of forest cover."],
    ["Fish farming is also known as:", ["Apiculture", "Aquaculture", "Sericulture", "Horticulture"], 1, "Aquaculture is the farming of aquatic organisms, including fish."],
    ["The rearing of fish in ponds, tanks or other controlled environments is called:", ["Capture fishing", "Forestry", "Fish culture", "Pastoralism"], 2, "Fish culture involves raising fish under managed conditions."],
    ["Which of the following is a common freshwater farmed fish in Nigeria?", ["Tuna", "Shark", "Mackerel", "Catfish"], 3, "Catfish, particularly African catfish, is widely farmed in Nigeria."],
    ["The young stage of a fish that has recently hatched and still carries a yolk sac is called:", ["Larva", "Fingerling", "Adult", "Broodstock"], 0, "A fish larva is an early developmental stage after hatching and may retain a yolk sac."],
    ["Overfishing can lead to:", ["Permanent increase in fish populations", "Decline in fish stocks", "Improved aquatic biodiversity in every case", "Elimination of fishing costs"], 1, "Catching fish faster than populations can replenish can reduce fish stocks."],
  ],

  // QUESTIONS 81–90: HARVESTING, STORAGE AND PROCESSING
  [
    ["Harvesting refers to:", ["Collecting mature crops from the field", "Preparing land for planting", "Applying fertiliser", "Planting seeds"], 0, "Harvesting is the collection of mature agricultural produce."],
    ["The process of separating grains from harvested stalks is called:", ["Winnowing", "Threshing", "Irrigation", "Germination"], 1, "Threshing separates grain from stalks, husks or other plant materials."],
    ["Winnowing is used to:", ["Break large soil clods", "Dry fresh vegetables", "Separate lighter chaff from heavier grains using air", "Separate oil from water"], 2, "Winnowing uses moving air to separate lighter chaff from heavier grain."],
    ["The removal of moisture from harvested produce to improve storage is called:", ["Pollination", "Fermentation", "Germination", "Drying"], 3, "Drying reduces moisture content and helps limit microbial growth and spoilage."],
    ["A major cause of food spoilage during storage is:", ["Insect and microbial activity", "Proper drying", "Suitable temperature control", "Clean storage facilities"], 0, "Insects and microorganisms can damage or contaminate stored agricultural products."],
    ["A silo is primarily used for storing:", ["Fresh milk", "Bulk grains", "Live poultry", "Farm machinery"], 1, "Silos are storage structures commonly used for grains and other bulk materials."],
    ["The main purpose of proper grain drying before storage is to:", ["Increase insect infestation", "Encourage mould growth", "Reduce moisture and prevent spoilage", "Increase grain respiration"], 2, "Lowering grain moisture reduces the risk of mould development and deterioration."],
    ["Pasteurisation is a process used mainly to:", ["Freeze milk permanently", "Increase milk acidity", "Remove all milk nutrients", "Reduce harmful microorganisms in food using controlled heat"], 3, "Pasteurisation uses controlled heating to reduce harmful microorganisms and improve food safety."],
    ["The conversion of cassava roots into garri involves:", ["Peeling, grating, fermenting, pressing, sieving and roasting", "Planting, pruning and grafting", "Milking, churning and freezing", "Threshing, winnowing and milling only"], 0, "Garri production involves several processing stages, including grating, fermentation, pressing and roasting."],
    ["Post-harvest losses refer to:", ["Increase in farm income", "Losses in quantity or quality of produce after harvesting", "The cost of planting seeds", "The number of workers on a farm"], 1, "Post-harvest losses include deterioration, damage and wastage occurring after crops are harvested."],
  ],

  // QUESTIONS 91–100: AGRICULTURAL ECONOMICS AND SUSTAINABILITY
  [
    ["Agricultural economics applies economic principles to:", ["Production, distribution and consumption of agricultural goods and services", "The study of planets", "The classification of animals only", "The construction of bridges"], 0, "Agricultural economics studies resource allocation and economic decisions within agriculture."],
    ["Demand for an agricultural product refers to:", ["The quantity available in storage only", "The quantity consumers are willing and able to buy at different prices", "The number of farmers producing it", "The total cost of farm machinery"], 1, "Demand is the quantity consumers are willing and able to purchase at various prices over a period."],
    ["According to the law of demand, when price increases, quantity demanded generally:", ["Increases", "Remains constant in every case", "Decreases", "Becomes unlimited"], 2, "The law of demand states that, other things being equal, higher prices generally reduce quantity demanded."],
    ["Supply refers to the quantity of a product that producers are:", ["Unable to sell", "Forced to consume", "Required to destroy", "Willing and able to offer for sale at different prices"], 3, "Supply is the quantity producers are willing and able to sell at different prices over a period."],
    ["A market is a system or arrangement where:", ["Buyers and sellers exchange goods and services", "Only farmers store crops", "Animals are vaccinated", "Soil nutrients are measured"], 0, "A market facilitates interaction between buyers and sellers for the exchange of goods and services."],
    ["An agricultural cooperative enables farmers to:", ["Avoid all collective activities", "Work together for shared economic benefits", "Stop producing crops", "Eliminate the need for markets"], 1, "Cooperatives help farmers pool resources, improve bargaining power and access services."],
    ["Farm budgeting is useful because it helps farmers to:", ["Ignore expenses", "Avoid planning", "Estimate expected income and costs", "Eliminate all production risks"], 2, "A farm budget estimates expected revenue and expenditure to support planning and decision-making."],
    ["The difference between total revenue and total production cost is:", ["Gross output", "Fixed capital", "Depreciation", "Profit"], 3, "Profit is calculated by subtracting total costs from total revenue."],
    ["Sustainable agriculture encourages:", ["Efficient resource use and environmental conservation", "Uncontrolled deforestation", "Excessive chemical application without assessment", "Continuous soil degradation"], 0, "Sustainable agriculture seeks long-term productivity while conserving natural resources."],
    ["Agricultural extension services mainly help farmers by:", ["Preventing access to modern information", "Providing education, advice and improved farming techniques", "Replacing all farm workers", "Discouraging agricultural innovation"], 1, "Extension services connect farmers with useful research, knowledge and improved agricultural practices."],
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