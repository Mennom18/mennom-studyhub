const cos101Questions = [
  {
    question: "Computer science is primarily concerned with the study of:",
    options: ["Only computer hardware", "Computers, computation and information processing", "Only internet browsing", "Electrical wiring"],
    answer: 1,
    explanation: "Computer science studies computation, algorithms, information processing and computer systems."
  },
  {
    question: "A computer is an electronic device that:",
    options: ["Only stores information", "Accepts data, processes it and produces information", "Only performs calculations", "Works without instructions"],
    answer: 1,
    explanation: "A computer accepts data, processes it according to instructions, stores it and produces useful information."
  },
  {
    question: "Raw facts and figures that have not been processed are called:",
    options: ["Information", "Data", "Knowledge", "Programs"],
    answer: 1,
    explanation: "Data consists of raw facts and figures that can be processed into meaningful information."
  },
  {
    question: "Processed data that is meaningful to a user is called:",
    options: ["Hardware", "Information", "Software", "Input"],
    answer: 1,
    explanation: "Information is processed data that has meaning and usefulness to its recipient."
  },
  {
    question: "Which of the following is a characteristic of a computer?",
    options: ["Emotions", "High speed", "Human intelligence", "Independent decision-making without instructions"],
    answer: 1,
    explanation: "Computers can perform many operations at high speed and with considerable accuracy."
  },
  {
    question: "The basic operations of a computer are:",
    options: ["Input, processing, output and storage", "Reading, writing and sleeping", "Typing and printing only", "Drawing and painting"],
    answer: 0,
    explanation: "The basic computer operations are input, processing, output and storage."
  },
  {
    question: "The physical components of a computer are known as:",
    options: ["Software", "Hardware", "Firmware", "Data"],
    answer: 1,
    explanation: "Hardware refers to the physical parts of a computer that can be seen and touched."
  },
  {
    question: "A set of instructions that tells a computer what to do is called:",
    options: ["Hardware", "Software", "Electricity", "Network cable"],
    answer: 1,
    explanation: "Software consists of programs and instructions that direct computer operations."
  },
  {
    question: "Which of the following is an example of system software?",
    options: ["Microsoft Word", "Windows operating system", "PowerPoint presentation", "A photograph"],
    answer: 1,
    explanation: "An operating system is system software that manages hardware and provides services for applications."
  },
  {
    question: "Which of the following is application software?",
    options: ["Linux kernel", "Windows device driver", "Microsoft Excel", "BIOS"],
    answer: 2,
    explanation: "Microsoft Excel is application software used for spreadsheet calculations and data analysis."
  },
  {
    question: "The brain of the computer is commonly called the:",
    options: ["Monitor", "CPU", "Keyboard", "Mouse"],
    answer: 1,
    explanation: "The Central Processing Unit executes instructions and coordinates many computer operations."
  },
  {
    question: "CPU stands for:",
    options: ["Central Processing Unit", "Computer Personal Utility", "Central Program User", "Control Processing Utility"],
    answer: 0,
    explanation: "CPU means Central Processing Unit."
  },
  {
    question: "The two main components of the CPU are:",
    options: ["Monitor and keyboard", "ALU and Control Unit", "Mouse and printer", "RAM and hard disk"],
    answer: 1,
    explanation: "The Arithmetic Logic Unit performs arithmetic and logical operations, while the Control Unit directs processing."
  },
  {
    question: "ALU stands for:",
    options: ["Arithmetic Logic Unit", "Automatic Language Utility", "Advanced Loading Unit", "Application Link Utility"],
    answer: 0,
    explanation: "ALU means Arithmetic Logic Unit."
  },
  {
    question: "The Control Unit is responsible for:",
    options: ["Printing documents", "Directing and coordinating computer operations", "Displaying images only", "Storing files permanently"],
    answer: 1,
    explanation: "The Control Unit manages the execution of instructions and coordinates activities within the CPU."
  },
  {
    question: "Which of the following is an input device?",
    options: ["Monitor", "Printer", "Keyboard", "Speaker"],
    answer: 2,
    explanation: "A keyboard allows users to enter text, numbers and commands into a computer."
  },
  {
    question: "Which device is primarily used to point, select and move objects on a computer screen?",
    options: ["Mouse", "Printer", "Speaker", "Projector"],
    answer: 0,
    explanation: "A mouse is a pointing device used to control the on-screen pointer and select items."
  },
  {
    question: "Which of the following is an output device?",
    options: ["Scanner", "Keyboard", "Monitor", "Microphone"],
    answer: 2,
    explanation: "A monitor displays processed information visually."
  },
  {
    question: "A printer is used to produce:",
    options: ["Soft copy only", "Hard copy", "Input signals", "Computer programs automatically"],
    answer: 1,
    explanation: "A printer produces a physical output, commonly called a hard copy."
  },
  {
    question: "A scanner is used to:",
    options: ["Print documents", "Convert physical documents or images into digital form", "Play sound", "Display videos"],
    answer: 1,
    explanation: "A scanner captures information from physical documents and converts it into digital data."
  },
  {
    question: "Which device is used to capture sound for a computer?",
    options: ["Speaker", "Microphone", "Monitor", "Plotter"],
    answer: 1,
    explanation: "A microphone converts sound into signals that a computer can process."
  },
  {
    question: "Which of the following is a storage device?",
    options: ["Keyboard", "Hard disk drive", "Monitor", "Mouse"],
    answer: 1,
    explanation: "A hard disk drive stores digital information for later retrieval."
  },
  {
    question: "RAM stands for:",
    options: ["Read Access Memory", "Random Access Memory", "Rapid Action Machine", "Run Application Memory"],
    answer: 1,
    explanation: "RAM means Random Access Memory."
  },
  {
    question: "RAM is described as volatile memory because:",
    options: ["It cannot store data", "Its contents are generally lost when power is switched off", "It is permanently attached to the monitor", "It stores data forever"],
    answer: 1,
    explanation: "RAM requires power to retain its stored information, so its contents are normally lost when power is removed."
  },
  {
    question: "ROM stands for:",
    options: ["Random Output Memory", "Read Only Memory", "Rapid Operating Machine", "Read Open Module"],
    answer: 1,
    explanation: "ROM means Read Only Memory."
  },
  {
    question: "Which type of memory normally retains its contents without power?",
    options: ["RAM", "Cache only", "ROM", "CPU register only"],
    answer: 2,
    explanation: "ROM is non-volatile memory and retains its contents when power is removed."
  },
  {
    question: "Which of the following is an example of secondary storage?",
    options: ["CPU register", "RAM", "Solid-state drive", "Cache memory"],
    answer: 2,
    explanation: "A solid-state drive is a secondary storage device used for long-term data storage."
  },
  {
    question: "The smallest unit of digital information is:",
    options: ["Byte", "Bit", "Kilobyte", "Megabyte"],
    answer: 1,
    explanation: "A bit is the smallest unit of digital information and can represent either 0 or 1."
  },
  {
    question: "One byte consists of:",
    options: ["2 bits", "4 bits", "8 bits", "16 bits"],
    answer: 2,
    explanation: "A byte consists of eight bits."
  },
  {
    question: "In the commonly used binary storage convention, one kilobyte is:",
    options: ["100 bytes", "1,000 bytes", "1,024 bytes", "10,240 bytes"],
    answer: 2,
    explanation: "In the traditional binary convention, one kilobyte is commonly taken as 1,024 bytes. Strictly, 1,024 bytes is one kibibyte."
  },
  {
    question: "One megabyte is traditionally equal to:",
    options: ["1,024 bytes", "1,024 kilobytes", "100 kilobytes", "10,000 bytes"],
    answer: 1,
    explanation: "Using the traditional binary convention, one megabyte is 1,024 kilobytes."
  },
  {
    question: "The binary number system uses:",
    options: ["0 and 1", "0 to 7", "0 to 9", "0 to 15"],
    answer: 0,
    explanation: "Binary is a base-two number system that uses only the digits 0 and 1."
  },
  {
    question: "The decimal equivalent of binary 101 is:",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "Binary 101 = 1(4) + 0(2) + 1(1) = 5."
  },
  {
    question: "The decimal equivalent of binary 1100 is:",
    options: ["10", "11", "12", "14"],
    answer: 2,
    explanation: "Binary 1100 = 8 + 4 + 0 + 0 = 12."
  },
  {
    question: "The binary representation of decimal 7 is:",
    options: ["101", "110", "111", "100"],
    answer: 2,
    explanation: "Decimal 7 = 4 + 2 + 1, which is represented as 111 in binary."
  },
  {
    question: "The base of the decimal number system is:",
    options: ["2", "8", "10", "16"],
    answer: 2,
    explanation: "The decimal system is base ten and uses digits from 0 to 9."
  },
  {
    question: "The hexadecimal number system has a base of:",
    options: ["2", "8", "10", "16"],
    answer: 3,
    explanation: "Hexadecimal is a base-sixteen number system using digits 0–9 and letters A–F."
  },
  {
    question: "In hexadecimal, the letter A represents:",
    options: ["8", "9", "10", "11"],
    answer: 2,
    explanation: "Hexadecimal A represents decimal 10."
  },
  {
    question: "A computer that processes data in discrete binary form is a:",
    options: ["Analogue computer", "Digital computer", "Mechanical calculator", "Hybrid machine only"],
    answer: 1,
    explanation: "Digital computers process information using discrete values, commonly represented in binary."
  },
  {
    question: "An analogue computer processes:",
    options: ["Only binary digits", "Continuous physical quantities", "Only alphabetic characters", "Only stored files"],
    answer: 1,
    explanation: "Analogue computers represent and process continuously varying quantities such as voltage or temperature."
  },
  {
    question: "A hybrid computer combines features of:",
    options: ["Digital and analogue computers", "Printers and scanners", "Keyboards and monitors", "Software and documents"],
    answer: 0,
    explanation: "Hybrid computers combine analogue processing with digital computation."
  },
  {
    question: "A supercomputer is mainly designed for:",
    options: ["Simple typing", "Highly complex and intensive computations", "Playing music only", "Basic word processing"],
    answer: 1,
    explanation: "Supercomputers perform very demanding calculations used in scientific research, simulations and large-scale modelling."
  },
  {
    question: "A personal computer is commonly designed for:",
    options: ["Individual use", "Controlling all national power grids", "Operating only satellites", "Replacing all servers"],
    answer: 0,
    explanation: "Personal computers are designed primarily for use by an individual."
  },
  {
    question: "The first generation of computers mainly used:",
    options: ["Transistors", "Integrated circuits", "Vacuum tubes", "Microprocessors"],
    answer: 2,
    explanation: "First-generation electronic computers used vacuum tubes for their main electronic components."
  },
  {
    question: "Second-generation computers were characterised by the use of:",
    options: ["Vacuum tubes", "Transistors", "Microprocessors", "Artificial intelligence chips"],
    answer: 1,
    explanation: "Transistors replaced vacuum tubes in second-generation computers, improving size, reliability and efficiency."
  },
  {
    question: "Third-generation computers used:",
    options: ["Integrated circuits", "Vacuum tubes", "Mechanical gears", "Punch cards only"],
    answer: 0,
    explanation: "Third-generation computers introduced integrated circuits containing multiple electronic components."
  },
  {
    question: "Fourth-generation computers are associated with:",
    options: ["Vacuum tubes", "Microprocessors", "Mechanical switches", "Magnetic drums only"],
    answer: 1,
    explanation: "Fourth-generation computers use microprocessors built with large-scale integrated circuitry."
  },
  {
    question: "The operating system is responsible for:",
    options: ["Managing computer resources", "Only creating pictures", "Manufacturing hardware", "Replacing the CPU"],
    answer: 0,
    explanation: "An operating system manages memory, files, processes, devices and other computer resources."
  },
  {
    question: "Which of the following is an operating system?",
    options: ["Microsoft Word", "Linux", "Adobe Photoshop", "Google Chrome"],
    answer: 1,
    explanation: "Linux is an operating system used on computers, servers and many other devices."
  },
  {
    question: "The process of starting a computer and loading its operating system is called:",
    options: ["Formatting", "Booting", "Scanning", "Debugging"],
    answer: 1,
    explanation: "Booting is the startup process through which a computer loads the operating system."
  },
  {
    question: "A file is best described as:",
    options: ["A collection of related data stored under a name", "A computer cable", "A physical processor", "A keyboard button"],
    answer: 0,
    explanation: "A file is a named collection of information stored on a computer."
  },
  {
    question: "A folder is used to:",
    options: ["Increase processor speed", "Organise and store files", "Replace RAM", "Convert AC to DC"],
    answer: 1,
    explanation: "Folders help organise files and other folders into a structured system."
  },
  {
    question: "Which file extension is commonly associated with Microsoft Word documents?",
    options: [".xlsx", ".pptx", ".docx", ".jpg"],
    answer: 2,
    explanation: ".docx is the standard modern file extension for Microsoft Word documents."
  },
  {
    question: "Which file extension is commonly associated with Microsoft Excel workbooks?",
    options: [".docx", ".xlsx", ".mp3", ".png"],
    answer: 1,
    explanation: ".xlsx is a common file extension for Microsoft Excel workbooks."
  },
  {
    question: "Which file extension is commonly associated with PowerPoint presentations?",
    options: [".pptx", ".txt", ".exe", ".html"],
    answer: 0,
    explanation: ".pptx is the standard modern extension for PowerPoint presentations."
  },
  {
    question: "A computer virus is:",
    options: ["A useful hardware component", "Malicious code that can infect files or programs", "A type of monitor", "A computer language"],
    answer: 1,
    explanation: "A computer virus is malicious code that attaches to files or programs and can spread when they are executed."
  },
  {
    question: "Which of the following helps protect a computer against malware?",
    options: ["Antivirus software", "Increasing screen brightness", "Changing the wallpaper", "Removing the mouse"],
    answer: 0,
    explanation: "Antivirus and other security tools help detect, block and remove malicious software."
  },
  {
    question: "A firewall is primarily used to:",
    options: ["Cool the CPU", "Monitor and control network traffic", "Print documents", "Increase monitor resolution"],
    answer: 1,
    explanation: "A firewall applies security rules to incoming and outgoing network traffic."
  },
  {
    question: "A strong password should generally:",
    options: ["Contain only your first name", "Be short and easy to guess", "Use a mixture of character types and be difficult to guess", "Be shared with friends"],
    answer: 2,
    explanation: "Strong passwords are difficult to guess and should be unique. A password manager can help manage them securely."
  },
  {
    question: "Phishing is an attempt to:",
    options: ["Improve computer speed", "Trick users into revealing sensitive information", "Repair damaged hardware", "Create a spreadsheet"],
    answer: 1,
    explanation: "Phishing uses deceptive messages or websites to steal passwords, financial details or other sensitive information."
  },
  {
    question: "A computer network is:",
    options: ["A group of connected computers and devices", "A single keyboard", "A collection of printed books", "A computer virus"],
    answer: 0,
    explanation: "A computer network connects devices so they can communicate and share resources."
  },
  {
    question: "LAN stands for:",
    options: ["Large Access Network", "Local Area Network", "Long Application Node", "Linked Automatic Network"],
    answer: 1,
    explanation: "LAN means Local Area Network."
  },
  {
    question: "A LAN usually covers:",
    options: ["A small geographical area", "The entire world", "Several continents", "The whole internet"],
    answer: 0,
    explanation: "A Local Area Network usually connects devices within a home, office, school or nearby building."
  },
  {
    question: "WAN stands for:",
    options: ["Wireless Access Node", "Wide Area Network", "Web Application Network", "World Automatic Number"],
    answer: 1,
    explanation: "WAN means Wide Area Network and connects devices across large geographical areas."
  },
  {
    question: "The internet is best described as:",
    options: ["A single computer", "A global network of interconnected networks", "A word processing program", "A type of printer"],
    answer: 1,
    explanation: "The internet is a worldwide system of interconnected computer networks."
  },
  {
    question: "The World Wide Web is:",
    options: ["The same thing as computer hardware", "A system of interlinked resources accessed over the internet", "A type of CPU", "An antivirus program"],
    answer: 1,
    explanation: "The World Wide Web is a collection of linked web pages and resources accessed through the internet."
  },
  {
    question: "Which software is used to access websites?",
    options: ["Web browser", "Compiler", "Calculator", "Device driver"],
    answer: 0,
    explanation: "A web browser retrieves and displays web pages and other online resources."
  },
  {
    question: "Which of the following is a web browser?",
    options: ["Google Chrome", "Microsoft Excel", "Windows Defender", "Adobe Illustrator"],
    answer: 0,
    explanation: "Google Chrome is a web browser used to access websites."
  },
  {
    question: "URL stands for:",
    options: ["Universal Record Link", "Uniform Resource Locator", "United Resource Language", "User Reference List"],
    answer: 1,
    explanation: "URL means Uniform Resource Locator, the address used to identify a resource on the web."
  },
  {
    question: "HTTP stands for:",
    options: ["Hypertext Transfer Protocol", "High Technology Transfer Program", "Hyperlink Text Processing", "Home Tool Transfer Protocol"],
    answer: 0,
    explanation: "HTTP is the Hypertext Transfer Protocol used for communication between web clients and servers."
  },
  {
    question: "HTTPS differs from HTTP mainly because it:",
    options: ["Does not use the internet", "Uses encryption to protect communication", "Only works on mobile phones", "Cannot display images"],
    answer: 1,
    explanation: "HTTPS uses TLS encryption to help protect data exchanged between a browser and a website."
  },
  {
    question: "An IP address is used to:",
    options: ["Identify a device or network interface on an IP network", "Measure screen size", "Store keyboard shortcuts", "Print documents"],
    answer: 0,
    explanation: "An IP address identifies a network interface so data can be routed to the correct destination."
  },
  {
    question: "Email is primarily used for:",
    options: ["Sending and receiving electronic messages", "Repairing a CPU", "Increasing RAM", "Formatting a hard disk"],
    answer: 0,
    explanation: "Email enables users to exchange electronic messages and attachments over computer networks."
  },
  {
    question: "Which of the following is a valid example of an email address format?",
    options: ["student.example.com", "student@example.com", "student#example", "@student.com"],
    answer: 1,
    explanation: "A typical email address has a local part, an @ symbol and a domain name."
  },
  {
    question: "A search engine is used to:",
    options: ["Find information on the web", "Create computer hardware", "Increase battery capacity", "Replace an operating system"],
    answer: 0,
    explanation: "Search engines index online content and help users find relevant web pages."
  },
  {
    question: "Which of the following is a search engine?",
    options: ["Google", "Microsoft Word", "Windows", "VLC Media Player"],
    answer: 0,
    explanation: "Google is a search engine that helps users find information on the internet."
  },
  {
    question: "A computer algorithm is:",
    options: ["A hardware device", "A finite sequence of well-defined steps for solving a problem", "A type of monitor", "An internet cable"],
    answer: 1,
    explanation: "An algorithm is a clear, finite sequence of steps designed to solve a problem or perform a task."
  },
  {
    question: "A flowchart is used to:",
    options: ["Represent an algorithm graphically", "Increase storage space", "Repair a monitor", "Connect computers physically"],
    answer: 0,
    explanation: "A flowchart uses standard symbols and arrows to represent the steps and decisions in a process."
  },
  {
    question: "Which flowchart symbol represents a decision?",
    options: ["Rectangle", "Diamond", "Oval", "Parallelogram"],
    answer: 1,
    explanation: "A diamond is commonly used to represent a decision or branching point in a flowchart."
  },
  {
    question: "Which flowchart symbol represents a process?",
    options: ["Rectangle", "Diamond", "Oval", "Circle"],
    answer: 0,
    explanation: "A rectangle represents a processing step or instruction in a standard flowchart."
  },
  {
    question: "Which flowchart symbol commonly represents the start or end of a process?",
    options: ["Diamond", "Oval", "Rectangle", "Parallelogram"],
    answer: 1,
    explanation: "An oval or terminator symbol commonly represents the beginning or end of a flowchart."
  },
  {
    question: "Programming is the process of:",
    options: ["Writing instructions for a computer", "Cleaning a monitor", "Installing electrical sockets", "Printing documents"],
    answer: 0,
    explanation: "Programming involves creating instructions that a computer can execute to perform tasks."
  },
  {
    question: "Which of the following is a programming language?",
    options: ["Python", "Windows Explorer", "Google Chrome", "Microsoft Excel"],
    answer: 0,
    explanation: "Python is a high-level programming language used for software development, automation and data analysis."
  },
  {
    question: "A compiler is a program that:",
    options: ["Translates source code into another form, often machine code", "Displays web pages", "Prints text", "Stores files permanently"],
    answer: 0,
    explanation: "A compiler translates source code into another representation, commonly machine code or intermediate code."
  },
  {
    question: "An interpreter generally:",
    options: ["Executes program instructions through an interpretation process", "Only prints documents", "Repairs computer hardware", "Stores files on a hard disk"],
    answer: 0,
    explanation: "An interpreter executes or translates program instructions during runtime rather than requiring the same ahead-of-time compilation process as a traditional compiler."
  },
  {
    question: "A bug in a computer program is:",
    options: ["An error or defect in the program", "A storage device", "A type of keyboard", "A computer network"],
    answer: 0,
    explanation: "A bug is a defect in software that can cause incorrect results or unexpected behaviour."
  },
  {
    question: "Debugging means:",
    options: ["Finding and correcting errors in a program", "Installing a printer", "Deleting all computer files", "Increasing screen resolution"],
    answer: 0,
    explanation: "Debugging is the process of identifying, analysing and correcting software defects."
  },
  {
    question: "A variable in programming is:",
    options: ["A named storage location whose value can change", "A physical computer cable", "A fixed monitor size", "A type of printer"],
    answer: 0,
    explanation: "A variable is a named location used to store data that may change during program execution."
  },
  {
    question: "Which data type is commonly used to store whole numbers?",
    options: ["Integer", "Boolean", "Character", "String only"],
    answer: 0,
    explanation: "An integer data type represents whole numbers without fractional parts."
  },
  {
    question: "A Boolean data type commonly stores:",
    options: ["Only decimal numbers", "True or false values", "Long paragraphs only", "Images only"],
    answer: 1,
    explanation: "Boolean values represent logical states such as true and false."
  },
  {
    question: "A string in programming is:",
    options: ["A sequence of characters", "A computer cable", "A type of processor", "A mathematical operator only"],
    answer: 0,
    explanation: "A string is a sequence of characters used to represent text."
  },
  {
    question: "A loop in programming is used to:",
    options: ["Repeat a block of instructions", "Delete the operating system", "Increase monitor brightness", "Connect to a printer"],
    answer: 0,
    explanation: "Loops allow a program to repeat instructions while a condition is satisfied or for a specified number of iterations."
  },
  {
    question: "A conditional statement is used to:",
    options: ["Make decisions based on conditions", "Store electricity", "Print every file", "Increase the speed of the internet"],
    answer: 0,
    explanation: "Conditional statements allow a program to choose different actions depending on whether a condition is true or false."
  },
  {
    question: "Which of the following is a common example of a programming operator?",
    options: ["+", "Monitor", "Keyboard", "Printer"],
    answer: 0,
    explanation: "The plus sign is an arithmetic operator commonly used for addition."
  },
  {
    question: "A database is:",
    options: ["An organised collection of related data", "A computer monitor", "A programming error", "A power supply unit"],
    answer: 0,
    explanation: "A database stores related information in an organised structure so it can be accessed and managed."
  },
  {
    question: "A Database Management System (DBMS) is software used to:",
    options: ["Create, manage and retrieve data from databases", "Repair computer screens", "Increase keyboard speed", "Convert images into sound"],
    answer: 0,
    explanation: "A DBMS provides tools for defining, storing, querying and managing databases."
  },
  {
    question: "In a relational database, a table consists mainly of:",
    options: ["Rows and columns", "Pictures and videos only", "Cables and sockets", "Folders and monitors"],
    answer: 0,
    explanation: "Relational database tables organise data into rows, which represent records, and columns, which represent fields."
  },
  {
    question: "A primary key in a database is used to:",
    options: ["Uniquely identify each record in a table", "Change the screen colour", "Delete the operating system", "Connect to a printer"],
    answer: 0,
    explanation: "A primary key uniquely identifies each record in a database table."
  },
  {
    question: "Which of the following is a common example of a DBMS?",
    options: ["MySQL", "Microsoft Paint", "VLC", "Google Chrome"],
    answer: 0,
    explanation: "MySQL is a relational database management system."
  },
  {
    question: "Cloud computing refers to:",
    options: ["Using remote computing resources over a network", "Storing data only on paper", "Operating a computer without electricity", "Using only offline calculators"],
    answer: 0,
    explanation: "Cloud computing provides computing services such as storage, processing and software through networked remote systems."
  },
  {
    question: "Which of the following is an example of cloud storage?",
    options: ["Google Drive", "A printed notebook", "A keyboard", "A local mouse"],
    answer: 0,
    explanation: "Google Drive provides online file storage and synchronisation services."
  },
  {
    question: "Artificial intelligence (AI) refers to:",
    options: ["Systems designed to perform tasks associated with human intelligence", "Only the physical parts of a computer", "A type of computer cable", "A printer technology"],
    answer: 0,
    explanation: "Artificial intelligence involves computational systems designed to perform tasks such as learning, reasoning and pattern recognition."
  },
  {
    question: "Machine learning is a branch of AI that enables systems to:",
    options: ["Learn patterns from data", "Operate without any data or instructions", "Replace all hardware", "Print documents automatically"],
    answer: 0,
    explanation: "Machine learning uses data and algorithms to identify patterns and improve performance on tasks."
  },
  {
    question: "The term ICT stands for:",
    options: ["Information and Communication Technology", "International Computer Training", "Integrated Control Technique", "Information Coding Tool"],
    answer: 0,
    explanation: "ICT means Information and Communication Technology."
  },
  {
    question: "Which of the following is an example of ICT in education?",
    options: ["Online learning platforms", "Stone carving only", "Manual farming only", "Traditional chalk production"],
    answer: 0,
    explanation: "Online learning platforms use digital technologies to deliver educational content and support learning."
  },
  {
    question: "Ergonomics in computing is concerned with:",
    options: ["Designing a safe and comfortable working environment", "Increasing computer viruses", "Deleting files", "Writing programming languages"],
    answer: 0,
    explanation: "Computer ergonomics focuses on arranging equipment and work practices to reduce discomfort and injury."
  },
  {
    question: "Which practice helps reduce eye strain when using a computer?",
    options: ["Looking at the screen continuously without breaks", "Taking regular breaks and adjusting screen position", "Using maximum brightness in every environment", "Sitting extremely close to the monitor"],
    answer: 1,
    explanation: "Regular breaks, suitable screen distance and appropriate brightness can help reduce eye strain."
  },
  {
    question: "Which of the following is a good computer laboratory safety practice?",
    options: ["Eating beside exposed electrical equipment", "Keeping liquids away from computers", "Pulling cables forcefully", "Touching electrical sockets with wet hands"],
    answer: 1,
    explanation: "Liquids can damage equipment and create electrical hazards, so they should be kept away from computers."
  },
  {
    question: "A backup is:",
    options: ["An additional copy of data kept for recovery", "A computer virus", "A type of monitor", "A method of deleting files"],
    answer: 0,
    explanation: "A backup is a separate copy of important data that can be used to restore information if the original is lost or damaged."
  },
  {
    question: "Which of the following is a common reason for backing up computer files?",
    options: ["To prevent all power failures", "To recover data after accidental deletion or device failure", "To increase screen size", "To remove the need for passwords"],
    answer: 1,
    explanation: "Backups help restore important information after accidental deletion, hardware failure or other data-loss events."
  },
  {
    question: "Which shortcut is commonly used to copy selected text or files in Windows?",
    options: ["Ctrl + X", "Ctrl + C", "Ctrl + V", "Ctrl + Z"],
    answer: 1,
    explanation: "Ctrl + C copies selected content to the clipboard."
  },
  {
    question: "Which shortcut is commonly used to paste copied content?",
    options: ["Ctrl + P", "Ctrl + V", "Ctrl + A", "Ctrl + S"],
    answer: 1,
    explanation: "Ctrl + V pastes content from the clipboard."
  },
  {
    question: "Which shortcut is commonly used to save a document?",
    options: ["Ctrl + S", "Ctrl + Z", "Ctrl + N", "Ctrl + F"],
    answer: 0,
    explanation: "Ctrl + S is commonly used to save the current document or file."
  },
  {
    question: "Which shortcut is commonly used to undo the last action?",
    options: ["Ctrl + Y", "Ctrl + Z", "Ctrl + A", "Ctrl + P"],
    answer: 1,
    explanation: "Ctrl + Z commonly reverses the most recent action in many applications."
  },
  {
    question: "Which shortcut is commonly used to select all content?",
    options: ["Ctrl + C", "Ctrl + A", "Ctrl + X", "Ctrl + V"],
    answer: 1,
    explanation: "Ctrl + A selects all available content in the active document or field."
  },
  {
    question: "The term 'open-source software' generally refers to software whose:",
    options: ["Source code is made available under a licence allowing inspection and specified reuse", "Price is always zero", "Use is always illegal", "Code can never be changed"],
    answer: 0,
    explanation: "Open-source software makes its source code available under licences that permit specified forms of use, study, modification and distribution."
  },
  {
    question: "Which of the following is an example of open-source software?",
    options: ["Linux", "Microsoft Windows", "Adobe Photoshop", "Microsoft PowerPoint"],
    answer: 0,
    explanation: "Linux is widely distributed as open-source software."
  },
  {
    question: "Computer ethics deals with:",
    options: ["Responsible and acceptable use of computer technology", "Only computer speed", "The physical weight of computers", "The colour of computer screens"],
    answer: 0,
    explanation: "Computer ethics examines moral principles and responsible behaviour when using information technology."
  },
  {
    question: "Plagiarism in computing or academic work means:",
    options: ["Giving proper credit to sources", "Presenting another person's work or ideas as one's own without proper acknowledgement", "Writing original code", "Saving a document"],
    answer: 1,
    explanation: "Plagiarism occurs when someone uses another person's work or ideas without appropriate acknowledgement."
  },
  {
    question: "Copyright law generally protects:",
    options: ["Original creative works", "All facts and ideas without exception", "Only computer hardware", "Every word spoken in public"],
    answer: 0,
    explanation: "Copyright generally protects original expressions of creative work, subject to applicable legal exceptions and limitations."
  },
  {
    question: "A digital footprint refers to:",
    options: ["The physical size of a computer", "The trail of information a person leaves through online activities", "A type of computer virus", "A keyboard measurement"],
    answer: 1,
    explanation: "A digital footprint is the information trail created by a person's online activities and interactions."
  },
  {
    question: "Which of the following is an example of personal data?",
    options: ["A person's email address", "The colour of a computer monitor", "A generic computer algorithm", "The name of a programming language"],
    answer: 0,
    explanation: "An email address can identify or relate to an individual and may therefore be personal data."
  },
  {
    question: "Two-factor authentication improves account security by:",
    options: ["Using two different verification factors", "Removing passwords entirely in every case", "Sharing login details", "Making accounts public"],
    answer: 0,
    explanation: "Two-factor authentication requires two distinct forms of verification, making unauthorised access more difficult."
  },
  {
    question: "Which of the following is the best response to a suspicious email requesting your password?",
    options: ["Reply with your password", "Click every link in the message", "Do not disclose your password and verify the request through an official channel", "Forward it to all your contacts"],
    answer: 2,
    explanation: "Never share passwords through suspicious messages. Verify requests through the organisation's official website or contact channel."
  }
];

export default cos101Questions;