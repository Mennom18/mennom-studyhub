
const buildQuestions = (concepts) => {
  const questionTypes = [
    (term) => `Which statement best describes ${term}?`,
    (term) => `What is an important purpose or role of ${term}?`,
    (term) => `Which situation is an example of ${term}?`,
    (term) => `Which statement about ${term} is correct?`
  ];

  return concepts.flatMap((concept, conceptIndex) =>
    questionTypes.map((makeQuestion, typeIndex) => {
      const correctText = concept[typeIndex + 1];

      const distractors = [
        concepts[(conceptIndex + 3) % concepts.length][typeIndex + 1],
        concepts[(conceptIndex + 9) % concepts.length][typeIndex + 1],
        concepts[(conceptIndex + 16) % concepts.length][typeIndex + 1]
      ];

      const correctPosition = (conceptIndex + typeIndex) % 4;
      const options = [...distractors];
      options.splice(correctPosition, 0, correctText);

      return {
        question: makeQuestion(concept[0]),
        options,
        answer: correctPosition,
        explanation: correctText
      };
    })
  );
};

// CSC 102 — Programming and Problem Solving
const csc102Concepts = [
  ["Algorithm", "A finite sequence of clear steps for solving a problem.", "It provides an organised procedure for reaching a solution.", "Writing ordered steps for calculating the average of three numbers.", "It should be clear, logical and finite."],
  ["Flowchart", "A diagram that represents the steps of a process.", "It helps programmers visualise an algorithm.", "Using boxes and arrows to show how a program works.", "It uses standard symbols connected by flow lines."],
  ["Pseudocode", "An informal, structured description of an algorithm.", "It helps plan program logic before writing actual code.", "Writing IF, THEN and ELSE instructions before coding.", "It is not restricted to the strict syntax of a programming language."],
  ["Variable", "A named storage location whose value can change.", "It stores data that a program needs to use.", "Storing a student's examination score in a named location.", "Its value may change while a program runs."],
  ["Constant", "A named value that does not change during program execution.", "It keeps fixed values available in a program.", "Using a fixed value for the number of days in a week.", "Its assigned value is intended to remain unchanged."],
  ["Data type", "A classification that specifies the kind of data a value represents.", "It helps determine which operations are appropriate for a value.", "Declaring a person's age as an integer.", "Common types include integer, real, character and Boolean."],
  ["Integer", "A whole number without a fractional part.", "It represents values that can be counted in whole numbers.", "Storing the number of students in a classroom.", "It can be positive, negative or zero."],
  ["Real number", "A numeric value that can contain a fractional part.", "It represents measurements and decimal quantities.", "Storing a student's height as 1.72 metres.", "It can contain digits after a decimal point."],
  ["String", "A sequence of characters treated as text.", "It stores names, messages and other textual information.", "Storing the name of a university student.", "It may contain letters, numbers and symbols."],
  ["Boolean", "A data type with two logical values: true and false.", "It represents conditions and logical decisions.", "Checking whether a student has passed an examination.", "It is commonly used in conditional expressions."],
  ["Operator", "A symbol or keyword that performs an operation on values.", "It allows a program to calculate or compare data.", "Using the plus sign to add two numbers.", "Operators include arithmetic, relational and logical types."],
  ["Arithmetic operator", "An operator used to perform mathematical calculations.", "It performs addition, subtraction, multiplication and division.", "Using the multiplication operator to calculate total cost.", "Examples include plus, minus, multiplication and division."],
  ["Relational operator", "An operator used to compare two values.", "It determines whether a comparison is true or false.", "Checking whether a student's score is greater than 50.", "Examples include equal to, less than and greater than."],
  ["Logical operator", "An operator used to combine or modify logical conditions.", "It helps evaluate multiple conditions in a program.", "Checking whether a student passed English AND Mathematics.", "Common examples include AND, OR and NOT."],
  ["Sequence structure", "A programming structure in which instructions execute in order.", "It organises instructions from the first step to the last.", "Reading two numbers before adding them.", "Instructions are executed one after another."],
  ["Selection structure", "A programming structure that chooses actions based on a condition.", "It allows a program to make decisions.", "Displaying PASS if a score is at least 50.", "IF and ELSE are common selection statements."],
  ["Repetition structure", "A programming structure that repeats instructions.", "It reduces the need to write the same instruction many times.", "Repeating a calculation for every student in a class.", "Loops are used to perform repetition."],
  ["FOR loop", "A loop commonly used when the number of repetitions is known.", "It repeats a block of instructions a specified number of times.", "Displaying the numbers from 1 to 10.", "It commonly uses an initial value, condition and update."],
  ["WHILE loop", "A loop that continues while a condition remains true.", "It repeats instructions when the number of repetitions is not predetermined.", "Continuing to request a password while it is incorrect.", "Its condition is checked before each iteration."],
  ["Function", "A reusable block of code designed to perform a particular task.", "It divides a program into manageable sections.", "Creating a function that calculates the area of a rectangle.", "It can receive parameters and return a value."],
  ["Parameter", "A variable listed in a function definition to receive input.", "It allows a function to work with supplied values.", "Using length and width as inputs to an area function.", "It is specified when a function is defined."],
  ["Array", "A collection of related values stored under one variable name.", "It makes it easier to manage multiple related values.", "Storing the examination scores of 30 students.", "Its elements are accessed using indexes."],
  ["Debugging", "The process of finding and correcting errors in a program.", "It helps a program work as intended.", "Correcting a calculation that produces the wrong answer.", "It involves identifying, locating and fixing faults."],
  ["Compiler", "A program that translates source code into another form, commonly machine code.", "It prepares source code for execution or further processing.", "Compiling a C program before running it.", "It typically translates a program before execution."],
  ["Syntax error", "An error caused by breaking the rules of a programming language.", "It helps identify incorrectly written program statements.", "Forgetting a required closing bracket in a statement.", "It concerns the grammatical rules of code."]
];

