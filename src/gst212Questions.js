
const gst212Questions = [
  {
    question: "What is the literal meaning of the word philosophy?",
    options: ["Love of wisdom", "Study of nature", "Love of power", "Search for wealth"],
    answer: 0,
    explanation: "Philosophy comes from the Greek words 'philo' (love) and 'sophia' (wisdom)."
  },
  {
    question: "Which two Greek words form the word philosophy?",
    options: ["Logos and ethos", "Philo and sophia", "Psyche and logos", "Mythos and pathos"],
    answer: 1,
    explanation: "Philosophy is derived from philo, meaning love, and sophia, meaning wisdom."
  },
  {
    question: "Who is traditionally regarded as the father of Western philosophy?",
    options: ["Plato", "Aristotle", "Socrates", "Pythagoras"],
    answer: 2,
    explanation: "Socrates is widely regarded as a foundational figure in Western philosophy."
  },
  {
    question: "Which philosopher was the teacher of Plato?",
    options: ["Aristotle", "Socrates", "Thales", "Heraclitus"],
    answer: 1,
    explanation: "Socrates taught Plato, who later became the teacher of Aristotle."
  },
  {
    question: "Who was the teacher of Alexander the Great?",
    options: ["Socrates", "Plato", "Aristotle", "Epicurus"],
    answer: 2,
    explanation: "Aristotle served as a tutor to Alexander the Great."
  },
  {
    question: "Which branch of philosophy studies the nature of reality and existence?",
    options: ["Ethics", "Metaphysics", "Logic", "Aesthetics"],
    answer: 1,
    explanation: "Metaphysics investigates reality, existence, being and the fundamental nature of things."
  },
  {
    question: "Which branch of philosophy studies knowledge?",
    options: ["Epistemology", "Aesthetics", "Ethics", "Political philosophy"],
    answer: 0,
    explanation: "Epistemology examines the nature, sources, limits and validity of human knowledge."
  },
  {
    question: "Which branch of philosophy deals with correct reasoning?",
    options: ["Metaphysics", "Logic", "Ethics", "Aesthetics"],
    answer: 1,
    explanation: "Logic studies the principles and methods of valid reasoning."
  },
  {
    question: "Which branch of philosophy studies moral values and conduct?",
    options: ["Ethics", "Epistemology", "Ontology", "Logic"],
    answer: 0,
    explanation: "Ethics examines right and wrong, good and bad, and how people ought to behave."
  },
  {
    question: "Aesthetics is mainly concerned with the study of:",
    options: ["Political institutions", "Beauty and artistic appreciation", "Scientific experiments", "Human anatomy"],
    answer: 1,
    explanation: "Aesthetics explores beauty, art, taste and aesthetic experience."
  },
  {
    question: "What is ontology?",
    options: ["The study of language", "The study of being and existence", "The study of government", "The study of numbers"],
    answer: 1,
    explanation: "Ontology is a branch of metaphysics concerned with being and what exists."
  },
  {
    question: "Which of the following best describes philosophy?",
    options: ["Unquestioning acceptance of beliefs", "Critical and systematic inquiry", "Memorisation of historical dates", "A collection of myths"],
    answer: 1,
    explanation: "Philosophy involves critical questioning, reflection, argument and systematic inquiry."
  },
  {
    question: "What is the Socratic method?",
    options: ["Learning through punishment", "Questioning and dialogue", "Memorising religious texts", "Learning only through experiments"],
    answer: 1,
    explanation: "The Socratic method uses questions and dialogue to examine ideas and expose weaknesses in reasoning."
  },
  {
    question: "The statement 'The unexamined life is not worth living' is associated with:",
    options: ["Aristotle", "Socrates", "Descartes", "Karl Marx"],
    answer: 1,
    explanation: "Socrates emphasised self-examination and reflection as essential to a meaningful life."
  },
  {
    question: "Which philosopher wrote The Republic?",
    options: ["Plato", "Aristotle", "Socrates", "John Locke"],
    answer: 0,
    explanation: "The Republic is a major philosophical work by Plato, discussing justice and the ideal state."
  },
  {
    question: "Who developed the theory of Forms?",
    options: ["David Hume", "Plato", "John Locke", "Thomas Hobbes"],
    answer: 1,
    explanation: "Plato argued that the physical world reflects a higher reality of unchanging Forms or Ideas."
  },
  {
    question: "Aristotle is particularly associated with the development of:",
    options: ["Formal logic", "Existentialism", "Marxism", "Pragmatism"],
    answer: 0,
    explanation: "Aristotle made foundational contributions to formal logic, especially syllogistic reasoning."
  },
  {
    question: "Which philosopher is associated with the statement 'I think, therefore I am'?",
    options: ["Immanuel Kant", "René Descartes", "John Stuart Mill", "Jean-Paul Sartre"],
    answer: 1,
    explanation: "Descartes used the statement 'Cogito, ergo sum' as a starting point for establishing certainty."
  },
  {
    question: "What is rationalism?",
    options: ["The view that reason is a major source of knowledge", "The belief that emotions are the only source of knowledge", "The rejection of all reasoning", "The belief that knowledge is impossible"],
    answer: 0,
    explanation: "Rationalism emphasises reason and intellectual reflection as important sources of knowledge."
  },
  {
    question: "What is empiricism?",
    options: ["Knowledge comes only from dreams", "Knowledge is based mainly on sensory experience", "Knowledge is based only on tradition", "Knowledge is always inherited"],
    answer: 1,
    explanation: "Empiricism holds that experience, particularly sensory experience, is central to acquiring knowledge."
  },
  {
    question: "Which philosopher is strongly associated with empiricism?",
    options: ["John Locke", "Plato", "René Descartes", "Pythagoras"],
    answer: 0,
    explanation: "John Locke argued that the mind begins as a blank slate and gains ideas through experience."
  },
  {
    question: "The concept of the mind as a 'tabula rasa' is associated with:",
    options: ["Aristotle", "John Locke", "Socrates", "Friedrich Nietzsche"],
    answer: 1,
    explanation: "Tabula rasa means blank slate and is associated with Locke's account of the human mind."
  },
  {
    question: "What does epistemology investigate?",
    options: ["The nature of knowledge and justification", "The structure of the human body", "The history of wars", "The design of buildings"],
    answer: 0,
    explanation: "Epistemology asks what knowledge is, how it is acquired and how beliefs can be justified."
  },
  {
    question: "Which of the following is commonly regarded as a source of knowledge?",
    options: ["Sense experience", "Reason", "Intuition", "All of the above"],
    answer: 3,
    explanation: "Philosophical discussions of knowledge include experience, reason and intuition among possible sources."
  },
  {
    question: "What is scepticism in philosophy?",
    options: ["The unquestioning acceptance of every claim", "The questioning of claims to knowledge", "The rejection of education", "The belief that all opinions are equally correct"],
    answer: 1,
    explanation: "Scepticism involves questioning whether claims to knowledge are justified or certain."
  },
  {
    question: "What is a philosophical argument?",
    options: ["A disagreement without reasons", "A set of statements intended to support a conclusion", "A personal insult", "A story without a message"],
    answer: 1,
    explanation: "An argument consists of premises offered as reasons for accepting a conclusion."
  },
  {
    question: "In an argument, what is a premise?",
    options: ["The final result only", "A statement that provides support for a conclusion", "An unrelated question", "A contradiction"],
    answer: 1,
    explanation: "Premises are statements that serve as reasons or evidence for a conclusion."
  },
  {
    question: "What is the conclusion of an argument?",
    options: ["The statement being supported by the premises", "The first word in a sentence", "An unrelated assumption", "A question asked by the speaker"],
    answer: 0,
    explanation: "The conclusion is the claim that an argument attempts to establish."
  },
  {
    question: "Which of the following is an example of deductive reasoning?",
    options: ["Most birds fly; therefore, this bird may fly", "All humans are mortal; Musa is human; therefore, Musa is mortal", "The sun rose yesterday; therefore, it may rise tomorrow", "Several students passed; therefore, everyone will pass"],
    answer: 1,
    explanation: "Deductive reasoning aims to establish a conclusion that follows necessarily from its premises."
  },
  {
    question: "Inductive reasoning moves from:",
    options: ["General principles to specific conclusions", "Specific observations to general conclusions", "Conclusions to unrelated questions", "Definitions to contradictions"],
    answer: 1,
    explanation: "Inductive reasoning uses particular observations to support broader generalisations."
  },
  {
    question: "A deductive argument is valid when:",
    options: ["Its conclusion is popular", "Its premises are emotionally appealing", "It is impossible for the premises to be true and the conclusion false", "Its conclusion is always interesting"],
    answer: 2,
    explanation: "Validity concerns the logical relationship between premises and conclusion."
  },
  {
    question: "A sound argument is:",
    options: ["Valid and has true premises", "Invalid but persuasive", "Based on emotions alone", "An argument with a long conclusion"],
    answer: 0,
    explanation: "A sound deductive argument is valid and all its premises are true."
  },
  {
    question: "Which of the following is a logical connective?",
    options: ["And", "Beautiful", "Quickly", "Because of colour"],
    answer: 0,
    explanation: "The word 'and' is a logical connective used to join propositions."
  },
  {
    question: "The logical symbol for conjunction is:",
    options: ["∨", "∧", "¬", "→"],
    answer: 1,
    explanation: "The symbol ∧ represents conjunction, which means 'and'."
  },
  {
    question: "The logical symbol ∨ represents:",
    options: ["Negation", "Conjunction", "Disjunction", "Implication"],
    answer: 2,
    explanation: "The symbol ∨ represents disjunction, commonly expressed as 'or'."
  },
  {
    question: "The symbol ¬ in propositional logic represents:",
    options: ["Negation", "Conjunction", "Equality", "Disjunction"],
    answer: 0,
    explanation: "Negation denies or reverses the truth value of a proposition."
  },
  {
    question: "Which symbol commonly represents logical implication?",
    options: ["∧", "→", "¬", "∨"],
    answer: 1,
    explanation: "The symbol → represents implication, read as 'if...then'."
  },
  {
    question: "A proposition is:",
    options: ["A command", "A question", "A declarative statement that can be true or false", "An expression of emotion only"],
    answer: 2,
    explanation: "A proposition is a statement that has a truth value, either true or false."
  },
  {
    question: "Which of the following is a proposition?",
    options: ["Close the door!", "What is your name?", "Lagos is in Nigeria", "Please sit down"],
    answer: 2,
    explanation: "Lagos is in Nigeria is a declarative statement that can be evaluated as true or false."
  },
  {
    question: "A tautology is a statement that is:",
    options: ["Always false", "Always true", "Sometimes meaningless", "Neither true nor false"],
    answer: 1,
    explanation: "A tautology is true under every possible assignment of truth values."
  },
  {
    question: "A contradiction in propositional logic is:",
    options: ["Always true", "Always false", "Always uncertain", "True only in mathematics"],
    answer: 1,
    explanation: "A contradiction is false under every possible assignment of truth values."
  },
  {
    question: "A contingent proposition is one that:",
    options: ["Is always true", "Is always false", "May be true or false depending on circumstances", "Has no meaning"],
    answer: 2,
    explanation: "A contingent proposition is true under some conditions and false under others."
  },
  {
    question: "What is a syllogism?",
    options: ["A form of deductive argument with premises and a conclusion", "A type of emotional appeal", "A scientific instrument", "A method of memorising words"],
    answer: 0,
    explanation: "A syllogism is a deductive argument traditionally consisting of two premises and a conclusion."
  },
  {
    question: "A categorical syllogism traditionally contains:",
    options: ["One premise only", "Two premises and a conclusion", "Four conclusions", "No propositions"],
    answer: 1,
    explanation: "A standard categorical syllogism consists of a major premise, a minor premise and a conclusion."
  },
  {
    question: "Which of the following is a valid syllogistic form?",
    options: ["All humans are mortal; Socrates is human; therefore Socrates is mortal", "All dogs are animals; all cats are animals; therefore all cats are dogs", "Some birds fly; all fish swim; therefore all birds are fish", "All students read; some teachers read; therefore all teachers are students"],
    answer: 0,
    explanation: "The conclusion follows necessarily from the two premises."
  },
  {
    question: "What is a logical fallacy?",
    options: ["A correct mathematical calculation", "An error in reasoning", "A scientific discovery", "A philosophical definition"],
    answer: 1,
    explanation: "A fallacy is a mistake in reasoning that weakens an argument."
  },
  {
    question: "An ad hominem fallacy occurs when someone:",
    options: ["Attacks the person instead of addressing the argument", "Provides relevant evidence", "Defines a term correctly", "Uses a valid deduction"],
    answer: 0,
    explanation: "An ad hominem argument attacks the character or circumstances of the person making a claim."
  },
  {
    question: "A straw man fallacy involves:",
    options: ["Presenting strong evidence", "Misrepresenting an opponent's argument to make it easier to attack", "Asking a useful question", "Drawing a valid conclusion"],
    answer: 1,
    explanation: "A straw man replaces an opponent's actual position with a distorted or weaker version."
  },
  {
    question: "The appeal to popularity fallacy is also called:",
    options: ["Ad populum", "Ad hominem", "Post hoc", "False dilemma"],
    answer: 0,
    explanation: "Ad populum treats a belief as true merely because many people accept it."
  },
  {
    question: "A false dilemma occurs when:",
    options: ["Only two options are presented when more possibilities exist", "A speaker gives three examples", "A conclusion follows logically", "An argument uses reliable evidence"],
    answer: 0,
    explanation: "A false dilemma wrongly presents a limited set of choices as the only possible alternatives."
  },
  {
    question: "The fallacy of hasty generalisation occurs when:",
    options: ["A conclusion is drawn from insufficient examples", "A conclusion follows from a valid syllogism", "A definition is explained", "A speaker gives adequate evidence"],
    answer: 0,
    explanation: "A hasty generalisation makes a broad claim based on too little or unrepresentative evidence."
  },
  {
    question: "What is the meaning of existence?",
    options: ["The condition of being or having reality", "The ability to memorise", "The absence of all change", "The possession of wealth"],
    answer: 0,
    explanation: "Existence refers to the state or fact of being real or having being."
  },
  {
    question: "Existentialism primarily focuses on:",
    options: ["Human existence, freedom and responsibility", "The classification of plants", "The movement of planets only", "The study of chemical reactions"],
    answer: 0,
    explanation: "Existentialism explores human existence, freedom, choice, responsibility and meaning."
  },
  {
    question: "Which philosopher is strongly associated with existentialism?",
    options: ["Jean-Paul Sartre", "Isaac Newton", "Charles Darwin", "Gregor Mendel"],
    answer: 0,
    explanation: "Jean-Paul Sartre was a leading twentieth-century existentialist philosopher."
  },
  {
    question: "The statement 'existence precedes essence' is associated with:",
    options: ["Plato", "Jean-Paul Sartre", "Aristotle", "John Locke"],
    answer: 1,
    explanation: "Sartre argued that human beings first exist and then define themselves through their choices and actions."
  },
  {
    question: "According to existentialism, human beings are fundamentally:",
    options: ["Without any ability to choose", "Free to make choices and responsible for them", "Controlled entirely by wealth", "Unable to create meaning"],
    answer: 1,
    explanation: "Existentialist thought emphasises human freedom and responsibility for choices."
  },
  {
    question: "Who wrote the philosophical work Being and Nothingness?",
    options: ["Jean-Paul Sartre", "Plato", "Thomas Aquinas", "John Stuart Mill"],
    answer: 0,
    explanation: "Being and Nothingness is a major philosophical work by Jean-Paul Sartre."
  },
  {
    question: "Which philosopher is associated with the idea of the absurd?",
    options: ["Albert Camus", "John Locke", "Francis Bacon", "Thomas Hobbes"],
    answer: 0,
    explanation: "Albert Camus explored the absurd conflict between humanity's search for meaning and an apparently indifferent universe."
  },
  {
    question: "What does the term 'absurd' mean in Camus's philosophy?",
    options: ["The conflict between the human search for meaning and the world's silence", "A mathematical error", "The rejection of all human relationships", "The belief that science is useless"],
    answer: 0,
    explanation: "Camus used the absurd to describe the tension between humanity's desire for meaning and the lack of a clear ultimate answer from the universe."
  },
  {
    question: "Which philosopher is associated with the phrase 'God is dead'?",
    options: ["Friedrich Nietzsche", "Socrates", "Aristotle", "John Locke"],
    answer: 0,
    explanation: "Nietzsche used the phrase to discuss the decline of traditional religious and moral foundations in modern society."
  },
  {
    question: "What is humanism?",
    options: ["A philosophy emphasising human value, dignity and potential", "A belief that humans have no value", "A study of machines only", "The rejection of education"],
    answer: 0,
    explanation: "Humanism places emphasis on human dignity, reason, freedom and potential."
  },
  {
    question: "What is free will?",
    options: ["The ability to make choices without complete determination by external forces", "The inability to make decisions", "The power to control other people", "The absence of responsibility"],
    answer: 0,
    explanation: "Free will refers to the capacity to make choices and decisions."
  },
  {
    question: "Determinism is the view that:",
    options: ["Events are caused by prior conditions and factors", "Nothing has a cause", "Every action is accidental", "Human beings never make decisions"],
    answer: 0,
    explanation: "Determinism holds that events, including human actions, arise from prior causes or conditions."
  },
  {
    question: "What is moral responsibility?",
    options: ["Being accountable for one's actions", "Avoiding every decision", "Having authority over others", "Possessing material wealth"],
    answer: 0,
    explanation: "Moral responsibility concerns whether a person can be held accountable for their actions and choices."
  },
  {
    question: "Ethics is concerned with questions about:",
    options: ["Right and wrong conduct", "The distance between planets", "The chemical composition of water", "The structure of computers"],
    answer: 0,
    explanation: "Ethics studies moral principles and the standards used to evaluate human conduct."
  },
  {
    question: "Which ethical theory judges actions mainly by their consequences?",
    options: ["Consequentialism", "Deontology", "Virtue ethics", "Natural law"],
    answer: 0,
    explanation: "Consequentialist theories evaluate actions according to the outcomes they produce."
  },
  {
    question: "Utilitarianism is commonly associated with:",
    options: ["Jeremy Bentham and John Stuart Mill", "Plato and Socrates", "Descartes and Spinoza", "Nietzsche and Sartre"],
    answer: 0,
    explanation: "Bentham and Mill were influential thinkers in the development of utilitarian ethics."
  },
  {
    question: "The principle of utility aims at:",
    options: ["The greatest happiness for the greatest number", "The greatest wealth for one person", "The rejection of all laws", "The promotion of suffering"],
    answer: 0,
    explanation: "Classical utilitarianism seeks to maximise overall happiness or well-being."
  },
  {
    question: "Deontological ethics places emphasis on:",
    options: ["Duties and moral rules", "Pleasure alone", "Financial success", "Public popularity"],
    answer: 0,
    explanation: "Deontological theories judge actions by duties, obligations or principles rather than consequences alone."
  },
  {
    question: "Which philosopher is strongly associated with deontological ethics?",
    options: ["Immanuel Kant", "Jeremy Bentham", "John Stuart Mill", "Albert Camus"],
    answer: 0,
    explanation: "Kant developed an influential duty-based moral philosophy."
  },
  {
    question: "Virtue ethics focuses mainly on:",
    options: ["The character and virtues of a person", "The amount of money a person earns", "The popularity of an action", "The punishment given by a government"],
    answer: 0,
    explanation: "Virtue ethics emphasises good character traits such as courage, honesty and justice."
  },
  {
    question: "Which ancient philosopher is especially associated with virtue ethics?",
    options: ["Aristotle", "Thomas Hobbes", "Karl Marx", "David Hume"],
    answer: 0,
    explanation: "Aristotle developed a major account of virtue and human flourishing in the Nicomachean Ethics."
  },
  {
    question: "What is the meaning of justice?",
    options: ["Fairness in the treatment of people", "The exercise of power without limits", "The rejection of equal rights", "The favouring of friends in every situation"],
    answer: 0,
    explanation: "Justice concerns fairness, rights, duties and the proper distribution of benefits and burdens."
  },
  {
    question: "What is political philosophy?",
    options: ["The study of government, authority, rights and justice", "The study of chemical substances", "The study of human digestion", "The study of musical instruments"],
    answer: 0,
    explanation: "Political philosophy examines the nature and justification of political institutions, power and social arrangements."
  },
  {
    question: "Who wrote Leviathan?",
    options: ["Thomas Hobbes", "John Locke", "Jean-Jacques Rousseau", "Karl Marx"],
    answer: 0,
    explanation: "Thomas Hobbes wrote Leviathan, a major work on political authority and social order."
  },
  {
    question: "The social contract theory explains:",
    options: ["The basis of political authority through an agreement among people", "The origin of language in animals", "The development of mathematical symbols", "The chemical basis of life"],
    answer: 0,
    explanation: "Social contract theories explain political authority through an actual or hypothetical agreement among individuals."
  },
  {
    question: "Which philosopher is associated with the idea of the general will?",
    options: ["Jean-Jacques Rousseau", "Thomas Hobbes", "René Descartes", "David Hume"],
    answer: 0,
    explanation: "Rousseau developed the concept of the general will in his political philosophy."
  },
  {
    question: "John Locke is particularly associated with the defence of:",
    options: ["Natural rights", "Absolute monarchy", "The rejection of liberty", "The abolition of private thought"],
    answer: 0,
    explanation: "Locke defended natural rights, including life, liberty and property."
  },
  {
    question: "What is the meaning of human dignity?",
    options: ["The inherent worth of every human being", "The wealth owned by an individual", "The political position of a person", "The physical strength of a person"],
    answer: 0,
    explanation: "Human dignity refers to the intrinsic worth and value of every person."
  },
  {
    question: "What is culture?",
    options: ["The shared beliefs, values, customs and practices of a group", "The biological structure of humans", "A person's height and weight", "The weather conditions of a place"],
    answer: 0,
    explanation: "Culture includes the learned beliefs, values, customs, language and practices shared by a community."
  },
  {
    question: "What is a worldview?",
    options: ["A general framework through which people understand reality and life", "A map of the physical world only", "A list of political offices", "A scientific measuring instrument"],
    answer: 0,
    explanation: "A worldview is a set of assumptions and beliefs through which a person or group interprets the world."
  },
  {
    question: "African philosophy primarily involves:",
    options: ["Critical reflection on African thought, experience and reality", "The rejection of all reasoning", "The study of European history alone", "The memorisation of foreign languages"],
    answer: 0,
    explanation: "African philosophy critically examines ideas, traditions, experiences and problems relating to African peoples and societies."
  },
  {
    question: "Which of the following is a major theme in African philosophy?",
    options: ["Personhood and community", "Only space exploration", "Only industrial chemistry", "Only computer programming"],
    answer: 0,
    explanation: "African philosophical discussions often examine personhood, community, identity, morality and social relationships."
  },
  {
    question: "The concept of Ubuntu is commonly associated with:",
    options: ["Humanity and interconnectedness", "Individual wealth alone", "Military power", "Scientific measurement"],
    answer: 0,
    explanation: "Ubuntu expresses the idea that human identity and well-being are deeply connected to other people."
  },
  {
    question: "Who is a well-known Nigerian philosopher associated with African philosophy?",
    options: ["Kwasi Wiredu", "Isaac Newton", "Charles Darwin", "Albert Einstein"],
    answer: 0,
    explanation: "Kwasi Wiredu was a Ghanaian philosopher who made major contributions to African philosophy and conceptual decolonisation."
  },
  {
    question: "What is ethnophilosophy?",
    options: ["The study of collective philosophical ideas embedded in a people's culture", "The study of chemical reactions", "The rejection of cultural traditions", "The study of mathematical equations"],
    answer: 0,
    explanation: "Ethnophilosophy examines philosophical ideas expressed in the shared beliefs, customs and traditions of a people."
  },
  {
    question: "What is critical thinking?",
    options: ["Careful evaluation of claims, evidence and reasoning", "Accepting every statement without question", "Making decisions based only on rumours", "Avoiding difficult questions"],
    answer: 0,
    explanation: "Critical thinking involves analysing information, assessing evidence and evaluating arguments before reaching conclusions."
  },
  {
    question: "Which of the following is an important feature of critical thinking?",
    options: ["Open-mindedness", "Blind acceptance", "Prejudice", "Careless judgement"],
    answer: 0,
    explanation: "Open-mindedness allows a thinker to consider different viewpoints and evaluate evidence fairly."
  },
  {
    question: "Why is philosophy important in education?",
    options: ["It develops reasoning, questioning and problem-solving skills", "It prevents students from asking questions", "It replaces every practical subject", "It discourages independent thought"],
    answer: 0,
    explanation: "Philosophy encourages critical thinking, intellectual independence and the ability to examine complex issues."
  },
  {
    question: "What is the main purpose of philosophical questioning?",
    options: ["To examine assumptions and seek clearer understanding", "To confuse people deliberately", "To avoid evidence", "To end every discussion without a conclusion"],
    answer: 0,
    explanation: "Philosophical questioning helps uncover assumptions, clarify concepts and improve understanding."
  },
  {
    question: "Which of the following best describes wisdom?",
    options: ["The thoughtful application of knowledge and good judgement", "The possession of information without understanding", "The ability to speak loudly", "The accumulation of material goods"],
    answer: 0,
    explanation: "Wisdom involves understanding and applying knowledge with sound judgement."
  },
  {
    question: "What is the relationship between philosophy and science?",
    options: ["Both use reasoning and inquiry, although their methods and aims can differ", "They have no relationship at all", "Science rejects every form of reasoning", "Philosophy depends only on laboratory experiments"],
    answer: 0,
    explanation: "Both involve systematic inquiry and reasoning, while science generally relies more directly on empirical investigation."
  },
  {
    question: "Which of the following is a philosophical question?",
    options: ["What is the meaning of a good life?", "What is the boiling point of pure water at standard pressure?", "How many students are in this classroom?", "What is the weight of this book?"],
    answer: 0,
    explanation: "Questions about the meaning and value of life are central philosophical questions."
  },
  {
    question: "What does self-identity refer to?",
    options: ["A person's understanding of who they are", "The total wealth of a community", "The location of a country", "The number of languages in the world"],
    answer: 0,
    explanation: "Self-identity concerns the characteristics, beliefs, experiences and values through which a person understands themselves."
  },
  {
    question: "What is the meaning of human flourishing?",
    options: ["Living a fulfilled life and developing one's abilities", "Accumulating money without purpose", "Avoiding all social relationships", "Having power over everyone"],
    answer: 0,
    explanation: "Human flourishing refers to living well and developing one's capabilities, relationships and character."
  },
  {
    question: "Which concept refers to the ability to distinguish right from wrong?",
    options: ["Moral judgement", "Physical strength", "Political authority", "Aesthetic taste"],
    answer: 0,
    explanation: "Moral judgement is the evaluation of actions and choices in terms of right and wrong."
  },
  {
    question: "Why should arguments be supported with evidence?",
    options: ["To make conclusions more reasonable and credible", "To make discussions longer", "To prevent people from asking questions", "To replace logical reasoning with emotion"],
    answer: 0,
    explanation: "Evidence provides support for claims and helps people assess whether an argument is justified."
  },
  {
    question: "Which of the following is an example of an ethical dilemma?",
    options: ["Choosing between two conflicting moral duties", "Choosing a colour for a notebook", "Calculating the area of a rectangle", "Naming a new computer"],
    answer: 0,
    explanation: "An ethical dilemma arises when moral obligations or values conflict and a difficult choice must be made."
  },
  {
    question: "What is intellectual humility?",
    options: ["Recognising the limits of one's knowledge", "Believing that one is always correct", "Refusing to learn from others", "Rejecting every form of criticism"],
    answer: 0,
    explanation: "Intellectual humility involves acknowledging that one's beliefs may be incomplete or mistaken."
  },
  {
    question: "Which of the following best describes a meaningful life from a philosophical perspective?",
    options: ["A life examined through values, purpose and responsible choices", "A life measured only by possessions", "A life without any decisions", "A life in which no questions are asked"],
    answer: 0,
    explanation: "Philosophical accounts of meaning often consider purpose, values, relationships, responsibility and human fulfilment."
  }
];

export default gst212Questions;
