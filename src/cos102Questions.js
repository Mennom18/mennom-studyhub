
const cos102Questions = [
  {
    question: "What is problem solving?",
    options: ["A process of identifying and finding solutions to problems", "Avoiding difficult situations", "Memorising information without understanding", "Creating problems for others"],
    answer: 0,
    explanation: "Problem solving involves identifying a problem, analysing it and developing an appropriate solution."
  },
  {
    question: "What is the first stage of problem solving?",
    options: ["Implementing a solution", "Identifying the problem", "Testing the solution", "Writing a report"],
    answer: 1,
    explanation: "A problem must first be clearly identified before a suitable solution can be developed."
  },
  {
    question: "Which of the following is an important problem-solving skill?",
    options: ["Critical thinking", "Carelessness", "Guesswork", "Procrastination"],
    answer: 0,
    explanation: "Critical thinking helps people analyse situations and make informed decisions."
  },
  {
    question: "What is an algorithm?",
    options: ["A random collection of instructions", "A finite sequence of steps for solving a problem", "A computer hardware component", "A programming language"],
    answer: 1,
    explanation: "An algorithm is a clearly defined sequence of steps used to solve a problem or perform a task."
  },
  {
    question: "Which characteristic should a good algorithm possess?",
    options: ["Ambiguity", "Finiteness", "Unnecessary complexity", "Infinite instructions"],
    answer: 1,
    explanation: "An algorithm must terminate after a finite number of steps."
  },
  {
    question: "What is a flowchart?",
    options: ["A graphical representation of an algorithm", "A computer virus", "A storage device", "A programming language"],
    answer: 0,
    explanation: "A flowchart uses standard symbols and arrows to represent the steps in a process."
  },
  {
    question: "Which flowchart symbol represents the beginning or end of a process?",
    options: ["Rectangle", "Diamond", "Oval", "Parallelogram"],
    answer: 2,
    explanation: "The oval or terminator symbol represents the start or end of a flowchart."
  },
  {
    question: "Which flowchart symbol represents a processing operation?",
    options: ["Rectangle", "Diamond", "Oval", "Circle"],
    answer: 0,
    explanation: "A rectangle represents a processing step, such as a calculation or assignment."
  },
  {
    question: "Which symbol is used for decision-making in a flowchart?",
    options: ["Oval", "Diamond", "Rectangle", "Parallelogram"],
    answer: 1,
    explanation: "A diamond represents a decision, usually involving alternative paths such as Yes or No."
  },
  {
    question: "Which flowchart symbol represents input and output?",
    options: ["Parallelogram", "Diamond", "Oval", "Rectangle"],
    answer: 0,
    explanation: "A parallelogram is commonly used to represent input and output operations."
  },
  {
    question: "What do arrows in a flowchart indicate?",
    options: ["The direction of program flow", "The size of a computer", "The amount of memory", "The name of a variable"],
    answer: 0,
    explanation: "Arrows show the direction and sequence in which the steps are followed."
  },
  {
    question: "What is pseudocode?",
    options: ["A way of expressing an algorithm using informal programming-like statements", "A computer operating system", "A hardware design", "A type of computer network"],
    answer: 0,
    explanation: "Pseudocode describes the logic of an algorithm in a language-independent, readable format."
  },
  {
    question: "Which keyword is commonly used to begin pseudocode?",
    options: ["START", "PRINT", "STOP", "DELETE"],
    answer: 0,
    explanation: "START is commonly used to indicate the beginning of a pseudocode algorithm."
  },
  {
    question: "Which keyword is commonly used to display output in pseudocode?",
    options: ["INPUT", "OUTPUT", "DELETE", "REPEAT"],
    answer: 1,
    explanation: "OUTPUT indicates that information should be displayed or produced."
  },
  {
    question: "Which keyword is commonly used to receive data in pseudocode?",
    options: ["INPUT", "STOP", "END", "PRINT"],
    answer: 0,
    explanation: "INPUT indicates that data is to be received from a user or another source."
  },
  {
    question: "What is decomposition in problem solving?",
    options: ["Breaking a complex problem into smaller parts", "Combining unrelated problems", "Deleting all program instructions", "Avoiding analysis"],
    answer: 0,
    explanation: "Decomposition makes a complex problem easier to understand and manage by dividing it into smaller tasks."
  },
  {
    question: "What is abstraction in computational thinking?",
    options: ["Focusing on important details while ignoring irrelevant information", "Making every problem more complicated", "Copying an entire program", "Removing all data"],
    answer: 0,
    explanation: "Abstraction simplifies a problem by concentrating on relevant information."
  },
  {
    question: "What is pattern recognition?",
    options: ["Identifying similarities and repeated features", "Deleting repeated files", "Writing instructions randomly", "Changing computer hardware"],
    answer: 0,
    explanation: "Pattern recognition involves identifying similarities that can help solve a problem."
  },
  {
    question: "Computational thinking is mainly used to:",
    options: ["Approach problems in a logical and systematic way", "Avoid using computers", "Memorise passwords", "Replace every human decision"],
    answer: 0,
    explanation: "Computational thinking provides systematic methods for understanding and solving problems."
  },
  {
    question: "Which of the following is NOT a major component of computational thinking?",
    options: ["Decomposition", "Pattern recognition", "Abstraction", "Procrastination"],
    answer: 3,
    explanation: "Procrastination is not a computational thinking technique."
  },
  {
    question: "What is a variable in programming?",
    options: ["A named storage location for data", "A physical keyboard", "A computer monitor", "A type of printer"],
    answer: 0,
    explanation: "A variable is a named location used to store a value that may change during program execution."
  },
  {
    question: "Which of the following is a common integer value?",
    options: ["25", "Hello", "3.75", "True"],
    answer: 0,
    explanation: "An integer is a whole number without a fractional or decimal part."
  },
  {
    question: "Which data type is used to store whole numbers?",
    options: ["Integer", "String", "Boolean", "Character"],
    answer: 0,
    explanation: "The integer data type stores whole numbers."
  },
  {
    question: "Which data type is commonly used to store decimal numbers?",
    options: ["Boolean", "Float", "Character", "Integer"],
    answer: 1,
    explanation: "A floating-point data type stores numbers with fractional or decimal parts."
  },
  {
    question: "Which data type is used to store text?",
    options: ["String", "Integer", "Boolean", "Float"],
    answer: 0,
    explanation: "A string represents a sequence of characters used to store text."
  },
  {
    question: "A Boolean data type usually stores:",
    options: ["True or False", "Only decimal numbers", "Long paragraphs", "Images only"],
    answer: 0,
    explanation: "Boolean values represent logical states, commonly True and False."
  },
  {
    question: "What is an operator in programming?",
    options: ["A symbol or keyword used to perform an operation", "A computer user", "A storage device", "A type of monitor"],
    answer: 0,
    explanation: "Operators perform operations on values or variables."
  },
  {
    question: "Which symbol is commonly used for addition?",
    options: ["+", "-", "*", "/"],
    answer: 0,
    explanation: "The plus sign is the arithmetic addition operator."
  },
  {
    question: "What is the result of 15 + 7?",
    options: ["20", "21", "22", "23"],
    answer: 2,
    explanation: "15 plus 7 equals 22."
  },
  {
    question: "What is the result of 20 - 8?",
    options: ["10", "11", "12", "13"],
    answer: 2,
    explanation: "20 minus 8 equals 12."
  },
  {
    question: "What is the result of 6 × 4?",
    options: ["20", "22", "24", "26"],
    answer: 2,
    explanation: "6 multiplied by 4 equals 24."
  },
  {
    question: "What is the result of 36 ÷ 6?",
    options: ["5", "6", "7", "8"],
    answer: 1,
    explanation: "36 divided by 6 equals 6."
  },
  {
    question: "What is the remainder when 17 is divided by 5?",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "5 goes into 17 three times with a remainder of 2."
  },
  {
    question: "Which operator is commonly used to test equality in many programming languages?",
    options: ["==", "=", "!=", "+"],
    answer: 0,
    explanation: "The double equals operator commonly tests whether two values are equal."
  },
  {
    question: "Which operator commonly means 'not equal to'?",
    options: ["==", "!=", ">=", "<="],
    answer: 1,
    explanation: "The != operator commonly checks whether two values are different."
  },
  {
    question: "Which symbol represents greater than?",
    options: ["<", ">", "=", "!"],
    answer: 1,
    explanation: "The greater-than symbol is used to compare values."
  },
  {
    question: "Which symbol represents less than?",
    options: [">", "<", "=", "!"],
    answer: 1,
    explanation: "The less-than symbol indicates that one value is smaller than another."
  },
  {
    question: "What is a conditional statement?",
    options: ["A statement that executes based on a condition", "A statement that always deletes data", "A hardware instruction", "A storage method"],
    answer: 0,
    explanation: "A conditional statement allows a program to make decisions based on whether a condition is true or false."
  },
  {
    question: "Which programming structure is used for decision-making?",
    options: ["IF...ELSE", "PRINT only", "INPUT only", "COMMENT"],
    answer: 0,
    explanation: "IF...ELSE provides alternative execution paths depending on a condition."
  },
  {
    question: "What happens when an IF condition evaluates to true?",
    options: ["The corresponding IF block executes", "The computer must shut down", "All variables are deleted", "The program always restarts"],
    answer: 0,
    explanation: "When the condition is true, the instructions inside the IF block are executed."
  },
  {
    question: "What is iteration in programming?",
    options: ["Repeating a set of instructions", "Deleting a program", "Changing a computer screen", "Storing a single value"],
    answer: 0,
    explanation: "Iteration means repeating instructions, usually through a loop."
  },
  {
    question: "Which of the following is a looping structure?",
    options: ["FOR", "PRINT", "INPUT", "STOP"],
    answer: 0,
    explanation: "A FOR loop repeats a block of instructions, commonly for a specified number of iterations."
  },
  {
    question: "What is the purpose of a WHILE loop?",
    options: ["To repeat instructions while a condition remains true", "To end every program immediately", "To store text", "To display only one character"],
    answer: 0,
    explanation: "A WHILE loop continues executing as long as its condition evaluates to true."
  },
  {
    question: "What is an infinite loop?",
    options: ["A loop that never terminates under its current conditions", "A loop that runs exactly once", "A loop with no instructions", "A loop that always runs for two seconds"],
    answer: 0,
    explanation: "An infinite loop continues indefinitely because its termination condition is never reached."
  },
  {
    question: "What is a function in programming?",
    options: ["A reusable block of code that performs a task", "A computer cable", "A type of screen", "A storage container for hardware"],
    answer: 0,
    explanation: "A function groups instructions that can be called whenever a particular task is required."
  },
  {
    question: "What is a parameter in a function?",
    options: ["A variable listed to receive an input value", "The name of a computer", "A type of printer", "An error message"],
    answer: 0,
    explanation: "A parameter is a named variable that receives data passed to a function."
  },
  {
    question: "What is a return value?",
    options: ["The result sent back by a function", "The number of computers in a room", "A keyboard shortcut", "A program error"],
    answer: 0,
    explanation: "A return value is the result a function sends back to the part of the program that called it."
  },
  {
    question: "What is debugging?",
    options: ["Finding and correcting errors in a program", "Installing a computer monitor", "Deleting all source code", "Changing a program's colour"],
    answer: 0,
    explanation: "Debugging is the process of locating, analysing and fixing errors in software."
  },
  {
    question: "What is a syntax error?",
    options: ["An error caused by violating the rules of a programming language", "A hardware failure", "A power outage", "An incorrect monitor setting"],
    answer: 0,
    explanation: "A syntax error occurs when code does not follow the grammatical rules of its programming language."
  },
  {
    question: "What is a logical error?",
    options: ["An error in the program's reasoning that produces an incorrect result", "A broken keyboard", "A missing power cable", "A damaged computer case"],
    answer: 0,
    explanation: "A logical error occurs when a program runs but does not produce the intended result because its logic is incorrect."
  },
  {
    question: "What is a runtime error?",
    options: ["An error that occurs while a program is executing", "An error in the spelling of a file name only", "A problem with a chair", "A type of computer display"],
    answer: 0,
    explanation: "Runtime errors occur during program execution, for example when an operation is invalid."
  },
  {
    question: "What is testing in software development?",
    options: ["Checking whether software behaves as expected", "Decorating a computer", "Changing the operating system wallpaper", "Deleting all program files"],
    answer: 0,
    explanation: "Software testing evaluates whether a program works correctly and meets its requirements."
  },
  {
    question: "What is an input?",
    options: ["Data supplied to a computer or program", "Information produced by a computer", "A printed report", "A computer's power supply"],
    answer: 0,
    explanation: "Input is data or instructions supplied to a system for processing."
  },
  {
    question: "What is an output?",
    options: ["The result produced by processing data", "Data entered into a keyboard", "A computer virus", "An instruction that must never execute"],
    answer: 0,
    explanation: "Output is the information or result produced by a computer after processing."
  },
  {
    question: "What is processing in computing?",
    options: ["Manipulating data according to instructions", "Storing a computer in a cupboard", "Turning off a monitor", "Typing without saving"],
    answer: 0,
    explanation: "Processing involves carrying out operations on data to produce useful information."
  },
  {
    question: "Which of the following is an example of an input device?",
    options: ["Keyboard", "Monitor", "Speaker", "Projector"],
    answer: 0,
    explanation: "A keyboard is used to enter data and instructions into a computer."
  },
  {
    question: "Which of the following is an output device?",
    options: ["Mouse", "Scanner", "Monitor", "Keyboard"],
    answer: 2,
    explanation: "A monitor displays information produced by the computer."
  },
  {
    question: "Which device is used to point, select and interact with items on a computer screen?",
    options: ["Mouse", "Printer", "Speaker", "Microphone"],
    answer: 0,
    explanation: "A mouse is a pointing device used to control the cursor and select items."
  },
  {
    question: "What is a computer program?",
    options: ["A set of instructions that tells a computer what to do", "A physical desk", "An electrical socket", "A computer bag"],
    answer: 0,
    explanation: "A computer program contains instructions that a computer executes to perform tasks."
  },
  {
    question: "What is programming?",
    options: ["Writing instructions for a computer", "Repairing furniture", "Drawing only on paper", "Connecting a television to electricity"],
    answer: 0,
    explanation: "Programming is the process of designing and writing instructions that a computer can execute."
  },
  {
    question: "Which of the following is a high-level programming language?",
    options: ["Python", "Machine code", "Binary digits", "Assembly language"],
    answer: 0,
    explanation: "Python is a high-level programming language designed to be relatively readable and accessible."
  },
  {
    question: "What is machine language?",
    options: ["Instructions represented in binary form that a processor can execute", "English instructions for students", "A computer repair manual", "A graphical flowchart"],
    answer: 0,
    explanation: "Machine language consists of binary-coded instructions understood directly by a computer's processor."
  },
  {
    question: "What is a compiler?",
    options: ["A program that translates source code into another form, often machine code", "A device used to print documents", "A computer monitor", "A type of keyboard"],
    answer: 0,
    explanation: "A compiler translates source code into another representation, commonly executable machine code."
  },
  {
    question: "What is an interpreter?",
    options: ["A program that executes or translates source code during execution", "A device for storing files", "A computer power cable", "A type of printer"],
    answer: 0,
    explanation: "An interpreter executes program instructions or translates them as the program runs."
  },
  {
    question: "What is a flow of control?",
    options: ["The order in which program instructions are executed", "The movement of electricity through a building", "The size of a computer screen", "The number of files in a folder"],
    answer: 0,
    explanation: "Control flow describes the sequence in which a program's statements are carried out."
  },
  {
    question: "What is a sequence structure in programming?",
    options: ["Instructions executed one after another", "Instructions executed only when a condition is false", "Instructions repeated forever", "Instructions stored without execution"],
    answer: 0,
    explanation: "A sequence structure executes instructions in the order in which they appear."
  },
  {
    question: "What is selection in programming?",
    options: ["Choosing between alternative paths based on a condition", "Repeating instructions indefinitely", "Storing data permanently", "Deleting program files"],
    answer: 0,
    explanation: "Selection allows a program to choose which instructions to execute based on a condition."
  },
  {
    question: "What is an array?",
    options: ["A collection of elements stored under one variable name", "A computer screen", "A type of operating system", "A single arithmetic operator"],
    answer: 0,
    explanation: "An array stores multiple values, usually of the same or compatible type, in an indexed collection."
  },
  {
    question: "What is an index in an array?",
    options: ["A position used to access an element", "The colour of the array", "The name of a computer", "A programming error"],
    answer: 0,
    explanation: "An index identifies the position of an element in an array."
  },
  {
    question: "In many programming languages, what is the first index of an array?",
    options: ["0", "1", "2", "10"],
    answer: 0,
    explanation: "Many languages, including C, Java and JavaScript, use zero-based array indexing."
  },
  {
    question: "What is a string in programming?",
    options: ["A sequence of characters", "A whole number only", "A physical cable", "A Boolean operator"],
    answer: 0,
    explanation: "A string is a sequence of characters used to represent text."
  },
  {
    question: "What is data validation?",
    options: ["Checking whether input data meets specified rules", "Deleting every input", "Printing data without checking it", "Changing the computer's wallpaper"],
    answer: 0,
    explanation: "Data validation checks whether data is acceptable before it is processed or stored."
  },
  {
    question: "What is a database?",
    options: ["An organised collection of related data", "A computer keyboard", "A programming error", "A type of monitor"],
    answer: 0,
    explanation: "A database stores organised information so it can be accessed, managed and updated."
  },
  {
    question: "What is a flowchart connector used for?",
    options: ["Connecting different parts of a flowchart", "Representing a computer keyboard", "Showing the colour of a process", "Displaying a mathematical answer"],
    answer: 0,
    explanation: "A connector links flowchart sections, especially when a diagram is large or spans multiple pages."
  },
  {
    question: "What is the purpose of documentation in programming?",
    options: ["To explain how a program works and how to use it", "To make a computer heavier", "To hide all program instructions", "To replace testing"],
    answer: 0,
    explanation: "Documentation helps users and developers understand, maintain and use software."
  },
  {
    question: "What is modular programming?",
    options: ["Dividing a program into smaller, manageable parts", "Writing all instructions in one unstructured block", "Removing all functions", "Using only one variable"],
    answer: 0,
    explanation: "Modular programming organises software into separate components or modules that perform specific tasks."
  },
  {
    question: "What is reusability in programming?",
    options: ["Using existing code or components in more than one situation", "Deleting code after every use", "Writing the same code repeatedly", "Avoiding functions"],
    answer: 0,
    explanation: "Reusability allows code to be used again, reducing duplication and development effort."
  },
  {
    question: "What is efficiency in an algorithm?",
    options: ["How effectively it uses resources such as time and memory", "The colour of its flowchart", "The length of its name", "The number of comments it contains"],
    answer: 0,
    explanation: "Algorithm efficiency considers resource usage, particularly execution time and memory."
  },
  {
    question: "What is time complexity?",
    options: ["A measure of how an algorithm's running time grows with input size", "The time shown on a computer clock", "The age of a computer", "The number of programmers in a team"],
    answer: 0,
    explanation: "Time complexity describes how the amount of work performed by an algorithm changes as its input grows."
  },
  {
    question: "What is space complexity?",
    options: ["A measure of the memory an algorithm requires", "The physical size of a computer room", "The distance between computers", "The number of screens connected"],
    answer: 0,
    explanation: "Space complexity describes the memory resources used by an algorithm."
  },
  {
    question: "What does Big O notation describe?",
    options: ["The growth rate of an algorithm's resource requirements", "The size of a computer monitor", "The name of a programming language", "The number of users online"],
    answer: 0,
    explanation: "Big O notation expresses an upper-bound growth rate for an algorithm's time or space requirements."
  },
  {
    question: "Which algorithmic complexity generally grows linearly with input size?",
    options: ["O(n)", "O(1)", "O(n²)", "O(2ⁿ)"],
    answer: 0,
    explanation: "O(n) represents linear growth: the amount of work increases proportionally with input size."
  },
  {
    question: "Which complexity represents constant time?",
    options: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
    answer: 1,
    explanation: "O(1) means the operation takes constant time regardless of input size."
  },
  {
    question: "What is searching in computing?",
    options: ["Finding a particular item in a collection of data", "Deleting a computer file", "Changing a program's font", "Connecting a printer"],
    answer: 0,
    explanation: "Searching is the process of locating a specified item within a collection."
  },
  {
    question: "What is linear search?",
    options: ["Checking items one after another until the target is found or the collection ends", "Searching only the middle element", "Sorting data alphabetically", "Deleting repeated items"],
    answer: 0,
    explanation: "Linear search examines each item sequentially until it finds the target or reaches the end."
  },
  {
    question: "Binary search works correctly on a collection that is:",
    options: ["Sorted", "Completely random", "Empty only", "Made up of text only"],
    answer: 0,
    explanation: "Binary search repeatedly divides the search range and requires the data to be sorted."
  },
  {
    question: "What is sorting?",
    options: ["Arranging data in a specified order", "Deleting all records", "Changing data into pictures", "Entering random information"],
    answer: 0,
    explanation: "Sorting arranges data according to a defined order, such as ascending or descending."
  },
  {
    question: "Which of the following is a sorting algorithm?",
    options: ["Bubble sort", "Binary search", "Linear search", "Data validation"],
    answer: 0,
    explanation: "Bubble sort is a sorting algorithm that repeatedly compares and swaps adjacent elements."
  },
  {
    question: "What is the main purpose of a computer operating system?",
    options: ["Managing computer hardware and software resources", "Printing every document automatically", "Replacing all application software", "Creating internet connections only"],
    answer: 0,
    explanation: "An operating system manages hardware, memory, processes, files and other system resources."
  },
  {
    question: "Which of the following is an example of an operating system?",
    options: ["Windows", "Microsoft Word", "Google Chrome", "Adobe Photoshop"],
    answer: 0,
    explanation: "Microsoft Windows is an operating system used to manage computer resources and run applications."
  },
  {
    question: "What is application software?",
    options: ["Software designed to help users perform specific tasks", "The physical parts of a computer", "A computer's power supply", "A network cable"],
    answer: 0,
    explanation: "Application software helps users perform tasks such as word processing, calculations and communication."
  },
  {
    question: "Which of the following is an example of application software?",
    options: ["Microsoft Word", "BIOS firmware", "A processor", "RAM"],
    answer: 0,
    explanation: "Microsoft Word is application software used to create and edit documents."
  },
  {
    question: "What is a computer network?",
    options: ["A group of connected devices that communicate and share resources", "A single unconnected keyboard", "A collection of printed books", "A type of computer virus"],
    answer: 0,
    explanation: "A computer network connects devices so they can exchange information and share resources."
  },
  {
    question: "What is the Internet?",
    options: ["A global network of interconnected computer networks", "A single computer program", "A local printer", "A type of keyboard"],
    answer: 0,
    explanation: "The Internet is a worldwide system of interconnected networks that communicate using standard protocols."
  },
  {
    question: "What is cybersecurity?",
    options: ["The protection of computers, networks and data from digital threats", "The process of decorating computers", "The study of handwriting", "The repair of office furniture"],
    answer: 0,
    explanation: "Cybersecurity protects digital systems and information from unauthorised access, attacks and damage."
  },
  {
    question: "Which of the following is a strong password practice?",
    options: ["Using a long, unique password", "Using your name alone", "Sharing your password publicly", "Using 123456 for every account"],
    answer: 0,
    explanation: "Long, unique passwords are harder to guess and reduce the impact of a compromised account."
  },
  {
    question: "What is phishing?",
    options: ["A fraudulent attempt to obtain sensitive information by pretending to be trustworthy", "A method of sorting data", "A type of computer monitor", "A legitimate software update"],
    answer: 0,
    explanation: "Phishing uses deceptive messages or websites to trick people into revealing sensitive information."
  },
  {
    question: "What is a computer virus?",
    options: ["Malicious software that can replicate and infect files or systems", "A physical computer component", "A legitimate spreadsheet", "A type of keyboard"],
    answer: 0,
    explanation: "A computer virus is malware that can reproduce by attaching itself to files or programs."
  },
  {
    question: "What is the purpose of antivirus software?",
    options: ["To detect, prevent and remove malicious software", "To increase the physical size of a computer", "To replace the operating system", "To create computer viruses"],
    answer: 0,
    explanation: "Antivirus software helps identify, block and remove malware."
  },
  {
    question: "What is a backup?",
    options: ["A separate copy of data kept for recovery", "A method of deleting all files", "A type of computer screen", "A programming language"],
    answer: 0,
    explanation: "A backup is a copy of data that can be restored if the original is lost, damaged or corrupted."
  },
  {
    question: "Why is problem analysis important?",
    options: ["It helps identify the causes and requirements of a problem", "It prevents people from understanding the problem", "It guarantees that no solution will be needed", "It replaces implementation"],
    answer: 0,
    explanation: "Problem analysis helps clarify the issue, its causes, constraints and desired outcomes."
  },
  {
    question: "What is a requirement in problem solving?",
    options: ["A condition or feature that a solution must satisfy", "An unrelated opinion", "A computer's colour", "A random instruction"],
    answer: 0,
    explanation: "Requirements describe what a solution must do or the conditions it must meet."
  },
  {
    question: "What is a constraint?",
    options: ["A limitation or restriction that affects a solution", "An unlimited resource", "A guaranteed result", "A type of output device"],
    answer: 0,
    explanation: "Constraints include limits such as time, cost, resources and technical requirements."
  },
  {
    question: "What is brainstorming?",
    options: ["Generating many possible ideas or solutions", "Rejecting every suggestion immediately", "Testing only one solution", "Writing a final report without discussion"],
    answer: 0,
    explanation: "Brainstorming encourages the generation of ideas before selecting and evaluating possible solutions."
  },
  {
    question: "What is decision-making?",
    options: ["Selecting an option from available alternatives", "Avoiding all choices", "Repeating the same action without thought", "Deleting useful information"],
    answer: 0,
    explanation: "Decision-making involves evaluating alternatives and selecting an appropriate course of action."
  },
  {
    question: "What is the purpose of evaluating a solution?",
    options: ["To determine whether it effectively solves the problem", "To make the problem more difficult", "To avoid checking results", "To remove all documentation"],
    answer: 0,
    explanation: "Evaluation checks whether a solution meets the requirements and achieves its intended objectives."
  },
  {
    question: "Why should a solution be tested before full implementation?",
    options: ["To identify weaknesses and correct errors", "To make the solution more expensive", "To prevent feedback", "To avoid checking its performance"],
    answer: 0,
    explanation: "Testing helps reveal defects and confirm that a solution works as intended."
  },
  {
    question: "What is a prototype?",
    options: ["An early model used to explore or test a solution", "The final law of a country", "A computer virus", "A type of storage cable"],
    answer: 0,
    explanation: "A prototype is an initial version or model that helps evaluate ideas before final development."
  },
  {
    question: "What is feedback in problem solving?",
    options: ["Information used to assess and improve a solution", "A method of hiding errors", "An instruction to stop thinking", "A replacement for all testing"],
    answer: 0,
    explanation: "Feedback provides information about performance and helps guide improvements."
  },
  {
    question: "What is teamwork in problem solving?",
    options: ["People working together towards a shared solution", "One person refusing all assistance", "Avoiding communication", "Competing without a common goal"],
    answer: 0,
    explanation: "Teamwork combines different skills and perspectives to address a shared problem."
  },
  {
    question: "Which of the following promotes effective teamwork?",
    options: ["Clear communication", "Constant blame", "Withholding information", "Ignoring other members"],
    answer: 0,
    explanation: "Clear communication helps team members share information and coordinate their efforts."
  },
  {
    question: "What is creativity in problem solving?",
    options: ["Developing original and useful ideas", "Copying every solution without thinking", "Rejecting all alternatives", "Avoiding change"],
    answer: 0,
    explanation: "Creativity helps people develop new or improved ways of addressing problems."
  },
  {
    question: "What is innovation?",
    options: ["Introducing useful new ideas, methods or products", "Repeating an unsuccessful process forever", "Avoiding technological change", "Deleting all existing knowledge"],
    answer: 0,
    explanation: "Innovation involves putting new or improved ideas into practical use."
  },
  {
    question: "Which of the following is an example of a real-world problem-solving application?",
    options: ["Designing a system to manage hospital records", "Ignoring patient information", "Destroying useful records", "Preventing communication between departments"],
    answer: 0,
    explanation: "A record-management system can help organise information and improve access to hospital records."
  },
  {
    question: "What is the main advantage of using algorithms?",
    options: ["They provide clear and systematic steps for solving problems", "They make every problem impossible", "They remove the need for logical thinking", "They guarantee that hardware never fails"],
    answer: 0,
    explanation: "Algorithms make solutions structured, repeatable and easier to analyse."
  },
  {
    question: "What does it mean for an algorithm to be unambiguous?",
    options: ["Each instruction has a clear meaning", "Instructions can be interpreted in any way", "The algorithm has no beginning", "The algorithm contains no steps"],
    answer: 0,
    explanation: "An unambiguous algorithm has instructions that are precise and clearly understood."
  },
  {
    question: "Which of the following best describes a feasible solution?",
    options: ["A solution that can realistically be implemented within available constraints", "A solution that requires unlimited resources", "An idea that cannot be tested", "A solution that ignores the problem"],
    answer: 0,
    explanation: "A feasible solution can be carried out using available resources and within relevant limitations."
  },
  {
    question: "What is the purpose of a program comment?",
    options: ["To explain code to human readers", "To execute an arithmetic operation", "To delete a variable", "To connect a computer to the Internet"],
    answer: 0,
    explanation: "Comments explain code and are generally ignored during program execution."
  },
  {
    question: "What is source code?",
    options: ["Human-readable instructions written in a programming language", "A computer's physical casing", "A printed photograph", "A type of network cable"],
    answer: 0,
    explanation: "Source code is the original program text written by a developer in a programming language."
  },
  {
    question: "What is an IDE?",
    options: ["An Integrated Development Environment", "An Internet Data Exchange", "An Internal Display Engine", "An Input Device Extension"],
    answer: 0,
    explanation: "An IDE combines tools such as a code editor, debugger and build tools to support software development."
  },
  {
    question: "Which of the following is commonly found in an IDE?",
    options: ["Code editor", "Refrigerator", "Washing machine", "Fuel tank"],
    answer: 0,
    explanation: "A code editor is a common component of an Integrated Development Environment."
  },
  {
    question: "What is the purpose of version control?",
    options: ["To track and manage changes to files over time", "To increase monitor brightness", "To delete every previous version", "To prevent collaboration"],
    answer: 0,
    explanation: "Version control records changes and helps developers manage different versions of a project."
  },
  {
    question: "Which tool is widely used for version control?",
    options: ["Git", "Calculator", "Paint", "Notepad only"],
    answer: 0,
    explanation: "Git is a distributed version-control system used to track changes in software projects."
  },
  {
    question: "What is an open-source software project?",
    options: ["A project whose source code is made available under a licence permitting specified use and modification", "Software that can never be inspected", "A computer without an operating system", "A program that has no users"],
    answer: 0,
    explanation: "Open-source licences allow users to access source code and exercise rights such as use, study or modification under the licence terms."
  },
  {
    question: "What is the main purpose of an algorithm's termination condition?",
    options: ["To determine when the algorithm should stop", "To make the algorithm run forever", "To delete its input", "To prevent output"],
    answer: 0,
    explanation: "A termination condition ensures that a repeating process can end when the required condition is met."
  },
  {
    question: "What is the result of the expression 5 + 3 × 2?",
    options: ["16", "11", "13", "10"],
    answer: 1,
    explanation: "Multiplication is performed before addition: 3 × 2 = 6, then 5 + 6 = 11."
  },
  {
    question: "What is the value of 18 mod 4?",
    options: ["2", "3", "4", "1"],
    answer: 0,
    explanation: "18 divided by 4 leaves a remainder of 2."
  },
  {
    question: "If x = 5, what is the value of x × 3 + 2?",
    options: ["15", "17", "18", "20"],
    answer: 1,
    explanation: "Substitute x = 5: 5 × 3 + 2 = 15 + 2 = 17."
  },
  {
    question: "If a = 10 and b = 4, what is the value of a - b?",
    options: ["4", "5", "6", "7"],
    answer: 2,
    explanation: "10 minus 4 equals 6."
  },
  {
    question: "Which of the following is an example of a relational operator?",
    options: [">=", "+", "*", "/"],
    answer: 0,
    explanation: "The >= operator compares two values and checks whether the left value is greater than or equal to the right."
  },
  {
    question: "What is the result of the Boolean expression 5 > 3?",
    options: ["True", "False", "0.5", "Undefined"],
    answer: 0,
    explanation: "Five is greater than three, so the expression evaluates to True."
  },
  {
    question: "What is the result of the Boolean expression 4 == 7?",
    options: ["True", "False", "7", "4"],
    answer: 1,
    explanation: "Four is not equal to seven, so the equality test evaluates to False."
  },
  {
    question: "Which logical operator returns true only when both conditions are true?",
    options: ["AND", "OR", "NOT", "XOR"],
    answer: 0,
    explanation: "Logical AND evaluates to true only when both operands are true."
  },
  {
    question: "Which logical operator returns true when at least one condition is true?",
    options: ["AND", "OR", "NOT", "NAND"],
    answer: 1,
    explanation: "Logical OR evaluates to true when one or both operands are true."
  },
  {
    question: "What does the NOT operator do?",
    options: ["Reverses a Boolean value", "Adds two numbers", "Sorts a list", "Stores a text value"],
    answer: 0,
    explanation: "NOT reverses a Boolean value: true becomes false and false becomes true."
  },
  {
    question: "What is the result of TRUE AND FALSE?",
    options: ["True", "False", "1", "Undefined"],
    answer: 1,
    explanation: "AND is true only when both values are true, so TRUE AND FALSE is false."
  },
  {
    question: "What is the result of TRUE OR FALSE?",
    options: ["True", "False", "Undefined", "0"],
    answer: 0,
    explanation: "OR is true when at least one of its values is true."
  },
  {
    question: "What is the result of NOT TRUE?",
    options: ["True", "False", "1", "Undefined"],
    answer: 1,
    explanation: "The NOT operator reverses true to false."
  },
  {
    question: "What is a test case?",
    options: ["A set of inputs and expected results used to test software", "A computer storage box", "A programming language", "A type of keyboard"],
    answer: 0,
    explanation: "A test case specifies conditions, inputs and expected outcomes for checking software behaviour."
  },
  {
    question: "What is boundary value testing?",
    options: ["Testing values at the edges of an allowed input range", "Testing only random colours", "Testing computer furniture", "Testing without any input"],
    answer: 0,
    explanation: "Boundary value testing checks values at and around the limits of an accepted range."
  },
  {
    question: "What is user acceptance testing?",
    options: ["Checking whether a system meets users' needs and requirements", "Checking the colour of a keyboard", "Deleting user accounts", "Testing only the computer's power supply"],
    answer: 0,
    explanation: "User acceptance testing determines whether a system is suitable for its intended users and tasks."
  },
  {
    question: "Why is maintenance important after software deployment?",
    options: ["To correct faults, improve performance and adapt to changing needs", "To prevent future updates", "To remove all useful features", "To stop users from accessing the software"],
    answer: 0,
    explanation: "Software maintenance keeps an application reliable, secure and suitable as requirements change."
  },
  {
    question: "What is the best approach when a problem has several possible solutions?",
    options: ["Compare the alternatives against the requirements and constraints", "Choose randomly without evaluation", "Ignore the problem's requirements", "Select the most expensive option automatically"],
    answer: 0,
    explanation: "Evaluating alternatives against requirements and constraints helps identify the most suitable solution."
  },
  {
    question: "Which quality is most important when writing an algorithm?",
    options: ["Clarity and correctness", "Unnecessary repetition", "Ambiguous instructions", "Unlimited steps"],
    answer: 0,
    explanation: "A good algorithm should be clear, correct, finite and effective."
  },
  {
    question: "What is the ultimate goal of problem solving?",
    options: ["To find and implement an effective solution", "To make every problem permanent", "To avoid making decisions", "To increase confusion"],
    answer: 0,
    explanation: "The aim is to address the identified problem with a suitable and effective solution."
  }
];

export default cos102Questions;