export const csc102Questions = buildQuestions(csc102Concepts);

// BIO 102 — General Biology II
const bio102Concepts = [
  ["Zoology", "The scientific study of animals.", "It helps explain animal structure, behaviour and classification.", "Studying the anatomy and behaviour of mammals.", "It is a major branch of biology."],
  ["Botany", "The scientific study of plants.", "It explains plant structure, growth and reproduction.", "Studying the structure of flowering plants.", "It includes the study of plant physiology and classification."],
  ["Ecology", "The study of relationships between organisms and their environment.", "It explains interactions among living things and their surroundings.", "Studying how drought affects organisms in a grassland.", "It includes populations, communities and ecosystems."],
  ["Taxonomy", "The science of identifying, naming and classifying organisms.", "It organises living things into groups.", "Assigning an organism to its correct biological group.", "It uses a hierarchical classification system."],
  ["Binomial nomenclature", "A system of naming organisms with two scientific names.", "It provides organisms with internationally recognised names.", "Naming humans as Homo sapiens.", "The first part is the genus and the second is the specific epithet."],
  ["Kingdom", "A major taxonomic category below domain.", "It groups organisms with broad shared characteristics.", "Placing animals in Kingdom Animalia.", "It contains several smaller classification groups."],
  ["Phylum", "A taxonomic category below kingdom and above class.", "It groups organisms based on major body-plan characteristics.", "Placing insects in the phylum Arthropoda.", "It is a major level in biological classification."],
  ["Vertebrates", "Animals that possess a backbone or vertebral column.", "Their backbone supports and protects the spinal cord.", "A fish, frog, bird or human.", "They belong to the subphylum Vertebrata."],
  ["Invertebrates", "Animals that do not possess a vertebral column.", "They make up a large proportion of animal diversity.", "An earthworm, insect or snail.", "They include many different animal groups."],
  ["Arthropoda", "A phylum of animals with jointed appendages and an exoskeleton.", "Its members use jointed limbs for movement and other functions.", "A grasshopper or crab.", "Members have segmented bodies and jointed legs."],
  ["Annelida", "A phylum of segmented worms.", "Its members have bodies divided into repeated segments.", "An earthworm living in moist soil.", "Segmentation is a major feature of the group."],
  ["Mollusca", "A phylum that includes soft-bodied animals such as snails and octopuses.", "Its members occupy marine, freshwater and land habitats.", "A snail with a soft body and muscular foot.", "Many members possess a mantle and some have shells."],
  ["Cnidaria", "A phylum of aquatic animals with specialised stinging cells.", "Its members use stinging cells for defence and capturing prey.", "A jellyfish or hydra.", "They commonly show radial symmetry."],
  ["Fish", "Aquatic vertebrates that generally breathe using gills.", "They obtain oxygen from water through respiratory surfaces.", "A tilapia swimming in a freshwater pond.", "Most fish have fins for movement."],
  ["Amphibians", "Vertebrates commonly associated with both aquatic and terrestrial environments.", "They often undergo metamorphosis during development.", "A frog that develops from a tadpole.", "Their skin is generally moist and lacks scales."],
  ["Reptiles", "Vertebrates with dry skin covered in scales or scutes.", "Their body covering helps reduce water loss.", "A lizard moving across dry land.", "Most reproduce through internal fertilisation."],
  ["Birds", "Warm-blooded vertebrates characterised by feathers.", "Their feathers assist with insulation and, in many species, flight.", "An eagle flying above a forest.", "They have beaks and lay hard-shelled eggs."],
  ["Mammals", "Vertebrates that possess mammary glands and hair at some stage of life.", "Females produce milk to nourish their young.", "A goat feeding its kid.", "Most give birth to live young."],
  ["Angiosperms", "Flowering plants whose seeds develop inside fruits.", "They reproduce through flowers and seed formation.", "A mango tree producing fruits.", "Their seeds are enclosed within an ovary-derived fruit."],
  ["Gymnosperms", "Seed-producing plants with seeds not enclosed in fruits.", "They reproduce using exposed seeds, often borne in cones.", "A pine tree producing cones.", "Their seeds are described as naked seeds."],
  ["Pollination", "The transfer of pollen from an anther to a stigma.", "It makes fertilisation possible in flowering plants.", "A bee transferring pollen between flowers.", "It may occur through wind, water or animals."],
  ["Fertilisation in plants", "The fusion of male and female gametes.", "It leads to the formation of a zygote.", "A male gamete fusing with an egg cell in an ovule.", "It occurs after the male gamete reaches the female gamete."],
  ["Transpiration", "The loss of water vapour from the aerial parts of plants.", "It contributes to water movement through a plant.", "Water vapour leaving a leaf through stomata.", "It occurs mainly through leaf stomata."],
  ["Xylem", "Plant vascular tissue that transports water and mineral salts.", "It carries water from roots towards other plant parts.", "Water moving from a root towards the leaves.", "Most mature conducting elements are dead and lignified."],
  ["Phloem", "Plant vascular tissue that transports organic nutrients.", "It distributes sugars from sources to growing or storage regions.", "Transporting sugars from a leaf to a developing fruit.", "Its conducting tissue includes sieve tubes and companion cells."]
];

export const bio102Questions = buildQuestions(bio102Concepts);
