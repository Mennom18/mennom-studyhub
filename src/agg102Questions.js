const questionGroups = [
  // 1–10: INTRODUCTION TO AGRICULTURE
  [
    ["What is agriculture?", ["The science and practice of crop and animal production", "The study of rocks", "The production of manufactured goods", "The study of planets"], 0, "Agriculture involves crop production, animal husbandry and related activities."],
    ["Which of the following is a primary objective of agriculture?", ["Production of computer software", "Provision of food and raw materials", "Construction of roads", "Production of electronic devices"], 1, "Agriculture supplies food, fibre and raw materials for industries."],
    ["Which of these is a branch of agriculture?", ["Astronomy", "Geology", "Crop science", "Linguistics"], 2, "Crop science deals with the cultivation and management of crops."],
    ["The rearing of farm animals for economic purposes is known as:", ["Horticulture", "Agronomy", "Floriculture", "Animal husbandry"], 3, "Animal husbandry involves breeding, feeding and managing farm animals."],
    ["The cultivation of fruits, vegetables and ornamental plants is associated with:", ["Horticulture", "Entomology", "Veterinary medicine", "Fishery"], 0, "Horticulture deals with fruits, vegetables and ornamental plants."],
    ["Agriculture contributes to national development by:", ["Increasing unemployment", "Providing employment and income", "Reducing industrial production", "Discouraging trade"], 1, "Agriculture creates employment and contributes to national income."],
    ["Which of the following is an agricultural raw material?", ["Plastic", "Glass", "Cotton", "Cement"], 2, "Cotton is an agricultural product used by the textile industry."],
    ["The study of soil management and crop production is closely associated with:", ["Meteorology", "Zoology", "Anatomy", "Agronomy"], 3, "Agronomy focuses on field crop production and soil management."],
    ["Which activity is an example of subsistence agriculture?", ["Growing crops mainly to feed one's family", "Producing cocoa exclusively for export", "Operating a large commercial poultry farm", "Producing rubber for international markets"], 0, "Subsistence agriculture primarily produces food for the farmer and household."],
    ["Commercial agriculture is mainly concerned with:", ["Producing only for family consumption", "Producing agricultural goods for sale and profit", "Avoiding the use of farm machinery", "Growing crops without a market"], 1, "Commercial agriculture produces goods primarily for sale."],
  ],

  // 11–20: HISTORY AND TYPES OF AGRICULTURE
  [
    ["The earliest form of agriculture was largely based on:", ["Industrial processing", "Mechanised irrigation", "Hunting, gathering and gradual domestication", "Genetic engineering"], 2, "Early agriculture developed as people gradually domesticated plants and animals."],
    ["The domestication of plants means:", ["Destroying wild vegetation", "Harvesting plants without cultivation", "Removing plants from the soil", "Growing and selecting plants for human use"], 3, "Domestication involves adapting wild plants through cultivation and selection."],
    ["Shifting cultivation involves:", ["Cultivating land for a period and moving to another area", "Growing one crop permanently on the same land", "Keeping animals in buildings", "Growing crops only in containers"], 0, "Shifting cultivation involves moving cultivation to another plot after a period of use."],
    ["Mixed farming refers to:", ["Growing only cereals", "Combining crop production with livestock rearing", "Keeping only poultry", "Growing crops without livestock"], 1, "Mixed farming combines crop production and animal production on the same farm."],
    ["Plantation agriculture is commonly associated with:", ["Small gardens for household use", "Temporary hunting grounds", "Large-scale cultivation of commercial crops", "Growing crops only in greenhouses"], 2, "Plantation agriculture involves large-scale production, often of crops such as cocoa, tea and rubber."],
    ["Which of these is a plantation crop?", ["Maize", "Cowpea", "Millet", "Cocoa"], 3, "Cocoa is commonly cultivated on plantations for commercial purposes."],
    ["Nomadic pastoralism involves:", ["Moving livestock from one place to another in search of pasture and water", "Keeping animals permanently in cages", "Growing vegetables in containers", "Producing crops in laboratories"], 0, "Nomadic pastoralists move with their livestock to access grazing land and water."],
    ["Which of the following is an example of intensive agriculture?", ["Cultivating land without any management", "Using high inputs to obtain high production from a limited area", "Leaving farmland unused", "Growing crops only through natural rainfall"], 1, "Intensive agriculture uses relatively high inputs of labour, capital or technology per unit of land."],
    ["Extensive agriculture generally involves:", ["High production inputs on tiny plots only", "Growing crops in laboratories", "Large areas of land with relatively low inputs per unit area", "Keeping animals only in urban homes"], 2, "Extensive agriculture uses large land areas with relatively low inputs per unit of land."],
    ["Which of the following is an example of arable farming?", ["Fish farming", "Poultry production", "Cattle rearing", "Cultivation of maize"], 3, "Arable farming involves cultivating crops on farmland."],
  ],

  // 21–30: AGRICULTURAL ECOLOGY AND ENVIRONMENT
  [
    ["The environment in which an agricultural organism lives is called its:", ["Habitat", "Market", "Warehouse", "Laboratory"], 0, "A habitat is the natural or managed environment where an organism lives."],
    ["Which of the following is a biotic factor affecting agriculture?", ["Rainfall", "Soil temperature", "Insect pests", "Sunlight"], 2, "Insect pests are living organisms and therefore constitute biotic factors."],
    ["Which of these is an abiotic factor?", ["Earthworms", "Rainfall", "Fungi", "Bacteria"], 1, "Rainfall is a non-living environmental factor."],
    ["The process by which green plants manufacture food using sunlight is:", ["Respiration", "Transpiration", "Germination", "Photosynthesis"], 3, "Photosynthesis uses light energy to produce carbohydrates from carbon dioxide and water."],
    ["Which gas is absorbed by green plants during photosynthesis?", ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], 0, "Plants absorb carbon dioxide for photosynthesis."],
    ["The green pigment responsible for absorbing light during photosynthesis is:", ["Haemoglobin", "Melanin", "Chlorophyll", "Keratin"], 2, "Chlorophyll absorbs light energy used in photosynthesis."],
    ["Transpiration is the:", ["Absorption of minerals by roots", "Loss of water vapour from plant aerial parts", "Movement of seeds by wind", "Production of glucose in roots"], 1, "Transpiration is the loss of water vapour, mainly through leaf stomata."],
    ["Which plant structure is mainly responsible for absorbing water and minerals?", ["Flower", "Fruit", "Stem bark", "Root hairs"], 3, "Root hairs increase the surface area available for absorbing water and dissolved minerals."],
    ["The opening and closing of stomata are mainly regulated by:", ["Guard cells", "Root caps", "Petals", "Xylem vessels"], 0, "Guard cells control the opening and closing of stomata."],
    ["The process by which plants lose water through stomata is important because it:", ["Stops mineral absorption", "Prevents photosynthesis", "Helps create a transpiration pull", "Destroys chlorophyll"], 2, "Transpiration helps pull water and dissolved minerals from roots towards the leaves."],
  ],

  // 31–40: SOIL SCIENCE
  [
    ["Soil is best described as:", ["A mixture of minerals, organic matter, water, air and living organisms", "Pure sand only", "A mixture of chemicals without organisms", "Solid rock without weathering"], 0, "Soil is a natural body containing mineral particles, organic matter, water, air and organisms."],
    ["The uppermost mineral soil layer, commonly rich in organic matter, is called:", ["Bedrock", "Topsoil", "Parent rock", "Subsoil"], 1, "Topsoil is the upper soil layer and often contains considerable organic matter."],
    ["The decomposition of dead plant and animal materials produces:", ["Clay", "Gravel", "Humus", "Sand"], 2, "Humus is the dark organic material formed through decomposition."],
    ["Which soil particle is the largest?", ["Clay", "Silt", "Fine sand", "Gravel"], 3, "Gravel particles are larger than sand, silt and clay particles."],
    ["Which soil particle has the smallest size?", ["Clay", "Sand", "Gravel", "Pebbles"], 0, "Clay particles are smaller than silt and sand particles."],
    ["A soil containing a balanced mixture of sand, silt and clay is generally called:", ["Pure clay", "Loamy soil", "Gravel soil", "Peaty soil"], 1, "Loam contains a balanced mixture of sand, silt and clay and is often suitable for crop production."],
    ["Soil texture refers to the:", ["Colour of the soil", "Amount of organic matter only", "Relative proportions of sand, silt and clay", "Number of crops grown on the soil"], 2, "Soil texture describes the relative proportions of the three main mineral particle sizes."],
    ["Soil structure refers to the:", ["Chemical name of soil", "Age of the soil", "Colour of the parent rock", "Arrangement of soil particles into aggregates"], 3, "Soil structure describes how soil particles are arranged into aggregates or peds."],
    ["The gradual breakdown of rocks into smaller particles is known as:", ["Weathering", "Pollination", "Photosynthesis", "Evaporation"], 0, "Weathering breaks down rocks through physical, chemical and biological processes."],
    ["The soil layer directly above the parent material in a typical soil profile is commonly the:", ["Organic litter layer", "Subsoil", "Bedrock", "Atmosphere"], 1, "In a simplified soil profile, the subsoil lies above the parent material."],
  ],

  // 41–50: SOIL FERTILITY AND WATER
  [
    ["Soil fertility refers to the ability of soil to:", ["Prevent all plant diseases", "Remain permanently dry", "Supply essential nutrients for plant growth", "Produce crops without sunlight"], 2, "Fertile soil supplies essential nutrients in forms available to plants."],
    ["Which of the following is a primary plant nutrient?", ["Copper", "Zinc", "Boron", "Nitrogen"], 3, "Nitrogen is one of the primary macronutrients required by plants."],
    ["The three primary macronutrients commonly represented by NPK are:", ["Nitrogen, phosphorus and potassium", "Nitrogen, protein and calcium", "Nickel, phosphorus and potassium", "Nitrogen, potassium and carbon"], 0, "NPK represents nitrogen, phosphorus and potassium."],
    ["Nitrogen is especially important for:", ["Stone formation", "Leaf and vegetative growth", "Seed dispersal only", "Root decay"], 1, "Nitrogen is required for proteins and chlorophyll and supports vegetative growth."],
    ["Phosphorus plays an important role in:", ["Making soil salty", "Increasing soil erosion", "Energy transfer and root development", "Destroying soil organisms"], 2, "Phosphorus is involved in energy transfer and supports root development and reproduction."],
    ["Potassium helps plants with:", ["Producing soil particles", "Removing all pests", "Preventing seed formation", "Water regulation and enzyme activation"], 3, "Potassium supports water regulation, enzyme activity and several plant functions."],
    ["Organic manure improves soil by:", ["Adding organic matter and improving soil structure", "Removing all soil nutrients", "Making the soil permanently infertile", "Stopping root development"], 0, "Organic manure adds organic materials and can improve soil structure and nutrient availability."],
    ["Which of these is an example of organic manure?", ["Urea", "Compost", "NPK fertiliser", "Ammonium sulphate"], 1, "Compost is made from decomposed organic materials."],
    ["A fertiliser is a material applied to soil or plants to:", ["Increase soil erosion", "Reduce sunlight", "Supply plant nutrients", "Destroy all microorganisms"], 2, "Fertilisers supply nutrients that support plant growth."],
    ["The pH value of a neutral soil solution at ordinary temperature is approximately:", ["3", "5", "9", "7"], 3, "A pH of 7 is neutral; values below 7 are acidic and above 7 are alkaline."],
  ],

  // 51–60: SOIL CONSERVATION AND LAND MANAGEMENT
  [
    ["Soil erosion is the:", ["Removal of topsoil by agents such as water and wind", "Addition of manure to soil", "Formation of humus", "Planting of cover crops"], 0, "Soil erosion involves the detachment and transportation of soil particles."],
    ["Which of the following is a major agent of soil erosion?", ["Chlorophyll", "Wind", "Humus", "Fertiliser"], 1, "Wind can detach and transport exposed soil particles."],
    ["One effective method of controlling erosion on slopes is:", ["Continuous burning", "Deforestation", "Terracing", "Overgrazing"], 2, "Terracing creates level or stepped surfaces that reduce water runoff and soil loss."],
    ["Contour ploughing involves:", ["Ploughing straight down a slope", "Ploughing without considering the land", "Removing vegetation from hillsides", "Ploughing along the natural contour lines of the land"], 3, "Contour ploughing follows land contours and reduces the speed of surface runoff."],
    ["Cover crops help conserve soil because they:", ["Protect the soil surface from erosion", "Increase bare ground", "Prevent all water infiltration", "Remove all organic matter"], 0, "Cover crops protect soil from raindrop impact and reduce runoff."],
    ["Crop rotation means:", ["Growing one crop continuously", "Growing different crops in a planned sequence on the same land", "Planting crops without a schedule", "Harvesting crops twice in one day"], 1, "Crop rotation involves changing the crop grown on a field according to a planned sequence."],
    ["One benefit of crop rotation is:", ["Increasing the same pest population", "Reducing soil structure", "Breaking pest and disease cycles", "Eliminating the need for all farm management"], 2, "Rotating crops can interrupt the life cycles of pests and pathogens associated with particular crops."],
    ["Mulching involves:", ["Burning crop residues", "Removing all vegetation", "Flooding farmland", "Covering the soil surface with suitable materials"], 3, "Mulching protects soil, conserves moisture and can suppress weeds."],
    ["Agroforestry involves:", ["Combining trees with crops or livestock on the same land", "Growing only forest trees", "Removing trees from all farmland", "Keeping fish in ponds"], 0, "Agroforestry integrates trees with agricultural crops and/or livestock."],
    ["Overgrazing can lead to:", ["Improved vegetation cover in every case", "Land degradation and soil erosion", "Increased soil protection", "Permanent improvement in soil fertility"], 1, "Excessive grazing removes protective vegetation and can expose soil to erosion."],
  ],

  // 61–70: CROP PRODUCTION
  [
    ["The science of growing field crops is called:", ["Veterinary science", "Fishery science", "Agronomy", "Entomology"], 2, "Agronomy focuses on field crops and soil management."],
    ["The process by which a seed begins to grow into a seedling is:", ["Pollination", "Fertilisation", "Transpiration", "Germination"], 3, "Germination is the development of a seed into a seedling under suitable conditions."],
    ["Which condition is generally necessary for seed germination?", ["Moisture", "Complete darkness in every case", "Fertiliser application", "High salinity"], 0, "Most seeds require adequate moisture, oxygen and suitable temperature to germinate."],
    ["The first structure to emerge from a germinating seed is usually the:", ["Plumule", "Radicle", "Flower", "Fruit"], 1, "The radicle is the embryonic root and usually emerges first."],
    ["The embryonic shoot of a seed is called the:", ["Radicle", "Testa", "Plumule", "Cotyledon"], 2, "The plumule develops into the shoot system of the plant."],
    ["The outer protective covering of a seed is called the:", ["Endosperm", "Embryo", "Hilum", "Testa"], 3, "The testa protects the seed from physical damage and environmental conditions."],
    ["The transfer of pollen grains from anther to stigma is known as:", ["Pollination", "Germination", "Transpiration", "Fertilisation"], 0, "Pollination is the transfer of pollen from the anther to the stigma."],
    ["The fusion of male and female gametes in flowering plants is called:", ["Dispersal", "Fertilisation", "Photosynthesis", "Respiration"], 1, "Fertilisation occurs when the male and female gametes fuse."],
    ["Which of these is a cereal crop?", ["Cowpea", "Groundnut", "Maize", "Cassava"], 2, "Maize is a cereal belonging to the grass family."],
    ["Which of the following is a leguminous crop?", ["Rice", "Maize", "Millet", "Cowpea"], 3, "Cowpea is a legume capable of forming nitrogen-fixing associations with suitable bacteria."],
  ],

  // 71–80: FARM OPERATIONS AND PROPAGATION
  [
    ["The removal of unwanted plants from farmland is called:", ["Weeding", "Harvesting", "Thinning", "Pruning"], 0, "Weeding removes unwanted plants that compete with crops."],
    ["The process of loosening and turning the soil before planting is called:", ["Mulching", "Tillage", "Threshing", "Winnowing"], 1, "Tillage prepares the soil for planting and can help control weeds."],
    ["Transplanting involves:", ["Harvesting mature crops", "Applying pesticides", "Moving seedlings from a nursery to a permanent field", "Drying harvested grains"], 2, "Transplanting moves young plants from a nursery or seedbed to their growing location."],
    ["The cutting back of selected plant parts to encourage desired growth is called:", ["Irrigation", "Threshing", "Germination", "Pruning"], 3, "Pruning removes selected branches or shoots to manage plant growth."],
    ["Which tool is commonly used for cutting grasses and weeds?", ["Cutlass", "Watering can", "Rake", "Wheelbarrow"], 0, "A cutlass is commonly used for cutting grasses and clearing vegetation."],
    ["A hoe is mainly used for:", ["Measuring rainfall", "Weeding and loosening soil", "Transporting livestock", "Spraying chemicals"], 1, "A hoe is used for weeding, making ridges and loosening soil."],
    ["A watering can is used for:", ["Ploughing", "Harvesting", "Applying water to plants", "Measuring soil pH"], 2, "A watering can allows water to be applied to plants, particularly in nurseries and gardens."],
    ["Vegetative propagation involves producing new plants from:", ["Only pollen grains", "Only seeds", "Animal tissues", "Plant parts such as stems, roots or leaves"], 3, "Vegetative propagation produces new plants from vegetative structures rather than seeds."],
    ["Which of these is an example of vegetative propagation?", ["Stem cutting", "Seed formation", "Pollination", "Fruit development"], 0, "Stem cuttings can develop roots and shoots to form new plants."],
    ["Grafting involves:", ["Planting seeds in rows", "Joining parts of two plants so they grow as one", "Removing all branches from a tree", "Drying plant materials"], 1, "Grafting joins a scion to a rootstock so that they grow together."],
  ],

  // 81–90: FARM MANAGEMENT AND AGRICULTURAL ECONOMICS
  [
    ["Farm management is concerned with:", ["Managing farm resources and making production decisions", "Studying only the weather", "Producing manufactured goods", "Building residential houses"], 0, "Farm management involves planning, organising and controlling farm resources."],
    ["Which of the following is a fixed cost in the short run?", ["Seeds used for planting", "Fuel used for daily operations", "Rent on land under a fixed rental agreement", "Fertiliser purchased for each planting season"], 2, "A fixed cost does not vary directly with the level of output in the relevant short-run period."],
    ["Which of the following is a variable cost?", ["Annual land rent", "Insurance premium on a fixed asset", "Building depreciation", "Cost of seeds used for each planting season"], 3, "Seed costs generally vary with the area planted or production level."],
    ["Gross income from a farm enterprise is generally calculated as:", ["Total revenue before deducting production costs", "Total costs minus revenue", "Fixed costs plus depreciation only", "Net profit divided by land area"], 0, "Gross income is revenue before deducting production expenses."],
    ["Net profit is calculated as:", ["Total cost plus revenue", "Total revenue minus total cost", "Fixed cost minus variable cost", "Output multiplied by labour"], 1, "Net profit is the difference between total revenue and total costs."],
    ["A farm budget is used to:", ["Identify plant diseases only", "Measure soil texture", "Estimate expected farm income and expenses", "Determine rainfall alone"], 2, "A farm budget helps estimate the financial outcomes of planned farm activities."],
    ["The opportunity cost of using land for maize production is:", ["The price of fertiliser only", "The total rainfall received", "The number of farm workers", "The value of the best alternative use of the land given up"], 3, "Opportunity cost is the value of the next best alternative forgone."],
    ["Agricultural marketing involves:", ["Activities that move agricultural products from producers to consumers", "Only harvesting crops", "Only feeding livestock", "The production of farm tools"], 0, "Agricultural marketing includes assembling, transporting, storing, processing and selling farm products."],
    ["A cooperative society is formed mainly to:", ["Prevent farmers from sharing information", "Enable members to pursue common economic interests", "Eliminate agricultural production", "Replace all government institutions"], 1, "Agricultural cooperatives help members work together for shared economic benefits."],
    ["Which of the following is an example of farm record keeping?", ["Ignoring farm expenses", "Estimating all harvests without records", "Recording purchases, sales and production", "Keeping no information about livestock"], 2, "Farm records document financial and production activities for better decision-making."],
  ],

  // 91–100: AGRICULTURAL CHALLENGES AND SUSTAINABILITY
  [
    ["Sustainable agriculture aims to:", ["Meet present needs while protecting resources for future generations", "Maximise production without considering environmental effects", "Remove all trees from farmland", "Use natural resources without limits"], 0, "Sustainable agriculture seeks productive farming while conserving environmental and economic resources."],
    ["Which of the following is a major challenge facing agriculture in many developing countries?", ["Excessive availability of modern machinery everywhere", "Lack of any agricultural demand", "Inadequate access to finance and modern technology", "Complete absence of agricultural land"], 2, "Limited finance and access to appropriate technology can restrict agricultural productivity."],
    ["Agricultural extension services are designed to:", ["Replace all farmers", "Prevent farmers from learning", "Sell only manufactured goods", "Provide farmers with knowledge and improved practices"], 3, "Extension services transfer useful agricultural information, skills and technologies to farmers."],
    ["An agricultural extension officer commonly helps farmers by:", ["Providing advice and demonstrating improved farming methods", "Preventing farmers from accessing information", "Discouraging farm record keeping", "Removing all farm inputs"], 0, "Extension officers provide education, technical advice and practical demonstrations."],
    ["Integrated pest management involves:", ["Using only one pesticide repeatedly", "Combining suitable pest-control methods to manage pest populations", "Allowing every pest to destroy crops", "Removing all beneficial insects"], 1, "Integrated pest management combines biological, cultural, physical and carefully selected chemical methods."],
    ["Biological control of pests involves:", ["Increasing pesticide residues", "Burning all crops", "Using natural enemies to reduce pest populations", "Removing all soil organisms"], 2, "Biological control uses organisms such as predators, parasites or pathogens to suppress pests."],
    ["Which of the following is a common consequence of deforestation?", ["Improved protection of all watersheds", "Guaranteed increase in soil fertility", "Elimination of climate variability", "Loss of biodiversity and increased erosion risk"], 3, "Deforestation destroys habitats and can expose soil to erosion."],
    ["Climate change can affect agricultural production through:", ["Changes in rainfall patterns and temperature", "Permanent elimination of all pests", "Guaranteed improvement in crop yields", "Removal of the need for irrigation"], 0, "Climate change can alter temperature, rainfall, growing seasons and pest pressures."],
    ["Irrigation is the:", ["Removal of harvested crops", "Artificial application of water to land or crops", "Application of pesticides to seeds", "Process of drying soil"], 1, "Irrigation supplies water to crops when rainfall is insufficient or unreliable."],
    ["The most appropriate approach to long-term agricultural development is to:", ["Ignore soil conservation", "Depend entirely on rainfall in every situation", "Combine productivity with responsible resource management", "Avoid agricultural research and innovation"], 2, "Long-term agricultural development requires productive farming alongside conservation and responsible resource use."],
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