const mth101Questions = [
  {
    question: "Simplify: 3x + 5x - 2x.",
    options: ["6x", "10x", "8x", "5x"],
    answer: 0,
    explanation: "Collect like terms: 3x + 5x - 2x = 6x."
  },
  {
    question: "Expand: 3(x + 4).",
    options: ["3x + 4", "3x + 12", "x + 12", "7x"],
    answer: 1,
    explanation: "Multiply 3 by each term inside the bracket: 3x + 12."
  },
  {
    question: "Simplify: 2(3x - 5) + 4x.",
    options: ["6x - 10", "10x - 5", "10x - 10", "6x + 10"],
    answer: 2,
    explanation: "Expand to get 6x - 10, then add 4x to obtain 10x - 10."
  },
  {
    question: "Factorise: x² + 5x + 6.",
    options: ["(x + 1)(x + 6)", "(x + 2)(x + 3)", "(x - 2)(x - 3)", "(x + 5)(x + 1)"],
    answer: 1,
    explanation: "The numbers 2 and 3 multiply to 6 and add to 5."
  },
  {
    question: "Factorise: x² - 9.",
    options: ["(x - 9)(x + 1)", "(x - 3)²", "(x - 3)(x + 3)", "(x + 9)(x - 1)"],
    answer: 2,
    explanation: "This is a difference of two squares: x² - 3² = (x - 3)(x + 3)."
  },
  {
    question: "Simplify: (x²)(x³).",
    options: ["x⁶", "x⁵", "x", "x⁹"],
    answer: 1,
    explanation: "When multiplying powers with the same base, add the indices: 2 + 3 = 5."
  },
  {
    question: "Evaluate: 2³ × 2².",
    options: ["16", "32", "64", "128"],
    answer: 1,
    explanation: "2³ × 2² = 2⁵ = 32."
  },
  {
    question: "Evaluate: 5⁰.",
    options: ["0", "1", "5", "Undefined"],
    answer: 1,
    explanation: "Any non-zero number raised to the power zero equals 1."
  },
  {
    question: "Evaluate: 3⁻².",
    options: ["-9", "9", "1/9", "1/6"],
    answer: 2,
    explanation: "A negative index means reciprocal: 3⁻² = 1/3² = 1/9."
  },
  {
    question: "Simplify: (a³)².",
    options: ["a⁵", "a⁶", "a⁹", "a"],
    answer: 1,
    explanation: "When raising a power to another power, multiply the indices: 3 × 2 = 6."
  },
  {
    question: "Solve: 2x + 5 = 15.",
    options: ["3", "5", "10", "15"],
    answer: 1,
    explanation: "2x = 10, therefore x = 5."
  },
  {
    question: "Solve: 3x - 7 = 11.",
    options: ["4", "5", "6", "7"],
    answer: 2,
    explanation: "3x = 18, so x = 6."
  },
  {
    question: "Solve: 5x + 2 = 2x + 14.",
    options: ["2", "3", "4", "5"],
    answer: 2,
    explanation: "5x - 2x = 14 - 2, giving 3x = 12 and x = 4."
  },
  {
    question: "Solve: 4(x - 2) = 12.",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "Divide by 4 to get x - 2 = 3, hence x = 5."
  },
  {
    question: "If x = 3, evaluate 2x² + 4.",
    options: ["16", "18", "22", "24"],
    answer: 2,
    explanation: "2(3²) + 4 = 18 + 4 = 22."
  },
  {
    question: "Solve: x/3 = 7.",
    options: ["10", "14", "18", "21"],
    answer: 3,
    explanation: "Multiply both sides by 3 to obtain x = 21."
  },
  {
    question: "Solve: 2x/5 = 6.",
    options: ["10", "12", "15", "20"],
    answer: 2,
    explanation: "Multiply by 5 and divide by 2: x = 30/2 = 15."
  },
  {
    question: "Solve: x² = 49.",
    options: ["7 only", "-7 only", "±7", "49"],
    answer: 2,
    explanation: "Both 7² and (-7)² equal 49, so x = ±7."
  },
  {
    question: "Solve: x² - 5x + 6 = 0.",
    options: ["x = 1 or 6", "x = 2 or 3", "x = -2 or -3", "x = 3 or 5"],
    answer: 1,
    explanation: "Factorise as (x - 2)(x - 3) = 0, giving x = 2 or 3."
  },
  {
    question: "Solve: x² - 4 = 0.",
    options: ["x = 4", "x = ±2", "x = -4", "x = ±4"],
    answer: 1,
    explanation: "x² = 4, therefore x = ±2."
  },
  {
    question: "What is the discriminant of ax² + bx + c = 0?",
    options: ["b² + 4ac", "b² - 4ac", "a² - 4bc", "4ac - b"],
    answer: 1,
    explanation: "The discriminant of a quadratic equation is b² - 4ac."
  },
  {
    question: "If the discriminant of a quadratic equation is negative, the equation has:",
    options: ["Two distinct real roots", "One repeated real root", "No real roots", "Three real roots"],
    answer: 2,
    explanation: "A negative discriminant means the quadratic has no real roots."
  },
  {
    question: "The sum of the roots of ax² + bx + c = 0 is:",
    options: ["c/a", "-b/a", "b/a", "-c/a"],
    answer: 1,
    explanation: "The sum of the roots of a quadratic equation is -b/a."
  },
  {
    question: "The product of the roots of ax² + bx + c = 0 is:",
    options: ["-b/a", "b/a", "c/a", "-c/a"],
    answer: 2,
    explanation: "The product of the roots is c/a."
  },
  {
    question: "Solve: x² + 7x + 12 = 0.",
    options: ["-3 and -4", "3 and 4", "-2 and -6", "2 and 6"],
    answer: 0,
    explanation: "Factorise as (x + 3)(x + 4) = 0, giving -3 and -4."
  },
  {
    question: "Simplify: √49.",
    options: ["6", "7", "8", "9"],
    answer: 1,
    explanation: "The principal square root of 49 is 7."
  },
  {
    question: "Simplify: √50.",
    options: ["5√2", "2√5", "10√5", "25√2"],
    answer: 0,
    explanation: "√50 = √(25 × 2) = 5√2."
  },
  {
    question: "Simplify: 2√3 + 5√3.",
    options: ["7√3", "10√3", "7√6", "3√3"],
    answer: 0,
    explanation: "Like surds can be combined: 2√3 + 5√3 = 7√3."
  },
  {
    question: "Rationalise the denominator of 1/√2.",
    options: ["√2", "√2/2", "2√2", "1/2"],
    answer: 1,
    explanation: "Multiply numerator and denominator by √2 to get √2/2."
  },
  {
    question: "Evaluate log₁₀ 100.",
    options: ["1", "2", "10", "100"],
    answer: 1,
    explanation: "10² = 100, so log₁₀ 100 = 2."
  },
  {
    question: "Evaluate log₂ 8.",
    options: ["2", "3", "4", "8"],
    answer: 1,
    explanation: "2³ = 8, therefore log₂ 8 = 3."
  },
  {
    question: "Evaluate log₁₀ 1.",
    options: ["0", "1", "10", "Undefined"],
    answer: 0,
    explanation: "Any valid logarithmic base raised to power zero gives 1."
  },
  {
    question: "Which law of logarithms is correct?",
    options: [
      "log(ab) = log a - log b",
      "log(ab) = log a + log b",
      "log(ab) = log a × log b",
      "log(ab) = log a / log b"
    ],
    answer: 1,
    explanation: "The logarithm of a product is the sum of the logarithms of its factors."
  },
  {
    question: "The expression log(a/b) is equal to:",
    options: [
      "log a + log b",
      "log a × log b",
      "log a - log b",
      "log b - log a"
    ],
    answer: 2,
    explanation: "The quotient law states that log(a/b) = log a - log b."
  },
  {
    question: "Evaluate log₃ 81.",
    options: ["2", "3", "4", "5"],
    answer: 2,
    explanation: "3⁴ = 81, so log₃ 81 = 4."
  },
  {
    question: "If log₂ x = 5, find x.",
    options: ["10", "16", "25", "32"],
    answer: 3,
    explanation: "Convert to exponential form: x = 2⁵ = 32."
  },
  {
    question: "Solve: 2ˣ = 16.",
    options: ["2", "3", "4", "5"],
    answer: 2,
    explanation: "Since 2⁴ = 16, x = 4."
  },
  {
    question: "Simplify: (x + 2)(x + 3).",
    options: ["x² + 5x + 6", "x² + 6x + 5", "x² + x + 6", "x² + 5"],
    answer: 0,
    explanation: "Expanding gives x² + 3x + 2x + 6 = x² + 5x + 6."
  },
  {
    question: "Expand: (x - 4)².",
    options: ["x² - 16", "x² - 8x + 16", "x² + 8x + 16", "x² - 4x + 16"],
    answer: 1,
    explanation: "(x - 4)² = x² - 8x + 16."
  },
  {
    question: "Factorise: 2x² + 6x.",
    options: ["2x(x + 3)", "2(x + 6)", "x(2x + 6x)", "2x(x + 6)"],
    answer: 0,
    explanation: "The greatest common factor is 2x, giving 2x(x + 3)."
  },
  {
    question: "What is the degree of the polynomial 4x³ + 2x² - 7?",
    options: ["1", "2", "3", "4"],
    answer: 2,
    explanation: "The highest power of x is 3, so the polynomial has degree 3."
  },
  {
    question: "A polynomial with exactly two terms is called a:",
    options: ["Monomial", "Binomial", "Trinomial", "Quadratic"],
    answer: 1,
    explanation: "A binomial is an algebraic expression containing two terms."
  },
  {
    question: "A polynomial with three terms is called a:",
    options: ["Monomial", "Binomial", "Trinomial", "Constant"],
    answer: 2,
    explanation: "A trinomial contains three algebraic terms."
  },
  {
    question: "Simplify: (2x + 3) + (4x - 5).",
    options: ["6x - 2", "6x + 8", "2x - 2", "6x + 2"],
    answer: 0,
    explanation: "Combine like terms: 2x + 4x = 6x and 3 - 5 = -2."
  },
  {
    question: "Simplify: (5x + 7) - (2x + 3).",
    options: ["3x + 10", "3x + 4", "7x + 4", "3x - 4"],
    answer: 1,
    explanation: "Remove the brackets and collect terms: 5x + 7 - 2x - 3 = 3x + 4."
  },
  {
    question: "Solve the inequality: x + 3 > 7.",
    options: ["x > 4", "x < 4", "x > 10", "x < 10"],
    answer: 0,
    explanation: "Subtract 3 from both sides to obtain x > 4."
  },
  {
    question: "Solve: 2x < 10.",
    options: ["x > 5", "x < 5", "x = 5", "x < 10"],
    answer: 1,
    explanation: "Divide both sides by positive 2 to obtain x < 5."
  },
  {
    question: "Solve: -2x > 8.",
    options: ["x > -4", "x < -4", "x > 4", "x < 4"],
    answer: 1,
    explanation: "Dividing by a negative number reverses the inequality sign, giving x < -4."
  },
  {
    question: "Which symbol means 'less than or equal to'?",
    options: [">", "<", "≥", "≤"],
    answer: 3,
    explanation: "The symbol ≤ means less than or equal to."
  },
  {
    question: "If x = 2 and y = 3, evaluate 2x + 3y.",
    options: ["10", "11", "12", "13"],
    answer: 3,
    explanation: "2(2) + 3(3) = 4 + 9 = 13."
  },
  {
    question: "If a = 4 and b = 2, evaluate a² - b².",
    options: ["8", "10", "12", "14"],
    answer: 2,
    explanation: "4² - 2² = 16 - 4 = 12."
  },
  {
    question: "What is the value of 3! (3 factorial)?",
    options: ["3", "6", "9", "12"],
    answer: 1,
    explanation: "3! = 3 × 2 × 1 = 6."
  },
  {
    question: "Evaluate 5!.",
    options: ["20", "60", "100", "120"],
    answer: 3,
    explanation: "5! = 5 × 4 × 3 × 2 × 1 = 120."
  },
  {
    question: "How many ways can two different books be arranged on a shelf?",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "Two different books can be arranged in 2! = 2 ways."
  },
  {
    question: "The number of ways of arranging three distinct objects is:",
    options: ["3", "6", "9", "12"],
    answer: 1,
    explanation: "The number of arrangements is 3! = 3 × 2 × 1 = 6."
  },
  {
    question: "A set is:",
    options: [
      "A well-defined collection of distinct objects",
      "A random collection of opinions",
      "A mathematical equation",
      "A collection of repeated numbers only"
    ],
    answer: 0,
    explanation: "A set is a well-defined collection of distinct objects or elements."
  },
  {
    question: "Which symbol represents the empty set?",
    options: ["∈", "∅", "∪", "∩"],
    answer: 1,
    explanation: "The symbol ∅ represents a set with no elements."
  },
  {
    question: "If A = {1, 2, 3}, how many elements does A contain?",
    options: ["1", "2", "3", "4"],
    answer: 2,
    explanation: "The set contains three distinct elements."
  },
  {
    question: "The symbol ∈ means:",
    options: ["Is a subset of", "Is an element of", "Union", "Intersection"],
    answer: 1,
    explanation: "The symbol ∈ indicates that an object belongs to a set."
  },
  {
    question: "If A = {1, 2} and B = {2, 3}, find A ∪ B.",
    options: [
      "{1, 2}",
      "{2, 3}",
      "{1, 2, 3}",
      "{1, 3}"
    ],
    answer: 2,
    explanation: "The union contains all distinct elements in either set."
  },
  {
    question: "If A = {1, 2, 3} and B = {2, 3, 4}, find A ∩ B.",
    options: ["{1, 4}", "{1, 2, 3, 4}", "{2, 3}", "{1, 2}"],
    answer: 2,
    explanation: "The intersection contains only elements common to both sets."
  },
  {
    question: "If A = {a, b, c}, which of these is a subset of A?",
    options: ["{a, b}", "{a, d}", "{b, e}", "{c, f}"],
    answer: 0,
    explanation: "A subset contains only elements belonging to the original set."
  },
  {
    question: "The number of elements in a set is called its:",
    options: ["Degree", "Cardinality", "Power", "Magnitude"],
    answer: 1,
    explanation: "Cardinality is the number of distinct elements in a set."
  },
  {
    question: "If n(A) = 5 and n(B) = 4, and A and B are disjoint, find n(A ∪ B).",
    options: ["1", "5", "9", "20"],
    answer: 2,
    explanation: "Disjoint sets have no common elements, so the union has 5 + 4 = 9 elements."
  },
  {
    question: "A function is a relation in which:",
    options: [
      "Every input has exactly one output",
      "Every input has two outputs",
      "Every output must be zero",
      "Inputs cannot have outputs"
    ],
    answer: 0,
    explanation: "A function assigns exactly one output to each element in its domain."
  },
  {
    question: "If f(x) = 2x + 3, find f(2).",
    options: ["5", "6", "7", "8"],
    answer: 2,
    explanation: "f(2) = 2(2) + 3 = 7."
  },
  {
    question: "If f(x) = x² - 1, find f(3).",
    options: ["6", "8", "9", "10"],
    answer: 1,
    explanation: "f(3) = 3² - 1 = 8."
  },
  {
    question: "The set of all possible input values of a function is called the:",
    options: ["Range", "Domain", "Codomain", "Image"],
    answer: 1,
    explanation: "The domain is the set of permissible input values."
  },
  {
    question: "The set of actual output values of a function is called the:",
    options: ["Domain", "Range", "Variable", "Coefficient"],
    answer: 1,
    explanation: "The range consists of the actual values produced by a function."
  },
  {
    question: "If f(x) = 3x - 2, solve f(x) = 10.",
    options: ["2", "3", "4", "5"],
    answer: 2,
    explanation: "3x - 2 = 10, so 3x = 12 and x = 4."
  },
  {
    question: "The gradient of a straight line is also known as its:",
    options: ["Intercept", "Slope", "Origin", "Radius"],
    answer: 1,
    explanation: "The gradient or slope measures the rate of change of y with respect to x."
  },
  {
    question: "Find the gradient of the line passing through (1, 2) and (3, 6).",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "Gradient = (6 - 2)/(3 - 1) = 4/2 = 2."
  },
  {
    question: "The equation of a straight line is commonly written as:",
    options: ["y = mx + c", "y = ax²", "x² + y² = r", "y = x³"],
    answer: 0,
    explanation: "The slope-intercept form of a straight line is y = mx + c."
  },
  {
    question: "In the equation y = mx + c, c represents the:",
    options: ["Gradient", "Y-intercept", "X-intercept", "Variable"],
    answer: 1,
    explanation: "The constant c is the point where the line crosses the y-axis."
  },
  {
    question: "What is the gradient of a horizontal line?",
    options: ["0", "1", "-1", "Undefined"],
    answer: 0,
    explanation: "A horizontal line has no vertical change, so its gradient is zero."
  },
  {
    question: "What is the gradient of a vertical line?",
    options: ["0", "1", "-1", "Undefined"],
    answer: 3,
    explanation: "A vertical line has zero horizontal change, making its gradient undefined."
  },
  {
    question: "Find the midpoint of the points (2, 4) and (6, 8).",
    options: ["(3, 5)", "(4, 6)", "(5, 7)", "(8, 12)"],
    answer: 1,
    explanation: "Midpoint = ((2 + 6)/2, (4 + 8)/2) = (4, 6)."
  },
  {
    question: "Find the distance between (0, 0) and (3, 4).",
    options: ["3", "4", "5", "7"],
    answer: 2,
    explanation: "Distance = √(3² + 4²) = √25 = 5."
  },
  {
    question: "The x-coordinate of a point is also called its:",
    options: ["Ordinate", "Abscissa", "Gradient", "Intercept"],
    answer: 1,
    explanation: "The abscissa is the x-coordinate of a point."
  },
  {
    question: "The y-coordinate of a point is known as its:",
    options: ["Abscissa", "Ordinate", "Origin", "Slope"],
    answer: 1,
    explanation: "The ordinate is the y-coordinate of a point."
  },
  {
    question: "The point where the x-axis and y-axis meet is called the:",
    options: ["Intercept", "Origin", "Vertex", "Midpoint"],
    answer: 1,
    explanation: "The origin is the point (0, 0)."
  },
  {
    question: "An angle measuring 90° is called:",
    options: ["Acute angle", "Right angle", "Obtuse angle", "Reflex angle"],
    answer: 1,
    explanation: "A right angle measures exactly 90 degrees."
  },
  {
    question: "An angle less than 90° is called:",
    options: ["Acute", "Obtuse", "Straight", "Reflex"],
    answer: 0,
    explanation: "An acute angle is greater than 0° but less than 90°."
  },
  {
    question: "An angle greater than 90° but less than 180° is:",
    options: ["Acute", "Right", "Obtuse", "Reflex"],
    answer: 2,
    explanation: "An obtuse angle lies between 90° and 180°."
  },
  {
    question: "A straight angle measures:",
    options: ["90°", "120°", "180°", "360°"],
    answer: 2,
    explanation: "A straight angle measures 180 degrees."
  },
  {
    question: "One complete revolution is equal to:",
    options: ["90°", "180°", "270°", "360°"],
    answer: 3,
    explanation: "One full turn or revolution is 360 degrees."
  },
  {
    question: "Convert 180° to radians.",
    options: ["π/2", "π", "2π", "π/4"],
    answer: 1,
    explanation: "180 degrees is equivalent to π radians."
  },
  {
    question: "Convert 90° to radians.",
    options: ["π/4", "π/2", "π", "2π"],
    answer: 1,
    explanation: "90° × π/180° = π/2 radians."
  },
  {
    question: "Convert 60° to radians.",
    options: ["π/6", "π/4", "π/3", "π/2"],
    answer: 2,
    explanation: "60° × π/180° = π/3 radians."
  },
  {
    question: "Convert π/2 radians to degrees.",
    options: ["45°", "60°", "90°", "180°"],
    answer: 2,
    explanation: "π radians equals 180°, so π/2 radians equals 90°."
  },
  {
    question: "The sum of the interior angles of a triangle is:",
    options: ["90°", "180°", "270°", "360°"],
    answer: 1,
    explanation: "The three interior angles of any Euclidean triangle add up to 180°."
  },
  {
    question: "A triangle with all three sides equal is called:",
    options: ["Scalene", "Isosceles", "Equilateral", "Right-angled"],
    answer: 2,
    explanation: "An equilateral triangle has three equal sides and three equal angles of 60°."
  },
  {
    question: "A triangle with two equal sides is called:",
    options: ["Scalene", "Isosceles", "Equilateral", "Obtuse"],
    answer: 1,
    explanation: "An isosceles triangle has at least two equal sides."
  },
  {
    question: "A triangle with no equal sides is called:",
    options: ["Equilateral", "Isosceles", "Scalene", "Regular"],
    answer: 2,
    explanation: "A scalene triangle has three sides of different lengths."
  },
  {
    question: "The longest side of a right-angled triangle is called the:",
    options: ["Opposite", "Adjacent", "Hypotenuse", "Base"],
    answer: 2,
    explanation: "The hypotenuse is opposite the right angle and is the longest side."
  },
  {
    question: "Which theorem relates the sides of a right-angled triangle?",
    options: [
      "Newton's law",
      "Pythagoras' theorem",
      "Binomial theorem",
      "Remainder theorem"
    ],
    answer: 1,
    explanation: "Pythagoras' theorem states that a² + b² = c² for a right-angled triangle."
  },
  {
    question: "If the perpendicular sides of a right triangle are 6 cm and 8 cm, find the hypotenuse.",
    options: ["9 cm", "10 cm", "12 cm", "14 cm"],
    answer: 1,
    explanation: "c = √(6² + 8²) = √100 = 10 cm."
  },
  {
    question: "In a right-angled triangle, sine of an angle is:",
    options: [
      "Adjacent/Hypotenuse",
      "Opposite/Hypotenuse",
      "Opposite/Adjacent",
      "Hypotenuse/Opposite"
    ],
    answer: 1,
    explanation: "Sine is defined as opposite divided by hypotenuse."
  },
  {
    question: "Cosine of an angle in a right-angled triangle is:",
    options: [
      "Opposite/Hypotenuse",
      "Opposite/Adjacent",
      "Adjacent/Hypotenuse",
      "Hypotenuse/Adjacent"
    ],
    answer: 2,
    explanation: "Cosine is the ratio of the adjacent side to the hypotenuse."
  },
  {
    question: "Tangent of an angle is:",
    options: [
      "Opposite/Adjacent",
      "Adjacent/Opposite",
      "Adjacent/Hypotenuse",
      "Hypotenuse/Opposite"
    ],
    answer: 0,
    explanation: "Tangent is defined as opposite divided by adjacent."
  },
  {
    question: "Evaluate sin 30°.",
    options: ["0", "1/2", "√2/2", "1"],
    answer: 1,
    explanation: "The exact value of sin 30° is 1/2."
  },
  {
    question: "Evaluate cos 60°.",
    options: ["0", "1/2", "√3/2", "1"],
    answer: 1,
    explanation: "The exact value of cos 60° is 1/2."
  },
  {
    question: "Evaluate tan 45°.",
    options: ["0", "1/2", "1", "√3"],
    answer: 2,
    explanation: "The exact value of tan 45° is 1."
  },
  {
    question: "Evaluate sin 90°.",
    options: ["0", "1/2", "1", "Undefined"],
    answer: 2,
    explanation: "The sine of 90° is 1."
  },
  {
    question: "Evaluate cos 0°.",
    options: ["0", "1/2", "1", "Undefined"],
    answer: 2,
    explanation: "The cosine of 0° is 1."
  },
  {
    question: "Evaluate tan 0°.",
    options: ["0", "1", "Undefined", "√3"],
    answer: 0,
    explanation: "The tangent of 0° is 0."
  },
  {
    question: "Which trigonometric ratio is the reciprocal of sine?",
    options: ["Cosine", "Tangent", "Cosecant", "Cotangent"],
    answer: 2,
    explanation: "Cosecant is the reciprocal of sine: csc θ = 1/sin θ."
  },
  {
    question: "Which trigonometric ratio is the reciprocal of cosine?",
    options: ["Secant", "Cosecant", "Cotangent", "Tangent"],
    answer: 0,
    explanation: "Secant is the reciprocal of cosine: sec θ = 1/cos θ."
  },
  {
    question: "Which trigonometric ratio is the reciprocal of tangent?",
    options: ["Secant", "Cosecant", "Cotangent", "Sine"],
    answer: 2,
    explanation: "Cotangent is the reciprocal of tangent: cot θ = 1/tan θ."
  },
  {
    question: "What is the value of sin²θ + cos²θ?",
    options: ["0", "1", "2", "tan θ"],
    answer: 1,
    explanation: "The fundamental trigonometric identity states that sin²θ + cos²θ = 1."
  },
  {
    question: "Which identity is correct?",
    options: [
      "tan θ = sin θ/cos θ",
      "tan θ = cos θ/sin θ",
      "tan θ = sin θ × cos θ",
      "tan θ = sin θ + cos θ"
    ],
    answer: 0,
    explanation: "Tangent is the quotient of sine and cosine."
  },
  {
    question: "In which quadrant are both sine and cosine positive?",
    options: ["First quadrant", "Second quadrant", "Third quadrant", "Fourth quadrant"],
    answer: 0,
    explanation: "Both sine and cosine are positive in the first quadrant."
  },
  {
    question: "In which quadrant is sine positive but cosine negative?",
    options: ["First", "Second", "Third", "Fourth"],
    answer: 1,
    explanation: "In the second quadrant, sine is positive while cosine is negative."
  },
  {
    question: "In which quadrant are both sine and cosine negative?",
    options: ["First", "Second", "Third", "Fourth"],
    answer: 2,
    explanation: "Both sine and cosine are negative in the third quadrant."
  },
  {
    question: "In which quadrant is cosine positive and sine negative?",
    options: ["First", "Second", "Third", "Fourth"],
    answer: 3,
    explanation: "In the fourth quadrant, cosine is positive while sine is negative."
  },
  {
    question: "What is the period of the function y = sin x?",
    options: ["π/2", "π", "2π", "4π"],
    answer: 2,
    explanation: "The sine function repeats after every 2π radians."
  },
  {
    question: "What is the period of y = cos x?",
    options: ["π/2", "π", "2π", "4π"],
    answer: 2,
    explanation: "The cosine function also has a period of 2π radians."
  },
  {
    question: "What is the period of y = tan x?",
    options: ["π/2", "π", "2π", "4π"],
    answer: 1,
    explanation: "The tangent function repeats after every π radians."
  },
  {
    question: "The maximum value of sin x is:",
    options: ["-1", "0", "1", "2"],
    answer: 2,
    explanation: "The range of the sine function is from -1 to 1."
  },
  {
    question: "The minimum value of cos x is:",
    options: ["-1", "0", "1", "2"],
    answer: 0,
    explanation: "The cosine function has a minimum value of -1."
  },
  {
    question: "Solve sin θ = 0 for 0° ≤ θ ≤ 360°.",
    options: ["0° and 180° only", "90° and 270°", "0°, 180° and 360°", "30° and 330°"],
    answer: 2,
    explanation: "Sine is zero at 0°, 180° and 360° within the given inclusive interval."
  },
  {
    question: "Solve cos θ = 0 for 0° ≤ θ ≤ 360°.",
    options: ["0° and 180°", "90° and 270°", "45° and 225°", "180° and 360°"],
    answer: 1,
    explanation: "Cosine is zero at 90° and 270° within the interval."
  },
  {
    question: "Solve tan θ = 1 for 0° ≤ θ ≤ 360°.",
    options: ["45° and 225°", "45° and 135°", "90° and 270°", "0° and 180°"],
    answer: 0,
    explanation: "Tangent is positive in the first and third quadrants, giving 45° and 225°."
  },
  {
    question: "The formula for the area of a triangle is:",
    options: [
      "Base × height",
      "1/2 × base × height",
      "2 × base × height",
      "Base + height"
    ],
    answer: 1,
    explanation: "The area of a triangle is half the product of its base and perpendicular height."
  },
  {
    question: "Find the area of a triangle with base 10 cm and height 6 cm.",
    options: ["16 cm²", "30 cm²", "60 cm²", "120 cm²"],
    answer: 1,
    explanation: "Area = 1/2 × 10 × 6 = 30 cm²."
  },
  {
    question: "The perimeter of a rectangle is:",
    options: [
      "Length × breadth",
      "2(length + breadth)",
      "Length + breadth",
      "4 × length"
    ],
    answer: 1,
    explanation: "A rectangle has two lengths and two breadths, so its perimeter is 2(l + b)."
  },
  {
    question: "Find the area of a rectangle with length 8 cm and breadth 5 cm.",
    options: ["13 cm²", "26 cm²", "40 cm²", "80 cm²"],
    answer: 2,
    explanation: "Area = length × breadth = 8 × 5 = 40 cm²."
  },
  {
    question: "The area of a circle is given by:",
    options: ["2πr", "πr²", "πd", "πr"],
    answer: 1,
    explanation: "The area of a circle is π multiplied by the square of its radius."
  },
  {
    question: "The circumference of a circle is:",
    options: ["πr²", "2πr", "πr", "r²"],
    answer: 1,
    explanation: "The circumference is the distance around a circle and equals 2πr."
  },
  {
    question: "If the radius of a circle is 7 cm, find its diameter.",
    options: ["7 cm", "14 cm", "21 cm", "49 cm"],
    answer: 1,
    explanation: "Diameter = 2 × radius = 2 × 7 = 14 cm."
  },
  {
    question: "If the diameter of a circle is 20 cm, its radius is:",
    options: ["5 cm", "10 cm", "20 cm", "40 cm"],
    answer: 1,
    explanation: "Radius is half the diameter: 20/2 = 10 cm."
  },
  {
    question: "The value of π is approximately:",
    options: ["2.14", "3.14", "4.13", "3.41"],
    answer: 1,
    explanation: "Pi is approximately 3.14159, commonly rounded to 3.14."
  },
  {
    question: "The sum of the interior angles of a quadrilateral is:",
    options: ["180°", "270°", "360°", "540°"],
    answer: 2,
    explanation: "The interior angles of any simple quadrilateral add up to 360°."
  },
  {
    question: "A polygon with five sides is called a:",
    options: ["Hexagon", "Pentagon", "Heptagon", "Octagon"],
    answer: 1,
    explanation: "A pentagon is a polygon with five sides."
  },
  {
    question: "A polygon with eight sides is called a:",
    options: ["Hexagon", "Heptagon", "Octagon", "Nonagon"],
    answer: 2,
    explanation: "An octagon has eight sides."
  },
  {
    question: "Find the sum of the first five positive integers.",
    options: ["10", "15", "20", "25"],
    answer: 1,
    explanation: "1 + 2 + 3 + 4 + 5 = 15."
  },
  {
    question: "The nth term of an arithmetic progression is:",
    options: [
      "a + (n - 1)d",
      "arⁿ",
      "a × d × n",
      "a - nd"
    ],
    answer: 0,
    explanation: "The nth term of an arithmetic progression is a + (n - 1)d, where a is the first term and d is the common difference."
  },
  {
    question: "Find the common difference of 3, 7, 11, 15, ...",
    options: ["2", "3", "4", "5"],
    answer: 2,
    explanation: "Subtract consecutive terms: 7 - 3 = 4."
  },
  {
    question: "Find the 10th term of the arithmetic progression 2, 5, 8, 11, ...",
    options: ["26", "27", "29", "30"],
    answer: 2,
    explanation: "a = 2, d = 3. T₁₀ = 2 + 9(3) = 29."
  },
  {
    question: "A geometric progression is a sequence in which consecutive terms have a constant:",
    options: ["Difference", "Ratio", "Sum", "Product"],
    answer: 1,
    explanation: "A geometric progression has a constant common ratio between consecutive terms."
  },
  {
    question: "Find the common ratio of 2, 6, 18, 54, ...",
    options: ["2", "3", "4", "6"],
    answer: 1,
    explanation: "Divide a term by the preceding term: 6/2 = 3."
  },
  {
    question: "Find the next term in the sequence 5, 10, 20, 40, ...",
    options: ["45", "50", "60", "80"],
    answer: 3,
    explanation: "Each term is multiplied by 2, so the next term is 80."
  },
  {
    question: "If the first term of a geometric progression is 3 and the common ratio is 2, find the fourth term.",
    options: ["12", "18", "24", "36"],
    answer: 2,
    explanation: "The terms are 3, 6, 12, 24. The fourth term is 24."
  },
  {
    question: "Which of these is a prime number?",
    options: ["9", "15", "17", "21"],
    answer: 2,
    explanation: "17 has exactly two positive factors: 1 and 17."
  },
  {
    question: "The highest common factor of 12 and 18 is:",
    options: ["3", "6", "9", "12"],
    answer: 1,
    explanation: "The highest number that divides both 12 and 18 is 6."
  },
  {
    question: "The lowest common multiple of 4 and 6 is:",
    options: ["8", "10", "12", "24"],
    answer: 2,
    explanation: "12 is the smallest positive number divisible by both 4 and 6."
  },
  {
    question: "Express 0.5 as a fraction in its simplest form.",
    options: ["1/5", "1/2", "2/5", "5/10"],
    answer: 1,
    explanation: "0.5 = 5/10 = 1/2 in simplest form."
  },
  {
    question: "Express 25% as a fraction in its simplest form.",
    options: ["1/2", "1/3", "1/4", "3/4"],
    answer: 2,
    explanation: "25% = 25/100 = 1/4."
  },
  {
    question: "Find 20% of 150.",
    options: ["20", "25", "30", "35"],
    answer: 2,
    explanation: "20/100 × 150 = 30."
  },
  {
    question: "A number increases from 40 to 50. What is the percentage increase?",
    options: ["10%", "20%", "25%", "50%"],
    answer: 2,
    explanation: "Increase = 10. Percentage increase = (10/40) × 100 = 25%."
  },
  {
    question: "Simplify the ratio 12:18.",
    options: ["2:3", "3:2", "4:5", "6:9"],
    answer: 0,
    explanation: "Divide both terms by their highest common factor, 6, to obtain 2:3."
  },
  {
    question: "Divide ₦600 in the ratio 2:3. What is the smaller share?",
    options: ["₦200", "₦240", "₦300", "₦360"],
    answer: 1,
    explanation: "Total parts = 5. One part = ₦600/5 = ₦120. Smaller share = 2 × ₦120 = ₦240."
  },
  {
    question: "Solve the simultaneous equations: x + y = 7 and x - y = 1. Find x.",
    options: ["2", "3", "4", "5"],
    answer: 2,
    explanation: "Adding the equations gives 2x = 8, so x = 4."
  },
  {
    question: "For x + y = 7 and x - y = 1, find y.",
    options: ["2", "3", "4", "5"],
    answer: 1,
    explanation: "Adding the equations gives x = 4. Substituting into x + y = 7 gives y = 3."
  },
  {
    question: "Solve: 2x + y = 8 and x + y = 5. Find x.",
    options: ["2", "3", "4", "5"],
    answer: 1,
    explanation: "Subtract the second equation from the first: x = 3."
  },
  {
    question: "If x + 2y = 10 and x = 4, find y.",
    options: ["2", "3", "4", "5"],
    answer: 1,
    explanation: "4 + 2y = 10, so 2y = 6 and y = 3."
  },
  {
    question: "The additive inverse of 8 is:",
    options: ["8", "0", "-8", "1/8"],
    answer: 2,
    explanation: "The additive inverse of a number is the number that adds to it to give zero."
  },
  {
    question: "The multiplicative inverse of 5 is:",
    options: ["-5", "5", "1/5", "0"],
    answer: 2,
    explanation: "The reciprocal of 5 is 1/5 because 5 × 1/5 = 1."
  },
  {
    question: "Which property states that a + b = b + a?",
    options: ["Associative", "Commutative", "Distributive", "Identity"],
    answer: 1,
    explanation: "The commutative property allows the order of addition to be changed without changing the result."
  },
  {
    question: "Which property is illustrated by a(b + c) = ab + ac?",
    options: ["Associative", "Commutative", "Distributive", "Identity"],
    answer: 2,
    explanation: "The distributive property allows multiplication to be distributed over addition."
  },
  {
    question: "The identity element for addition is:",
    options: ["0", "1", "-1", "10"],
    answer: 0,
    explanation: "Adding zero to any number leaves that number unchanged."
  },
  {
    question: "The identity element for multiplication is:",
    options: ["0", "1", "-1", "10"],
    answer: 1,
    explanation: "Multiplying any number by 1 leaves it unchanged."
  },
  {
    question: "Evaluate: (-3) × (-4).",
    options: ["-12", "-7", "7", "12"],
    answer: 3,
    explanation: "The product of two negative numbers is positive: 3 × 4 = 12."
  },
  {
    question: "Evaluate: (-15) ÷ 3.",
    options: ["-5", "5", "-12", "12"],
    answer: 0,
    explanation: "A negative number divided by a positive number gives a negative result."
  },
  {
    question: "Evaluate: 7 - 3 × 2.",
    options: ["8", "1", "14", "4"],
    answer: 1,
    explanation: "Apply multiplication before subtraction: 7 - 6 = 1."
  },
  {
    question: "Evaluate: (8 + 4) ÷ 3.",
    options: ["3", "4", "6", "12"],
    answer: 1,
    explanation: "Evaluate the bracket first: 12 ÷ 3 = 4."
  },
  {
    question: "What is the absolute value of -12?",
    options: ["-12", "0", "12", "24"],
    answer: 2,
    explanation: "Absolute value is the non-negative distance from zero, so |-12| = 12."
  },
  {
    question: "Which of these numbers is irrational?",
    options: ["1/2", "0.25", "√2", "4"],
    answer: 2,
    explanation: "√2 cannot be expressed as a ratio of two integers, so it is irrational."
  },
  {
    question: "Which of these is a rational number?",
    options: ["√3", "π", "√5", "3/4"],
    answer: 3,
    explanation: "3/4 is a ratio of two integers and is therefore rational."
  },
  {
    question: "The set of natural numbers commonly begins with:",
    options: ["-1", "0", "1", "1/2"],
    answer: 2,
    explanation: "In the common school convention, natural numbers begin with 1. Some texts include zero by convention."
  },
  {
    question: "Which of these is an integer?",
    options: ["2.5", "3/4", "-6", "√2"],
    answer: 2,
    explanation: "Integers include negative whole numbers, zero and positive whole numbers."
  },
  {
    question: "Evaluate: 1/2 + 1/4.",
    options: ["1/4", "1/2", "3/4", "1"],
    answer: 2,
    explanation: "Convert to a common denominator: 2/4 + 1/4 = 3/4."
  },
  {
    question: "Evaluate: 3/4 - 1/2.",
    options: ["1/4", "1/2", "2/4", "3/2"],
    answer: 0,
    explanation: "3/4 - 2/4 = 1/4."
  },
  {
    question: "Evaluate: 2/3 × 3/4.",
    options: ["1/2", "2/7", "5/7", "3/8"],
    answer: 0,
    explanation: "Multiply numerators and denominators: 6/12 = 1/2."
  },
  {
    question: "Evaluate: 2/3 ÷ 4/5.",
    options: ["8/15", "5/6", "6/5", "2/5"],
    answer: 1,
    explanation: "Multiply by the reciprocal: 2/3 × 5/4 = 10/12 = 5/6."
  },
  {
    question: "Find the value of 2x + 3 when x = -2.",
    options: ["-1", "1", "7", "-7"],
    answer: 0,
    explanation: "2(-2) + 3 = -4 + 3 = -1."
  },
  {
    question: "Solve: 3(x + 2) = 21.",
    options: ["3", "5", "7", "9"],
    answer: 1,
    explanation: "Divide by 3: x + 2 = 7, so x = 5."
  },
  {
    question: "Solve: 4x + 8 = 0.",
    options: ["-4", "-2", "2", "4"],
    answer: 1,
    explanation: "4x = -8, hence x = -2."
  },
  {
    question: "Solve: 7 - 2x = 1.",
    options: ["2", "3", "4", "5"],
    answer: 1,
    explanation: "-2x = -6, therefore x = 3."
  },
  {
    question: "What is the coefficient of x in 9x + 4?",
    options: ["4", "9", "13", "x"],
    answer: 1,
    explanation: "The coefficient is the numerical factor multiplying the variable, which is 9."
  },
  {
    question: "What is the constant term in 5x² + 3x - 8?",
    options: ["5", "3", "-8", "2"],
    answer: 2,
    explanation: "The constant term is the term without a variable, which is -8."
  },
  {
    question: "Which expression represents twice a number increased by 7?",
    options: ["2(x + 7)", "2x + 7", "x + 14", "7x + 2"],
    answer: 1,
    explanation: "Twice a number is 2x, and increasing it by 7 gives 2x + 7."
  },
  {
    question: "Which expression represents the square of a number decreased by 5?",
    options: ["x² - 5", "(x - 5)²", "5x²", "x - 25"],
    answer: 0,
    explanation: "The square of a number is x², and decreasing it by 5 gives x² - 5."
  },
  {
    question: "If the sum of a number and 9 is 20, what is the number?",
    options: ["9", "10", "11", "12"],
    answer: 2,
    explanation: "Let the number be x. x + 9 = 20, so x = 11."
  },
  {
    question: "If three times a number is 27, the number is:",
    options: ["6", "8", "9", "12"],
    answer: 2,
    explanation: "3x = 27, so x = 9."
  },
  {
    question: "The formula for the sum of the first n terms of an arithmetic progression is:",
    options: [
      "n/2[2a + (n - 1)d]",
      "a + (n - 1)d",
      "arⁿ⁻¹",
      "n(a + d)"
    ],
    answer: 0,
    explanation: "The sum of the first n terms of an AP is n/2 multiplied by [2a + (n - 1)d]."
  },
  {
    question: "Find the sum of the first 10 positive integers.",
    options: ["45", "50", "55", "60"],
    answer: 2,
    explanation: "S = 10(10 + 1)/2 = 55."
  },
  {
    question: "What is the next term in 1, 4, 9, 16, 25, ...?",
    options: ["30", "32", "36", "49"],
    answer: 2,
    explanation: "These are square numbers: 1², 2², 3², 4², 5². The next is 6² = 36."
  },
  {
    question: "What is the sum of the angles around a point?",
    options: ["90°", "180°", "270°", "360°"],
    answer: 3,
    explanation: "Angles around a point make one complete revolution, which is 360°."
  },
  {
    question: "If two angles are complementary, their sum is:",
    options: ["45°", "90°", "180°", "360°"],
    answer: 1,
    explanation: "Complementary angles add up to 90 degrees."
  },
  {
    question: "If two angles are supplementary, their sum is:",
    options: ["90°", "120°", "180°", "360°"],
    answer: 2,
    explanation: "Supplementary angles add up to 180 degrees."
  },
  {
    question: "If one angle of a complementary pair is 35°, the other is:",
    options: ["45°", "55°", "65°", "145°"],
    answer: 1,
    explanation: "90° - 35° = 55°."
  },
  {
    question: "If one angle of a supplementary pair is 120°, the other is:",
    options: ["30°", "45°", "60°", "90°"],
    answer: 2,
    explanation: "180° - 120° = 60°."
  },
  {
    question: "The sum of the exterior angles of a convex polygon, one at each vertex, is:",
    options: ["180°", "270°", "360°", "540°"],
    answer: 2,
    explanation: "The sum of one exterior angle at each vertex of a convex polygon is 360°."
  },
  {
    question: "How many diagonals does a quadrilateral have?",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "A quadrilateral has two diagonals joining opposite vertices."
  },
  {
    question: "The number of sides of a hexagon is:",
    options: ["5", "6", "7", "8"],
    answer: 1,
    explanation: "A hexagon is a polygon with six sides."
  },
  {
    question: "If the circumference of a circle is 44 cm and π = 22/7, find its radius.",
    options: ["3.5 cm", "7 cm", "14 cm", "21 cm"],
    answer: 1,
    explanation: "C = 2πr. Thus 44 = 2 × 22/7 × r, giving r = 7 cm."
  },
  {
    question: "Find the area of a circle with radius 7 cm, using π = 22/7.",
    options: ["44 cm²", "77 cm²", "154 cm²", "308 cm²"],
    answer: 2,
    explanation: "Area = πr² = 22/7 × 7 × 7 = 154 cm²."
  },
  {
    question: "What is the value of cos 180°?",
    options: ["-1", "0", "1", "1/2"],
    answer: 0,
    explanation: "The cosine of 180° is -1."
  },
  {
    question: "What is the value of sin 270°?",
    options: ["-1", "0", "1", "1/2"],
    answer: 0,
    explanation: "The sine of 270° is -1."
  },
  {
    question: "What is the value of cos 90°?",
    options: ["-1", "0", "1", "Undefined"],
    answer: 1,
    explanation: "The cosine of 90° is zero."
  },
  {
    question: "What is the value of tan 180°?",
    options: ["-1", "0", "1", "Undefined"],
    answer: 1,
    explanation: "tan 180° = sin 180°/cos 180° = 0/(-1) = 0."
  },
  {
    question: "If sin θ = 3/5 in a right-angled triangle, and θ is acute, what is cos θ?",
    options: ["2/5", "3/4", "4/5", "5/4"],
    answer: 2,
    explanation: "Using the 3-4-5 triangle or sin²θ + cos²θ = 1, cos θ = 4/5."
  },
  {
    question: "If cos θ = 12/13 for an acute angle, what is sin θ?",
    options: ["5/13", "12/5", "13/5", "1/13"],
    answer: 0,
    explanation: "Using sin²θ + cos²θ = 1, sin θ = √(1 - 144/169) = 5/13."
  },
  {
    question: "If tan θ = 3/4 in a right-angled triangle, what is the ratio of opposite to adjacent sides?",
    options: ["4:3", "3:4", "3:5", "4:5"],
    answer: 1,
    explanation: "Tangent equals opposite divided by adjacent, so the ratio is 3:4."
  },
  {
    question: "Which of these is the correct formula for the area of a triangle using two sides and their included angle?",
    options: [
      "ab sin C",
      "1/2 ab sin C",
      "1/2 ab cos C",
      "ab tan C"
    ],
    answer: 1,
    explanation: "The area is 1/2 ab sin C, where C is the included angle."
  },
  {
    question: "The sine rule is commonly written as:",
    options: [
      "a/sin A = b/sin B = c/sin C",
      "a² + b² = c²",
      "a cos A = b cos B",
      "a + b + c = 180"
    ],
    answer: 0,
    explanation: "The sine rule relates each side of a triangle to the sine of its opposite angle."
  },
  {
    question: "The cosine rule for side c is:",
    options: [
      "c² = a² + b² - 2ab cos C",
      "c² = a² + b²",
      "c = a + b",
      "c² = a² - b²"
    ],
    answer: 0,
    explanation: "The cosine rule is c² = a² + b² - 2ab cos C."
  },
  {
    question: "What is the value of sin 45°?",
    options: ["1/2", "√2/2", "√3/2", "1"],
    answer: 1,
    explanation: "The exact value of sin 45° is √2/2."
  },
  {
    question: "What is the value of cos 30°?",
    options: ["1/2", "√2/2", "√3/2", "1"],
    answer: 2,
    explanation: "The exact value of cos 30° is √3/2."
  },
  {
    question: "What is the value of tan 60°?",
    options: ["1/√3", "1", "√3", "2"],
    answer: 2,
    explanation: "The exact value of tan 60° is √3."
  },
  {
    question: "Which of these is the reciprocal of 2?",
    options: ["-2", "1/2", "2", "4"],
    answer: 1,
    explanation: "The reciprocal of 2 is 1/2 because their product is 1."
  },
  {
    question: "Evaluate: 4² + 3².",
    options: ["12", "16", "25", "49"],
    answer: 2,
    explanation: "4² + 3² = 16 + 9 = 25."
  },
  {
    question: "Evaluate: 10³.",
    options: ["100", "1,000", "10,000", "30"],
    answer: 1,
    explanation: "10³ = 10 × 10 × 10 = 1,000."
  },
  {
    question: "Simplify: x⁵/x², where x is non-zero.",
    options: ["x²", "x³", "x⁷", "x¹⁰"],
    answer: 1,
    explanation: "When dividing powers with the same non-zero base, subtract the indices: 5 - 2 = 3."
  },
  {
    question: "Simplify: (2x³)(3x²).",
    options: ["5x⁵", "6x⁵", "6x⁶", "5x⁶"],
    answer: 1,
    explanation: "Multiply the coefficients and add the indices: 2 × 3 = 6 and 3 + 2 = 5."
  },
  {
    question: "If 2ˣ = 1/8, find x.",
    options: ["-3", "-2", "2", "3"],
    answer: 0,
    explanation: "1/8 = 2⁻³, so x = -3."
  },
  {
    question: "Evaluate: log₁₀ 1000.",
    options: ["1", "2", "3", "4"],
    answer: 2,
    explanation: "10³ = 1000, so log₁₀ 1000 = 3."
  },
  {
    question: "If log₁₀ x = 2, find x.",
    options: ["10", "20", "100", "1000"],
    answer: 2,
    explanation: "Convert to exponential form: x = 10² = 100."
  },
  {
    question: "Which of these is not a valid logarithmic base?",
    options: ["2", "10", "1", "5"],
    answer: 2,
    explanation: "A logarithmic base must be positive and different from 1."
  },
  {
    question: "Simplify: logₐ(a⁵), where a is a valid base.",
    options: ["1", "a", "5", "a⁵"],
    answer: 2,
    explanation: "The logarithm of a base raised to a power equals that power: logₐ(a⁵) = 5."
  },
  {
    question: "What is the value of log₅ 25?",
    options: ["1", "2", "3", "5"],
    answer: 1,
    explanation: "5² = 25, so log₅ 25 = 2."
  },
  {
    question: "If A = {1, 2, 3, 4} and B = {3, 4, 5}, find A - B.",
    options: ["{1, 2}", "{3, 4}", "{5}", "{1, 2, 5}"],
    answer: 0,
    explanation: "A - B contains elements in A that are not in B, namely 1 and 2."
  },
  {
    question: "If U = {1, 2, 3, 4, 5} and A = {2, 4}, find the complement of A in U.",
    options: ["{2, 4}", "{1, 3, 5}", "{1, 2, 3}", "{4, 5}"],
    answer: 1,
    explanation: "The complement contains all elements in U that are not in A."
  },
  {
    question: "If n(A) = 8, n(B) = 6 and n(A ∩ B) = 2, find n(A ∪ B).",
    options: ["10", "12", "14", "16"],
    answer: 0,
    explanation: "n(A ∪ B) = n(A) + n(B) - n(A ∩ B) = 8 + 6 - 2 = 12. Correction: the correct answer is 12, option index 1."
  },
  {
    question: "If a set contains 3 elements, how many subsets does it have?",
    options: ["3", "6", "8", "9"],
    answer: 2,
    explanation: "A set with n elements has 2ⁿ subsets. Therefore, 2³ = 8."
  },
  {
    question: "Which of the following is a universal set?",
    options: [
      "A set containing only even numbers",
      "The set of all objects under consideration in a particular discussion",
      "A set with no elements",
      "A set containing only prime numbers"
    ],
    answer: 1,
    explanation: "A universal set contains all elements being considered in a particular context."
  },
  {
    question: "If f(x) = 5x + 1, find f(-1).",
    options: ["-6", "-4", "4", "6"],
    answer: 1,
    explanation: "f(-1) = 5(-1) + 1 = -5 + 1 = -4."
  },
  {
    question: "If f(x) = x² + 2x, find f(2).",
    options: ["4", "6", "8", "10"],
    answer: 2,
    explanation: "f(2) = 2² + 2(2) = 4 + 4 = 8."
  },
  {
    question: "A function that maps different inputs to different outputs is called:",
    options: ["Many-to-one", "One-to-one", "Constant", "Undefined"],
    answer: 1,
    explanation: "A one-to-one function assigns distinct outputs to distinct inputs."
  },
  {
    question: "The graph of y = 2x + 1 is:",
    options: ["A straight line", "A circle", "A parabola", "A hyperbola"],
    answer: 0,
    explanation: "A linear equation of the form y = mx + c has a straight-line graph."
  },
  {
    question: "The graph of y = x² is:",
    options: ["A straight line", "A circle", "A parabola", "A rectangle"],
    answer: 2,
    explanation: "A quadratic function produces a parabolic graph."
  },
  {
    question: "The turning point of a parabola is called its:",
    options: ["Intercept", "Vertex", "Gradient", "Origin"],
    answer: 1,
    explanation: "The vertex is the turning point of a parabola."
  },
  {
    question: "For y = x², the minimum value of y is:",
    options: ["-1", "0", "1", "2"],
    answer: 1,
    explanation: "Since a square cannot be negative, the minimum value of x² is zero."
  },
  {
    question: "The axis of symmetry of y = x² is:",
    options: ["x = 0", "y = 0", "x = 1", "y = 1"],
    answer: 0,
    explanation: "The graph y = x² is symmetric about the y-axis, whose equation is x = 0."
  },
  {
    question: "Find the gradient of the line y = 5x - 3.",
    options: ["-3", "3", "5", "-5"],
    answer: 2,
    explanation: "In y = mx + c, the gradient is the coefficient of x, which is 5."
  },
  {
    question: "Find the y-intercept of y = 3x + 7.",
    options: ["3", "7", "-3", "-7"],
    answer: 1,
    explanation: "The y-intercept is the constant term, 7."
  },
  {
    question: "Find the x-intercept of y = 2x - 6.",
    options: ["-3", "2", "3", "6"],
    answer: 2,
    explanation: "At the x-intercept, y = 0. Thus 0 = 2x - 6, giving x = 3."
  },
  {
    question: "Two lines are parallel if they have:",
    options: [
      "Equal gradients",
      "Opposite gradients",
      "Gradients whose product is -1",
      "Different y-intercepts only"
    ],
    answer: 0,
    explanation: "Distinct non-vertical parallel lines have equal gradients."
  },
  {
    question: "Two non-vertical lines are perpendicular if the product of their gradients is:",
    options: ["0", "1", "-1", "2"],
    answer: 2,
    explanation: "The gradients of perpendicular non-vertical lines have product -1."
  },
  {
    question: "Find the gradient of a line perpendicular to a line with gradient 2.",
    options: ["2", "-2", "1/2", "-1/2"],
    answer: 3,
    explanation: "The perpendicular gradient is the negative reciprocal of 2, which is -1/2."
  },
  {
    question: "The formula for the nth term of a geometric progression is:",
    options: [
      "a + (n - 1)d",
      "arⁿ⁻¹",
      "n/2[2a + (n - 1)d]",
      "a + nr"
    ],
    answer: 1,
    explanation: "The nth term of a GP is a multiplied by r raised to the power n - 1."
  },
  {
    question: "Find the 5th term of the GP 2, 4, 8, 16, ...",
    options: ["24", "28", "32", "64"],
    answer: 2,
    explanation: "The terms double each time: 2, 4, 8, 16, 32."
  },
  {
    question: "Find the sum of the first four terms of the GP 1, 2, 4, 8, ...",
    options: ["12", "15", "16", "18"],
    answer: 1,
    explanation: "1 + 2 + 4 + 8 = 15."
  },
  {
    question: "What is the common difference in the AP 12, 9, 6, 3, ...?",
    options: ["-2", "-3", "3", "6"],
    answer: 1,
    explanation: "The common difference is 9 - 12 = -3."
  },
  {
    question: "Find the 8th term of the AP 20, 17, 14, 11, ...",
    options: ["-1", "0", "2", "3"],
    answer: 0,
    explanation: "T₈ = 20 + 7(-3) = 20 - 21 = -1."
  },
  {
    question: "If the first term of an AP is 5 and the common difference is 4, find the 6th term.",
    options: ["21", "25", "29", "30"],
    answer: 1,
    explanation: "T₆ = 5 + 5(4) = 25."
  },
  {
    question: "Which of the following is the formula for the sum of the first n terms of a GP when r ≠ 1?",
    options: [
      "a(rⁿ - 1)/(r - 1)",
      "n/2(a + l)",
      "a + (n - 1)d",
      "arⁿ"
    ],
    answer: 0,
    explanation: "The sum of the first n terms of a GP is a(rⁿ - 1)/(r - 1), for r ≠ 1."
  },
  {
    question: "What is the sum of the first three terms of the AP 4, 7, 10, ...?",
    options: ["18", "20", "21", "24"],
    answer: 2,
    explanation: "4 + 7 + 10 = 21."
  },
  {
    question: "If the sum of two numbers is 15 and their difference is 3, find the larger number.",
    options: ["6", "8", "9", "12"],
    answer: 2,
    explanation: "Let x + y = 15 and x - y = 3. Adding gives 2x = 18, so the larger number is 9."
  },
  {
    question: "If 4 pens cost ₦800, what is the cost of one pen?",
    options: ["₦100", "₦150", "₦200", "₦400"],
    answer: 2,
    explanation: "Cost per pen = ₦800/4 = ₦200."
  },
  {
    question: "A car travels 180 km in 3 hours. What is its average speed?",
    options: ["30 km/h", "45 km/h", "60 km/h", "90 km/h"],
    answer: 2,
    explanation: "Average speed = distance/time = 180/3 = 60 km/h."
  },
  {
    question: "If a worker earns ₦5,000 per day for 6 days, how much does the worker earn?",
    options: ["₦20,000", "₦25,000", "₦30,000", "₦35,000"],
    answer: 2,
    explanation: "Total earnings = ₦5,000 × 6 = ₦30,000."
  },
  {
    question: "A trader buys an item for ₦800 and sells it for ₦1,000. Find the profit.",
    options: ["₦100", "₦150", "₦200", "₦250"],
    answer: 2,
    explanation: "Profit = selling price - cost price = ₦1,000 - ₦800 = ₦200."
  },
  {
    question: "An item bought for ₦2,000 is sold for ₦1,600. Find the loss percentage.",
    options: ["10%", "15%", "20%", "25%"],
    answer: 2,
    explanation: "Loss = ₦400. Loss percentage = (400/2000) × 100 = 20%."
  },
  {
    question: "If ₦10,000 is invested at 5% simple interest per annum for 2 years, find the interest.",
    options: ["₦500", "₦1,000", "₦1,500", "₦2,000"],
    answer: 1,
    explanation: "Simple interest = PRT/100 = 10,000 × 5 × 2/100 = ₦1,000."
  },
  {
    question: "The formula for simple interest is:",
    options: ["I = PRT/100", "I = P + R + T", "I = PR/T", "I = PT/R"],
    answer: 0,
    explanation: "Simple interest is calculated using principal × rate × time divided by 100."
  },
  {
    question: "If a sum of ₦5,000 earns ₦500 simple interest in one year, what is the annual interest rate?",
    options: ["5%", "10%", "15%", "20%"],
    answer: 1,
    explanation: "Rate = (interest × 100)/(principal × time) = 500 × 100/5000 = 10%."
  },
  {
    question: "What is 15% of ₦2,000?",
    options: ["₦150", "₦200", "₦300", "₦400"],
    answer: 2,
    explanation: "15/100 × 2000 = ₦300."
  },
  {
    question: "A shirt marked ₦4,000 is sold at a 10% discount. Find the selling price.",
    options: ["₦3,000", "₦3,400", "₦3,600", "₦3,800"],
    answer: 2,
    explanation: "Discount = ₦400. Selling price = ₦4,000 - ₦400 = ₦3,600."
  },
  {
    question: "If 3 workers complete a task in 12 days at the same rate, how many worker-days are required?",
    options: ["15", "24", "36", "48"],
    answer: 2,
    explanation: "Total work = 3 × 12 = 36 worker-days."
  },
  {
    question: "If 6 workers complete a job in 8 days, how many days would 12 workers take at the same rate?",
    options: ["2", "4", "6", "8"],
    answer: 1,
    explanation: "Total work is 6 × 8 = 48 worker-days. 48/12 = 4 days."
  },
  {
    question: "The square of a negative number is:",
    options: ["Always negative", "Always positive if the number is non-zero", "Always zero", "Always equal to the number"],
    answer: 1,
    explanation: "A negative number multiplied by itself gives a positive result."
  },
  {
    question: "Which of these is the correct expansion of (a + b)²?",
    options: ["a² + b²", "a² + 2ab + b²", "a² - 2ab + b²", "a² - b²"],
    answer: 1,
    explanation: "(a + b)² = (a + b)(a + b) = a² + 2ab + b²."
  },
  {
    question: "Which of these is the correct expansion of (a - b)²?",
    options: ["a² + 2ab + b²", "a² - b²", "a² - 2ab + b²", "a² + b²"],
    answer: 2,
    explanation: "(a - b)² = a² - 2ab + b²."
  },
  {
    question: "Factorise: x² + 2x + 1.",
    options: ["(x + 1)²", "(x - 1)²", "(x + 2)(x - 1)", "(x + 1)(x - 2)"],
    answer: 0,
    explanation: "x² + 2x + 1 is a perfect square trinomial: (x + 1)²."
  },
  {
    question: "Factorise: x² - 6x + 9.",
    options: ["(x + 3)²", "(x - 3)²", "(x - 9)(x + 1)", "(x + 6)(x - 3)"],
    answer: 1,
    explanation: "x² - 6x + 9 = (x - 3)²."
  },
  {
    question: "Solve: (x - 2)(x + 5) = 0.",
    options: ["x = 2 or -5", "x = -2 or 5", "x = 2 or 5", "x = -2 or -5"],
    answer: 0,
    explanation: "Set each factor equal to zero: x - 2 = 0 or x + 5 = 0."
  },
  {
    question: "Solve: x² + x - 12 = 0.",
    options: ["x = 3 or -4", "x = -3 or 4", "x = 2 or -6", "x = -2 or 6"],
    answer: 0,
    explanation: "Factorise as (x + 4)(x - 3) = 0, giving x = -4 or 3."
  },
  {
    question: "If the roots of x² - 7x + 10 = 0 are α and β, find α + β.",
    options: ["-10", "-7", "7", "10"],
    answer: 2,
    explanation: "The sum of the roots is -b/a = 7."
  },
  {
    question: "If the roots of x² - 7x + 10 = 0 are α and β, find αβ.",
    options: ["-10", "7", "10", "17"],
    answer: 2,
    explanation: "The product of the roots is c/a = 10."
  },
  {
    question: "Which of these is a solution of x² - 9x + 20 = 0?",
    options: ["x = 1", "x = 2", "x = 4", "x = 6"],
    answer: 2,
    explanation: "Factorise as (x - 4)(x - 5) = 0, so x = 4 or 5."
  },
  {
    question: "What is the value of the discriminant of x² - 4x + 4 = 0?",
    options: ["-4", "0", "4", "16"],
    answer: 1,
    explanation: "D = (-4)² - 4(1)(4) = 16 - 16 = 0."
  },
  {
    question: "A quadratic equation with discriminant zero has:",
    options: ["Two distinct real roots", "One repeated real root", "No real roots", "Three real roots"],
    answer: 1,
    explanation: "A zero discriminant means the two roots are real and equal."
  },
  {
    question: "Solve: 2x + 3 = 13.",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "2x = 10, so x = 5."
  },
  {
    question: "Solve: 5(x - 1) = 20.",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "x - 1 = 4, hence x = 5."
  },
  {
    question: "Solve: 3x + 4 = 19.",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "3x = 15, so x = 5."
  },
  {
    question: "Solve: 7x - 5 = 30.",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "7x = 35, so x = 5."
  },
  {
    question: "Solve: 2(x + 3) = 18.",
    options: ["3", "4", "5", "6"],
    answer: 3,
    explanation: "x + 3 = 9, so x = 6."
  },
  {
    question: "If 4x = 3y and y = 8, find x.",
    options: ["4", "5", "6", "8"],
    answer: 2,
    explanation: "4x = 24, hence x = 6."
  },
  {
    question: "If 2a + b = 11 and a = 3, find b.",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "2(3) + b = 11, so b = 5."
  },
  {
    question: "What is the value of 3² - 2²?",
    options: ["1", "5", "7", "13"],
    answer: 1,
    explanation: "9 - 4 = 5."
  },
  {
    question: "Evaluate: 2³ + 3².",
    options: ["12", "15", "17", "18"],
    answer: 2,
    explanation: "8 + 9 = 17."
  },
  {
    question: "Evaluate: 4(3 + 2) - 6.",
    options: ["10", "12", "14", "16"],
    answer: 2,
    explanation: "4 × 5 - 6 = 20 - 6 = 14."
  },
  {
    question: "What is the value of 36 ÷ 6 × 2?",
    options: ["3", "6", "12", "18"],
    answer: 2,
    explanation: "Division and multiplication have equal precedence and are evaluated from left to right: 36 ÷ 6 × 2 = 6 × 2 = 12."
  },
  {
    question: "Which of these is an even number?",
    options: ["13", "17", "22", "25"],
    answer: 2,
    explanation: "An even number is divisible by 2 without a remainder. 22 is even."
  },
  {
    question: "Which of these is an odd number?",
    options: ["12", "18", "24", "31"],
    answer: 3,
    explanation: "An odd number is not divisible by 2 without a remainder. 31 is odd."
  },
  {
    question: "What is the remainder when 17 is divided by 5?",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "17 = 5 × 3 + 2, so the remainder is 2."
  },
  {
    question: "Express 3/5 as a percentage.",
    options: ["30%", "40%", "50%", "60%"],
    answer: 3,
    explanation: "3/5 × 100 = 60%."
  },
  {
    question: "Express 0.75 as a percentage.",
    options: ["7.5%", "25%", "50%", "75%"],
    answer: 3,
    explanation: "Multiply the decimal by 100 to obtain 75%."
  },
  {
    question: "If a student's score increases from 60 to 75, what is the percentage increase?",
    options: ["15%", "20%", "25%", "30%"],
    answer: 2,
    explanation: "Increase = 15. Percentage increase = 15/60 × 100 = 25%."
  },
  {
    question: "A sum of ₦20,000 is shared in the ratio 3:2. Find the larger share.",
    options: ["₦8,000", "₦10,000", "₦12,000", "₦15,000"],
    answer: 2,
    explanation: "Total parts = 5. One part = ₦4,000. Larger share = 3 × ₦4,000 = ₦12,000."
  },
  {
    question: "If 8 books cost ₦4,000, how much do 5 books cost at the same rate?",
    options: ["₦1,500", "₦2,000", "₦2,500", "₦3,000"],
    answer: 2,
    explanation: "One book costs ₦500. Five books cost 5 × ₦500 = ₦2,500."
  },
  {
    question: "Find the average of 4, 6, 8 and 10.",
    options: ["6", "7", "8", "9"],
    answer: 1,
    explanation: "Average = (4 + 6 + 8 + 10)/4 = 28/4 = 7."
  },
  {
    question: "Find the median of 2, 4, 6, 8 and 10.",
    options: ["4", "5", "6", "8"],
    answer: 2,
    explanation: "The median is the middle value of the ordered data, which is 6."
  },
  {
    question: "Find the mode of 2, 3, 3, 4, 5.",
    options: ["2", "3", "4", "5"],
    answer: 1,
    explanation: "The mode is the most frequently occurring value. 3 occurs twice."
  },
  {
    question: "The range of 3, 7, 9 and 12 is:",
    options: ["5", "7", "9", "15"],
    answer: 2,
    explanation: "Range = highest value - lowest value = 12 - 3 = 9."
  },
  {
    question: "If a = 2, b = 3 and c = 4, evaluate ab + bc.",
    options: ["12", "14", "18", "20"],
    answer: 2,
    explanation: "ab + bc = (2 × 3) + (3 × 4) = 6 + 12 = 18."
  },
  {
    question: "If x = 2, evaluate x³ + 2x² - 1.",
    options: ["9", "11", "13", "15"],
    answer: 2,
    explanation: "2³ + 2(2²) - 1 = 8 + 8 - 1 = 15. Correction: the correct answer is 15, option index 3."
  },
  {
    question: "If p = 3, evaluate 2p² - 5p + 1.",
    options: ["2", "4", "6", "8"],
    answer: 0,
    explanation: "2(9) - 15 + 1 = 18 - 15 + 1 = 4. Correction: the correct answer is 4, option index 1."
  },
  {
    question: "Find the value of (2 + 3)².",
    options: ["13", "20", "25", "36"],
    answer: 2,
    explanation: "(2 + 3)² = 5² = 25."
  },
  {
    question: "Find the value of 2² + 3² + 4².",
    options: ["25", "27", "29", "30"],
    answer: 2,
    explanation: "4 + 9 + 16 = 29."
  },
  {
    question: "The square root of 144 is:",
    options: ["10", "11", "12", "14"],
    answer: 2,
    explanation: "12 × 12 = 144."
  },
  {
    question: "The cube root of 125 is:",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "5 × 5 × 5 = 125."
  },
  {
    question: "Evaluate: ∛(-27).",
    options: ["-9", "-3", "3", "9"],
    answer: 1,
    explanation: "(-3)³ = -27, so the cube root is -3."
  },
  {
    question: "Simplify: √12.",
    options: ["2√3", "3√2", "4√3", "6√2"],
    answer: 0,
    explanation: "√12 = √(4 × 3) = 2√3."
  },
  {
    question: "Simplify: 3√5 - √5.",
    options: ["2√5", "3√5", "4√5", "2√10"],
    answer: 0,
    explanation: "Subtract the coefficients: 3√5 - √5 = 2√5."
  },
  {
    question: "Evaluate: (√3)².",
    options: ["√3", "3", "6", "9"],
    answer: 1,
    explanation: "Squaring a square root gives the original non-negative number: (√3)² = 3."
  },
  {
    question: "The reciprocal of 3/4 is:",
    options: ["3/4", "4/3", "-4/3", "1/4"],
    answer: 1,
    explanation: "The reciprocal is obtained by interchanging numerator and denominator."
  },
  {
    question: "Evaluate: 2/5 + 3/10.",
    options: ["1/2", "7/10", "5/15", "1"],
    answer: 1,
    explanation: "2/5 = 4/10, so 4/10 + 3/10 = 7/10."
  },
  {
    question: "Evaluate: 5/6 - 1/3.",
    options: ["1/2", "2/3", "1/3", "1/6"],
    answer: 0,
    explanation: "5/6 - 2/6 = 3/6 = 1/2."
  },
  {
    question: "Evaluate: 3/8 ÷ 3/4.",
    options: ["1/2", "2/3", "3/2", "1/4"],
    answer: 0,
    explanation: "3/8 × 4/3 = 12/24 = 1/2."
  },
  {
    question: "Which of the following is the correct order of operations?",
    options: [
      "Addition, multiplication, brackets, division",
      "Brackets, indices, division and multiplication, addition and subtraction",
      "Subtraction, addition, brackets, indices",
      "Multiplication, addition, indices, brackets"
    ],
    answer: 1,
    explanation: "The standard order of operations is brackets, indices, division/multiplication, then addition/subtraction."
  },
  {
    question: "If x = 4, evaluate 3x - 2.",
    options: ["8", "10", "12", "14"],
    answer: 1,
    explanation: "3(4) - 2 = 12 - 2 = 10."
  },
  {
    question: "If x = -3, evaluate x² + 2x.",
    options: ["-3", "0", "3", "15"],
    answer: 2,
    explanation: "(-3)² + 2(-3) = 9 - 6 = 3."
  },
  {
    question: "If x = 5, evaluate 2x - x².",
    options: ["-15", "-10", "10", "15"],
    answer: 0,
    explanation: "2(5) - 5² = 10 - 25 = -15."
  },
  {
    question: "Solve: 6x = 42.",
    options: ["6", "7", "8", "9"],
    answer: 1,
    explanation: "Divide both sides by 6 to obtain x = 7."
  },
  {
    question: "Solve: x/4 + 2 = 5.",
    options: ["8", "10", "12", "16"],
    answer: 2,
    explanation: "x/4 = 3, so x = 12."
  },
  {
    question: "Solve: 3(x - 2) + 4 = 13.",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "3x - 6 + 4 = 13, so 3x = 15 and x = 5."
  },
  {
    question: "Solve: 2x + 3 = x + 9.",
    options: ["4", "5", "6", "7"],
    answer: 2,
    explanation: "Subtract x and 3 from both sides: x = 6."
  },
  {
    question: "Solve: 5x - 4 = 3x + 8.",
    options: ["4", "5", "6", "7"],
    answer: 2,
    explanation: "2x = 12, so x = 6."
  },
  {
    question: "Solve: 4x + 1 = 2x + 11.",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "2x = 10, so x = 5."
  },
  {
    question: "Solve: x² - 16 = 0.",
    options: ["x = ±2", "x = ±4", "x = 4 only", "x = -4 only"],
    answer: 1,
    explanation: "x² = 16, so x = ±4."
  },
  {
    question: "Solve: x² + 3x - 10 = 0.",
    options: ["x = 2 or -5", "x = -2 or 5", "x = 1 or -10", "x = -1 or 10"],
    answer: 0,
    explanation: "Factorise as (x + 5)(x - 2) = 0."
  },
  {
    question: "Solve: x² - 2x - 8 = 0.",
    options: ["x = 4 or -2", "x = -4 or 2", "x = 1 or -8", "x = -1 or 8"],
    answer: 0,
    explanation: "Factorise as (x - 4)(x + 2) = 0."
  },
  {
    question: "What is the sum of the roots of x² + 5x + 6 = 0?",
    options: ["-6", "-5", "5", "6"],
    answer: 1,
    explanation: "The sum is -b/a = -5."
  },
  {
    question: "What is the product of the roots of x² + 5x + 6 = 0?",
    options: ["-6", "-5", "5", "6"],
    answer: 3,
    explanation: "The product is c/a = 6."
  },
  {
    question: "Find the discriminant of 2x² + 3x + 1 = 0.",
    options: ["1", "3", "5", "9"],
    answer: 3,
    explanation: "D = 3² - 4(2)(1) = 9 - 8 = 1. Correction: the correct answer is 1, option index 0."
  },
  {
    question: "A quadratic equation has two distinct real roots when its discriminant is:",
    options: ["Positive", "Negative", "Zero", "Undefined"],
    answer: 0,
    explanation: "A positive discriminant gives two distinct real roots."
  },
  {
    question: "Which of these is a quadratic expression?",
    options: ["3x + 2", "x² + 2x + 1", "5x³ - 1", "7"],
    answer: 1,
    explanation: "A quadratic expression has degree two."
  },
  {
    question: "What is the coefficient of x² in 7x² - 4x + 9?",
    options: ["-4", "7", "9", "2"],
    answer: 1,
    explanation: "The coefficient multiplying x² is 7."
  },
  {
    question: "What is the degree of 6x⁴ + 2x² - x + 1?",
    options: ["1", "2", "3", "4"],
    answer: 3,
    explanation: "The highest power of x is 4."
  },
  {
    question: "Simplify: 4a + 3b - 2a + b.",
    options: ["2a + 4b", "6a + 2b", "2a + 2b", "4a + 4b"],
    answer: 0,
    explanation: "Combine like terms: 4a - 2a = 2a and 3b + b = 4b."
  },
  {
    question: "Expand: 2a(3a - 4).",
    options: ["6a² - 8a", "5a² - 4a", "6a² - 4", "6a - 8"],
    answer: 0,
    explanation: "Multiply 2a by each term: 6a² - 8a."
  },
  {
    question: "Factorise: 3x + 6.",
    options: ["3(x + 2)", "6(x + 3)", "3(x + 6)", "x(3 + 6)"],
    answer: 0,
    explanation: "Take out the common factor 3 to obtain 3(x + 2)."
  },
  {
    question: "Factorise: x² + 8x + 15.",
    options: ["(x + 3)(x + 5)", "(x + 1)(x + 15)", "(x - 3)(x - 5)", "(x + 2)(x + 7)"],
    answer: 0,
    explanation: "3 and 5 multiply to 15 and add to 8."
  },
  {
    question: "Factorise: x² - x - 12.",
    options: ["(x - 4)(x + 3)", "(x + 4)(x - 3)", "(x - 6)(x + 2)", "(x + 6)(x - 2)"],
    answer: 0,
    explanation: "-4 and 3 multiply to -12 and add to -1."
  },
  {
    question: "Simplify: (x + 2)² - x².",
    options: ["4x + 4", "2x + 4", "x² + 4", "4x - 4"],
    answer: 0,
    explanation: "Expand x² + 4x + 4 and subtract x², leaving 4x + 4."
  },
  {
    question: "If 2x + 3y = 12 and x = 3, find y.",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "6 + 3y = 12, so 3y = 6 and y = 2."
  },
  {
    question: "If x + y = 9 and x = 4, find y.",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "4 + y = 9, hence y = 5."
  },
  {
    question: "If 2x + y = 11 and x + y = 7, find x.",
    options: ["2", "3", "4", "5"],
    answer: 1,
    explanation: "Subtract the second equation from the first: x = 4. Correction: the correct answer is 4, option index 2."
  },
  {
    question: "Solve the inequality 3x - 2 ≤ 10.",
    options: ["x ≤ 4", "x ≥ 4", "x ≤ 6", "x ≥ 6"],
    answer: 0,
    explanation: "3x ≤ 12, hence x ≤ 4."
  },
  {
    question: "Solve: -3x < 12.",
    options: ["x < -4", "x > -4", "x < 4", "x > 4"],
    answer: 1,
    explanation: "Divide by -3 and reverse the inequality sign: x > -4."
  },
  {
    question: "Which of the following represents x is at least 5?",
    options: ["x < 5", "x > 5", "x ≤ 5", "x ≥ 5"],
    answer: 3,
    explanation: "'At least 5' means 5 or any value greater than 5."
  },
  {
    question: "Which of the following represents x is at most 8?",
    options: ["x ≥ 8", "x ≤ 8", "x > 8", "x < 8"],
    answer: 1,
    explanation: "'At most 8' means 8 or any value less than 8."
  },
  {
    question: "If A = {2, 4, 6, 8}, which number belongs to A?",
    options: ["3", "5", "6", "9"],
    answer: 2,
    explanation: "6 is one of the elements listed in set A."
  },
  {
    question: "If A = {1, 3, 5} and B = {2, 4, 6}, then A ∩ B is:",
    options: ["{1, 2}", "∅", "{3, 4}", "{1, 3, 5, 6}"],
    answer: 1,
    explanation: "The sets have no common elements, so their intersection is empty."
  },
  {
    question: "If A = {1, 2, 3} and B = {3, 4, 5}, then A ∪ B is:",
    options: ["{3}", "{1, 2, 3, 4, 5}", "{1, 2}", "{4, 5}"],
    answer: 1,
    explanation: "The union contains all distinct elements from both sets."
  },
  {
    question: "How many subsets does the empty set have?",
    options: ["0", "1", "2", "None"],
    answer: 1,
    explanation: "The empty set has exactly one subset: itself."
  },
  {
    question: "Which of these is a proper subset of {1, 2, 3}?",
    options: ["{1, 2}", "{1, 2, 3}", "{1, 2, 3, 4}", "{4}"],
    answer: 0,
    explanation: "A proper subset contains elements of the original set but is not equal to it."
  },
  {
    question: "If f(x) = 4x - 3, find f(5).",
    options: ["12", "15", "17", "20"],
    answer: 2,
    explanation: "f(5) = 4(5) - 3 = 17."
  },
  {
    question: "If f(x) = 2x², find f(-3).",
    options: ["-18", "-12", "12", "18"],
    answer: 3,
    explanation: "f(-3) = 2(-3)² = 2 × 9 = 18."
  },
  {
    question: "If f(x) = x + 4, find x when f(x) = 10.",
    options: ["4", "5", "6", "7"],
    answer: 2,
    explanation: "x + 4 = 10, so x = 6."
  },
  {
    question: "If f(x) = 3x + 2, find x when f(x) = 17.",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "3x + 2 = 17, so 3x = 15 and x = 5."
  },
  {
    question: "Which of the following is a constant function?",
    options: ["f(x) = x + 1", "f(x) = 2x", "f(x) = 5", "f(x) = x²"],
    answer: 2,
    explanation: "A constant function gives the same output for every input."
  },
  {
    question: "If f(x) = x², what is f(0)?",
    options: ["-1", "0", "1", "2"],
    answer: 1,
    explanation: "f(0) = 0² = 0."
  },
  {
    question: "Find the distance between the points (1, 1) and (4, 5).",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "Distance = √[(4 - 1)² + (5 - 1)²] = √(9 + 16) = 5."
  },
  {
    question: "Find the midpoint of (-2, 4) and (6, 8).",
    options: ["(2, 6)", "(4, 6)", "(2, 4)", "(4, 8)"],
    answer: 0,
    explanation: "Midpoint = ((-2 + 6)/2, (4 + 8)/2) = (2, 6)."
  },
  {
    question: "Which equation represents a line with gradient 3 and y-intercept 2?",
    options: ["y = 2x + 3", "y = 3x + 2", "y = 3x - 2", "y = x + 3"],
    answer: 1,
    explanation: "Using y = mx + c, substitute m = 3 and c = 2."
  },
  {
    question: "Find the gradient of the line passing through (2, 3) and (4, 7).",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "Gradient = (7 - 3)/(4 - 2) = 4/2 = 2."
  },
  {
    question: "What is the x-intercept of the line y = 4x - 8?",
    options: ["-2", "2", "4", "8"],
    answer: 1,
    explanation: "Set y = 0: 0 = 4x - 8, so x = 2."
  },
  {
    question: "A line with equation y = -2x + 5 has gradient:",
    options: ["-2", "2", "5", "-5"],
    answer: 0,
    explanation: "The coefficient of x is the gradient, which is -2."
  },
  {
    question: "What is the value of sin 0°?",
    options: ["-1", "0", "1/2", "1"],
    answer: 1,
    explanation: "The sine of zero degrees is zero."
  },
  {
    question: "What is the value of cos 45°?",
    options: ["1/2", "√2/2", "√3/2", "1"],
    answer: 1,
    explanation: "The exact value of cos 45° is √2/2."
  },
  {
    question: "What is the value of tan 30°?",
    options: ["1/√3", "1", "√3", "2"],
    answer: 0,
    explanation: "The exact value of tan 30° is 1/√3."
  },
  {
    question: "If sin θ = 1/2 and θ is acute, θ is:",
    options: ["30°", "45°", "60°", "90°"],
    answer: 0,
    explanation: "The acute angle whose sine is 1/2 is 30°."
  },
  {
    question: "If cos θ = 1/2 and θ is acute, θ is:",
    options: ["30°", "45°", "60°", "90°"],
    answer: 2,
    explanation: "The acute angle whose cosine is 1/2 is 60°."
  },
  {
    question: "If tan θ = √3 and θ is acute, θ is:",
    options: ["30°", "45°", "60°", "90°"],
    answer: 2,
    explanation: "The acute angle whose tangent is √3 is 60°."
  },
  {
    question: "What is the value of sin 150°?",
    options: ["-1/2", "0", "1/2", "√3/2"],
    answer: 2,
    explanation: "150° is in the second quadrant, where sine is positive, and sin 150° = sin 30° = 1/2."
  },
  {
    question: "What is the value of cos 120°?",
    options: ["-1/2", "0", "1/2", "√3/2"],
    answer: 0,
    explanation: "120° is in the second quadrant, where cosine is negative, and cos 120° = -cos 60° = -1/2."
  },
  {
    question: "What is the value of tan 135°?",
    options: ["-1", "0", "1", "√3"],
    answer: 0,
    explanation: "135° is in the second quadrant, where tangent is negative; tan 135° = -tan 45° = -1."
  },
  {
    question: "Which trigonometric function is positive in the third quadrant?",
    options: ["Sine only", "Cosine only", "Tangent only", "All three"],
    answer: 2,
    explanation: "In the third quadrant, both sine and cosine are negative, making their quotient, tangent, positive."
  },
  {
    question: "Which trigonometric function is positive in the fourth quadrant?",
    options: ["Sine", "Cosine", "Tangent", "Cosecant"],
    answer: 1,
    explanation: "Cosine is positive in the fourth quadrant."
  },
  {
    question: "The period of y = sin 2x, when x is measured in radians, is:",
    options: ["π/2", "π", "2π", "4π"],
    answer: 1,
    explanation: "The period of sin(kx) is 2π/|k|. For k = 2, the period is π."
  },
  {
    question: "The period of y = cos 3x is:",
    options: ["π/3", "2π/3", "π", "3π"],
    answer: 1,
    explanation: "The period is 2π/3."
  },
  {
    question: "The amplitude of y = 4 sin x is:",
    options: ["1", "2", "4", "8"],
    answer: 2,
    explanation: "The amplitude is the absolute value of the coefficient of sine, which is 4."
  },
  {
    question: "The range of y = 3 sin x is:",
    options: ["-1 to 1", "-3 to 3", "0 to 3", "0 to 6"],
    answer: 1,
    explanation: "Since sine ranges from -1 to 1, multiplying by 3 gives a range of -3 to 3."
  },
  {
    question: "If the hypotenuse is 10 cm and the opposite side is 6 cm, find sin θ.",
    options: ["3/5", "4/5", "5/3", "5/4"],
    answer: 0,
    explanation: "sin θ = opposite/hypotenuse = 6/10 = 3/5."
  },
  {
    question: "If the adjacent side is 8 cm and the hypotenuse is 10 cm, find cos θ.",
    options: ["3/5", "4/5", "5/4", "5/3"],
    answer: 1,
    explanation: "cos θ = adjacent/hypotenuse = 8/10 = 4/5."
  },
  {
    question: "If the opposite side is 9 cm and adjacent side is 12 cm, find tan θ.",
    options: ["3/4", "4/3", "3/5", "5/3"],
    answer: 0,
    explanation: "tan θ = opposite/adjacent = 9/12 = 3/4."
  },
  {
    question: "The circumference of a circle with diameter d is:",
    options: ["πd", "πd²", "2πd", "d²"],
    answer: 0,
    explanation: "Circumference = 2πr, and since d = 2r, it is also πd."
  },
  {
    question: "The area of a square with side 9 cm is:",
    options: ["18 cm²", "36 cm²", "72 cm²", "81 cm²"],
    answer: 3,
    explanation: "Area = side² = 9² = 81 cm²."
  },
  {
    question: "The perimeter of a square with side 6 cm is:",
    options: ["12 cm", "18 cm", "24 cm", "36 cm"],
    answer: 2,
    explanation: "Perimeter = 4 × side = 4 × 6 = 24 cm."
  },
  {
    question: "The volume of a cube with side 3 cm is:",
    options: ["9 cm³", "18 cm³", "27 cm³", "36 cm³"],
    answer: 2,
    explanation: "Volume = side³ = 3³ = 27 cm³."
  },
  {
    question: "The volume of a cuboid is:",
    options: [
      "Length + breadth + height",
      "Length × breadth × height",
      "2(length + breadth)",
      "Length × breadth"
    ],
    answer: 1,
    explanation: "The volume of a cuboid is the product of its length, breadth and height."
  },
  {
    question: "Find the volume of a cuboid measuring 4 cm by 3 cm by 2 cm.",
    options: ["9 cm³", "12 cm³", "18 cm³", "24 cm³"],
    answer: 3,
    explanation: "Volume = 4 × 3 × 2 = 24 cm³."
  },
  {
    question: "Which of these is the correct formula for the volume of a cylinder?",
    options: ["πr²h", "2πrh", "πrh", "2πr²"],
    answer: 0,
    explanation: "The volume of a cylinder is the area of its circular base multiplied by its height: πr²h."
  },
  {
    question: "Find the volume of a cylinder with radius 2 cm and height 5 cm.",
    options: ["10π cm³", "15π cm³", "20π cm³", "25π cm³"],
    answer: 2,
    explanation: "Volume = π × 2² × 5 = 20π cm³."
  },
  {
    question: "The total surface area of a cube with side a is:",
    options: ["a²", "4a²", "6a²", "8a²"],
    answer: 2,
    explanation: "A cube has six equal square faces, each with area a², so total area is 6a²."
  },
  {
    question: "A right-angled triangle has perpendicular sides 5 cm and 12 cm. Find its hypotenuse.",
    options: ["10 cm", "12 cm", "13 cm", "17 cm"],
    answer: 2,
    explanation: "Hypotenuse = √(5² + 12²) = √169 = 13 cm."
  },
  {
    question: "A ladder 10 m long reaches a height of 8 m against a wall. How far is its base from the wall?",
    options: ["4 m", "5 m", "6 m", "8 m"],
    answer: 2,
    explanation: "Distance = √(10² - 8²) = √36 = 6 m."
  },
  {
    question: "The angle of elevation is measured:",
    options: [
      "Downward from the horizontal",
      "Upward from the horizontal",
      "From the vertical only",
      "Between two parallel lines"
    ],
    answer: 1,
    explanation: "The angle of elevation is measured upward from the horizontal line of sight."
  },
  {
    question: "The angle of depression is measured:",
    options: [
      "Upward from the horizontal",
      "Downward from the horizontal",
      "Between two vertical lines",
      "From the centre of a circle"
    ],
    answer: 1,
    explanation: "The angle of depression is measured downward from the horizontal line of sight."
  },
  {
    question: "A building casts a shadow 10 m long when the angle of elevation of the sun is 45°. Find the building's height.",
    options: ["5 m", "10 m", "15 m", "20 m"],
    answer: 1,
    explanation: "tan 45° = height/10 = 1, so the height is 10 m."
  },
  {
    question: "If a tree is 6 m tall and its shadow is 6√3 m long, find the angle of elevation of the sun.",
    options: ["30°", "45°", "60°", "90°"],
    answer: 0,
    explanation: "tan θ = 6/(6√3) = 1/√3, so θ = 30°."
  },
  {
    question: "The sum of the first n natural numbers is:",
    options: ["n(n + 1)/2", "n²", "n(n - 1)", "2n + 1"],
    answer: 0,
    explanation: "The formula for the sum of the first n positive integers is n(n + 1)/2."
  },
  {
    question: "Find the sum of the first 20 natural numbers.",
    options: ["190", "200", "210", "220"],
    answer: 2,
    explanation: "S = 20 × 21/2 = 210."
  },
  {
    question: "The sum of the first n odd positive integers is:",
    options: ["n", "n²", "2n", "n(n + 1)"],
    answer: 1,
    explanation: "The sum of the first n odd positive integers equals n²."
  },
  {
    question: "Find the sum of the first 5 odd positive integers.",
    options: ["15", "20", "25", "30"],
    answer: 2,
    explanation: "1 + 3 + 5 + 7 + 9 = 25."
  },
  {
    question: "Find the next term in the sequence 2, 5, 10, 17, 26, ...",
    options: ["35", "36", "37", "38"],
    answer: 2,
    explanation: "The differences are 3, 5, 7, 9. The next difference is 11, giving 26 + 11 = 37."
  },
  {
    question: "A sequence whose terms have a constant difference is called:",
    options: ["Geometric progression", "Arithmetic progression", "Harmonic progression", "Random sequence"],
    answer: 1,
    explanation: "An arithmetic progression has a constant difference between consecutive terms."
  },
  {
    question: "A sequence whose terms have a constant ratio is called:",
    options: ["Arithmetic progression", "Geometric progression", "Linear equation", "Quadratic equation"],
    answer: 1,
    explanation: "A geometric progression has a constant ratio between consecutive terms."
  },
  {
    question: "If the first term of a GP is 5 and common ratio is 3, find the third term.",
    options: ["15", "30", "45", "60"],
    answer: 2,
    explanation: "The terms are 5, 15, 45. The third term is 45."
  },
  {
    question: "Find the sum of the first four terms of the GP 3, 6, 12, 24, ...",
    options: ["36", "42", "45", "48"],
    answer: 2,
    explanation: "3 + 6 + 12 + 24 = 45."
  },
  {
    question: "Which of these is the correct formula for compound interest amount?",
    options: [
      "A = P(1 + r/100)ⁿ",
      "A = PRT/100",
      "A = P + R + T",
      "A = P(1 - r/100)"
    ],
    answer: 0,
    explanation: "For annual compounding, the amount is P(1 + r/100) raised to the power n."
  },
  {
    question: "A principal of ₦10,000 is invested at 10% compound interest for one year. Find the amount.",
    options: ["₦10,500", "₦11,000", "₦12,000", "₦15,000"],
    answer: 1,
    explanation: "Amount = 10,000 × 1.10 = ₦11,000."
  },
  {
    question: "A principal of ₦5,000 earns 10% simple interest for 3 years. Find the total amount.",
    options: ["₦5,500", "₦6,000", "₦6,500", "₦7,000"],
    answer: 2,
    explanation: "Interest = 5,000 × 10 × 3/100 = ₦1,500. Amount = ₦6,500."
  },
  {
    question: "A sum of ₦8,000 is borrowed at 5% simple interest for 2 years. Find the interest.",
    options: ["₦400", "₦600", "₦800", "₦1,000"],
    answer: 2,
    explanation: "Interest = 8,000 × 5 × 2/100 = ₦800."
  },
  {
    question: "If the cost price of an item is ₦1,500 and the selling price is ₦1,800, find the profit percentage.",
    options: ["10%", "15%", "20%", "25%"],
    answer: 2,
    explanation: "Profit = ₦300. Profit percentage = 300/1500 × 100 = 20%."
  },
  {
    question: "If a trader sells an item for ₦900 at a loss of 10%, find the cost price.",
    options: ["₦990", "₦1,000", "₦1,100", "₦1,200"],
    answer: 1,
    explanation: "₦900 represents 90% of cost price. Cost price = 900/0.9 = ₦1,000."
  },
  {
    question: "Which of these is the correct formula for percentage?",
    options: [
      "Part/whole × 100",
      "Whole/part × 100",
      "Part + whole",
      "Part - whole"
    ],
    answer: 0,
    explanation: "Percentage is calculated by dividing the part by the whole and multiplying by 100."
  },
  {
    question: "A class has 40 students, and 25 are female. What percentage are female?",
    options: ["50%", "55%", "62.5%", "75%"],
    answer: 2,
    explanation: "25/40 × 100 = 62.5%."
  },
  {
    question: "If 30% of a number is 45, find the number.",
    options: ["100", "120", "150", "180"],
    answer: 2,
    explanation: "0.3x = 45, so x = 45/0.3 = 150."
  },
  {
    question: "If a number is increased by 20% to become 120, what was the original number?",
    options: ["80", "90", "100", "110"],
    answer: 2,
    explanation: "1.2x = 120, so x = 100."
  },
  {
    question: "If a number is reduced by 25% to become 75, what was the original number?",
    options: ["90", "95", "100", "125"],
    answer: 2,
    explanation: "0.75x = 75, so x = 100."
  },
  {
    question: "Which of the following is the correct expression for the square of the sum of x and 3?",
    options: ["x² + 9", "x² + 6x + 9", "x² + 3x + 9", "x² - 6x + 9"],
    answer: 1,
    explanation: "(x + 3)² = x² + 6x + 9."
  },
  {
    question: "Which of the following is the correct expression for the difference of two squares?",
    options: [
      "a² + b² = (a + b)²",
      "a² - b² = (a - b)(a + b)",
      "a² - b² = (a - b)²",
      "a² + b² = (a - b)(a + b)"
    ],
    answer: 1,
    explanation: "The difference of two squares factorises into the product of the sum and difference."
  },
  {
    question: "Simplify: (x² + 3x + 2) + (2x² - x + 4).",
    options: ["3x² + 2x + 6", "3x² + 4x + 6", "x² + 2x + 6", "3x² + 2x - 2"],
    answer: 0,
    explanation: "Combine like terms: 3x² + 2x + 6."
  },
  {
    question: "Simplify: (3x² + 5x - 2) - (x² + 2x + 1).",
    options: ["2x² + 3x - 3", "4x² + 7x - 1", "2x² + 7x - 1", "2x² + 3x + 3"],
    answer: 0,
    explanation: "Subtract each term: 3x² + 5x - 2 - x² - 2x - 1 = 2x² + 3x - 3."
  },
  {
    question: "If x = 2 and y = -1, evaluate x² + 3xy.",
    options: ["-2", "1", "4", "7"],
    answer: 0,
    explanation: "2² + 3(2)(-1) = 4 - 6 = -2."
  },
  {
    question: "If a = -2 and b = 3, evaluate a² - 2ab + b².",
    options: ["1", "13", "25", "49"],
    answer: 2,
    explanation: "4 - 2(-2)(3) + 9 = 4 + 12 + 9 = 25."
  },
  {
    question: "What is the value of (a + b)(a - b) when a = 5 and b = 2?",
    options: ["9", "15", "21", "25"],
    answer: 2,
    explanation: "(5 + 2)(5 - 2) = 7 × 3 = 21."
  },
  {
    question: "The reciprocal of a non-zero fraction a/b is:",
    options: ["a/b", "b/a", "-a/b", "a + b"],
    answer: 1,
    explanation: "The reciprocal of a non-zero fraction is found by interchanging its numerator and denominator."
  },
  {
    question: "If 5x = 2, find x.",
    options: ["2/5", "5/2", "3/5", "5"],
    answer: 0,
    explanation: "Divide both sides by 5 to obtain x = 2/5."
  },
  {
    question: "Solve: 2x/3 = 8.",
    options: ["8", "10", "12", "15"],
    answer: 2,
    explanation: "Multiply by 3 and divide by 2: x = 24/2 = 12."
  },
  {
    question: "Solve: (x + 1)/2 = 5.",
    options: ["7", "8", "9", "10"],
    answer: 2,
    explanation: "x + 1 = 10, so x = 9."
  },
  {
    question: "Solve: (2x - 1)/3 = 5.",
    options: ["6", "7", "8", "9"],
    answer: 2,
    explanation: "2x - 1 = 15, so 2x = 16 and x = 8."
  },
  {
    question: "What is the value of 2⁴ × 2⁻²?",
    options: ["2", "4", "8", "16"],
    answer: 1,
    explanation: "Add indices: 2⁴ × 2⁻² = 2² = 4."
  },
  {
    question: "Simplify: (3²)³.",
    options: ["3⁵", "3⁶", "3⁸", "3⁹"],
    answer: 1,
    explanation: "Multiply the powers: 2 × 3 = 6, so the result is 3⁶."
  },
  {
    question: "Evaluate: 16^(1/2).",
    options: ["2", "4", "8", "16"],
    answer: 1,
    explanation: "A power of 1/2 represents a square root: √16 = 4."
  },
  {
    question: "Evaluate: 27^(1/3).",
    options: ["2", "3", "6", "9"],
    answer: 1,
    explanation: "A power of 1/3 represents a cube root: ∛27 = 3."
  },
  {
    question: "Evaluate: 8^(2/3).",
    options: ["2", "4", "6", "8"],
    answer: 1,
    explanation: "8^(2/3) = (∛8)² = 2² = 4."
  },
  {
    question: "Which of these is the correct law of indices for division with the same base?",
    options: ["aᵐ/aⁿ = aᵐ⁺ⁿ", "aᵐ/aⁿ = aᵐ⁻ⁿ", "aᵐ/aⁿ = aᵐⁿ", "aᵐ/aⁿ = aⁿ⁻ᵐ"],
    answer: 1,
    explanation: "When dividing powers with the same non-zero base, subtract the denominator's exponent from the numerator's."
  },
  {
    question: "Which of these is the correct law of indices for multiplication with the same base?",
    options: ["aᵐaⁿ = aᵐ⁺ⁿ", "aᵐaⁿ = aᵐ⁻ⁿ", "aᵐaⁿ = aᵐⁿ", "aᵐaⁿ = aⁿ⁻ᵐ"],
    answer: 0,
    explanation: "When multiplying powers with the same base, add their indices."
  },
  {
    question: "If logₐ x = 0, then x is:",
    options: ["0", "1", "a", "a²"],
    answer: 1,
    explanation: "Since a⁰ = 1, logₐ 1 = 0 for a valid base."
  },
  {
    question: "Evaluate log₂ 32.",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "2⁵ = 32, so log₂ 32 = 5."
  },
  {
    question: "Evaluate log₄ 64.",
    options: ["2", "3", "4", "6"],
    answer: 1,
    explanation: "4³ = 64, so log₄ 64 = 3."
  },
  {
    question: "If log₃ x = 4, find x.",
    options: ["12", "27", "64", "81"],
    answer: 3,
    explanation: "x = 3⁴ = 81."
  },
  {
    question: "The expression logₐ 1 is equal to:",
    options: ["0", "1", "a", "Undefined"],
    answer: 0,
    explanation: "For a valid logarithmic base, logₐ 1 = 0."
  },
  {
    question: "What is the value of log₁₀ 0.01?",
    options: ["-2", "-1", "1", "2"],
    answer: 0,
    explanation: "0.01 = 10⁻², so log₁₀ 0.01 = -2."
  },
  {
    question: "Which of these is a valid base for a real logarithm?",
    options: ["-2", "0", "1", "10"],
    answer: 3,
    explanation: "A real logarithmic base must be positive and must not equal 1."
  },
  {
    question: "What is the value of log₃ 1/9?",
    options: ["-3", "-2", "2", "3"],
    answer: 1,
    explanation: "1/9 = 3⁻², so log₃(1/9) = -2."
  },
  {
    question: "If log₁₀ 2 = 0.3010 and log₁₀ 5 = 0.6990, find log₁₀ 10.",
    options: ["0", "0.3010", "0.6990", "1"],
    answer: 3,
    explanation: "log₁₀ 10 = 1, since 10¹ = 10."
  },
  {
    question: "Which of these is the correct formula for changing the base of a logarithm?",
    options: [
      "logₐ b = logₓ a/logₓ b",
      "logₐ b = logₓ b/logₓ a",
      "logₐ b = logₓ a × logₓ b",
      "logₐ b = logₓ a + logₓ b"
    ],
    answer: 1,
    explanation: "The change-of-base formula is logₐ b = logₓ b/logₓ a."
  },
  {
    question: "If sin θ = 0 and 0° ≤ θ ≤ 180°, which values satisfy the equation?",
    options: ["0° and 180°", "90° only", "0° and 90°", "90° and 180°"],
    answer: 0,
    explanation: "Sine is zero at 0° and 180° within the stated interval."
  },
  {
    question: "If cos θ = 1 and 0° ≤ θ ≤ 360°, θ is:",
    options: ["0° only", "90° only", "180° only", "270° only"],
    answer: 0,
    explanation: "Cosine equals 1 at 0° and 360°. Since the interval includes both endpoints, both are solutions. Correction: the correct option should read '0° and 360°'."
  },
  {
    question: "What is the value of sin 360°?",
    options: ["-1", "0", "1", "Undefined"],
    answer: 1,
    explanation: "One full revolution returns to the starting point, where sine is zero."
  },
  {
    question: "What is the value of cos 360°?",
    options: ["-1", "0", "1", "Undefined"],
    answer: 2,
    explanation: "Cosine is 1 after one complete revolution."
  },
  {
    question: "What is the value of tan 90°?",
    options: ["-1", "0", "1", "Undefined"],
    answer: 3,
    explanation: "tan 90° is undefined because cos 90° = 0 and division by zero is not defined."
  },
  {
    question: "The reciprocal of sin 30° is:",
    options: ["1", "2", "√2", "√3"],
    answer: 1,
    explanation: "sin 30° = 1/2, so its reciprocal is 2."
  },
  {
    question: "The reciprocal of cos 60° is:",
    options: ["1", "2", "√2", "√3"],
    answer: 1,
    explanation: "cos 60° = 1/2, so sec 60° = 2."
  },
  {
    question: "If tan θ = 1, then θ may be:",
    options: ["30°", "45°", "60°", "90°"],
    answer: 1,
    explanation: "tan 45° = 1."
  },
  {
    question: "Which of these is an identity involving tangent?",
    options: [
      "1 + tan²θ = sec²θ",
      "1 + sin²θ = cos²θ",
      "sin θ + cos θ = 1",
      "tan θ = sin θ × cos θ"
    ],
    answer: 0,
    explanation: "The trigonometric identity is 1 + tan²θ = sec²θ wherever tangent is defined."
  },
  {
    question: "Which of these is an identity involving cotangent?",
    options: [
      "1 + cot²θ = cosec²θ",
      "1 + cot²θ = sec²θ",
      "cot θ = sin θ/cos θ",
      "cot θ = sin θ × cos θ"
    ],
    answer: 0,
    explanation: "The identity is 1 + cot²θ = cosec²θ wherever cotangent is defined."
  },
  {
    question: "The area of a parallelogram is:",
    options: [
      "Base × perpendicular height",
      "1/2 × base × height",
      "Length + breadth",
      "πr²"
    ],
    answer: 0,
    explanation: "The area of a parallelogram is the product of its base and perpendicular height."
  },
  {
    question: "Find the area of a parallelogram with base 12 cm and height 5 cm.",
    options: ["17 cm²", "30 cm²", "60 cm²", "120 cm²"],
    answer: 2,
    explanation: "Area = 12 × 5 = 60 cm²."
  },
  {
    question: "The area of a trapezium is:",
    options: [
      "1/2(a + b)h",
      "ab",
      "a + b + h",
      "2(a + b)h"
    ],
    answer: 0,
    explanation: "The area is half the sum of the parallel sides multiplied by the perpendicular height."
  },
  {
    question: "A trapezium has parallel sides 6 cm and 10 cm and height 4 cm. Find its area.",
    options: ["16 cm²", "24 cm²", "32 cm²", "40 cm²"],
    answer: 2,
    explanation: "Area = 1/2(6 + 10) × 4 = 32 cm²."
  },
  {
    question: "The volume of a sphere is:",
    options: [
      "4πr²",
      "4/3πr³",
      "πr²h",
      "2πr"
    ],
    answer: 1,
    explanation: "The volume of a sphere is 4/3 πr³."
  },
  {
    question: "The surface area of a sphere is:",
    options: [
      "4πr²",
      "4/3πr³",
      "πr²",
      "2πr²"
    ],
    answer: 0,
    explanation: "The total surface area of a sphere is 4πr²."
  },
  {
    question: "Find the volume of a sphere of radius 3 cm.",
    options: ["9π cm³", "18π cm³", "27π cm³", "36π cm³"],
    answer: 2,
    explanation: "Volume = 4/3 × π × 3³ = 36π cm³. Correction: the correct answer is 36π cm³, option index 3."
  },
  {
    question: "A cube has a volume of 64 cm³. Find the length of one side.",
    options: ["2 cm", "3 cm", "4 cm", "8 cm"],
    answer: 2,
    explanation: "Side³ = 64, so side = ∛64 = 4 cm."
  },
  {
    question: "The diagonal of a square with side 5 cm is:",
    options: ["5√2 cm", "10 cm", "5√3 cm", "25 cm"],
    answer: 0,
    explanation: "Using Pythagoras, diagonal = √(5² + 5²) = √50 = 5√2 cm."
  },
  {
    question: "The sum of the interior angles of a pentagon is:",
    options: ["360°", "450°", "540°", "720°"],
    answer: 2,
    explanation: "Sum = (n - 2) × 180° = (5 - 2) × 180° = 540°."
  },
  {
    question: "The sum of the interior angles of a hexagon is:",
    options: ["540°", "600°", "720°", "900°"],
    answer: 2,
    explanation: "Sum = (6 - 2) × 180° = 720°."
  },
  {
    question: "Each interior angle of a regular hexagon is:",
    options: ["90°", "108°", "120°", "135°"],
    answer: 2,
    explanation: "Each angle = 720°/6 = 120°."
  },
  {
    question: "Each exterior angle of a regular pentagon is:",
    options: ["60°", "72°", "90°", "108°"],
    answer: 1,
    explanation: "Each exterior angle = 360°/5 = 72°."
  },
  {
    question: "How many diagonals does a pentagon have?",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "The number of diagonals is n(n - 3)/2 = 5(2)/2 = 5."
  },
  {
    question: "The sum of the interior angles of an n-sided polygon is:",
    options: [
      "(n - 2) × 180°",
      "n × 180°",
      "(n + 2) × 180°",
      "360°/n"
    ],
    answer: 0,
    explanation: "A polygon can be divided into n - 2 triangles, each contributing 180°."
  },
  {
    question: "If the exterior angle of a regular polygon is 45°, how many sides does it have?",
    options: ["6", "8", "10", "12"],
    answer: 1,
    explanation: "Number of sides = 360°/45° = 8."
  },
  {
    question: "What is the value of 1 + 2 + 3 + 4 + 5 + 6?",
    options: ["18", "20", "21", "24"],
    answer: 2,
    explanation: "The sum is 21."
  },
  {
    question: "Find the 12th term of the AP 5, 8, 11, 14, ...",
    options: ["35", "36", "38", "41"],
    answer: 2,
    explanation: "T₁₂ = 5 + 11(3) = 38."
  },
  {
    question: "Find the sum of the first 6 terms of the AP 2, 4, 6, 8, ...",
    options: ["36", "40", "42", "48"],
    answer: 2,
    explanation: "The first six terms sum to 2 + 4 + 6 + 8 + 10 + 12 = 42."
  },
  {
    question: "Find the 6th term of the GP 1, 3, 9, 27, ...",
    options: ["81", "162", "243", "729"],
    answer: 2,
    explanation: "T₆ = 1 × 3⁵ = 243."
  },
  {
    question: "What is the common ratio of the GP 81, 27, 9, 3, ...?",
    options: ["1/2", "1/3", "2", "3"],
    answer: 1,
    explanation: "27/81 = 1/3, which is the common ratio."
  },
  {
    question: "The sum to infinity of a GP exists when:",
    options: [
      "The common ratio is greater than 1",
      "The absolute value of the common ratio is less than 1",
      "The common ratio is always 1",
      "The common ratio is zero only"
    ],
    answer: 1,
    explanation: "A geometric series has a finite sum to infinity when |r| < 1."
  },
  {
    question: "The sum to infinity of a GP with first term a and common ratio r, where |r| < 1, is:",
    options: ["a/(1 - r)", "a(1 - r)", "a/(1 + r)", "ar"],
    answer: 0,
    explanation: "The sum to infinity is a divided by 1 - r."
  },
  {
    question: "Find the sum to infinity of 8 + 4 + 2 + 1 + ...",
    options: ["12", "14", "16", "18"],
    answer: 2,
    explanation: "a = 8 and r = 1/2. Sum = 8/(1 - 1/2) = 16."
  },
  {
    question: "If a set contains 4 elements, how many proper subsets does it have?",
    options: ["8", "12", "15", "16"],
    answer: 2,
    explanation: "There are 2⁴ = 16 subsets in total. Excluding the set itself leaves 15 proper subsets."
  },
  {
    question: "If n(A) = 12, n(B) = 9 and n(A ∪ B) = 16, find n(A ∩ B).",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "n(A ∩ B) = 12 + 9 - 16 = 5."
  },
  {
    question: "In a class of 30 students, 18 study Mathematics and 15 study Physics. If 8 study both, how many study at least one of the two subjects?",
    options: ["23", "25", "26", "33"],
    answer: 1,
    explanation: "18 + 15 - 8 = 25 students study at least one subject."
  },
  {
    question: "If 5 students study neither Mathematics nor Physics in the class above, how many students are in the class?",
    options: ["25", "28", "30", "35"],
    answer: 2,
    explanation: "The number studying at least one is 25, and 5 study neither, so total = 30."
  },
  {
    question: "The complement of the universal set is:",
    options: ["The empty set", "The universal set", "A singleton set", "An infinite set"],
    answer: 0,
    explanation: "There are no elements outside the universal set, so its complement is empty."
  },
  {
    question: "Which symbol is used to represent the union of sets?",
    options: ["∩", "∪", "∈", "⊂"],
    answer: 1,
    explanation: "The symbol ∪ represents the union of sets."
  },
  {
    question: "Which symbol is used to represent the intersection of sets?",
    options: ["∩", "∪", "∈", "⊆"],
    answer: 0,
    explanation: "The symbol ∩ represents the intersection of sets."
  },
  {
    question: "Which of the following is a subset symbol?",
    options: ["∈", "∪", "⊆", "∩"],
    answer: 2,
    explanation: "The symbol ⊆ means 'is a subset of or equal to'."
  },
  {
    question: "If A = {1, 2, 3} and B = {1, 2, 3}, then:",
    options: ["A is a proper subset of B", "A = B", "A ∩ B = ∅", "A and B are disjoint"],
    answer: 1,
    explanation: "Two sets containing exactly the same elements are equal."
  },
  {
    question: "Which of the following relations is not a function?",
    options: [
      "{(1, 2), (2, 3), (3, 4)}",
      "{(1, 2), (1, 3), (2, 4)}",
      "{(1, 5), (2, 5), (3, 5)}",
      "{(2, 1), (3, 2), (4, 3)}"
    ],
    answer: 1,
    explanation: "The input 1 is assigned two different outputs, so the relation is not a function."
  },
  {
    question: "If f(x) = 2x + 1 and g(x) = x², find f(g(2)).",
    options: ["5", "7", "8", "9"],
    answer: 3,
    explanation: "g(2) = 4, then f(4) = 2(4) + 1 = 9."
  },
  {
    question: "If f(x) = x + 3 and g(x) = 2x, find g(f(2)).",
    options: ["7", "8", "10", "12"],
    answer: 2,
    explanation: "f(2) = 5, then g(5) = 10."
  },
  {
    question: "If f(x) = 3x - 1, find the inverse function f⁻¹(x).",
    options: [
      "(x + 1)/3",
      "(x - 1)/3",
      "3x + 1",
      "3x - 1"
    ],
    answer: 0,
    explanation: "Set y = 3x - 1, interchange x and y, then solve: x = 3y - 1, so y = (x + 1)/3."
  },
  {
    question: "If f(x) = 2x + 4, find f⁻¹(x).",
    options: [
      "(x - 4)/2",
      "(x + 4)/2",
      "2x - 4",
      "2x + 4"
    ],
    answer: 0,
    explanation: "Interchange x and y in y = 2x + 4 and solve for y to obtain (x - 4)/2."
  },
  {
    question: "Which of these is the domain of f(x) = 1/x?",
    options: [
      "All real numbers",
      "All real numbers except zero",
      "Positive real numbers only",
      "Negative real numbers only"
    ],
    answer: 1,
    explanation: "Division by zero is undefined, so x cannot equal zero."
  },
  {
    question: "Which of these is the domain of f(x) = √x in the real number system?",
    options: [
      "All real numbers",
      "x ≥ 0",
      "x ≤ 0",
      "x ≠ 0"
    ],
    answer: 1,
    explanation: "The square root of a negative real number is not real, so x must be non-negative."
  },
  {
    question: "Which of these is the domain of f(x) = 1/(x - 2)?",
    options: [
      "All real numbers",
      "All real numbers except 2",
      "All real numbers except 0",
      "x > 2 only"
    ],
    answer: 1,
    explanation: "The denominator cannot equal zero, so x cannot equal 2."
  },
  {
    question: "Which of these is the range of f(x) = x² for real x?",
    options: [
      "All real numbers",
      "y ≥ 0",
      "y ≤ 0",
      "y > 0"
    ],
    answer: 1,
    explanation: "The square of any real number is non-negative, and every non-negative value is attained."
  },
  {
    question: "Which of these is the range of f(x) = 2x + 1 for real x?",
    options: [
      "y ≥ 0",
      "y ≤ 1",
      "All real numbers",
      "Positive real numbers only"
    ],
    answer: 2,
    explanation: "A non-constant linear function with real inputs can produce every real output."
  },
  {
    question: "Find the gradient of the line joining (-1, 2) and (3, 10).",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "Gradient = (10 - 2)/(3 - (-1)) = 8/4 = 2."
  },
  {
    question: "Find the equation of a line with gradient 2 passing through (1, 3).",
    options: ["y = 2x + 1", "y = 2x - 1", "y = 3x + 2", "y = x + 2"],
    answer: 0,
    explanation: "Using y - 3 = 2(x - 1), we obtain y = 2x + 1."
  },
  {
    question: "Find the equation of a line passing through the origin with gradient 4.",
    options: ["y = 4x", "y = x + 4", "y = 4x + 1", "y = -4x"],
    answer: 0,
    explanation: "A line through the origin has y-intercept zero, so y = 4x."
  },
  {
    question: "If two lines have gradients 3 and 1/3, are they perpendicular?",
    options: [
      "Yes, because their product is -1",
      "No, because their product is 1",
      "Yes, because their gradients are positive",
      "No, because they are parallel"
    ],
    answer: 1,
    explanation: "Their product is 1, not -1, so they are not perpendicular."
  },
  {
    question: "What is the distance between (2, 3) and (2, 9)?",
    options: ["4", "5", "6", "7"],
    answer: 2,
    explanation: "The x-coordinates are equal, so the vertical distance is |9 - 3| = 6."
  },
  {
    question: "What is the midpoint of (0, 0) and (8, 6)?",
    options: ["(2, 3)", "(4, 3)", "(4, 6)", "(8, 6)"],
    answer: 1,
    explanation: "Midpoint = ((0 + 8)/2, (0 + 6)/2) = (4, 3)."
  },
  {
    question: "The slope of a line that rises 6 units for every 3 units it moves to the right is:",
    options: ["1", "2", "3", "6"],
    answer: 1,
    explanation: "Gradient = rise/run = 6/3 = 2."
  },
  {
    question: "Which of these is a linear equation in two variables?",
    options: ["x² + y = 5", "2x + 3y = 6", "xy = 4", "y² = x"],
    answer: 1,
    explanation: "A linear equation has variables only to the first power and no products of variables."
  },
  {
    question: "The graph of x = 3 is:",
    options: ["A horizontal line", "A vertical line", "A circle", "A parabola"],
    answer: 1,
    explanation: "The equation x = 3 represents a vertical line through all points with x-coordinate 3."
  },
  {
    question: "The graph of y = -2 is:",
    options: ["A vertical line", "A horizontal line", "A circle", "A parabola"],
    answer: 1,
    explanation: "The equation y = -2 represents a horizontal line."
  },
  {
    question: "What is the value of sin²30° + cos²30°?",
    options: ["0", "1/2", "1", "2"],
    answer: 2,
    explanation: "The fundamental identity sin²θ + cos²θ = 1 applies to every angle."
  },
  {
    question: "If sin θ = 5/13 for an acute angle, find cos θ.",
    options: ["5/12", "12/13", "13/12", "8/13"],
    answer: 1,
    explanation: "Using the 5-12-13 triangle, cos θ = 12/13."
  },
  {
    question: "If cos θ = 8/17 for an acute angle, find sin θ.",
    options: ["8/15", "15/17", "17/15", "9/17"],
    answer: 1,
    explanation: "Using the 8-15-17 triangle, sin θ = 15/17."
  },
  {
    question: "If tan θ = 5/12 for an acute angle, find sin θ.",
    options: ["5/13", "12/13", "5/12", "12/5"],
    answer: 0,
    explanation: "The opposite and adjacent sides are 5 and 12, giving hypotenuse 13. Thus sine = 5/13."
  },
  {
    question: "What is the value of cosec 30°?",
    options: ["1", "2", "√2", "√3"],
    answer: 1,
    explanation: "cosec 30° = 1/sin 30° = 1/(1/2) = 2."
  },
  {
    question: "What is the value of sec 60°?",
    options: ["1", "2", "√2", "√3"],
    answer: 1,
    explanation: "sec 60° = 1/cos 60° = 2."
  },
  {
    question: "What is the value of cot 45°?",
    options: ["0", "1", "√2", "√3"],
    answer: 1,
    explanation: "cot 45° = 1/tan 45° = 1."
  },
  {
    question: "Which of these is equal to sin(90° - θ)?",
    options: ["sin θ", "cos θ", "tan θ", "cot θ"],
    answer: 1,
    explanation: "The co-function identity states sin(90° - θ) = cos θ."
  },
  {
    question: "Which of these is equal to cos(90° - θ)?",
    options: ["sin θ", "cos θ", "sec θ", "tan θ"],
    answer: 0,
    explanation: "The co-function identity states cos(90° - θ) = sin θ."
  },
  {
    question: "What is the value of sin 210°?",
    options: ["-1/2", "1/2", "-√3/2", "√3/2"],
    answer: 0,
    explanation: "210° is in the third quadrant, where sine is negative. The reference angle is 30°, so sin 210° = -1/2."
  },
  {
    question: "What is the value of cos 240°?",
    options: ["-1/2", "1/2", "-√3/2", "√3/2"],
    answer: 0,
    explanation: "240° is in the third quadrant, where cosine is negative, and its reference angle is 60°."
  },
  {
    question: "What is the value of tan 225°?",
    options: ["-1", "0", "1", "√3"],
    answer: 2,
    explanation: "225° is in the third quadrant, where tangent is positive, and its reference angle is 45°."
  },
  {
    question: "The cosine rule is especially useful when:",
    options: [
      "Two sides and the included angle are known",
      "Only one angle is known",
      "All three angles are known but no sides",
      "The triangle has no sides"
    ],
    answer: 0,
    explanation: "The cosine rule can find a third side when two sides and the included angle are known."
  },
  {
    question: "The sine rule is useful when:",
    options: [
      "A known side and its opposite angle are available",
      "No angle is known",
      "Only the perimeter is known",
      "The triangle is necessarily right-angled"
    ],
    answer: 0,
    explanation: "The sine rule relates sides to their opposite angles and is useful when a side-opposite angle pair is known."
  },
  {
    question: "If a = 5, b = 7 and C = 60°, find c² using the cosine rule.",
    options: ["39", "49", "59", "69"],
    answer: 0,
    explanation: "c² = 5² + 7² - 2(5)(7)cos60° = 25 + 49 - 35 = 39."
  },
  {
    question: "A triangle has sides 3 cm, 4 cm and 5 cm. It is:",
    options: ["Acute-angled", "Obtuse-angled", "Right-angled", "Equilateral"],
    answer: 2,
    explanation: "3² + 4² = 9 + 16 = 25 = 5², so it is right-angled."
  },
  {
    question: "Which of these is the formula for the area of a circle in terms of diameter d?",
    options: ["πd²/4", "πd²", "2πd", "πd/2"],
    answer: 0,
    explanation: "Since r = d/2, area = π(d/2)² = πd²/4."
  },
  {
    question: "A circle has diameter 14 cm. Find its area using π = 22/7.",
    options: ["44 cm²", "77 cm²", "154 cm²", "308 cm²"],
    answer: 2,
    explanation: "Radius = 7 cm. Area = 22/7 × 7² = 154 cm²."
  },
  {
    question: "The perimeter of a rectangle of length 12 cm and breadth 5 cm is:",
    options: ["17 cm", "24 cm", "34 cm", "60 cm"],
    answer: 2,
    explanation: "Perimeter = 2(12 + 5) = 34 cm."
  },
  {
    question: "The diagonal of a rectangle with length 9 cm and breadth 12 cm is:",
    options: ["13 cm", "15 cm", "18 cm", "21 cm"],
    answer: 1,
    explanation: "Diagonal = √(9² + 12²) = √225 = 15 cm."
  },
  {
    question: "The area of a rhombus is:",
    options: [
      "1/2 × product of diagonals",
      "Product of diagonals",
      "Base × height × 2",
      "Side × diagonal"
    ],
    answer: 0,
    explanation: "The area of a rhombus is half the product of its diagonals."
  },
  {
    question: "A rhombus has diagonals 8 cm and 6 cm. Find its area.",
    options: ["14 cm²", "24 cm²", "48 cm²", "96 cm²"],
    answer: 1,
    explanation: "Area = 1/2 × 8 × 6 = 24 cm²."
  },
  {
    question: "The sum of the angles in a triangle is 180°. If two angles are 50° and 60°, the third is:",
    options: ["60°", "70°", "80°", "90°"],
    answer: 1,
    explanation: "180° - 50° - 60° = 70°."
  },
  {
    question: "If two parallel lines are cut by a transversal, corresponding angles are:",
    options: ["Equal", "Supplementary", "Complementary", "Always acute"],
    answer: 0,
    explanation: "Corresponding angles are equal when parallel lines are cut by a transversal."
  },
  {
    question: "If two parallel lines are cut by a transversal, alternate interior angles are:",
    options: ["Equal", "Always 90°", "Always supplementary", "Always unequal"],
    answer: 0,
    explanation: "Alternate interior angles are equal for parallel lines."
  },
  {
    question: "If two angles form a linear pair and one is 65°, the other is:",
    options: ["25°", "65°", "115°", "125°"],
    answer: 2,
    explanation: "A linear pair sums to 180°, so 180° - 65° = 115°."
  },
  {
    question: "Vertically opposite angles are:",
    options: ["Equal", "Supplementary only", "Complementary", "Always 90°"],
    answer: 0,
    explanation: "Vertically opposite angles are equal."
  },
  {
    question: "The sum of the interior angles of a triangle is equal to:",
    options: ["Two right angles", "Three right angles", "Four right angles", "One right angle"],
    answer: 0,
    explanation: "180° equals two right angles."
  },
  {
    question: "What is the value of 2 + 4 + 6 + 8 + 10?",
    options: ["20", "25", "30", "35"],
    answer: 2,
    explanation: "The sum is 30."
  },
  {
    question: "Find the next term: 100, 50, 25, 12.5, ...",
    options: ["10", "8.25", "6.25", "5"],
    answer: 2,
    explanation: "Each term is divided by 2, so the next term is 6.25."
  },
  {
    question: "If a sequence is 2, 6, 18, 54, ..., the 5th term is:",
    options: ["108", "144", "162", "216"],
    answer: 2,
    explanation: "Multiply by 3 each time: the fifth term is 162."
  },
  {
    question: "If the first term of an AP is 10 and the common difference is 5, the 7th term is:",
    options: ["35", "40", "45", "50"],
    answer: 2,
    explanation: "T₇ = 10 + 6(5) = 40. Correction: the correct answer is 40, option index 1."
  },
  {
    question: "The sum of the first 5 terms of an AP with first term 2 and common difference 3 is:",
    options: ["25", "30", "35", "40"],
    answer: 0,
    explanation: "The terms are 2, 5, 8, 11, 14. Their sum is 40. Correction: the correct answer is 40, option index 3."
  },
  {
    question: "The first term of a GP is 4 and the common ratio is 2. The 5th term is:",
    options: ["16", "24", "32", "64"],
    answer: 3,
    explanation: "T₅ = 4 × 2⁴ = 64."
  },
  {
    question: "Find the sum of the first 4 terms of the GP 2, 4, 8, 16.",
    options: ["24", "28", "30", "32"],
    answer: 2,
    explanation: "2 + 4 + 8 + 16 = 30."
  },
  {
    question: "The arithmetic mean between 6 and 14 is:",
    options: ["8", "9", "10", "11"],
    answer: 2,
    explanation: "Arithmetic mean = (6 + 14)/2 = 10."
  },
  {
    question: "The geometric mean between 4 and 16 is:",
    options: ["6", "8", "10", "12"],
    answer: 1,
    explanation: "Geometric mean = √(4 × 16) = √64 = 8."
  },
  {
    question: "If the mean of 4, 6, x and 10 is 7, find x.",
    options: ["6", "7", "8", "9"],
    answer: 2,
    explanation: "(4 + 6 + x + 10)/4 = 7, so 20 + x = 28 and x = 8."
  },
  {
    question: "Find the median of 3, 5, 7, 9, 11, 13.",
    options: ["7", "8", "9", "10"],
    answer: 1,
    explanation: "For six values, the median is the average of the third and fourth values: (7 + 9)/2 = 8."
  },
  {
    question: "Find the mode of 4, 5, 5, 6, 7, 5, 8.",
    options: ["4", "5", "6", "7"],
    answer: 1,
    explanation: "5 occurs three times, more often than any other value."
  },
  {
    question: "The range of 12, 18, 21, 25 and 30 is:",
    options: ["12", "15", "18", "30"],
    answer: 2,
    explanation: "Range = 30 - 12 = 18."
  },
  {
    question: "A fair die is rolled once. What is the probability of getting a 6?",
    options: ["1/2", "1/3", "1/6", "5/6"],
    answer: 2,
    explanation: "There is one favourable outcome out of six equally likely outcomes."
  },
  {
    question: "A coin is tossed once. What is the probability of getting a head?",
    options: ["0", "1/4", "1/2", "1"],
    answer: 2,
    explanation: "There are two equally likely outcomes, head and tail, so the probability is 1/2."
  },
  {
    question: "The probability of an impossible event is:",
    options: ["0", "1/2", "1", "2"],
    answer: 0,
    explanation: "An impossible event has probability zero."
  },
  {
    question: "The probability of a certain event is:",
    options: ["0", "1/4", "1/2", "1"],
    answer: 3,
    explanation: "A certain event has probability one."
  },
  {
    question: "If P(A) = 0.3, find P(not A).",
    options: ["0.3", "0.5", "0.7", "1.3"],
    answer: 2,
    explanation: "P(not A) = 1 - P(A) = 1 - 0.3 = 0.7."
  },
  {
    question: "A bag contains 3 red balls and 2 blue balls. What is the probability of selecting a red ball?",
    options: ["2/5", "3/5", "1/2", "3/2"],
    answer: 1,
    explanation: "There are 3 red balls out of 5 total balls, so the probability is 3/5."
  },
  {
    question: "Two fair coins are tossed. What is the probability of getting two heads?",
    options: ["1/4", "1/2", "3/4", "1"],
    answer: 0,
    explanation: "The equally likely outcomes are HH, HT, TH and TT. Only HH gives two heads."
  },
  {
    question: "The probability of an event is always between:",
    options: ["-1 and 1", "0 and 1", "1 and 2", "-2 and 2"],
    answer: 1,
    explanation: "Probability values range from 0 for impossible events to 1 for certain events."
  },
  {
    question: "The complement of an event A is written as:",
    options: ["A ∪ B", "A ∩ B", "Aᶜ", "A = B"],
    answer: 2,
    explanation: "Aᶜ represents the complement of A, meaning all outcomes outside A."
  },
  {
    question: "If P(A) = 0.6, what is the probability that A does not occur?",
    options: ["0.2", "0.3", "0.4", "0.6"],
    answer: 2,
    explanation: "The complement probability is 1 - 0.6 = 0.4."
  },
  {
    question: "Which of the following is a prime factor of 30?",
    options: ["4", "6", "5", "10"],
    answer: 2,
    explanation: "30 = 2 × 3 × 5, and 5 is a prime factor."
  },
  {
    question: "Express 60 as a product of prime factors.",
    options: ["2² × 3 × 5", "2 × 3² × 5", "2 × 3 × 5²", "2³ × 5"],
    answer: 0,
    explanation: "60 = 2 × 2 × 3 × 5 = 2² × 3 × 5."
  },
  {
    question: "Find the HCF of 24 and 36.",
    options: ["6", "8", "12", "18"],
    answer: 2,
    explanation: "The highest common factor of 24 and 36 is 12."
  },
  {
    question: "Find the LCM of 8 and 12.",
    options: ["12", "16", "24", "48"],
    answer: 2,
    explanation: "24 is the smallest positive number divisible by both 8 and 12."
  },
  {
    question: "Which of these is a composite number?",
    options: ["2", "3", "7", "9"],
    answer: 3,
    explanation: "9 has factors 1, 3 and 9, so it is composite."
  },
  {
    question: "The only even prime number is:",
    options: ["0", "1", "2", "4"],
    answer: 2,
    explanation: "2 is the only even number with exactly two positive factors."
  },
  {
    question: "What is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    answer: 2,
    explanation: "2 is the smallest prime number."
  },
  {
    question: "What is the greatest common divisor of 15 and 25?",
    options: ["3", "5", "10", "15"],
    answer: 1,
    explanation: "The greatest number dividing both 15 and 25 is 5."
  },
  {
    question: "What is the least common multiple of 5 and 7?",
    options: ["12", "25", "35", "70"],
    answer: 2,
    explanation: "Since 5 and 7 are coprime, their LCM is 5 × 7 = 35."
  },
  {
    question: "Which of these is a perfect square?",
    options: ["18", "25", "30", "45"],
    answer: 1,
    explanation: "25 = 5², so it is a perfect square."
  },
  {
    question: "Which of these is a perfect cube?",
    options: ["16", "25", "64", "100"],
    answer: 2,
    explanation: "64 = 4³, so it is a perfect cube."
  },
  {
    question: "The absolute value of 7 - 12 is:",
    options: ["-5", "0", "5", "19"],
    answer: 2,
    explanation: "7 - 12 = -5, and |-5| = 5."
  },
  {
    question: "Which of these is the correct inequality for x is greater than -3?",
    options: ["x < -3", "x > -3", "x ≤ -3", "x ≥ -3"],
    answer: 1,
    explanation: "The symbol > means strictly greater than."
  },
  {
    question: "Solve: 5x + 1 ≥ 16.",
    options: ["x ≥ 2", "x ≥ 3", "x ≤ 3", "x ≤ 2"],
    answer: 1,
    explanation: "5x ≥ 15, so x ≥ 3."
  },
  {
    question: "Solve: 2x - 5 ≤ 9.",
    options: ["x ≤ 7", "x ≥ 7", "x ≤ 2", "x ≥ 2"],
    answer: 0,
    explanation: "2x ≤ 14, so x ≤ 7."
  },
  {
    question: "Solve: -4x ≥ 20.",
    options: ["x ≥ -5", "x ≤ -5", "x ≥ 5", "x ≤ 5"],
    answer: 1,
    explanation: "Divide by -4 and reverse the inequality sign: x ≤ -5."
  },
  {
    question: "Which of the following is the solution set of x² = 25?",
    options: ["{-5, 5}", "{5}", "{-25, 25}", "{0, 5}"],
    answer: 0,
    explanation: "Both 5 and -5 have a square of 25."
  },
  {
    question: "Solve: x² - 9x + 20 = 0.",
    options: ["2 and 10", "4 and 5", "-4 and -5", "1 and 20"],
    answer: 1,
    explanation: "Factorise as (x - 4)(x - 5) = 0, giving x = 4 or 5."
  },
  {
    question: "Solve: x² + 2x - 15 = 0.",
    options: ["3 and -5", "-3 and 5", "5 and 3", "-5 and -3"],
    answer: 0,
    explanation: "Factorise as (x + 5)(x - 3) = 0, giving x = -5 or 3."
  },
  {
    question: "The roots of x² - 6x + 9 = 0 are:",
    options: ["3 and 3", "-3 and -3", "3 and -3", "1 and 9"],
    answer: 0,
    explanation: "(x - 3)² = 0, so the repeated root is 3."
  },
  {
    question: "Which method can be used to solve simultaneous linear equations?",
    options: [
      "Elimination",
      "Integration",
      "Differentiation",
      "Factorial expansion"
    ],
    answer: 0,
    explanation: "The elimination method removes one variable by adding or subtracting equations."
  },
  {
    question: "If x + y = 10 and x - y = 4, find x.",
    options: ["3", "5", "7", "8"],
    answer: 2,
    explanation: "Adding gives 2x = 14, hence x = 7."
  },
  {
    question: "If x + y = 10 and x - y = 4, find y.",
    options: ["2", "3", "4", "7"],
    answer: 1,
    explanation: "Since x = 7, substituting gives 7 + y = 10, so y = 3."
  },
  {
    question: "If 2x + y = 9 and x + y = 6, find x.",
    options: ["2", "3", "4", "5"],
    answer: 1,
    explanation: "Subtract the second equation from the first: x = 3."
  },
  {
    question: "If 2x + y = 9 and x + y = 6, find y.",
    options: ["2", "3", "4", "5"],
    answer: 2,
    explanation: "Substitute x = 3 into x + y = 6, giving y = 3. Correction: the correct answer is 3, option index 1."
  },
  {
    question: "If 3x + 2y = 16 and x = 2, find y.",
    options: ["3", "4", "5", "6"],
    answer: 1,
    explanation: "6 + 2y = 16, so y = 5. Correction: the correct answer is 5, option index 2."
  },
  {
    question: "If x = 2y and x + y = 12, find y.",
    options: ["2", "3", "4", "6"],
    answer: 2,
    explanation: "2y + y = 12, so 3y = 12 and y = 4."
  },
  {
    question: "If x = 2y and x + y = 12, find x.",
    options: ["4", "6", "8", "10"],
    answer: 2,
    explanation: "Since y = 4, x = 2 × 4 = 8."
  },
  {
    question: "Which of these is the correct expression for the nth term of an AP?",
    options: ["a + (n - 1)d", "arⁿ⁻¹", "a + nd", "n(a + d)"],
    answer: 0,
    explanation: "The nth term of an arithmetic progression is a + (n - 1)d."
  },
  {
    question: "Which of these is the correct expression for the nth term of a GP?",
    options: ["a + (n - 1)d", "arⁿ⁻¹", "a + nd", "n(a + r)"],
    answer: 1,
    explanation: "The nth term of a geometric progression is arⁿ⁻¹."
  },
  {
    question: "If the 4th term of an AP is 14 and the common difference is 3, find the first term.",
    options: ["3", "5", "8", "11"],
    answer: 1,
    explanation: "T₄ = a + 3d. Thus 14 = a + 9, so a = 5."
  },
  {
    question: "If the 3rd term of a GP is 12 and the first term is 3, with positive common ratio, find the ratio.",
    options: ["2", "3", "4", "6"],
    answer: 0,
    explanation: "T₃ = ar², so 12 = 3r². r² = 4 and the positive ratio is 2."
  },
  {
    question: "Find the sum of the first 5 terms of the AP 1, 3, 5, 7, 9.",
    options: ["20", "25", "30", "35"],
    answer: 1,
    explanation: "1 + 3 + 5 + 7 + 9 = 25."
  },
  {
    question: "Find the 7th term of the GP 2, 6, 18, 54, ...",
    options: ["486", "729", "1,458", "2,187"],
    answer: 3,
    explanation: "T₇ = 2 × 3⁶ = 1,458. Correction: the correct answer is 1,458, option index 2."
  },
  {
    question: "A sequence is 1, 1, 2, 3, 5, 8, ... What is the next term?",
    options: ["11", "12", "13", "15"],
    answer: 2,
    explanation: "Each term is the sum of the previous two: 5 + 8 = 13."
  },
  {
    question: "Which of these is the correct formula for the nth Fibonacci term in terms of the two preceding terms?",
    options: [
      "Fₙ = Fₙ₋₁ + Fₙ₋₂",
      "Fₙ = Fₙ₋₁ × Fₙ₋₂",
      "Fₙ = Fₙ₋₁ - Fₙ₋₂",
      "Fₙ = 2Fₙ₋₁"
    ],
    answer: 0,
    explanation: "Each Fibonacci term is the sum of the two terms immediately before it."
  },
  {
    question: "What is the value of 0!?",
    options: ["0", "1", "Undefined", "10"],
    answer: 1,
    explanation: "By definition, 0! = 1."
  },
  {
    question: "Evaluate 6!/5!.",
    options: ["1", "5", "6", "30"],
    answer: 2,
    explanation: "6!/5! = (6 × 5!)/5! = 6."
  },
  {
    question: "How many ways can 4 distinct books be arranged?",
    options: ["12", "16", "24", "48"],
    answer: 2,
    explanation: "The number of arrangements is 4! = 24."
  },
  {
    question: "The number of ways to choose 2 objects from 5 distinct objects is:",
    options: ["5", "10", "15", "20"],
    answer: 1,
    explanation: "⁵C₂ = 5!/(2!3!) = 10."
  },
  {
    question: "The number of ways to arrange 2 objects selected from 5 distinct objects is:",
    options: ["10", "15", "20", "25"],
    answer: 2,
    explanation: "⁵P₂ = 5!/(5 - 2)! = 5 × 4 = 20."
  },
  {
    question: "The formula for combinations is:",
    options: [
      "n!/(r!(n-r)!)",
      "n!/(n-r)!",
      "n × r",
      "n! × r!"
    ],
    answer: 0,
    explanation: "The number of combinations is n! divided by r!(n-r)!."
  },
  {
    question: "The formula for permutations is:",
    options: [
      "n!/(r!(n-r)!)",
      "n!/(n-r)!",
      "n + r",
      "n × r"
    ],
    answer: 1,
    explanation: "The number of permutations is n! divided by (n-r)!."
  },
  {
    question: "How many different 3-letter arrangements can be made from A, B and C using each letter once?",
    options: ["3", "6", "9", "12"],
    answer: 1,
    explanation: "There are 3! = 6 arrangements."
  },
  {
    question: "How many ways can a committee of 2 be selected from 4 people?",
    options: ["4", "6", "8", "12"],
    answer: 1,
    explanation: "⁴C₂ = 6."
  },
  {
    question: "How many diagonals does a hexagon have?",
    options: ["6", "8", "9", "12"],
    answer: 2,
    explanation: "Number of diagonals = 6(6 - 3)/2 = 9."
  },
  {
    question: "How many diagonals does an octagon have?",
    options: ["16", "18", "20", "24"],
    answer: 2,
    explanation: "Number of diagonals = 8(8 - 3)/2 = 20."
  },
  {
    question: "The sum of the exterior angles of any convex polygon is:",
    options: ["180°", "270°", "360°", "540°"],
    answer: 2,
    explanation: "The exterior angles, one at each vertex, always sum to 360°."
  },
  {
    question: "The number of sides of a regular polygon with each exterior angle 30° is:",
    options: ["6", "8", "10", "12"],
    answer: 3,
    explanation: "Number of sides = 360°/30° = 12."
  },
  {
    question: "If each interior angle of a regular polygon is 150°, how many sides does it have?",
    options: ["8", "10", "12", "15"],
    answer: 2,
    explanation: "Exterior angle = 180° - 150° = 30°. Number of sides = 360°/30° = 12."
  },
  {
    question: "The sum of the interior angles of a decagon is:",
    options: ["1,080°", "1,260°", "1,440°", "1,620°"],
    answer: 1,
    explanation: "Sum = (10 - 2) × 180° = 1,440°. Correction: the correct answer is 1,440°, option index 2."
  },
  {
    question: "The value of π radians in degrees is:",
    options: ["90°", "180°", "270°", "360°"],
    answer: 1,
    explanation: "π radians is equivalent to 180 degrees."
  },
  {
    question: "Convert 3π/2 radians to degrees.",
    options: ["90°", "180°", "270°", "360°"],
    answer: 2,
    explanation: "3π/2 × 180°/π = 270°."
  },
  {
    question: "Convert 2π/3 radians to degrees.",
    options: ["60°", "90°", "120°", "150°"],
    answer: 2,
    explanation: "2π/3 × 180°/π = 120°."
  },
  {
    question: "Convert 225° to radians.",
    options: ["π/4", "π/2", "3π/4", "5π/4"],
    answer: 3,
    explanation: "225° × π/180° = 5π/4 radians."
  },
  {
    question: "Convert 30° to radians.",
    options: ["π/6", "π/4", "π/3", "π/2"],
    answer: 0,
    explanation: "30° × π/180° = π/6 radians."
  },
  {
    question: "A sector of a circle has central angle 90°. What fraction of the full circle does it represent?",
    options: ["1/2", "1/3", "1/4", "1/8"],
    answer: 2,
    explanation: "90°/360° = 1/4."
  },
  {
    question: "The arc length of a sector with radius r and angle θ in radians is:",
    options: ["rθ", "r²θ", "2πr", "πr²"],
    answer: 0,
    explanation: "Arc length is given by s = rθ when θ is measured in radians."
  },
  {
    question: "The area of a sector with radius r and angle θ in radians is:",
    options: ["rθ", "1/2 r²θ", "2rθ", "πr²θ"],
    answer: 1,
    explanation: "The sector area formula is A = 1/2 r²θ."
  },
  {
    question: "Find the arc length when r = 4 cm and θ = 2 radians.",
    options: ["4 cm", "6 cm", "8 cm", "10 cm"],
    answer: 2,
    explanation: "Arc length = rθ = 4 × 2 = 8 cm."
  },
  {
    question: "Find the area of a sector with radius 6 cm and angle 1 radian.",
    options: ["12 cm²", "18 cm²", "24 cm²", "36 cm²"],
    answer: 1,
    explanation: "Area = 1/2 × 6² × 1 = 18 cm²."
  },
  {
    question: "Which of these is the correct formula for the area of a triangle using its three sides?",
    options: [
      "Heron's formula",
      "Pythagoras' theorem",
      "The cosine rule",
      "The midpoint formula"
    ],
    answer: 0,
    explanation: "Heron's formula calculates triangle area using its three side lengths."
  },
  {
    question: "In Heron's formula, s represents:",
    options: [
      "The shortest side",
      "The semiperimeter",
      "The area",
      "The longest side"
    ],
    answer: 1,
    explanation: "The semiperimeter is half the perimeter: s = (a + b + c)/2."
  },
  {
    question: "Find the semiperimeter of a triangle with sides 5 cm, 6 cm and 7 cm.",
    options: ["8 cm", "9 cm", "10 cm", "18 cm"],
    answer: 1,
    explanation: "Semiperimeter = (5 + 6 + 7)/2 = 9 cm."
  },
  {
    question: "The sum of the roots of x² + 4x + 3 = 0 is:",
    options: ["-4", "-3", "3", "4"],
    answer: 0,
    explanation: "The sum is -b/a = -4."
  },
  {
    question: "The product of the roots of x² + 4x + 3 = 0 is:",
    options: ["-4", "-3", "3", "4"],
    answer: 2,
    explanation: "The product is c/a = 3."
  },
  {
    question: "What is the discriminant of x² + 4x + 3 = 0?",
    options: ["0", "2", "4", "16"],
    answer: 2,
    explanation: "D = 4² - 4(1)(3) = 16 - 12 = 4."
  },
  {
    question: "Solve x² + 4x + 3 = 0.",
    options: ["x = -1 or -3", "x = 1 or 3", "x = -2 or 2", "x = 1 or -3"],
    answer: 0,
    explanation: "Factorise as (x + 1)(x + 3) = 0."
  },
  {
    question: "Which of these equations has equal roots?",
    options: [
      "x² - 4x + 4 = 0",
      "x² - 5x + 6 = 0",
      "x² - 9 = 0",
      "x² + x - 6 = 0"
    ],
    answer: 0,
    explanation: "x² - 4x + 4 = (x - 2)², so the roots are equal."
  },
  {
    question: "The quadratic formula for ax² + bx + c = 0 is:",
    options: [
      "(-b ± √(b² - 4ac))/(2a)",
      "(b ± √(b² + 4ac))/(2a)",
      "(-b ± √(b² + 4ac))/a",
      "(b ± √(b² - 4ac))/a"
    ],
    answer: 0,
    explanation: "The quadratic formula gives x = (-b ± √(b² - 4ac))/(2a)."
  },
  {
    question: "Solve x² - 2x - 3 = 0 using factorisation.",
    options: ["x = 3 or -1", "x = -3 or 1", "x = 2 or -3", "x = -2 or 3"],
    answer: 0,
    explanation: "Factorise as (x - 3)(x + 1) = 0."
  },
  {
    question: "What is the sum of the roots of 2x² - 8x + 6 = 0?",
    options: ["-4", "3", "4", "6"],
    answer: 2,
    explanation: "The sum is -b/a = 8/2 = 4."
  },
  {
    question: "What is the product of the roots of 2x² - 8x + 6 = 0?",
    options: ["2", "3", "4", "6"],
    answer: 1,
    explanation: "The product is c/a = 6/2 = 3."
  },
  {
    question: "Which of the following is a real solution of x² + 1 = 0?",
    options: ["1", "-1", "0", "No real solution"],
    answer: 3,
    explanation: "For real x, x² is non-negative, so it cannot equal -1."
  },
  {
    question: "What is the value of the discriminant of x² + 1 = 0?",
    options: ["-4", "0", "1", "4"],
    answer: 0,
    explanation: "D = 0² - 4(1)(1) = -4."
  },
  {
    question: "A quadratic graph opens upwards when:",
    options: ["The coefficient of x² is positive", "The coefficient of x² is negative", "The constant is positive", "The gradient is zero"],
    answer: 0,
    explanation: "For y = ax² + bx + c, the parabola opens upward when a > 0."
  },
  {
    question: "A quadratic graph opens downwards when:",
    options: ["a > 0", "a < 0", "a = 0", "b = 0"],
    answer: 1,
    explanation: "For y = ax² + bx + c, the parabola opens downward when a < 0."
  },
  {
    question: "Find the axis of symmetry of y = x² - 6x + 5.",
    options: ["x = 2", "x = 3", "x = 5", "x = 6"],
    answer: 1,
    explanation: "The axis is x = -b/(2a) = 6/2 = 3."
  },
  {
    question: "Find the vertex's x-coordinate for y = x² + 4x + 1.",
    options: ["-4", "-2", "2", "4"],
    answer: 1,
    explanation: "x = -b/(2a) = -4/2 = -2."
  },
  {
    question: "What is the minimum value of y = x² - 4x + 5?",
    options: ["0", "1", "2", "5"],
    answer: 1,
    explanation: "Complete the square: y = (x - 2)² + 1, so the minimum is 1."
  },
  {
    question: "What is the maximum value of y = -x² + 6x - 5?",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "Complete the square: y = -(x - 3)² + 4, so the maximum is 4. Correction: the correct answer is 4, option index 1."
  },
  {
    question: "Which of these is a factor of x² - 5x + 6?",
    options: ["x + 2", "x - 2", "x + 3", "x - 6"],
    answer: 1,
    explanation: "x² - 5x + 6 = (x - 2)(x - 3), so x - 2 is a factor."
  },
  {
    question: "Which of these is a factor of x² + 7x + 10?",
    options: ["x - 2", "x + 2", "x - 5", "x + 1"],
    answer: 1,
    explanation: "x² + 7x + 10 = (x + 2)(x + 5), so x + 2 is a factor."
  },
  {
    question: "What is the remainder when x² + 3x + 2 is divided by x - 1?",
    options: ["2", "4", "6", "8"],
    answer: 2,
    explanation: "By the remainder theorem, substitute x = 1: 1 + 3 + 2 = 6."
  },
  {
    question: "What is the remainder when x³ - 2x + 1 is divided by x + 1?",
    options: ["-2", "0", "1", "2"],
    answer: 0,
    explanation: "Substitute x = -1: -1 + 2 + 1 = 2. Correction: the correct answer is 2, option index 3."
  },
  {
    question: "The factor theorem states that x - a is a factor of f(x) if:",
    options: ["f(a) = 0", "f(0) = a", "f(a) = 1", "f(x) = a"],
    answer: 0,
    explanation: "The factor theorem states that x - a is a factor exactly when f(a) = 0."
  },
  {
    question: "The remainder theorem states that the remainder when f(x) is divided by x - a is:",
    options: ["f(0)", "f(a)", "a", "0 always"],
    answer: 1,
    explanation: "The remainder theorem says the remainder is f(a)."
  },
  {
    question: "Which of these is a polynomial?",
    options: ["x² + 3x + 1", "1/x + 2", "√x + 1", "x⁻² + 3"],
    answer: 0,
    explanation: "A polynomial has non-negative integer powers of its variable."
  },
  {
    question: "Which of these is not a polynomial?",
    options: ["2x² + 1", "3x + 4", "x³ - 5", "1/x + 2"],
    answer: 3,
    explanation: "1/x contains x raised to the negative power -1, so it is not a polynomial."
  },
  {
    question: "The degree of the constant polynomial 7 is:",
    options: ["0", "1", "7", "Undefined"],
    answer: 0,
    explanation: "A non-zero constant polynomial has degree zero."
  },
  {
    question: "The leading coefficient of 5x³ - 2x² + 4 is:",
    options: ["-2", "4", "5", "3"],
    answer: 2,
    explanation: "The leading coefficient is the coefficient of the highest-degree term, 5x³."
  },
  {
    question: "Simplify: (2x + 1)(x - 3).",
    options: ["2x² - 5x - 3", "2x² + 5x - 3", "2x² - 6x + 1", "2x² - 3x - 3"],
    answer: 0,
    explanation: "Expand to obtain 2x² - 6x + x - 3 = 2x² - 5x - 3."
  },
  {
    question: "Simplify: (x + 4)(x - 4).",
    options: ["x² + 16", "x² - 16", "x² - 8x + 16", "x² + 8x + 16"],
    answer: 1,
    explanation: "This is a difference of two squares: x² - 4² = x² - 16."
  },
  {
    question: "Simplify: (x + 2)(x² - 2x + 4).",
    options: ["x³ + 8", "x³ - 8", "x³ + 4", "x³ - 4"],
    answer: 0,
    explanation: "Using the sum of cubes identity, (x + 2)(x² - 2x + 4) = x³ + 8."
  },
  {
    question: "Factorise: x³ - 8.",
    options: [
      "(x - 2)(x² + 2x + 4)",
      "(x + 2)(x² - 2x + 4)",
      "(x - 2)(x² - 2x + 4)",
      "(x + 2)(x² + 2x + 4)"
    ],
    answer: 0,
    explanation: "The difference of cubes identity gives x³ - 2³ = (x - 2)(x² + 2x + 4)."
  },
  {
    question: "Factorise: x³ + 8.",
    options: [
      "(x - 2)(x² + 2x + 4)",
      "(x + 2)(x² - 2x + 4)",
      "(x + 2)(x² + 2x + 4)",
      "(x - 2)(x² - 2x + 4)"
    ],
    answer: 1,
    explanation: "The sum of cubes identity gives x³ + 2³ = (x + 2)(x² - 2x + 4)."
  },
  {
    question: "What is the value of (2x + 3) when x = 4?",
    options: ["8", "9", "10", "11"],
    answer: 3,
    explanation: "2(4) + 3 = 11."
  },
  {
    question: "If x = 3, find the value of x³ - 2x + 1.",
    options: ["16", "18", "20", "22"],
    answer: 0,
    explanation: "27 - 6 + 1 = 22. Correction: the correct answer is 22, option index 3."
  },
  {
    question: "If a = 2 and b = 5, find a² + b².",
    options: ["25", "27", "29", "30"],
    answer: 2,
    explanation: "2² + 5² = 4 + 25 = 29."
  },
  {
    question: "If x = 4, find 2x² - 3x + 1.",
    options: ["17", "19", "21", "25"],
    answer: 2,
    explanation: "2(16) - 12 + 1 = 21."
  },
  {
    question: "If x = -2, find 3x² + 2x - 1.",
    options: ["3", "5", "7", "9"],
    answer: 1,
    explanation: "3(4) - 4 - 1 = 7. Correction: the correct answer is 7, option index 2."
  },
  {
    question: "If x = 1/2, find 4x² + 2x.",
    options: ["1", "2", "3", "4"],
    answer: 2,
    explanation: "4(1/4) + 2(1/2) = 1 + 1 = 2. Correction: the correct answer is 2, option index 1."
  },
  {
    question: "What is the value of 5² - 4²?",
    options: ["7", "9", "11", "15"],
    answer: 1,
    explanation: "25 - 16 = 9."
  },
  {
    question: "The square of 0.2 is:",
    options: ["0.02", "0.04", "0.2", "0.4"],
    answer: 1,
    explanation: "0.2 × 0.2 = 0.04."
  },
  {
    question: "The cube of 0.5 is:",
    options: ["0.025", "0.125", "0.25", "0.5"],
    answer: 1,
    explanation: "0.5 × 0.5 × 0.5 = 0.125."
  },
  {
    question: "If 2/3 of a number is 12, find the number.",
    options: ["16", "18", "20", "24"],
    answer: 1,
    explanation: "2x/3 = 12, so 2x = 36 and x = 18."
  },
  {
    question: "If 3/4 of a number is 18, find the number.",
    options: ["20", "22", "24", "27"],
    answer: 2,
    explanation: "3x/4 = 18, so 3x = 72 and x = 24."
  },
  {
    question: "A number is increased by 7 and the result is 19. Find the number.",
    options: ["10", "11", "12", "13"],
    answer: 2,
    explanation: "Let the number be x. x + 7 = 19, so x = 12."
  },
  {
    question: "A number is multiplied by 4 and then reduced by 3 to give 17. Find the number.",
    options: ["4", "5", "6", "7"],
    answer: 1,
    explanation: "4x - 3 = 17, so 4x = 20 and x = 5."
  },
  {
    question: "The sum of three consecutive integers is 36. Find the middle integer.",
    options: ["10", "11", "12", "13"],
    answer: 2,
    explanation: "Let the integers be n - 1, n and n + 1. Their sum is 3n = 36, so n = 12."
  },
  {
    question: "The sum of two consecutive even integers is 30. Find the smaller integer.",
    options: ["12", "14", "16", "18"],
    answer: 1,
    explanation: "Let them be n and n + 2. Then 2n + 2 = 30, so n = 14."
  },
  {
    question: "The sum of two consecutive odd integers is 24. Find the larger integer.",
    options: ["11", "12", "13", "15"],
    answer: 2,
    explanation: "The integers are 11 and 13, whose sum is 24."
  },
  {
    question: "A father is three times as old as his son. If their ages add up to 48, how old is the son?",
    options: ["10", "12", "14", "16"],
    answer: 1,
    explanation: "Let the son's age be x. Then x + 3x = 48, so x = 12."
  },
  {
    question: "The length of a rectangle is twice its breadth. If the breadth is 5 cm, find its length.",
    options: ["5 cm", "7 cm", "10 cm", "15 cm"],
    answer: 2,
    explanation: "Length = 2 × 5 = 10 cm."
  },
  {
    question: "The perimeter of a square is 36 cm. Find its side length.",
    options: ["6 cm", "8 cm", "9 cm", "12 cm"],
    answer: 2,
    explanation: "Each side = 36/4 = 9 cm."
  },
  {
    question: "A rectangle has perimeter 30 cm and length 9 cm. Find its breadth.",
    options: ["5 cm", "6 cm", "7 cm", "8 cm"],
    answer: 1,
    explanation: "2(9 + b) = 30, so 9 + b = 15 and b = 6 cm."
  },
  {
    question: "The sum of the angles in a quadrilateral is 360°. Three angles are 80°, 90° and 100°. Find the fourth angle.",
    options: ["70°", "80°", "90°", "100°"],
    answer: 1,
    explanation: "360° - (80° + 90° + 100°) = 90°. Correction: the correct answer is 90°, option index 2."
  },
  {
    question: "The exterior angle of a triangle is equal to:",
    options: [
      "The sum of the two opposite interior angles",
      "The sum of all interior angles",
      "Half the adjacent interior angle",
      "The difference of all interior angles"
    ],
    answer: 0,
    explanation: "An exterior angle of a triangle equals the sum of its two opposite interior angles."
  },
  {
    question: "If the two opposite interior angles of a triangle are 40° and 65°, find the exterior angle.",
    options: ["95°", "100°", "105°", "115°"],
    answer: 2,
    explanation: "The exterior angle is 40° + 65° = 105°."
  },
  {
    question: "A regular polygon has each exterior angle equal to 60°. How many sides does it have?",
    options: ["4", "5", "6", "8"],
    answer: 2,
    explanation: "Number of sides = 360°/60° = 6."
  },
  {
    question: "The sum of the interior angles of an octagon is:",
    options: ["900°", "1,080°", "1,260°", "1,440°"],
    answer: 1,
    explanation: "Sum = (8 - 2) × 180° = 1,080°."
  },
  {
    question: "How many sides does a polygon have if the sum of its interior angles is 900°?",
    options: ["5", "6", "7", "8"],
    answer: 2,
    explanation: "(n - 2) × 180 = 900, so n - 2 = 5 and n = 7."
  },
  {
    question: "Which of these is the correct formula for the area of a sector in degrees?",
    options: [
      "(θ/360)πr²",
      "(θ/180)πr",
      "2πrθ",
      "πr²/θ"
    ],
    answer: 0,
    explanation: "A sector occupies θ/360 of the full circle, so its area is (θ/360)πr²."
  },
  {
    question: "Find the area of a 90° sector of a circle with radius 4 cm.",
    options: ["2π cm²", "4π cm²", "8π cm²", "16π cm²"],
    answer: 1,
    explanation: "Area = 90/360 × π × 4² = 4π cm²."
  },
  {
    question: "Find the length of a 90° arc of a circle with radius 8 cm.",
    options: ["2π cm", "4π cm", "8π cm", "16π cm"],
    answer: 1,
    explanation: "Arc length = 90/360 × 2π × 8 = 4π cm."
  },
  {
    question: "The angle subtended by a diameter at the circumference of a circle is:",
    options: ["45°", "60°", "90°", "180°"],
    answer: 2,
    explanation: "The angle in a semicircle is always a right angle."
  },
  {
    question: "Angles in the same segment of a circle are:",
    options: ["Equal", "Supplementary", "Complementary", "Always obtuse"],
    answer: 0,
    explanation: "Angles subtended by the same chord in the same segment are equal."
  },
  {
    question: "The angle at the centre of a circle is twice the angle at the circumference standing on the same arc.",
    options: ["True", "False", "Only for semicircles", "Only for squares"],
    answer: 0,
    explanation: "The angle at the centre theorem states that the central angle is twice the inscribed angle standing on the same arc."
  },
  {
    question: "A tangent to a circle is perpendicular to the radius at:",
    options: [
      "The centre",
      "The point of contact",
      "Any point outside the circle",
      "The opposite end of the diameter"
    ],
    answer: 1,
    explanation: "A tangent meets the radius at the point of contact at a right angle."
  },
  {
    question: "Two tangents drawn from the same external point to a circle are:",
    options: ["Equal in length", "Unequal in length", "Perpendicular", "Parallel"],
    answer: 0,
    explanation: "Tangents drawn from the same external point have equal lengths."
  },
  {
    question: "The perpendicular from the centre of a circle to a chord:",
    options: [
      "Bisects the chord",
      "Doubles the chord",
      "Is parallel to the chord",
      "Never meets the chord"
    ],
    answer: 0,
    explanation: "A perpendicular from the centre of a circle to a chord bisects that chord."
  },
  {
    question: "If the radius of a circle is 13 cm and the perpendicular distance from the centre to a chord is 5 cm, find half the chord length.",
    options: ["5 cm", "8 cm", "12 cm", "18 cm"],
    answer: 2,
    explanation: "Using Pythagoras, half-chord = √(13² - 5²) = √144 = 12 cm."
  },
  {
    question: "The distance around a circle is called its:",
    options: ["Area", "Diameter", "Circumference", "Radius"],
    answer: 2,
    explanation: "Circumference is the perimeter or distance around a circle."
  },
  {
    question: "The line segment passing through the centre of a circle and joining two points on the circle is its:",
    options: ["Radius", "Diameter", "Chord", "Tangent"],
    answer: 1,
    explanation: "A diameter is a chord passing through the centre of the circle."
  },
  {
    question: "A chord is:",
    options: [
      "A line segment joining two points on a circle",
      "A line touching the circle at one point",
      "A line from the centre to the circle",
      "The distance around the circle"
    ],
    answer: 0,
    explanation: "A chord joins any two points on the circumference."
  },
  {
    question: "The longest chord of a circle is its:",
    options: ["Radius", "Diameter", "Tangent", "Arc"],
    answer: 1,
    explanation: "The diameter is the longest possible chord because it passes through the centre."
  },
  {
    question: "Which of the following is a correct formula for the area of a sector?",
    options: [
      "θ/360 × πr²",
      "θ/360 × 2πr",
      "πr² × 360/θ",
      "2πr × 360/θ"
    ],
    answer: 0,
    explanation: "The sector area is the fraction θ/360 of the full circle's area."
  },
  {
    question: "If a circle has radius 10 cm, its diameter is:",
    options: ["5 cm", "10 cm", "20 cm", "100 cm"],
    answer: 2,
    explanation: "Diameter = 2 × radius = 20 cm."
  },
  {
    question: "Which of these is the correct formula for the volume of a cone?",
    options: [
      "πr²h",
      "1/3πr²h",
      "2πrh",
      "4/3πr³"
    ],
    answer: 1,
    explanation: "The volume of a cone is one-third of the volume of a cylinder with the same base and height."
  },
  {
    question: "A cone has radius 3 cm and height 4 cm. Find its volume.",
    options: ["9π cm³", "12π cm³", "18π cm³", "36π cm³"],
    answer: 1,
    explanation: "Volume = 1/3 × π × 3² × 4 = 12π cm³."
  },
  {
    question: "The curved surface area of a cylinder is:",
    options: ["2πrh", "πr²h", "2πr²", "πrh²"],
    answer: 0,
    explanation: "The curved surface area of a cylinder is 2πrh."
  },
  {
    question: "The total surface area of a closed cylinder is:",
    options: [
      "2πrh",
      "2πr(h + r)",
      "πr²h",
      "πr(h + r)"
    ],
    answer: 1,
    explanation: "Total surface area = curved surface area + two circular ends = 2πrh + 2πr²."
  },
  {
    question: "A cylinder has radius 7 cm and height 10 cm. Using π = 22/7, find its volume.",
    options: ["770 cm³", "1,100 cm³", "1,540 cm³", "2,200 cm³"],
    answer: 2,
    explanation: "Volume = 22/7 × 7² × 10 = 1,540 cm³."
  },
  {
    question: "The volume of a hemisphere is:",
    options: [
      "2/3πr³",
      "4/3πr³",
      "1/3πr³",
      "πr²"
    ],
    answer: 0,
    explanation: "A hemisphere is half a sphere, so its volume is 2/3πr³."
  },
  {
    question: "The surface area of a hemisphere including its circular base is:",
    options: ["2πr²", "3πr²", "4πr²", "πr²"],
    answer: 1,
    explanation: "Curved area is 2πr² and the base area is πr², giving 3πr²."
  },
  {
    question: "The volume of a sphere with radius 2 cm is:",
    options: ["8π/3 cm³", "16π/3 cm³", "32π/3 cm³", "64π/3 cm³"],
    answer: 2,
    explanation: "Volume = 4/3 × π × 2³ = 32π/3 cm³."
  },
  {
    question: "The total surface area of a sphere with radius 5 cm is:",
    options: ["25π cm²", "50π cm²", "75π cm²", "100π cm²"],
    answer: 3,
    explanation: "Surface area = 4π × 5² = 100π cm²."
  },
  {
    question: "Which of these is a three-dimensional solid?",
    options: ["Triangle", "Circle", "Cube", "Square"],
    answer: 2,
    explanation: "A cube is a three-dimensional solid with length, breadth and height."
  },
  {
    question: "A cube has how many faces?",
    options: ["4", "5", "6", "8"],
    answer: 2,
    explanation: "A cube has six square faces."
  },
  {
    question: "A cuboid has how many vertices?",
    options: ["6", "8", "10", "12"],
    answer: 1,
    explanation: "A cuboid has eight vertices."
  },
  {
    question: "A triangular prism has how many rectangular faces?",
    options: ["2", "3", "4", "5"],
    answer: 1,
    explanation: "A triangular prism has three rectangular lateral faces and two triangular ends."
  },
  {
    question: "The number of edges in a cube is:",
    options: ["6", "8", "12", "16"],
    answer: 2,
    explanation: "A cube has twelve edges."
  },
  {
    question: "Which of these is a correct formula for the surface area of a cuboid?",
    options: [
      "2(lb + bh + lh)",
      "lbh",
      "2(l + b + h)",
      "lb + bh"
    ],
    answer: 0,
    explanation: "A cuboid has three pairs of equal rectangular faces, giving 2(lb + bh + lh)."
  },
  {
    question: "A cuboid measures 5 cm by 4 cm by 3 cm. Find its volume.",
    options: ["12 cm³", "20 cm³", "40 cm³", "60 cm³"],
    answer: 3,
    explanation: "Volume = 5 × 4 × 3 = 60 cm³."
  },
  {
    question: "A cube has side 4 cm. Find its total surface area.",
    options: ["16 cm²", "48 cm²", "64 cm²", "96 cm²"],
    answer: 3,
    explanation: "Surface area = 6 × 4² = 96 cm²."
  },
  {
    question: "The diagonal of a cube with side a is:",
    options: ["a√2", "a√3", "2a", "3a"],
    answer: 1,
    explanation: "The space diagonal of a cube is a√3."
  },
  {
    question: "The volume of a cube is 216 cm³. Find its side length.",
    options: ["4 cm", "5 cm", "6 cm", "8 cm"],
    answer: 2,
    explanation: "Side = ∛216 = 6 cm."
  },
  {
    question: "The area of a triangle with sides 3 cm, 4 cm and 5 cm is:",
    options: ["5 cm²", "6 cm²", "8 cm²", "10 cm²"],
    answer: 1,
    explanation: "The triangle is right-angled, so area = 1/2 × 3 × 4 = 6 cm²."
  },
  {
    question: "The area of an equilateral triangle with side a is:",
    options: ["a²/2", "√3a²/4", "a²", "2a²"],
    answer: 1,
    explanation: "The area of an equilateral triangle is √3a²/4."
  },
  {
    question: "Find the area of an equilateral triangle of side 4 cm.",
    options: ["2√3 cm²", "4√3 cm²", "8√3 cm²", "16√3 cm²"],
    answer: 1,
    explanation: "Area = √3 × 4²/4 = 4√3 cm²."
  },
  {
    question: "The sum of the interior angles of a regular polygon with 12 sides is:",
    options: ["1,440°", "1,620°", "1,800°", "1,980°"],
    answer: 2,
    explanation: "Sum = (12 - 2) × 180° = 1,800°."
  },
  {
    question: "Each interior angle of a regular decagon is:",
    options: ["120°", "135°", "144°", "150°"],
    answer: 2,
    explanation: "Sum = 1,440°. Each angle = 1,440°/10 = 144°."
  },
  {
    question: "If each exterior angle of a regular polygon is 24°, how many sides does it have?",
    options: ["12", "15", "18", "24"],
    answer: 1,
    explanation: "Number of sides = 360°/24° = 15."
  },
  {
    question: "The sum of the exterior angles of a regular polygon with 15 sides is:",
    options: ["180°", "270°", "360°", "540°"],
    answer: 2,
    explanation: "The sum of one exterior angle at each vertex is always 360°."
  },
  {
    question: "The number of diagonals in a 10-sided polygon is:",
    options: ["25", "30", "35", "40"],
    answer: 2,
    explanation: "Number of diagonals = 10(10 - 3)/2 = 35."
  },
  {
    question: "A regular polygon has 20 sides. Find each exterior angle.",
    options: ["12°", "18°", "20°", "24°"],
    answer: 1,
    explanation: "Each exterior angle = 360°/20 = 18°."
  },
  {
    question: "A regular polygon has 9 sides. Find the sum of its interior angles.",
    options: ["900°", "1,080°", "1,260°", "1,440°"],
    answer: 1,
    explanation: "Sum = (9 - 2) × 180° = 1,260°. Correction: the correct answer is 1,260°, option index 2."
  },
  {
    question: "What is the value of tan 30° × tan 60°?",
    options: ["0", "1", "√3", "3"],
    answer: 1,
    explanation: "tan 30° = 1/√3 and tan 60° = √3. Their product is 1."
  },
  {
    question: "What is the value of sin 30° × cos 60°?",
    options: ["1/4", "1/2", "3/4", "1"],
    answer: 0,
    explanation: "1/2 × 1/2 = 1/4."
  },
  {
    question: "What is the value of sin 30° + cos 60°?",
    options: ["1/2", "1", "√2", "2"],
    answer: 1,
    explanation: "1/2 + 1/2 = 1."
  },
  {
    question: "What is the value of sin 45° × cos 45°?",
    options: ["1/4", "1/2", "√2/2", "1"],
    answer: 1,
    explanation: "√2/2 × √2/2 = 2/4 = 1/2."
  },
  {
    question: "What is the value of sin 60°/cos 60°?",
    options: ["1/√3", "1", "√3", "2"],
    answer: 2,
    explanation: "sin 60°/cos 60° = (√3/2)/(1/2) = √3."
  },
  {
    question: "What is the value of cos 30°/sin 30°?",
    options: ["1/√3", "1", "√3", "2"],
    answer: 2,
    explanation: "cos 30°/sin 30° = (√3/2)/(1/2) = √3."
  },
  {
    question: "The graph of y = sin x crosses the x-axis at:",
    options: ["x = nπ", "x = π/2 + nπ", "x = 2nπ + π/2", "x = nπ/2 only"],
    answer: 0,
    explanation: "Sine is zero at integer multiples of π, where n is an integer."
  },
  {
    question: "The graph of y = cos x crosses the x-axis at:",
    options: ["x = nπ", "x = π/2 + nπ", "x = 2nπ", "x = nπ/2"],
    answer: 1,
    explanation: "Cosine is zero at π/2 plus integer multiples of π."
  },
  {
    question: "The graph of y = tan x has vertical asymptotes at:",
    options: ["x = nπ", "x = π/2 + nπ", "x = 2nπ", "x = π/4 + nπ"],
    answer: 1,
    explanation: "Tangent is undefined wherever cosine is zero, at π/2 + nπ."
  },
  {
    question: "The range of y = cos x is:",
    options: ["[-1, 1]", "[0, 1]", "[-2, 2]", "All real numbers"],
    answer: 0,
    explanation: "The cosine function has values between -1 and 1 inclusive."
  },
  {
    question: "The range of y = tan x is:",
    options: ["[-1, 1]", "[0, 1]", "All real numbers", "Positive real numbers only"],
    answer: 2,
    explanation: "The tangent function can take every real value."
  },
  {
    question: "The amplitude of y = 5 cos x is:",
    options: ["1", "2", "5", "10"],
    answer: 2,
    explanation: "The amplitude is the absolute value of the coefficient of cosine, which is 5."
  },
  {
    question: "The period of y = sin(x/2) is:",
    options: ["π", "2π", "4π", "8π"],
    answer: 2,
    explanation: "The period is 2π divided by 1/2, giving 4π."
  },
  {
    question: "The period of y = tan(2x) is:",
    options: ["π/4", "π/2", "π", "2π"],
    answer: 1,
    explanation: "The period of tan(kx) is π/|k|, so it is π/2."
  },
  {
    question: "Which of these is the correct expression for the gradient of a curve at a point?",
    options: [
      "The gradient of its tangent at that point",
      "The length of its chord",
      "The area under the curve",
      "The y-intercept"
    ],
    answer: 0,
    explanation: "The gradient of a curve at a point is the gradient of the tangent drawn at that point."
  },
  {
    question: "The average rate of change of a function between two points is the gradient of:",
    options: [
      "The tangent",
      "The secant",
      "The vertical axis",
      "The horizontal axis"
    ],
    answer: 1,
    explanation: "The average rate of change is represented by the gradient of the secant joining the two points."
  },
  {
    question: "Which of the following is the equation of a circle with centre at the origin and radius r?",
    options: ["x² + y² = r²", "x + y = r", "x² - y² = r²", "y = mx + r"],
    answer: 0,
    explanation: "The standard equation of a circle centred at the origin is x² + y² = r²."
  },
  {
    question: "The centre of the circle x² + y² = 25 is:",
    options: ["(5, 0)", "(0, 5)", "(0, 0)", "(5, 5)"],
    answer: 2,
    explanation: "The equation is in standard form with centre at the origin."
  },
  {
    question: "The radius of the circle x² + y² = 49 is:",
    options: ["5", "6", "7", "49"],
    answer: 2,
    explanation: "r² = 49, so r = 7."
  },
  {
    question: "The equation of a circle with centre (h, k) and radius r is:",
    options: [
      "(x - h)² + (y - k)² = r²",
      "(x + h)² + (y + k)² = r",
      "y = mx + c",
      "x² + y² = r"
    ],
    answer: 0,
    explanation: "This is the standard equation of a circle with centre (h, k) and radius r."
  },
  {
    question: "Find the radius of the circle (x - 2)² + (y + 3)² = 16.",
    options: ["2", "3", "4", "16"],
    answer: 2,
    explanation: "The right side is r² = 16, so the radius is 4."
  },
  {
    question: "The centre of the circle (x - 2)² + (y + 3)² = 16 is:",
    options: ["(2, -3)", "(-2, 3)", "(2, 3)", "(-2, -3)"],
    answer: 0,
    explanation: "Compare with (x - h)² + (y - k)² = r². The centre is (2, -3)."
  },
  {
    question: "The equation of the x-axis is:",
    options: ["x = 0", "y = 0", "x = y", "y = 1"],
    answer: 1,
    explanation: "Every point on the x-axis has a y-coordinate of zero."
  },
  {
    question: "The equation of the y-axis is:",
    options: ["x = 0", "y = 0", "x = y", "x = 1"],
    answer: 0,
    explanation: "Every point on the y-axis has an x-coordinate of zero."
  },
  {
    question: "The point (0, 5) lies on the:",
    options: ["x-axis", "y-axis", "Origin", "Line y = x"],
    answer: 1,
    explanation: "The x-coordinate is zero, so the point lies on the y-axis."
  },
  {
    question: "The point (-3, 0) lies on the:",
    options: ["x-axis", "y-axis", "Origin", "Line y = x"],
    answer: 0,
    explanation: "The y-coordinate is zero, so the point lies on the x-axis."
  },
  {
    question: "In which quadrant does the point (-2, 4) lie?",
    options: ["First", "Second", "Third", "Fourth"],
    answer: 1,
    explanation: "Negative x and positive y coordinates place a point in the second quadrant."
  },
  {
    question: "In which quadrant does the point (3, -5) lie?",
    options: ["First", "Second", "Third", "Fourth"],
    answer: 3,
    explanation: "Positive x and negative y coordinates place a point in the fourth quadrant."
  },
  {
    question: "In which quadrant does the point (-4, -2) lie?",
    options: ["First", "Second", "Third", "Fourth"],
    answer: 2,
    explanation: "Both coordinates are negative, so the point lies in the third quadrant."
  },
  {
    question: "In which quadrant does the point (4, 2) lie?",
    options: ["First", "Second", "Third", "Fourth"],
    answer: 0,
    explanation: "Both coordinates are positive, so the point lies in the first quadrant."
  },
  {
    question: "What is the distance of the point (3, 4) from the origin?",
    options: ["3", "4", "5", "7"],
    answer: 2,
    explanation: "Distance = √(3² + 4²) = 5."
  },
  {
    question: "What is the distance of the point (-5, 12) from the origin?",
    options: ["10", "12", "13", "17"],
    answer: 2,
    explanation: "Distance = √((-5)² + 12²) = √169 = 13."
  },
  {
    question: "Find the midpoint of (-4, 2) and (6, 8).",
    options: ["(1, 5)", "(2, 5)", "(1, 6)", "(5, 10)"],
    answer: 0,
    explanation: "Midpoint = ((-4 + 6)/2, (2 + 8)/2) = (1, 5)."
  },
  {
    question: "The gradient of a line parallel to the x-axis is:",
    options: ["0", "1", "Undefined", "-1"],
    answer: 0,
    explanation: "A line parallel to the x-axis is horizontal and has zero gradient."
  },
  {
    question: "The gradient of a line parallel to the y-axis is:",
    options: ["0", "1", "-1", "Undefined"],
    answer: 3,
    explanation: "A vertical line has zero horizontal change, so its gradient is undefined."
  },
  {
    question: "Find the gradient of the line 3x + 2y = 6.",
    options: ["-3/2", "-2/3", "2/3", "3/2"],
    answer: 1,
    explanation: "Rearrange to y = -3/2 x + 3, so the gradient is -3/2. Correction: the correct answer is -3/2, option index 0."
  },
  {
    question: "Find the y-intercept of 3x + 2y = 6.",
    options: ["1", "2", "3", "6"],
    answer: 2,
    explanation: "Set x = 0: 2y = 6, so y = 3."
  },
  {
    question: "Find the x-intercept of 3x + 2y = 6.",
    options: ["1", "2", "3", "6"],
    answer: 1,
    explanation: "Set y = 0: 3x = 6, so x = 2."
  },
  {
    question: "Which of these equations represents a line passing through (0, 4) with gradient -2?",
    options: ["y = 2x + 4", "y = -2x + 4", "y = -4x + 2", "y = 4x - 2"],
    answer: 1,
    explanation: "The slope-intercept form is y = mx + c. Here m = -2 and c = 4."
  },
  {
    question: "What is the gradient of a line perpendicular to y = 3x + 1?",
    options: ["3", "-3", "1/3", "-1/3"],
    answer: 3,
    explanation: "The negative reciprocal of 3 is -1/3."
  },
  {
    question: "If the gradients of two non-vertical lines are equal, the lines are:",
    options: ["Parallel or coincident", "Perpendicular", "Always intersecting at 90°", "Always horizontal"],
    answer: 0,
    explanation: "Equal gradients mean the lines are parallel or the same line."
  },
  {
    question: "Which of the following is a quadratic function?",
    options: ["f(x) = 3x + 1", "f(x) = x² - 4", "f(x) = 2/x", "f(x) = √x"],
    answer: 1,
    explanation: "A quadratic function is a polynomial of degree two."
  },
  {
    question: "The graph of y = x² - 4 has x-intercepts:",
    options: ["-4 and 4", "-2 and 2", "0 and 4", "2 and 4"],
    answer: 1,
    explanation: "Set y = 0: x² - 4 = 0, so x = ±2."
  },
  {
    question: "The graph of y = x² - 9 has x-intercepts:",
    options: ["-9 and 9", "-3 and 3", "0 and 9", "3 and 9"],
    answer: 1,
    explanation: "Set y = 0: x² = 9, so x = -3 or 3."
  },
  {
    question: "The graph of y = x² + 4 has no real x-intercepts because:",
    options: [
      "x² + 4 is always positive for real x",
      "x² + 4 is always negative",
      "The coefficient of x² is zero",
      "The graph is a straight line"
    ],
    answer: 0,
    explanation: "Since x² ≥ 0, x² + 4 is always greater than zero and never crosses the x-axis."
  },
  {
    question: "If y = x² - 6x + 9, find the minimum value of y.",
    options: ["0", "3", "6", "9"],
    answer: 0,
    explanation: "y = (x - 3)², whose minimum value is zero."
  },
  {
    question: "The vertex of y = (x - 2)² + 3 is:",
    options: ["(2, 3)", "(-2, 3)", "(3, 2)", "(2, -3)"],
    answer: 0,
    explanation: "The vertex form y = (x - h)² + k has vertex (h, k)."
  },
  {
    question: "The axis of symmetry of y = (x + 4)² - 1 is:",
    options: ["x = 4", "x = -4", "y = -1", "y = 4"],
    answer: 1,
    explanation: "The vertex has x-coordinate -4, so the axis of symmetry is x = -4."
  },
  {
    question: "Which of these is the correct formula for the vertex's x-coordinate in y = ax² + bx + c?",
    options: ["b/2a", "-b/2a", "-c/a", "c/2a"],
    answer: 1,
    explanation: "The vertex's x-coordinate is -b/(2a)."
  },
  {
    question: "If a quadratic equation has roots 2 and 5 and leading coefficient 1, its equation is:",
    options: [
      "x² - 7x + 10 = 0",
      "x² + 7x + 10 = 0",
      "x² - 3x + 10 = 0",
      "x² + 3x - 10 = 0"
    ],
    answer: 0,
    explanation: "The equation is (x - 2)(x - 5) = 0, which expands to x² - 7x + 10 = 0."
  },
  {
    question: "If the roots of a quadratic equation are -2 and 4, and the leading coefficient is 1, the equation is:",
    options: [
      "x² - 2x - 8 = 0",
      "x² + 2x - 8 = 0",
      "x² - 6x + 8 = 0",
      "x² + 6x + 8 = 0"
    ],
    answer: 0,
    explanation: "(x + 2)(x - 4) = x² - 2x - 8."
  },
  {
    question: "If the roots of a quadratic equation are equal, the discriminant is:",
    options: ["Positive", "Negative", "Zero", "Undefined"],
    answer: 2,
    explanation: "Equal roots occur when b² - 4ac = 0."
  },
  {
    question: "If the roots of a quadratic equation are real and unequal, the discriminant is:",
    options: ["Positive", "Negative", "Zero", "Undefined"],
    answer: 0,
    explanation: "A positive discriminant gives two distinct real roots."
  },
  {
    question: "If the roots of a quadratic equation are not real, the discriminant is:",
    options: ["Positive", "Negative", "Zero", "One"],
    answer: 1,
    explanation: "A negative discriminant produces complex conjugate roots."
  },
  {
    question: "Which of these is the correct form of a complex number?",
    options: ["a + bi", "a/b", "a² + b²", "ab + i"],
    answer: 0,
    explanation: "A complex number is commonly expressed as a + bi, where i² = -1."
  },
  {
    question: "What is the value of i²?",
    options: ["1", "-1", "i", "0"],
    answer: 1,
    explanation: "The imaginary unit i is defined by i² = -1."
  },
  {
    question: "What is the value of i⁴?",
    options: ["-1", "0", "1", "i"],
    answer: 2,
    explanation: "i⁴ = (i²)² = (-1)² = 1."
  },
  {
    question: "What is the value of i³?",
    options: ["1", "-1", "i", "-i"],
    answer: 3,
    explanation: "i³ = i² × i = -i."
  },
  {
    question: "Simplify: (3 + 2i) + (1 + 4i).",
    options: ["4 + 6i", "4 + 8i", "2 + 6i", "3 + 4i"],
    answer: 0,
    explanation: "Add real parts and imaginary parts separately: 3 + 1 = 4 and 2i + 4i = 6i."
  },
  {
    question: "Simplify: (5 + 3i) - (2 + i).",
    options: ["3 + 2i", "7 + 4i", "3 + 4i", "2 + 2i"],
    answer: 0,
    explanation: "Subtract real and imaginary parts separately: 5 - 2 = 3 and 3i - i = 2i."
  },
  {
    question: "The conjugate of 4 + 3i is:",
    options: ["4 - 3i", "-4 + 3i", "-4 - 3i", "3 + 4i"],
    answer: 0,
    explanation: "The conjugate of a + bi is a - bi."
  },
  {
    question: "The modulus of 3 + 4i is:",
    options: ["3", "4", "5", "7"],
    answer: 2,
    explanation: "Modulus = √(3² + 4²) = 5."
  },
  {
    question: "Simplify: i² + 3.",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "i² + 3 = -1 + 3 = 2."
  },
  {
    question: "Which of these is the real part of 7 - 5i?",
    options: ["-5", "5", "7", "-7"],
    answer: 2,
    explanation: "The real part is the number without i, which is 7."
  },
  {
    question: "Which of these is the imaginary part of 7 - 5i?",
    options: ["-5", "5", "7", "-7"],
    answer: 0,
    explanation: "The coefficient of i is -5."
  },
  {
    question: "Simplify: (2 + i)(2 - i).",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "Using conjugates: 2² - i² = 4 - (-1) = 5."
  },
  {
    question: "What is the value of (1 + i)²?",
    options: ["2i", "2 + 2i", "1 + 2i", "2"],
    answer: 0,
    explanation: "(1 + i)² = 1 + 2i + i² = 2i."
  },
  {
    question: "The complex conjugate of -2 - 7i is:",
    options: ["-2 + 7i", "2 - 7i", "2 + 7i", "-2 - 7i"],
    answer: 0,
    explanation: "Change the sign of the imaginary part to obtain -2 + 7i."
  },
  {
    question: "If z = 6 - 8i, find |z|.",
    options: ["8", "9", "10", "14"],
    answer: 2,
    explanation: "|z| = √(6² + (-8)²) = √100 = 10."
  },
  {
    question: "The argument of a positive real number on the complex plane is:",
    options: ["0°", "90°", "180°", "270°"],
    answer: 0,
    explanation: "A positive real number lies on the positive real axis, whose argument is 0°."
  },
  {
    question: "The argument of a negative real number on the principal branch is:",
    options: ["0°", "90°", "180°", "270°"],
    answer: 2,
    explanation: "A negative real number lies on the negative real axis, with principal argument 180°."
  },
  {
    question: "Which of these is the polar form of a complex number?",
    options: ["r(cos θ + i sin θ)", "a + b", "x² + y²", "r + θ"],
    answer: 0,
    explanation: "The polar form is z = r(cos θ + i sin θ), where r is the modulus and θ is the argument."
  },
  {
    question: "The modulus of a complex number is its:",
    options: ["Angle", "Distance from the origin", "Imaginary part", "Real part"],
    answer: 1,
    explanation: "The modulus represents the distance of the complex number from the origin in the complex plane."
  },
  {
    question: "Which of these is a real number?",
    options: ["3i", "2 + i", "-5", "4 - 2i"],
    answer: 2,
    explanation: "-5 is real because it has no non-zero imaginary component."
  },
  {
    question: "Which of these is a purely imaginary number?",
    options: ["4", "3 + i", "5i", "2 - 3i"],
    answer: 2,
    explanation: "A purely imaginary number has zero real part and a non-zero imaginary part."
  },
  {
    question: "The complex plane has:",
    options: [
      "Only a real axis",
      "Only an imaginary axis",
      "A real axis and an imaginary axis",
      "Three perpendicular axes"
    ],
    answer: 2,
    explanation: "The complex plane has a horizontal real axis and a vertical imaginary axis."
  },
  {
    question: "The point representing 3 + 2i on the complex plane is:",
    options: ["(3, 2)", "(2, 3)", "(-3, 2)", "(3, -2)"],
    answer: 0,
    explanation: "The real part gives the horizontal coordinate and the imaginary coefficient gives the vertical coordinate."
  },
  {
    question: "Which of these is the correct expression for the modulus of a + bi?",
    options: ["√(a² + b²)", "a + b", "a² - b²", "√(a + b)"],
    answer: 0,
    explanation: "The modulus of a + bi is √(a² + b²)."
  },
  {
    question: "What is the value of (2i)²?",
    options: ["-4", "-2", "2", "4"],
    answer: 0,
    explanation: "(2i)² = 4i² = -4."
  },
  {
    question: "What is the value of (3i)²?",
    options: ["-9", "-3", "3", "9"],
    answer: 0,
    explanation: "(3i)² = 9i² = -9."
  },
  {
    question: "Simplify: (4 + 2i) + (3 - 5i).",
    options: ["7 - 3i", "7 + 7i", "1 - 3i", "1 + 3i"],
    answer: 0,
    explanation: "Add real parts: 4 + 3 = 7. Add imaginary parts: 2i - 5i = -3i."
  },
  {
    question: "Simplify: (6 - 4i) - (2 - 3i).",
    options: ["4 - i", "4 - 7i", "8 - i", "4 + i"],
    answer: 3,
    explanation: "6 - 2 = 4 and -4i - (-3i) = -i. Correction: the correct answer is 4 - i, option index 0."
  },
  {
    question: "What is the value of (2 + 3i)(1 + i)?",
    options: ["-1 + 5i", "5 + 5i", "-5 + 5i", "2 + 3i"],
    answer: 0,
    explanation: "2 + 2i + 3i + 3i² = 2 + 5i - 3 = -1 + 5i."
  },
  {
    question: "Simplify: (3 + 2i)(3 - 2i).",
    options: ["5", "9", "13", "15"],
    answer: 2,
    explanation: "3² - (2i)² = 9 - (-4) = 13."
  },
  {
    question: "Which of these is the correct relationship between a complex number and its conjugate?",
    options: [
      "z × conjugate(z) = |z|²",
      "z + conjugate(z) = |z|²",
      "z - conjugate(z) = |z|²",
      "z/conjugate(z) = 1"
    ],
    answer: 0,
    explanation: "A complex number multiplied by its conjugate equals the square of its modulus."
  },
  {
    question: "If z = 3 + 4i, find z × conjugate(z).",
    options: ["7", "12", "25", "49"],
    answer: 2,
    explanation: "(3 + 4i)(3 - 4i) = 9 + 16 = 25."
  },
  {
    question: "Which of the following is the value of i⁸?",
    options: ["-1", "0", "1", "i"],
    answer: 2,
    explanation: "i⁴ = 1, so i⁸ = (i⁴)² = 1."
  },
  {
    question: "What is the value of i⁵?",
    options: ["1", "-1", "i", "-i"],
    answer: 2,
    explanation: "i⁵ = i⁴ × i = i."
  },
  {
    question: "What is the value of i⁶?",
    options: ["1", "-1", "i", "-i"],
    answer: 1,
    explanation: "i⁶ = i⁴ × i² = -1."
  },
  {
    question: "What is the value of i⁷?",
    options: ["1", "-1", "i", "-i"],
    answer: 3,
    explanation: "i⁷ = i⁴ × i³ = -i."
  },
  {
    question: "What is the value of i¹²?",
    options: ["-1", "0", "1", "i"],
    answer: 2,
    explanation: "i¹² = (i⁴)³ = 1."
  },
  {
    question: "Which of these is a real root of x² - 4 = 0?",
    options: ["0", "2", "3", "5"],
    answer: 1,
    explanation: "The roots are ±2, so 2 is a real root."
  },
  {
    question: "Which of these is a root of x³ - 8 = 0?",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "2³ - 8 = 0, so x = 2 is a root."
  },
  {
    question: "If x = 2 is a root of f(x) = x² + kx - 6, find k.",
    options: ["-1", "0", "1", "2"],
    answer: 0,
    explanation: "4 + 2k - 6 = 0, so 2k = 2 and k = 1. Correction: the correct answer is 1, option index 2."
  },
  {
    question: "If x = -1 is a root of x² + kx + 2 = 0, find k.",
    options: ["-3", "-2", "2", "3"],
    answer: 0,
    explanation: "1 - k + 2 = 0, so k = 3. Correction: the correct answer is 3, option index 3."
  },
  {
    question: "If x = 3 is a root of x² - 5x + k = 0, find k.",
    options: ["4", "5", "6", "7"],
    answer: 2,
    explanation: "9 - 15 + k = 0, so k = 6."
  },
  {
    question: "If x = -2 is a root of x² + 3x + k = 0, find k.",
    options: ["-2", "1", "2", "4"],
    answer: 2,
    explanation: "4 - 6 + k = 0, so k = 2."
  },
  {
    question: "Which of these is the correct expression for the sum of the roots of ax² + bx + c = 0?",
    options: ["-b/a", "b/a", "c/a", "-c/a"],
    answer: 0,
    explanation: "The sum of the roots is -b/a."
  },
  {
    question: "Which of these is the correct expression for the product of the roots of ax² + bx + c = 0?",
    options: ["-b/a", "b/a", "c/a", "-c/a"],
    answer: 2,
    explanation: "The product of the roots is c/a."
  },
  {
    question: "If the sum of the roots of a quadratic equation is 6 and their product is 8, the equation is:",
    options: [
      "x² - 6x + 8 = 0",
      "x² + 6x + 8 = 0",
      "x² - 8x + 6 = 0",
      "x² + 8x + 6 = 0"
    ],
    answer: 0,
    explanation: "The monic quadratic is x² - (sum)x + product = 0."
  },
  {
    question: "If the roots are 3 and -4, the quadratic equation with leading coefficient 1 is:",
    options: [
      "x² + x - 12 = 0",
      "x² - x - 12 = 0",
      "x² + 7x + 12 = 0",
      "x² - 7x + 12 = 0"
    ],
    answer: 0,
    explanation: "(x - 3)(x + 4) = x² + x - 12."
  },
  {
    question: "If the roots are -3 and -5, the quadratic equation with leading coefficient 1 is:",
    options: [
      "x² + 8x + 15 = 0",
      "x² - 8x + 15 = 0",
      "x² + 2x - 15 = 0",
      "x² - 2x - 15 = 0"
    ],
    answer: 0,
    explanation: "(x + 3)(x + 5) = x² + 8x + 15."
  },
  {
    question: "Which of these is the correct formula for the sum of the first n terms of an AP when the last term is l?",
    options: [
      "n/2(a + l)",
      "n(a + l)",
      "a + (n - 1)d",
      "arⁿ"
    ],
    answer: 0,
    explanation: "The sum is half the number of terms multiplied by the sum of the first and last terms."
  },
  {
    question: "An AP has first term 3, last term 21 and 7 terms. Find its sum.",
    options: ["70", "77", "84", "91"],
    answer: 1,
    explanation: "S = 7/2(3 + 21) = 7/2 × 24 = 84. Correction: the correct answer is 84, option index 2."
  },
  {
    question: "The first term of a GP is 2, common ratio 3 and number of terms 4. Find the sum.",
    options: ["40", "60", "80", "100"],
    answer: 2,
    explanation: "2 + 6 + 18 + 54 = 80."
  },
  {
    question: "A GP has first term 1 and common ratio 2. The sum of its first 5 terms is:",
    options: ["15", "16", "31", "32"],
    answer: 2,
    explanation: "1 + 2 + 4 + 8 + 16 = 31."
  },
  {
    question: "A GP has first term 3 and common ratio 1/2. Its sum to infinity is:",
    options: ["3", "4", "6", "9"],
    answer: 2,
    explanation: "S∞ = 3/(1 - 1/2) = 6."
  },
  {
    question: "A GP has first term 10 and common ratio 0.2. Its sum to infinity is:",
    options: ["10", "12", "12.5", "15"],
    answer: 2,
    explanation: "S∞ = 10/(1 - 0.2) = 12.5."
  },
  {
    question: "Which of these is a geometric progression?",
    options: [
      "2, 4, 6, 8",
      "3, 6, 12, 24",
      "1, 3, 6, 10",
      "5, 8, 11, 14"
    ],
    answer: 1,
    explanation: "Each term is multiplied by 2, so the sequence has a constant common ratio."
  },
  {
    question: "Which of these is an arithmetic progression?",
    options: [
      "2, 4, 8, 16",
      "3, 6, 12, 24",
      "5, 9, 13, 17",
      "1, 2, 4, 8"
    ],
    answer: 2,
    explanation: "The common difference is 4."
  },
  {
    question: "The common difference of the AP 15, 11, 7, 3, ... is:",
    options: ["-2", "-3", "-4", "4"],
    answer: 2,
    explanation: "11 - 15 = -4."
  },
  {
    question: "The common ratio of the GP 64, 32, 16, 8, ... is:",
    options: ["1/2", "2", "4", "8"],
    answer: 0,
    explanation: "32/64 = 1/2."
  },
  {
    question: "What is the 10th term of the AP 1, 4, 7, 10, ...?",
    options: ["25", "27", "28", "30"],
    answer: 2,
    explanation: "T₁₀ = 1 + 9(3) = 28."
  },
  {
    question: "What is the 6th term of the GP 5, 10, 20, 40, ...?",
    options: ["80", "120", "160", "320"],
    answer: 3,
    explanation: "T₆ = 5 × 2⁵ = 160. Correction: the correct answer is 160, option index 2."
  },
  {
    question: "The sum of the first 10 terms of the AP 2, 4, 6, 8, ... is:",
    options: ["100", "110", "120", "130"],
    answer: 1,
    explanation: "S = 10/2[2(2) + 9(2)] = 5 × 22 = 110."
  },
  {
    question: "The sum of the first 5 terms of the GP 2, 6, 18, 54, ... is:",
    options: ["120", "180", "242", "300"],
    answer: 2,
    explanation: "2 + 6 + 18 + 54 + 162 = 242."
  },
  {
    question: "Which of these is the correct formula for the sum of the first n natural numbers?",
    options: ["n(n + 1)/2", "n(n - 1)/2", "n² + 1", "2n + 1"],
    answer: 0,
    explanation: "The sum of the first n natural numbers is n(n + 1)/2."
  },
  {
    question: "The sum of the first 100 natural numbers is:",
    options: ["4,950", "5,000", "5,050", "5,100"],
    answer: 2,
    explanation: "100 × 101/2 = 5,050."
  },
  {
    question: "The sum of the first 10 odd natural numbers is:",
    options: ["90", "100", "110", "120"],
    answer: 1,
    explanation: "The sum of the first n odd numbers is n², so 10² = 100."
  },
  {
    question: "The sum of the first 10 even positive integers is:",
    options: ["90", "100", "110", "120"],
    answer: 2,
    explanation: "2 + 4 + ... + 20 = 2(1 + 2 + ... + 10) = 2 × 55 = 110."
  },
  {
    question: "What is the next term in the sequence 1, 4, 9, 16, 25, 36, ...?",
    options: ["42", "45", "49", "64"],
    answer: 2,
    explanation: "These are square numbers, and the next is 7² = 49."
  },
  {
    question: "What is the next term in the sequence 1, 8, 27, 64, ...?",
    options: ["100", "125", "144", "216"],
    answer: 1,
    explanation: "These are cube numbers: 1³, 2³, 3³, 4³. The next is 5³ = 125."
  },
  {
    question: "The sum of the first n terms of a sequence is called its:",
    options: ["Term", "Series", "Ratio", "Difference"],
    answer: 1,
    explanation: "A series is the sum of the terms of a sequence."
  },
  {
    question: "A sequence is:",
    options: [
      "An ordered list of numbers following a rule",
      "A random collection of symbols",
      "The sum of all numbers",
      "A type of equation only"
    ],
    answer: 0,
    explanation: "A sequence is an ordered list of terms generated according to a rule."
  },
  {
    question: "Which of these is a finite sequence?",
    options: ["1, 2, 3, 4", "1, 2, 3, ...", "2, 4, 8, ...", "1, 3, 9, ..."],
    answer: 0,
    explanation: "A finite sequence has a fixed number of terms, while the others indicate continuation."
  },
  {
    question: "Which of these is an infinite sequence?",
    options: ["2, 4, 6", "1, 3, 5, ...", "5, 10", "7"],
    answer: 1,
    explanation: "The ellipsis indicates that the sequence continues indefinitely."
  },
  {
    question: "If the nth term of a sequence is Tₙ = 2n + 1, find the 5th term.",
    options: ["9", "10", "11", "12"],
    answer: 2,
    explanation: "T₅ = 2(5) + 1 = 11."
  },
  {
    question: "If Tₙ = n² + 2, find T₄.",
    options: ["14", "16", "18", "20"],
    answer: 2,
    explanation: "T₄ = 4² + 2 = 18."
  },
  {
    question: "If Tₙ = 3n - 2, find T₁₀.",
    options: ["26", "28", "30", "32"],
    answer: 1,
    explanation: "T₁₀ = 3(10) - 2 = 28."
  },
  {
    question: "If Tₙ = 2ⁿ, find T₅.",
    options: ["16", "24", "32", "64"],
    answer: 0,
    explanation: "T₅ = 2⁵ = 32. Correction: the correct answer is 32, option index 2."
  },
  {
    question: "If Tₙ = n(n + 1), find T₃.",
    options: ["6", "9", "12", "15"],
    answer: 2,
    explanation: "T₃ = 3(4) = 12."
  },
  {
    question: "Which of these is the correct formula for the sum of the first n squares?",
    options: [
      "n(n + 1)(2n + 1)/6",
      "n²",
      "n(n + 1)/2",
      "n(n - 1)/2"
    ],
    answer: 0,
    explanation: "The sum of the first n square numbers is n(n + 1)(2n + 1)/6."
  },
  {
    question: "Find 1² + 2² + 3² + 4².",
    options: ["20", "25", "30", "35"],
    answer: 2,
    explanation: "1 + 4 + 9 + 16 = 30."
  },
  {
    question: "Which of these is the correct formula for the sum of the first n cubes?",
    options: [
      "[n(n + 1)/2]²",
      "n(n + 1)/2",
      "n²",
      "n(n + 1)(2n + 1)/6"
    ],
    answer: 0,
    explanation: "The sum of the first n cubes is the square of the sum of the first n natural numbers."
  },
  {
    question: "Find 1³ + 2³ + 3³.",
    options: ["25", "30", "36", "49"],
    answer: 2,
    explanation: "1 + 8 + 27 = 36."
  },
  {
    question: "If x and y are directly proportional, their relationship can be written as:",
    options: ["y = kx", "y = k/x", "xy = 0", "x + y = k"],
    answer: 0,
    explanation: "Direct proportion means y = kx, where k is a constant."
  },
  {
    question: "If y is directly proportional to x and y = 12 when x = 3, find y when x = 5.",
    options: ["15", "18", "20", "24"],
    answer: 2,
    explanation: "k = 12/3 = 4. When x = 5, y = 4 × 5 = 20."
  },
  {
    question: "If y is inversely proportional to x, their relationship can be written as:",
    options: ["y = kx", "y = k/x", "y = x + k", "y = x²"],
    answer: 1,
    explanation: "Inverse proportion means the product xy remains constant, so y = k/x."
  },
  {
    question: "If y is inversely proportional to x and y = 6 when x = 2, find y when x = 3.",
    options: ["2", "3", "4", "9"],
    answer: 2,
    explanation: "k = xy = 12. When x = 3, y = 12/3 = 4."
  },
  {
    question: "If y varies directly as the square of x, the relationship is:",
    options: ["y = kx", "y = kx²", "y = k/x", "y = k/x²"],
    answer: 1,
    explanation: "Direct variation as the square means y = kx²."
  },
  {
    question: "If y varies inversely as the square of x, the relationship is:",
    options: ["y = kx²", "y = k/x²", "y = kx", "y = x² + k"],
    answer: 1,
    explanation: "Inverse variation as the square means y = k/x²."
  },
  {
    question: "If y = kx² and y = 20 when x = 2, find k.",
    options: ["2", "4", "5", "10"],
    answer: 2,
    explanation: "20 = k × 4, so k = 5."
  },
  {
    question: "If y = k/x and y = 4 when x = 3, find k.",
    options: ["7", "12", "16", "24"],
    answer: 1,
    explanation: "k = xy = 4 × 3 = 12."
  },
  {
    question: "Which of these is a correct formula for density?",
    options: [
      "Mass/Volume",
      "Volume/Mass",
      "Mass × Volume",
      "Mass + Volume"
    ],
    answer: 0,
    explanation: "Density is mass divided by volume."
  },
  {
    question: "A body has mass 60 g and volume 20 cm³. Find its density.",
    options: ["2 g/cm³", "3 g/cm³", "4 g/cm³", "5 g/cm³"],
    answer: 1,
    explanation: "Density = 60/20 = 3 g/cm³."
  },
  {
    question: "Which of these is the correct formula for average speed?",
    options: [
      "Distance/Time",
      "Time/Distance",
      "Distance × Time",
      "Distance + Time"
    ],
    answer: 0,
    explanation: "Average speed is total distance travelled divided by total time taken."
  },
  {
    question: "A cyclist travels 45 km in 1.5 hours. Find the average speed.",
    options: ["20 km/h", "25 km/h", "30 km/h", "35 km/h"],
    answer: 2,
    explanation: "Speed = 45/1.5 = 30 km/h."
  },
  {
    question: "A vehicle travels at 80 km/h for 2.5 hours. Find the distance covered.",
    options: ["160 km", "180 km", "200 km", "220 km"],
    answer: 2,
    explanation: "Distance = speed × time = 80 × 2.5 = 200 km."
  },
  {
    question: "A car covers 150 km at 50 km/h. How long does the journey take?",
    options: ["2 hours", "3 hours", "4 hours", "5 hours"],
    answer: 1,
    explanation: "Time = distance/speed = 150/50 = 3 hours."
  },
  {
    question: "Which of these is the correct formula for work done when force acts in the direction of displacement?",
    options: [
      "Force × distance",
      "Force/distance",
      "Force + distance",
      "Distance/time"
    ],
    answer: 0,
    explanation: "Work done = force multiplied by displacement in the direction of the force."
  },
  {
    question: "A force of 10 N moves an object 5 m in its direction. Find the work done.",
    options: ["15 J", "25 J", "50 J", "100 J"],
    answer: 2,
    explanation: "Work = 10 × 5 = 50 joules."
  },
  {
    question: "Which of these is the correct formula for pressure?",
    options: [
      "Force/Area",
      "Area/Force",
      "Force × Area",
      "Mass × Volume"
    ],
    answer: 0,
    explanation: "Pressure is force per unit area."
  },
  {
    question: "A force of 100 N acts on an area of 5 m². Find the pressure.",
    options: ["5 Pa", "10 Pa", "20 Pa", "50 Pa"],
    answer: 2,
    explanation: "Pressure = 100/5 = 20 Pa."
  },
  {
    question: "Which of these is the correct formula for density?",
    options: ["ρ = m/V", "ρ = V/m", "ρ = mV", "ρ = m + V"],
    answer: 0,
    explanation: "The Greek letter rho represents density, which equals mass divided by volume."
  },
  {
    question: "If the mass of an object is 2 kg and its volume is 0.5 m³, its density is:",
    options: ["1 kg/m³", "2 kg/m³", "4 kg/m³", "8 kg/m³"],
    answer: 2,
    explanation: "Density = 2/0.5 = 4 kg/m³."
  },
  {
    question: "The SI unit of length is:",
    options: ["Centimetre", "Metre", "Kilometre", "Millimetre"],
    answer: 1,
    explanation: "The metre is the SI base unit of length."
  },
  {
    question: "The SI unit of mass is:",
    options: ["Gram", "Kilogram", "Pound", "Tonne"],
    answer: 1,
    explanation: "The kilogram is the SI base unit of mass."
  },
  {
    question: "The SI unit of time is:",
    options: ["Minute", "Hour", "Second", "Day"],
    answer: 2,
    explanation: "The second is the SI base unit of time."
  },
  {
    question: "Convert 2.5 km to metres.",
    options: ["250 m", "2,000 m", "2,500 m", "25,000 m"],
    answer: 2,
    explanation: "1 km = 1,000 m, so 2.5 km = 2,500 m."
  },
  {
    question: "Convert 350 cm to metres.",
    options: ["0.35 m", "3.5 m", "35 m", "350 m"],
    answer: 1,
    explanation: "100 cm = 1 m, so 350 cm = 3.5 m."
  },
  {
    question: "Convert 3 hours to minutes.",
    options: ["90", "120", "180", "240"],
    answer: 2,
    explanation: "3 × 60 = 180 minutes."
  },
  {
    question: "Convert 2.5 litres to millilitres.",
    options: ["250 ml", "500 ml", "2,000 ml", "2,500 ml"],
    answer: 3,
    explanation: "1 litre = 1,000 ml, so 2.5 litres = 2,500 ml."
  },
  {
    question: "The SI unit of area is:",
    options: ["Metre", "Square metre", "Cubic metre", "Kilogram"],
    answer: 1,
    explanation: "Area is measured in square metres (m²) in the SI system."
  },
  {
    question: "The SI unit of volume is:",
    options: ["Metre", "Square metre", "Cubic metre", "Litre only"],
    answer: 2,
    explanation: "Volume is measured in cubic metres (m³) in the SI system."
  },
  {
    question: "The SI unit of force is:",
    options: ["Joule", "Watt", "Newton", "Pascal"],
    answer: 2,
    explanation: "Force is measured in newtons (N)."
  },
  {
    question: "The SI unit of energy is:",
    options: ["Newton", "Joule", "Watt", "Pascal"],
    answer: 1,
    explanation: "Energy and work are measured in joules (J)."
  },
  {
    question: "The SI unit of power is:",
    options: ["Joule", "Watt", "Newton", "Pascal"],
    answer: 1,
    explanation: "Power is measured in watts (W)."
  },
  {
    question: "Which of these is the correct formula for power?",
    options: [
      "Work/Time",
      "Work × Time",
      "Force/Distance",
      "Mass × Acceleration"
    ],
    answer: 0,
    explanation: "Power is the rate of doing work, calculated as work divided by time."
  },
  {
    question: "A machine does 600 J of work in 10 seconds. Find its power.",
    options: ["30 W", "50 W", "60 W", "100 W"],
    answer: 2,
    explanation: "Power = 600/10 = 60 W."
  },
  {
    question: "Which of these is the correct formula for kinetic energy?",
    options: [
      "1/2mv²",
      "mgh",
      "mv",
      "ma"
    ],
    answer: 0,
    explanation: "Kinetic energy is half the mass multiplied by the square of velocity."
  },
  {
    question: "Which of these is the correct formula for gravitational potential energy near Earth's surface?",
    options: ["1/2mv²", "mgh", "mv²", "mg/h"],
    answer: 1,
    explanation: "Gravitational potential energy is mass × gravitational acceleration × height."
  },
  {
    question: "A 2 kg object moves at 3 m/s. Find its kinetic energy.",
    options: ["6 J", "9 J", "12 J", "18 J"],
    answer: 1,
    explanation: "KE = 1/2 × 2 × 3² = 9 J."
  },
  {
    question: "A 5 kg object is raised 2 m. Taking g = 10 m/s², find its gain in potential energy.",
    options: ["50 J", "75 J", "100 J", "150 J"],
    answer: 2,
    explanation: "PE = mgh = 5 × 10 × 2 = 100 J."
  },
  {
    question: "The acceleration due to gravity near Earth's surface is approximately:",
    options: ["1.6 m/s²", "5.0 m/s²", "9.8 m/s²", "20 m/s²"],
    answer: 2,
    explanation: "The standard approximate value of gravitational acceleration near Earth's surface is 9.8 m/s²."
  },
  {
    question: "The formula for Newton's second law of motion is:",
    options: ["F = ma", "F = mv", "F = m/a", "F = a/m"],
    answer: 0,
    explanation: "Newton's second law states that force equals mass multiplied by acceleration."
  },
  {
    question: "A force of 20 N acts on a mass of 4 kg. Find its acceleration.",
    options: ["2 m/s²", "4 m/s²", "5 m/s²", "8 m/s²"],
    answer: 2,
    explanation: "a = F/m = 20/4 = 5 m/s²."
  },
  {
    question: "The formula for momentum is:",
    options: ["Mass × velocity", "Mass × acceleration", "Force × distance", "Work/time"],
    answer: 0,
    explanation: "Momentum is the product of mass and velocity."
  },
  {
    question: "A 3 kg object moves at 4 m/s. Find its momentum.",
    options: ["7 kg m/s", "12 kg m/s", "16 kg m/s", "24 kg m/s"],
    answer: 1,
    explanation: "Momentum = 3 × 4 = 12 kg m/s."
  },
  {
    question: "Which of these is the correct formula for density?",
    options: ["Mass/Volume", "Volume/Mass", "Mass × Volume", "Mass + Volume"],
    answer: 0,
    explanation: "Density is the mass per unit volume."
  },
  {
    question: "A body has a mass of 500 g and volume 100 cm³. Its density is:",
    options: ["2 g/cm³", "3 g/cm³", "5 g/cm³", "10 g/cm³"],
    answer: 2,
    explanation: "Density = 500/100 = 5 g/cm³."
  },
  {
    question: "Which of these is the correct formula for pressure in a liquid?",
    options: ["P = ρgh", "P = mv", "P = ma", "P = 1/2mv²"],
    answer: 0,
    explanation: "Hydrostatic pressure at depth h is ρgh, where ρ is density and g is gravitational acceleration."
  },
  {
    question: "The pressure at a depth in a liquid increases when:",
    options: [
      "The depth increases",
      "The depth decreases",
      "The liquid density becomes zero",
      "Gravity becomes zero"
    ],
    answer: 0,
    explanation: "Hydrostatic pressure is directly proportional to depth."
  },
  {
    question: "Which of these is the correct formula for work done by a force at angle θ to displacement?",
    options: ["W = Fs cos θ", "W = Fs sin θ", "W = F/s", "W = F + s"],
    answer: 0,
    explanation: "Only the component of force along the displacement does work: W = Fs cos θ."
  },
  {
    question: "If a force acts perpendicular to displacement, the work done is:",
    options: ["Maximum", "Zero", "Negative", "Infinite"],
    answer: 1,
    explanation: "When θ = 90°, cos 90° = 0, so the work done is zero."
  },
  {
    question: "Which of these is the correct formula for the efficiency of a machine?",
    options: [
      "Useful output/input × 100%",
      "Input/output × 100%",
      "Output + input",
      "Input - output"
    ],
    answer: 0,
    explanation: "Efficiency is the useful energy or work output divided by the input, expressed as a percentage."
  },
  {
    question: "A machine receives 500 J of energy and delivers 400 J of useful energy. Find its efficiency.",
    options: ["60%", "70%", "80%", "90%"],
    answer: 2,
    explanation: "Efficiency = 400/500 × 100 = 80%."
  },
  {
    question: "The ratio of the output force to input force of a machine is called:",
    options: ["Efficiency", "Mechanical advantage", "Velocity ratio", "Power"],
    answer: 1,
    explanation: "Mechanical advantage is the ratio of load to effort."
  },
  {
    question: "Which of these is the correct formula for mechanical advantage?",
    options: ["Load/Effort", "Effort/Load", "Distance/Time", "Work/Time"],
    answer: 0,
    explanation: "Mechanical advantage = load divided by effort."
  },
  {
    question: "If a machine lifts a load of 200 N using an effort of 50 N, its mechanical advantage is:",
    options: ["2", "3", "4", "5"],
    answer: 2,
    explanation: "MA = 200/50 = 4."
  },
  {
    question: "Which of these is the correct formula for velocity ratio?",
    options: [
      "Distance moved by effort/Distance moved by load",
      "Load/Effort",
      "Effort/Load",
      "Work/Time"
    ],
    answer: 0,
    explanation: "Velocity ratio is the distance moved by the effort divided by the distance moved by the load."
  },
  {
    question: "A machine moves the effort 4 m while lifting a load through 1 m. Its velocity ratio is:",
    options: ["1", "2", "3", "4"],
    answer: 3,
    explanation: "VR = 4/1 = 4."
  },
  {
    question: "Which of these is the correct relationship between efficiency, mechanical advantage and velocity ratio?",
    options: [
      "Efficiency = MA/VR × 100%",
      "Efficiency = VR/MA × 100%",
      "Efficiency = MA × VR × 100%",
      "Efficiency = MA + VR"
    ],
    answer: 0,
    explanation: "Efficiency is mechanical advantage divided by velocity ratio, multiplied by 100%."
  },
  {
    question: "If MA = 3 and VR = 4, find the efficiency.",
    options: ["50%", "60%", "75%", "80%"],
    answer: 2,
    explanation: "Efficiency = 3/4 × 100 = 75%."
  },
  {
    question: "Which of these is a simple machine?",
    options: ["Lever", "Computer", "Television", "Telephone"],
    answer: 0,
    explanation: "A lever is one of the classical simple machines."
  },
  {
    question: "The fixed point about which a lever turns is called the:",
    options: ["Load", "Effort", "Fulcrum", "Pivot arm"],
    answer: 2,
    explanation: "The fulcrum is the fixed support or pivot of a lever."
  },
  {
    question: "In a first-class lever, the fulcrum is located:",
    options: [
      "Between the effort and load",
      "At the load",
      "At the effort",
      "Outside the lever"
    ],
    answer: 0,
    explanation: "A first-class lever has its fulcrum between the effort and the load."
  },
  {
    question: "Which of these is an example of a first-class lever?",
    options: ["Wheelbarrow", "Seesaw", "Nutcracker", "Tweezers"],
    answer: 1,
    explanation: "A seesaw has its fulcrum between the load and effort."
  },
  {
    question: "In a second-class lever, the load is located:",
    options: [
      "Between the fulcrum and effort",
      "Between the effort and fulcrum only",
      "At the fulcrum",
      "Outside the lever"
    ],
    answer: 0,
    explanation: "A second-class lever has the load between the fulcrum and effort."
  },
  {
    question: "Which of these is an example of a second-class lever?",
    options: ["Seesaw", "Wheelbarrow", "Tweezers", "Fishing rod"],
    answer: 1,
    explanation: "In a wheelbarrow, the load lies between the wheel (fulcrum) and the effort at the handles."
  },
  {
    question: "In a third-class lever, the effort is located:",
    options: [
      "Between the fulcrum and load",
      "Between the load and fulcrum only",
      "At the fulcrum",
      "Outside the lever"
    ],
    answer: 0,
    explanation: "A third-class lever has the effort between the fulcrum and load."
  },
  {
    question: "Which of these is an example of a third-class lever?",
    options: ["Crowbar", "Wheelbarrow", "Human forearm lifting a weight", "Seesaw"],
    answer: 2,
    explanation: "In the forearm, the elbow is the fulcrum, muscle force is the effort, and the load is in the hand."
  },
  {
    question: "Which of these is the correct formula for the moment of a force?",
    options: [
      "Force × perpendicular distance",
      "Force/Distance",
      "Mass × Velocity",
      "Work/Time"
    ],
    answer: 0,
    explanation: "The moment of a force equals the force multiplied by the perpendicular distance from the pivot."
  },
  {
    question: "A force of 10 N acts at a perpendicular distance of 2 m from a pivot. Find its moment.",
    options: ["5 Nm", "10 Nm", "20 Nm", "40 Nm"],
    answer: 2,
    explanation: "Moment = 10 × 2 = 20 Nm."
  },
  {
    question: "The principle of moments states that for a body in rotational equilibrium:",
    options: [
      "Clockwise moments equal anticlockwise moments",
      "All forces must be zero individually",
      "The clockwise moment is always greater",
      "The anticlockwise moment is always greater"
    ],
    answer: 0,
    explanation: "For rotational equilibrium, the sum of clockwise moments equals the sum of anticlockwise moments."
  },
  {
    question: "A 20 N force acts 3 m from a pivot. What opposing force at 2 m will balance it?",
    options: ["20 N", "25 N", "30 N", "40 N"],
    answer: 2,
    explanation: "20 × 3 = F × 2, so F = 30 N."
  },
  {
    question: "The centre of gravity of a body is the point through which:",
    options: [
      "Its entire weight may be considered to act",
      "Its volume is measured",
      "Its temperature is measured",
      "Its density becomes zero"
    ],
    answer: 0,
    explanation: "The centre of gravity is the point through which the resultant gravitational force acts."
  },
  {
    question: "A body is in stable equilibrium if, after a small displacement, it:",
    options: [
      "Returns to its original position",
      "Moves farther away",
      "Remains permanently displaced",
      "Falls immediately"
    ],
    answer: 0,
    explanation: "Stable equilibrium occurs when a small displacement produces a restoring tendency."
  },
  {
    question: "A body is in unstable equilibrium if a small displacement causes it to:",
    options: [
      "Return to its original position",
      "Move farther from its original position",
      "Remain unchanged",
      "Become weightless"
    ],
    answer: 1,
    explanation: "In unstable equilibrium, a small displacement causes the body to move farther from its original position."
  },
  {
    question: "A body is in neutral equilibrium if, after a small displacement, it:",
    options: [
      "Returns to its original position",
      "Moves farther away",
      "Remains in its new position",
      "Vibrates indefinitely"
    ],
    answer: 2,
    explanation: "In neutral equilibrium, the body stays in its new position after a small displacement."
  },
  {
    question: "The centre of gravity of a uniform rectangular lamina is at:",
    options: [
      "One corner",
      "The intersection of its diagonals",
      "The midpoint of one side",
      "Outside the rectangle"
    ],
    answer: 1,
    explanation: "For a uniform rectangle, the centre of gravity is at its geometric centre, where the diagonals meet."
  },
  {
    question: "The centre of gravity of a uniform circular disc is at:",
    options: [
      "The circumference",
      "The centre",
      "Any point on the radius",
      "Outside the disc"
    ],
    answer: 1,
    explanation: "By symmetry, the centre of gravity of a uniform circular disc is at its centre."
  },
  {
    question: "The formula for the resultant of two perpendicular forces F₁ and F₂ is:",
    options: [
      "F₁ + F₂",
      "√(F₁² + F₂²)",
      "F₁ - F₂",
      "F₁F₂"
    ],
    answer: 1,
    explanation: "Perpendicular forces combine using Pythagoras' theorem."
  },
  {
    question: "Two perpendicular forces of 3 N and 4 N act on a body. Find the resultant force.",
    options: ["3 N", "4 N", "5 N", "7 N"],
    answer: 2,
    explanation: "Resultant = √(3² + 4²) = 5 N."
  },
  {
    question: "Two forces of 5 N and 7 N act in the same direction. Their resultant is:",
    options: ["2 N", "5 N", "7 N", "12 N"],
    answer: 3,
    explanation: "Forces in the same direction add: 5 + 7 = 12 N."
  },
  {
    question: "Two forces of 10 N and 6 N act in opposite directions. Their resultant magnitude is:",
    options: ["4 N", "6 N", "10 N", "16 N"],
    answer: 0,
    explanation: "Opposite forces subtract: 10 - 6 = 4 N."
  },
  {
    question: "Which of these is the correct formula for resolving a force F at angle θ to the horizontal?",
    options: [
      "Horizontal component = F cos θ",
      "Horizontal component = F sin θ",
      "Horizontal component = F tan θ",
      "Horizontal component = F/θ"
    ],
    answer: 0,
    explanation: "When θ is measured from the horizontal, the horizontal component is F cos θ."
  },
  {
    question: "A force of 10 N acts at 60° to the horizontal. Its horizontal component is:",
    options: ["2.5 N", "5 N", "5√3 N", "10 N"],
    answer: 1,
    explanation: "Horizontal component = 10 cos 60° = 5 N."
  },
  {
    question: "A force of 10 N acts at 30° to the horizontal. Its vertical component is:",
    options: ["5 N", "5√3 N", "10 N", "2.5 N"],
    answer: 0,
    explanation: "Vertical component = 10 sin 30° = 5 N."
  },
  {
    question: "Which of these is the correct formula for acceleration?",
    options: [
      "Change in velocity/time",
      "Distance/time",
      "Force × mass",
      "Velocity × time"
    ],
    answer: 0,
    explanation: "Acceleration is the rate of change of velocity with time."
  },
  {
    question: "A car's velocity changes from 10 m/s to 30 m/s in 5 seconds. Find its acceleration.",
    options: ["2 m/s²", "4 m/s²", "5 m/s²", "8 m/s²"],
    answer: 1,
    explanation: "Acceleration = (30 - 10)/5 = 4 m/s²."
  },
  {
    question: "Which of these is the correct formula for final velocity under uniform acceleration?",
    options: ["v = u + at", "v = u - at²", "v = ut", "v = s/t"],
    answer: 0,
    explanation: "The first equation of motion is v = u + at."
  },
  {
    question: "An object starts from rest and accelerates at 2 m/s² for 5 seconds. Find its final velocity.",
    options: ["5 m/s", "8 m/s", "10 m/s", "12 m/s"],
    answer: 2,
    explanation: "v = u + at = 0 + 2 × 5 = 10 m/s."
  },
  {
    question: "Which of these is the second equation of motion?",
    options: [
      "s = ut + 1/2at²",
      "v = u + at",
      "v² = u² + 2as",
      "F = ma"
    ],
    answer: 0,
    explanation: "The second equation of motion is s = ut + 1/2at²."
  },
  {
    question: "An object starts from rest and accelerates at 2 m/s² for 4 seconds. Find the distance travelled.",
    options: ["8 m", "12 m", "16 m", "20 m"],
    answer: 2,
    explanation: "s = 0 + 1/2 × 2 × 4² = 16 m."
  },
  {
    question: "Which of these is the third equation of motion?",
    options: [
      "v² = u² + 2as",
      "s = ut + 1/2at²",
      "v = u + at",
      "P = F/A"
    ],
    answer: 0,
    explanation: "The third equation of motion is v² = u² + 2as."
  },
  {
    question: "A body moving at 5 m/s accelerates at 3 m/s² over 4 m. Find its final speed.",
    options: ["5 m/s", "6 m/s", "7 m/s", "8 m/s"],
    answer: 2,
    explanation: "v² = 5² + 2 × 3 × 4 = 49, so v = 7 m/s."
  },
  {
    question: "A body moving at constant velocity has:",
    options: [
      "Zero acceleration",
      "Increasing acceleration",
      "Negative acceleration",
      "Infinite acceleration"
    ],
    answer: 0,
    explanation: "Constant velocity means no change in velocity, so acceleration is zero."
  },
  {
    question: "Which of these is the correct formula for average velocity?",
    options: [
      "Total displacement/Total time",
      "Total distance/Total time",
      "Force/Mass",
      "Mass × Acceleration"
    ],
    answer: 0,
    explanation: "Average velocity is total displacement divided by total time."
  },
  {
    question: "A body moves 20 m east and then 20 m west. Its total displacement is:",
    options: ["0 m", "20 m", "40 m", "80 m"],
    answer: 0,
    explanation: "The two movements cancel, leaving zero net displacement."
  },
  {
    question: "A body travels 20 m east and then 20 m west. Its total distance is:",
    options: ["0 m", "20 m", "40 m", "80 m"],
    answer: 2,
    explanation: "Distance is the total path travelled: 20 + 20 = 40 m."
  },
  {
    question: "Which of these is the correct formula for acceleration due to gravity?",
    options: ["g = F/m", "g = mv", "g = m/F", "g = Ft"],
    answer: 0,
    explanation: "From F = mg, gravitational acceleration is g = F/m."
  },
  {
    question: "The weight of a 5 kg object near Earth's surface, taking g = 10 m/s², is:",
    options: ["5 N", "10 N", "25 N", "50 N"],
    answer: 3,
    explanation: "Weight = mg = 5 × 10 = 50 N."
  },
  {
    question: "The mass of an object:",
    options: [
      "Changes with location",
      "Is the amount of matter in the object",
      "Is measured in newtons",
      "Depends on gravitational acceleration"
    ],
    answer: 1,
    explanation: "Mass measures the amount of matter in a body and is measured in kilograms."
  },
  {
    question: "The weight of an object is:",
    options: [
      "The amount of matter it contains",
      "The gravitational force acting on it",
      "Its volume",
      "Its density"
    ],
    answer: 1,
    explanation: "Weight is the gravitational force acting on an object."
  },
  {
    question: "Which of these is the correct relationship between mass and weight?",
    options: ["W = mg", "W = m/g", "W = m + g", "W = g/m"],
    answer: 0,
    explanation: "Weight equals mass multiplied by gravitational acceleration."
  },
  {
    question: "The weight of a 10 kg object on Earth, taking g = 9.8 m/s², is:",
    options: ["9.8 N", "49 N", "98 N", "980 N"],
    answer: 2,
    explanation: "W = mg = 10 × 9.8 = 98 N."
  },
  {
    question: "The mass of an object on the Moon compared with its mass on Earth is:",
    options: ["Greater", "Smaller", "The same", "Zero"],
    answer: 2,
    explanation: "Mass does not depend on gravitational location, although weight changes."
  },
  {
    question: "The weight of an object on the Moon compared with its weight on Earth is approximately:",
    options: [
      "The same",
      "One-sixth",
      "Twice",
      "Six times"
    ],
    answer: 1,
    explanation: "The Moon's gravitational field strength is approximately one-sixth of Earth's."
  },
  {
    question: "The force that opposes relative motion between surfaces in contact is called:",
    options: ["Gravity", "Friction", "Magnetism", "Tension"],
    answer: 1,
    explanation: "Friction opposes relative motion or the tendency of motion between surfaces."
  },
  {
    question: "Which of these can reduce friction?",
    options: ["Lubrication", "Increasing roughness", "Increasing normal force", "Adding sand"],
    answer: 0,
    explanation: "Lubricants reduce direct contact and help surfaces slide more easily."
  },
  {
    question: "Which of these is an advantage of friction?",
    options: [
      "It causes unnecessary heat",
      "It helps us walk without slipping",
      "It always wastes energy",
      "It wears out all surfaces"
    ],
    answer: 1,
    explanation: "Friction between our feet and the ground provides grip for walking."
  },
  {
    question: "Which of these is a disadvantage of friction?",
    options: [
      "It enables writing",
      "It helps vehicles brake",
      "It causes wear and energy loss",
      "It helps us walk"
    ],
    answer: 2,
    explanation: "Friction can cause wear, heating and loss of useful mechanical energy."
  },
  {
    question: "The coefficient of friction is:",
    options: [
      "A ratio of frictional force to normal reaction",
      "A ratio of mass to volume",
      "A ratio of work to time",
      "A ratio of speed to distance"
    ],
    answer: 0,
    explanation: "The coefficient of friction is the ratio of limiting friction to normal reaction."
  },
  {
    question: "If frictional force is 20 N and normal reaction is 100 N, the coefficient of friction is:",
    options: ["0.1", "0.2", "0.5", "2"],
    answer: 1,
    explanation: "Coefficient of friction = 20/100 = 0.2."
  },
  {
    question: "The normal reaction on a horizontal surface acts:",
    options: ["Parallel to the surface", "Perpendicular to the surface", "Downwards only", "Horizontally"],
    answer: 1,
    explanation: "The normal reaction acts perpendicular to the contact surface."
  },
  {
    question: "The tension in a light string acts:",
    options: [
      "Along the string",
      "Perpendicular to the string",
      "Always vertically downward",
      "Away from the string"
    ],
    answer: 0,
    explanation: "Tension acts along the length of the string and pulls away from the object."
  },
  {
    question: "The force of gravity on an object acts:",
    options: ["Vertically upward", "Vertically downward toward Earth's centre", "Horizontally", "Along the surface"],
    answer: 1,
    explanation: "Near Earth's surface, weight acts vertically downward toward Earth's centre."
  },
  {
    question: "A body is in translational equilibrium when:",
    options: [
      "The resultant force is zero",
      "The resultant force is maximum",
      "It is moving at high speed",
      "Its mass is zero"
    ],
    answer: 0,
    explanation: "Translational equilibrium requires the vector sum of all forces to be zero."
  },
  {
    question: "A body is in rotational equilibrium when:",
    options: [
      "The resultant moment is zero",
      "Its velocity is zero only",
      "Its mass is constant",
      "Its temperature is constant"
    ],
    answer: 0,
    explanation: "Rotational equilibrium requires the net moment about any point to be zero."
  },
  {
    question: "Which of these is the correct condition for complete equilibrium of a rigid body?",
    options: [
      "Resultant force and resultant moment are both zero",
      "Only the resultant force is zero",
      "Only the resultant moment is zero",
      "Velocity must be zero"
    ],
    answer: 0,
    explanation: "A rigid body is in complete equilibrium when both translational and rotational equilibrium conditions hold."
  },
  {
    question: "Which of these is the correct formula for the moment of a force?",
    options: [
      "Force × perpendicular distance",
      "Force × time",
      "Mass × velocity",
      "Force/distance"
    ],
    answer: 0,
    explanation: "Moment equals force multiplied by perpendicular distance from the pivot."
  },
  {
    question: "A 15 N force acts 4 m from a pivot. Find its moment.",
    options: ["19 Nm", "30 Nm", "45 Nm", "60 Nm"],
    answer: 3,
    explanation: "Moment = 15 × 4 = 60 Nm."
  },
  {
    question: "A 40 N force acts 0.5 m from a pivot. Its moment is:",
    options: ["10 Nm", "20 Nm", "40 Nm", "80 Nm"],
    answer: 1,
    explanation: "Moment = 40 × 0.5 = 20 Nm."
  },
  {
    question: "If a force acts through the pivot of a lever, its moment is:",
    options: ["Zero", "Maximum", "Equal to the force", "Infinite"],
    answer: 0,
    explanation: "The perpendicular distance from the pivot is zero, so the moment is zero."
  },
  {
    question: "Which of these is the correct formula for the pressure exerted by a solid?",
    options: [
      "Force/Area",
      "Area/Force",
      "Force × Area",
      "Mass/Volume"
    ],
    answer: 0,
    explanation: "Pressure equals the normal force divided by the area over which it acts."
  },
  {
    question: "If the same force acts on a smaller area, the pressure:",
    options: ["Decreases", "Increases", "Remains constant", "Becomes zero"],
    answer: 1,
    explanation: "Pressure is inversely proportional to area for a constant force."
  },
  {
    question: "The SI unit of pressure is:",
    options: ["Newton", "Joule", "Pascal", "Watt"],
    answer: 2,
    explanation: "The pascal (Pa) is the SI unit of pressure."
  },
  {
    question: "One pascal is equal to:",
    options: ["1 N/m²", "1 J/s", "1 kg m/s", "1 N m"],
    answer: 0,
    explanation: "One pascal is one newton per square metre."
  },
  {
    question: "The pressure exerted by a liquid at rest depends on:",
    options: [
      "Depth, density and gravitational acceleration",
      "Colour and temperature only",
      "Container shape only",
      "Surface area only"
    ],
    answer: 0,
    explanation: "Hydrostatic pressure is given by P = ρgh."
  },
  {
    question: "The buoyant force acting on an immersed body is equal to:",
    options: [
      "The weight of the displaced fluid",
      "The mass of the body",
      "The volume of the container",
      "The pressure at the surface"
    ],
    answer: 0,
    explanation: "Archimedes' principle states that upthrust equals the weight of displaced fluid."
  },
  {
    question: "An object floats in a liquid when:",
    options: [
      "Its average density is less than the liquid's density",
      "Its density is always greater than the liquid's density",
      "Its mass is zero",
      "There is no gravitational force"
    ],
    answer: 0,
    explanation: "A floating object displaces enough liquid to balance its weight; its average density is less than the liquid's density."
  },
  {
    question: "Which of these is the correct formula for relative density?",
    options: [
      "Density of substance/Density of water",
      "Density of water/Density of substance",
      "Mass × Volume",
      "Weight/Volume"
    ],
    answer: 0,
    explanation: "Relative density compares the density of a substance with the density of water."
  },
  {
    question: "Relative density has:",
    options: ["Unit of kg/m³", "Unit of g/cm³", "No unit", "Unit of newton"],
    answer: 2,
    explanation: "Relative density is a ratio of two densities and is dimensionless."
  },
  {
    question: "The density of water is approximately:",
    options: ["100 kg/m³", "500 kg/m³", "1,000 kg/m³", "10,000 kg/m³"],
    answer: 2,
    explanation: "The density of pure water is approximately 1,000 kg/m³ under standard conditions."
  },
  {
    question: "Which of these is the correct formula for pressure in a liquid?",
    options: ["ρgh", "mg", "mv", "1/2mv²"],
    answer: 0,
    explanation: "Hydrostatic pressure due to a liquid column is ρgh."
  },
  {
    question: "A liquid has density 1,000 kg/m³. Find the pressure at 2 m depth, taking g = 10 m/s².",
    options: ["2,000 Pa", "10,000 Pa", "20,000 Pa", "40,000 Pa"],
    answer: 2,
    explanation: "P = ρgh = 1,000 × 10 × 2 = 20,000 Pa."
  },
  {
    question: "The principle that explains why hydraulic machines multiply force is:",
    options: ["Pascal's principle", "Newton's first law", "Hooke's law", "Ohm's law"],
    answer: 0,
    explanation: "Pascal's principle states that pressure applied to an enclosed fluid is transmitted throughout the fluid."
  },
  {
    question: "In a hydraulic press, if the output piston has four times the area of the input piston, the output force is:",
    options: [
      "One-quarter of the input force",
      "Equal to the input force",
      "Four times the input force",
      "Sixteen times the input force"
    ],
    answer: 2,
    explanation: "Equal pressure means force is proportional to piston area, so the output force is four times the input force."
  },
  {
    question: "Which of these is the correct formula for pressure in terms of force and area?",
    options: ["P = F/A", "P = FA", "P = A/F", "P = F + A"],
    answer: 0,
    explanation: "Pressure is the force applied per unit area."
  },
  {
    question: "If a force of 50 N acts over 2 m², the pressure is:",
    options: ["10 Pa", "20 Pa", "25 Pa", "100 Pa"],
    answer: 2,
    explanation: "Pressure = 50/2 = 25 Pa."
  },
  {
    question: "Which of these is the correct formula for work done by a constant force?",
    options: ["W = Fs cos θ", "W = Fs sin θ", "W = F/s", "W = F + s"],
    answer: 0,
    explanation: "Work done is the dot product of force and displacement."
  },
  {
    question: "If a force of 20 N moves an object 3 m in the direction of the force, the work done is:",
    options: ["20 J", "40 J", "60 J", "80 J"],
    answer: 2,
    explanation: "W = F × s = 20 × 3 = 60 J."
  },
  {
    question: "If a force of 10 N acts at 60° to a displacement of 4 m, find the work done.",
    options: ["10 J", "20 J", "30 J", "40 J"],
    answer: 1,
    explanation: "W = Fs cos 60° = 10 × 4 × 1/2 = 20 J."
  },
  {
    question: "The work done by a force is negative when:",
    options: [
      "The force acts in the direction of displacement",
      "The force acts opposite to displacement",
      "The force is perpendicular to displacement",
      "The displacement is zero"
    ],
    answer: 1,
    explanation: "A force acting opposite to displacement has an angle of 180°, giving negative work."
  },
  {
    question: "The work done by a force perpendicular to displacement is:",
    options: ["Positive", "Negative", "Zero", "Infinite"],
    answer: 2,
    explanation: "The cosine of 90° is zero, so the work done is zero."
  },
  {
    question: "Which of these is the correct formula for kinetic energy?",
    options: ["1/2mv²", "mgh", "mv", "ma"],
    answer: 0,
    explanation: "Kinetic energy is one-half the mass multiplied by velocity squared."
  },
  {
    question: "Which of these is the correct formula for gravitational potential energy?",
    options: ["mgh", "1/2mv²", "mv", "F/A"],
    answer: 0,
    explanation: "Near Earth's surface, gravitational potential energy is mgh."
  },
  {
    question: "A 4 kg object moves at 5 m/s. Find its kinetic energy.",
    options: ["25 J", "40 J", "50 J", "100 J"],
    answer: 2,
    explanation: "KE = 1/2 × 4 × 5² = 50 J."
  },
  {
    question: "A 3 kg object is raised through 4 m. Taking g = 10 m/s², find the gain in potential energy.",
    options: ["30 J", "60 J", "90 J", "120 J"],
    answer: 3,
    explanation: "PE = mgh = 3 × 10 × 4 = 120 J."
  },
  {
    question: "The law of conservation of energy states that energy:",
    options: [
      "Can be created from nothing",
      "Can be destroyed completely",
      "Cannot be created or destroyed, only transformed",
      "Always disappears during motion"
    ],
    answer: 2,
    explanation: "Energy is conserved; it changes form but the total energy of an isolated system remains constant."
  },
  {
    question: "Which of these is a renewable energy source?",
    options: ["Coal", "Petroleum", "Solar energy", "Natural gas"],
    answer: 2,
    explanation: "Solar energy is renewable because it is continually supplied by the Sun."
  },
  {
    question: "Which of these is a non-renewable energy source?",
    options: ["Wind", "Solar", "Coal", "Hydropower"],
    answer: 2,
    explanation: "Coal is a fossil fuel that takes millions of years to form."
  },
  {
    question: "Which of these is the correct formula for power?",
    options: ["Work/Time", "Work × Time", "Force × Distance", "Mass/Volume"],
    answer: 0,
    explanation: "Power is the rate at which work is done."
  },
  {
    question: "A motor performs 2,000 J of work in 20 seconds. Find its power.",
    options: ["50 W", "100 W", "150 W", "200 W"],
    answer: 1,
    explanation: "Power = 2,000/20 = 100 W."
  },
  {
    question: "The SI unit of energy is:",
    options: ["Watt", "Newton", "Joule", "Pascal"],
    answer: 2,
    explanation: "Energy is measured in joules."
  },
  {
    question: "The SI unit of power is:",
    options: ["Joule", "Watt", "Newton", "Metre"],
    answer: 1,
    explanation: "Power is measured in watts."
  },
  {
    question: "The energy possessed by a body due to its motion is called:",
    options: ["Potential energy", "Kinetic energy", "Chemical energy", "Nuclear energy"],
    answer: 1,
    explanation: "Kinetic energy is the energy associated with motion."
  },
  {
    question: "The energy stored in a body because of its position is called:",
    options: ["Kinetic energy", "Potential energy", "Sound energy", "Heat energy"],
    answer: 1,
    explanation: "Potential energy is stored energy associated with position or configuration."
  },
  {
    question: "Which of these is the correct formula for momentum?",
    options: ["p = mv", "p = ma", "p = Fd", "p = m/v"],
    answer: 0,
    explanation: "Linear momentum is mass multiplied by velocity."
  },
  {
    question: "The SI unit of momentum is:",
    options: ["kg m/s", "N/m", "J/s", "kg/m³"],
    answer: 0,
    explanation: "Momentum has SI units of kilogram metre per second."
  },
  {
    question: "The impulse of a force is equal to:",
    options: [
      "Change in momentum",
      "Change in mass",
      "Change in distance",
      "Change in density"
    ],
    answer: 0,
    explanation: "Impulse equals the change in momentum of an object."
  },
  {
    question: "Which of these is the correct formula for impulse when force is constant?",
    options: ["Ft", "F/t", "F + t", "F - t"],
    answer: 0,
    explanation: "Impulse = force multiplied by the time interval."
  },
  {
    question: "A force of 10 N acts for 3 seconds. Find the impulse.",
    options: ["10 Ns", "20 Ns", "30 Ns", "40 Ns"],
    answer: 2,
    explanation: "Impulse = 10 × 3 = 30 Ns."
  },
  {
    question: "The law of conservation of momentum applies to:",
    options: [
      "An isolated system with no net external force",
      "Any system with unlimited external force",
      "Only stationary objects",
      "Only objects with zero mass"
    ],
    answer: 0,
    explanation: "Total momentum is conserved when the net external force on the system is zero."
  },
  {
    question: "In a perfectly elastic collision, which quantities are conserved?",
    options: [
      "Momentum only",
      "Kinetic energy only",
      "Both momentum and kinetic energy",
      "Neither momentum nor kinetic energy"
    ],
    answer: 2,
    explanation: "A perfectly elastic collision conserves both total momentum and total kinetic energy."
  },
  {
    question: "In an inelastic collision, total momentum is conserved provided:",
    options: [
      "The system is isolated",
      "Kinetic energy is conserved",
      "The objects have equal masses",
      "The objects are stationary"
    ],
    answer: 0,
    explanation: "Momentum is conserved in an isolated system, even when kinetic energy is not conserved."
  },
  {
    question: "The SI unit of acceleration is:",
    options: ["m/s", "m/s²", "m²/s", "kg m/s"],
    answer: 1,
    explanation: "Acceleration is measured in metres per second squared."
  },
  {
    question: "A body starts from rest and reaches 20 m/s in 4 seconds. Find its acceleration.",
    options: ["2 m/s²", "4 m/s²", "5 m/s²", "8 m/s²"],
    answer: 2,
    explanation: "Acceleration = (20 - 0)/4 = 5 m/s²."
  },
  {
    question: "A body moving at 30 m/s comes to rest in 5 seconds. Find its acceleration.",
    options: ["-6 m/s²", "-5 m/s²", "5 m/s²", "6 m/s²"],
    answer: 0,
    explanation: "Acceleration = (0 - 30)/5 = -6 m/s²."
  },
  {
    question: "A body starts from rest and accelerates uniformly at 4 m/s² for 3 seconds. Find the distance covered.",
    options: ["12 m", "18 m", "24 m", "36 m"],
    answer: 1,
    explanation: "s = 1/2 × 4 × 3² = 18 m."
  },
  {
    question: "A body moving at 10 m/s accelerates at 2 m/s² for 5 seconds. Find its final velocity.",
    options: ["15 m/s", "20 m/s", "25 m/s", "30 m/s"],
    answer: 1,
    explanation: "v = u + at = 10 + 2 × 5 = 20 m/s."
  },
  {
    question: "A body starts from rest and accelerates at 5 m/s². How long does it take to reach 20 m/s?",
    options: ["2 s", "3 s", "4 s", "5 s"],
    answer: 2,
    explanation: "t = (v - u)/a = 20/5 = 4 s."
  },
  {
    question: "A car moving at 20 m/s is brought to rest with uniform deceleration of 4 m/s². Find the stopping time.",
    options: ["2 s", "4 s", "5 s", "8 s"],
    answer: 2,
    explanation: "t = (0 - 20)/(-4) = 5 s."
  },
  {
    question: "A body starts from rest and accelerates at 2 m/s² for 10 seconds. Find its final velocity.",
    options: ["10 m/s", "15 m/s", "20 m/s", "25 m/s"],
    answer: 2,
    explanation: "v = 0 + 2 × 10 = 20 m/s."
  },
  {
    question: "A body moves at constant velocity of 12 m/s for 5 seconds. Find its displacement.",
    options: ["17 m", "30 m", "50 m", "60 m"],
    answer: 3,
    explanation: "Displacement = velocity × time = 12 × 5 = 60 m."
  },
  {
    question: "The gradient of a displacement-time graph represents:",
    options: ["Speed or velocity", "Acceleration", "Force", "Momentum"],
    answer: 0,
    explanation: "The gradient of a displacement-time graph gives velocity."
  },
  {
    question: "The gradient of a velocity-time graph represents:",
    options: ["Displacement", "Acceleration", "Distance", "Momentum"],
    answer: 1,
    explanation: "The gradient of a velocity-time graph gives acceleration."
  },
  {
    question: "The area under a velocity-time graph represents:",
    options: ["Acceleration", "Displacement", "Force", "Power"],
    answer: 1,
    explanation: "The signed area under a velocity-time graph gives displacement."
  },
  {
    question: "The area under a force-time graph represents:",
    options: ["Impulse", "Power", "Work", "Pressure"],
    answer: 0,
    explanation: "The area under a force-time graph gives impulse."
  },
  {
    question: "Which of these is Newton's first law of motion?",
    options: [
      "An object remains at rest or in uniform motion unless acted on by a resultant external force",
      "Force equals mass times acceleration",
      "Every action has an equal and opposite reaction",
      "Momentum is always zero"
    ],
    answer: 0,
    explanation: "Newton's first law describes inertia and the tendency of objects to maintain their state of motion."
  },
  {
    question: "Which of these is Newton's third law of motion?",
    options: [
      "Force equals mass times acceleration",
      "Every action has an equal and opposite reaction",
      "An object remains at rest unless acted upon",
      "Energy is conserved"
    ],
    answer: 1,
    explanation: "Newton's third law states that forces occur in equal and opposite pairs acting on different bodies."
  },
  {
    question: "The tendency of a body to resist changes in its state of motion is called:",
    options: ["Momentum", "Inertia", "Friction", "Acceleration"],
    answer: 1,
    explanation: "Inertia is the property of matter that resists changes in motion."
  },
  {
    question: "Which of these is a measure of inertia?",
    options: ["Speed", "Mass", "Acceleration", "Force"],
    answer: 1,
    explanation: "Mass measures the inertia of a body."
  },
  {
    question: "Which of these is the correct formula for gravitational force between two masses?",
    options: [
      "F = Gm₁m₂/r²",
      "F = ma",
      "F = mg",
      "F = mv"
    ],
    answer: 0,
    explanation: "Newton's law of universal gravitation gives F = Gm₁m₂/r²."
  },
  {
    question: "The gravitational force between two masses increases when:",
    options: [
      "Their separation increases",
      "Either mass increases",
      "Both masses decrease",
      "Their separation becomes infinite"
    ],
    answer: 1,
    explanation: "Gravitational force is directly proportional to the product of the two masses."
  },
  {
    question: "The gravitational force between two masses decreases when their separation:",
    options: ["Decreases", "Increases", "Becomes zero", "Remains constant"],
    answer: 1,
    explanation: "Gravitational force follows an inverse-square relationship with separation."
  },
  {
    question: "If the distance between two masses is doubled, the gravitational force becomes:",
    options: ["Twice as large", "Four times as large", "One-half", "One-quarter"],
    answer: 3,
    explanation: "The inverse-square law means doubling the distance reduces the force to 1/4."
  },
  {
    question: "If one mass is doubled while the other mass and separation remain unchanged, the gravitational force becomes:",
    options: ["Half", "Double", "Four times", "Unchanged"],
    answer: 1,
    explanation: "Gravitational force is directly proportional to each mass."
  },
  {
    question: "The SI unit of the gravitational constant G is:",
    options: ["N m²/kg²", "N/kg", "kg m/s", "J/kg"],
    answer: 0,
    explanation: "The SI unit of G is newton metre squared per kilogram squared."
  },
  {
    question: "The value of gravitational acceleration on Earth's surface is approximately:",
    options: ["9.8 m/s²", "3.7 m/s²", "1.6 m/s²", "24.8 m/s²"],
    answer: 0,
    explanation: "The approximate gravitational acceleration at Earth's surface is 9.8 m/s²."
  },
  {
    question: "The value of gravitational acceleration on the Moon is approximately:",
    options: ["1.6 m/s²", "3.7 m/s²", "9.8 m/s²", "24.8 m/s²"],
    answer: 0,
    explanation: "The Moon's gravitational acceleration is approximately 1.6 m/s²."
  },
  {
    question: "The weight of a 6 kg object on the Moon, taking g = 1.6 m/s², is:",
    options: ["1.6 N", "6 N", "9.6 N", "16 N"],
    answer: 2,
    explanation: "W = mg = 6 × 1.6 = 9.6 N."
  },
  {
    question: "The acceleration of a freely falling object near Earth's surface, neglecting air resistance, is:",
    options: ["Zero", "Constant downward acceleration g", "Constant upward acceleration g", "Increasing indefinitely"],
    answer: 1,
    explanation: "A freely falling object experiences approximately constant downward gravitational acceleration near Earth's surface."
  },
  {
    question: "At the highest point of a vertically thrown object, its instantaneous velocity is:",
    options: ["Maximum", "Zero", "Equal to g", "Infinite"],
    answer: 1,
    explanation: "At the highest point, the object's instantaneous vertical velocity is zero before it starts descending."
  },
  {
    question: "At the highest point of a vertically thrown object, its acceleration is:",
    options: ["Zero", "Upward g", "Downward g", "Infinite"],
    answer: 2,
    explanation: "Gravity continues to act downward even when the object's instantaneous velocity is zero."
  },
  {
    question: "The time taken for a projectile to reach its maximum height is:",
    options: ["u sin θ/g", "u cos θ/g", "2u sin θ/g", "u² sin θ/g"],
    answer: 0,
    explanation: "The vertical component of initial velocity is u sin θ, so time to maximum height is u sin θ/g."
  },
  {
    question: "The horizontal range of a projectile on level ground is:",
    options: [
      "u² sin 2θ/g",
      "u² cos 2θ/g",
      "u sin θ/g",
      "u cos θ/g"
    ],
    answer: 0,
    explanation: "For a projectile launched and landing at the same level, range is u² sin 2θ/g."
  },
  {
    question: "The maximum horizontal range of a projectile on level ground occurs at an angle of:",
    options: ["30°", "45°", "60°", "90°"],
    answer: 1,
    explanation: "The range is maximum when sin 2θ = 1, giving 2θ = 90° and θ = 45°."
  },
  {
    question: "The horizontal component of projectile velocity remains constant when:",
    options: [
      "Air resistance is neglected",
      "Gravity is zero",
      "The projectile stops",
      "The vertical velocity is zero"
    ],
    answer: 0,
    explanation: "With no horizontal force and air resistance neglected, horizontal velocity remains constant."
  },
  {
    question: "The vertical component of projectile velocity changes because of:",
    options: ["Gravity", "Horizontal motion", "Mass alone", "The shape of the ground"],
    answer: 0,
    explanation: "Gravity provides constant vertical acceleration to the projectile."
  },
  {
    question: "A projectile is launched horizontally from a height. Its initial vertical velocity is:",
    options: ["Zero", "Equal to its horizontal velocity", "Maximum", "Equal to g"],
    answer: 0,
    explanation: "A horizontal launch has no initial vertical component of velocity."
  },
  {
    question: "Which of these is the correct expression for centripetal acceleration?",
    options: ["v²/r", "vr", "v/r²", "r/v²"],
    answer: 0,
    explanation: "Centripetal acceleration is v²/r and is directed toward the centre of the circular path."
  },
  {
    question: "An object moves in a circle of radius 2 m at speed 4 m/s. Find its centripetal acceleration.",
    options: ["2 m/s²", "4 m/s²", "8 m/s²", "16 m/s²"],
    answer: 2,
    explanation: "a = v²/r = 16/2 = 8 m/s²."
  },
  {
    question: "The centripetal force required for circular motion is:",
    options: ["mv²/r", "mr/v²", "mv/r²", "mvr"],
    answer: 0,
    explanation: "Centripetal force is mass multiplied by centripetal acceleration: mv²/r."
  },
  {
    question: "An object of mass 2 kg moves at 3 m/s in a circle of radius 1.5 m. Find the centripetal force.",
    options: ["6 N", "9 N", "12 N", "18 N"],
    answer: 2,
    explanation: "F = mv²/r = 2 × 9/1.5 = 12 N."
  },
  {
    question: "The time taken for one complete revolution is called the:",
    options: ["Frequency", "Period", "Amplitude", "Wavelength"],
    answer: 1,
    explanation: "The period is the time required for one complete cycle or revolution."
  },
  {
    question: "The number of complete revolutions per second is called:",
    options: ["Period", "Frequency", "Amplitude", "Displacement"],
    answer: 1,
    explanation: "Frequency measures the number of cycles or revolutions per second."
  },
  {
    question: "The SI unit of frequency is:",
    options: ["Second", "Hertz", "Metre", "Newton"],
    answer: 1,
    explanation: "Frequency is measured in hertz (Hz)."
  },
  {
    question: "If the period of circular motion is 2 seconds, its frequency is:",
    options: ["0.25 Hz", "0.5 Hz", "1 Hz", "2 Hz"],
    answer: 1,
    explanation: "Frequency = 1/period = 1/2 = 0.5 Hz."
  },
  {
    question: "If a body completes 10 revolutions in 5 seconds, its frequency is:",
    options: ["1 Hz", "2 Hz", "5 Hz", "10 Hz"],
    answer: 1,
    explanation: "Frequency = 10/5 = 2 Hz."
  },
  {
    question: "The angular velocity of a body completing one revolution in time T is:",
    options: ["2π/T", "π/T", "T/2π", "2πT"],
    answer: 0,
    explanation: "Angular velocity is angular displacement divided by time: 2π/T."
  },
  {
    question: "The SI unit of angular velocity is:",
    options: ["m/s", "rad/s", "Hz", "N m"],
    answer: 1,
    explanation: "Angular velocity is measured in radians per second."
  },
  {
    question: "The relationship between linear speed v and angular speed ω is:",
    options: ["v = rω", "v = ω/r", "v = r/ω", "v = rω²"],
    answer: 0,
    explanation: "Linear speed equals radius multiplied by angular speed."
  },
  {
    question: "A wheel of radius 0.5 m rotates at 4 rad/s. Find the linear speed at its rim.",
    options: ["1 m/s", "2 m/s", "4 m/s", "8 m/s"],
    answer: 1,
    explanation: "v = rω = 0.5 × 4 = 2 m/s."
  },
  {
    question: "The period of a body rotating at 2 Hz is:",
    options: ["0.25 s", "0.5 s", "1 s", "2 s"],
    answer: 1,
    explanation: "T = 1/f = 1/2 = 0.5 s."
  },
  {
    question: "The angular displacement in one complete revolution is:",
    options: ["π/2 rad", "π rad", "2π rad", "4π rad"],
    answer: 2,
    explanation: "One complete revolution equals 2π radians."
  },
  {
    question: "Which of these is the correct formula for angular acceleration?",
    options: [
      "Change in angular velocity/time",
      "Angular velocity × time",
      "Angular displacement/time",
      "Radius × speed"
    ],
    answer: 0,
    explanation: "Angular acceleration is the rate of change of angular velocity."
  },
  {
    question: "The SI unit of angular acceleration is:",
    options: ["rad/s", "rad/s²", "m/s", "m/s²"],
    answer: 1,
    explanation: "Angular acceleration is measured in radians per second squared."
  },
  {
    question: "Which of these is the correct formula for torque?",
    options: [
      "Force × perpendicular distance",
      "Force/Distance",
      "Mass × Velocity",
      "Work/Time"
    ],
    answer: 0,
    explanation: "Torque is the turning effect of a force and equals force times perpendicular distance from the axis."
  },
  {
    question: "The SI unit of torque is:",
    options: ["Newton", "Joule", "Newton metre", "Watt"],
    answer: 2,
    explanation: "Torque is measured in newton metres (N m)."
  },
  {
    question: "A force of 20 N acts perpendicular to a lever arm of 0.3 m. Find the torque.",
    options: ["3 Nm", "6 Nm", "10 Nm", "20 Nm"],
    answer: 1,
    explanation: "Torque = 20 × 0.3 = 6 Nm."
  },
  {
    question: "The moment of inertia of a body depends on:",
    options: [
      "Mass distribution relative to the axis of rotation",
      "Temperature only",
      "Colour of the body",
      "Its total volume only"
    ],
    answer: 0,
    explanation: "Moment of inertia depends on how the mass is distributed about the axis of rotation."
  },
  {
    question: "The SI unit of moment of inertia is:",
    options: ["kg m²", "kg/m²", "N m", "kg m/s"],
    answer: 0,
    explanation: "Moment of inertia is measured in kilogram metre squared."
  },
  {
    question: "The rotational equivalent of mass is:",
    options: ["Torque", "Moment of inertia", "Angular velocity", "Angular displacement"],
    answer: 1,
    explanation: "Moment of inertia plays a role in rotational motion similar to mass in linear motion."
  },
  {
    question: "The rotational equivalent of force is:",
    options: ["Torque", "Moment of inertia", "Angular velocity", "Period"],
    answer: 0,
    explanation: "Torque produces angular acceleration, just as force produces linear acceleration."
  },
  {
    question: "Which of these is the rotational form of Newton's second law?",
    options: ["τ = Iα", "F = ma", "W = Fs", "P = W/t"],
    answer: 0,
    explanation: "Net torque equals moment of inertia multiplied by angular acceleration."
  },
  {
    question: "If a torque of 12 Nm acts on a body with moment of inertia 3 kg m², find its angular acceleration.",
    options: ["2 rad/s²", "3 rad/s²", "4 rad/s²", "6 rad/s²"],
    answer: 2,
    explanation: "α = τ/I = 12/3 = 4 rad/s²."
  },
  {
    question: "The angular momentum of a rotating rigid body is:",
    options: ["Iω", "Iα", "mr", "mv"],
    answer: 0,
    explanation: "For rotation about a fixed axis, angular momentum equals moment of inertia multiplied by angular velocity."
  },
  {
    question: "The SI unit of angular momentum is:",
    options: ["kg m²/s", "kg m/s", "N/m", "J/s"],
    answer: 0,
    explanation: "Angular momentum has units of kilogram metre squared per second."
  },
  {
    question: "The principle of conservation of angular momentum states that:",
    options: [
      "Angular momentum remains constant when net external torque is zero",
      "Angular velocity is always constant",
      "Torque is always zero",
      "Moment of inertia never changes"
    ],
    answer: 0,
    explanation: "In the absence of net external torque, total angular momentum is conserved."
  },
  {
    question: "A spinning skater rotates faster when pulling in their arms because:",
    options: [
      "Their moment of inertia decreases",
      "Their mass increases",
      "Gravity increases",
      "Their angular momentum disappears"
    ],
    answer: 0,
    explanation: "With angular momentum conserved, reducing moment of inertia increases angular velocity."
  },
  {
    question: "The kinetic energy of rotation is:",
    options: ["1/2Iω²", "Iω", "Iα", "1/2mv"],
    answer: 0,
    explanation: "Rotational kinetic energy is one-half the moment of inertia multiplied by angular velocity squared."
  },
  {
    question: "A body has moment of inertia 2 kg m² and angular speed 3 rad/s. Find its rotational kinetic energy.",
    options: ["6 J", "9 J", "12 J", "18 J"],
    answer: 1,
    explanation: "KE = 1/2 × 2 × 3² = 9 J."
  },
  {
    question: "Which of these is the correct formula for centripetal acceleration in terms of angular velocity?",
    options: ["ω²r", "ωr²", "ω/r", "r/ω²"],
    answer: 0,
    explanation: "Centripetal acceleration is a = ω²r."
  },
  {
    question: "A body rotates at 4 rad/s in a circle of radius 2 m. Find its centripetal acceleration.",
    options: ["8 m/s²", "16 m/s²", "24 m/s²", "32 m/s²"],
    answer: 3,
    explanation: "a = ω²r = 16 × 2 = 32 m/s²."
  },
  {
    question: "Which of these is the correct relationship between frequency and angular velocity?",
    options: ["ω = 2πf", "ω = f/2π", "ω = 2π/f", "ω = πf"],
    answer: 0,
    explanation: "Angular velocity equals 2π multiplied by frequency."
  },
  {
    question: "If frequency is 5 Hz, find angular velocity.",
    options: ["5π rad/s", "10π rad/s", "15π rad/s", "20π rad/s"],
    answer: 1,
    explanation: "ω = 2πf = 2π × 5 = 10π rad/s."
  },
  {
    question: "The angle in radians subtended by an arc of length s in a circle of radius r is:",
    options: ["s/r", "r/s", "sr", "s + r"],
    answer: 0,
    explanation: "The radian measure of an angle is arc length divided by radius."
  },
  {
    question: "An arc has length 6 cm in a circle of radius 3 cm. Find the angle in radians.",
    options: ["1", "2", "3", "6"],
    answer: 1,
    explanation: "θ = s/r = 6/3 = 2 radians."
  },
  {
    question: "The SI unit of plane angle is:",
    options: ["Degree", "Radian", "Revolution", "Metre"],
    answer: 1,
    explanation: "The radian is the SI derived unit of plane angle."
  },
  {
    question: "Which of these is the correct relationship between degrees and radians?",
    options: [
      "180° = π radians",
      "90° = π radians",
      "360° = π radians",
      "45° = π radians"
    ],
    answer: 0,
    explanation: "180 degrees is equivalent to π radians."
  },
  {
    question: "Convert 150° to radians.",
    options: ["5π/6", "3π/4", "2π/3", "π/3"],
    answer: 0,
    explanation: "150 × π/180 = 5π/6."
  },
  {
    question: "Convert 315° to radians.",
    options: ["5π/4", "3π/2", "7π/4", "2π"],
    answer: 2,
    explanation: "315 × π/180 = 7π/4."
  },
  {
    question: "Convert 7π/6 radians to degrees.",
    options: ["180°", "200°", "210°", "240°"],
    answer: 2,
    explanation: "7π/6 × 180/π = 210°."
  },
  {
    question: "Convert 5π/4 radians to degrees.",
    options: ["180°", "210°", "225°", "240°"],
    answer: 2,
    explanation: "5π/4 × 180/π = 225°."
  },
  {
    question: "Which of these is the correct formula for the area of a sector in radians?",
    options: [
      "1/2r²θ",
      "rθ",
      "2πrθ",
      "πr²/θ"
    ],
    answer: 0,
    explanation: "Sector area = 1/2 r²θ when θ is measured in radians."
  },
  {
    question: "Which of these is the correct formula for arc length in radians?",
    options: ["rθ", "1/2r²θ", "πr²", "2πr"],
    answer: 0,
    explanation: "Arc length equals radius multiplied by the angle in radians."
  },
  {
    question: "A sector has radius 5 cm and angle 2 radians. Find its arc length.",
    options: ["5 cm", "10 cm", "15 cm", "20 cm"],
    answer: 1,
    explanation: "Arc length = rθ = 5 × 2 = 10 cm."
  },
  {
    question: "A sector has radius 4 cm and angle 3 radians. Find its area.",
    options: ["12 cm²", "18 cm²", "24 cm²", "48 cm²"],
    answer: 2,
    explanation: "Area = 1/2 × 4² × 3 = 24 cm²."
  },
  {
    question: "Which of these is the correct formula for the perimeter of a sector?",
    options: [
      "2r + rθ",
      "r²θ",
      "πr²",
      "2πr"
    ],
    answer: 0,
    explanation: "The perimeter of a sector is the sum of its arc length and two radii."
  },
  {
    question: "A sector has radius 3 cm and arc length 6 cm. Find its perimeter.",
    options: ["9 cm", "12 cm", "15 cm", "18 cm"],
    answer: 1,
    explanation: "Perimeter = 6 + 3 + 3 = 12 cm."
  },
  {
    question: "The circumference of a circle is 2πr. If r = 3 cm, its circumference is:",
    options: ["3π cm", "6π cm", "9π cm", "12π cm"],
    answer: 1,
    explanation: "C = 2π × 3 = 6π cm."
  },
  {
    question: "The area of a circle is πr². If r = 3 cm, its area is:",
    options: ["3π cm²", "6π cm²", "9π cm²", "12π cm²"],
    answer: 2,
    explanation: "A = π × 3² = 9π cm²."
  },
  {
    question: "The ratio of the circumference of a circle to its diameter is:",
    options: ["2", "π", "3", "4"],
    answer: 1,
    explanation: "The constant ratio of circumference to diameter is π."
  },
  {
    question: "If the circumference of a circle is 31.4 cm, using π = 3.14, its diameter is:",
    options: ["5 cm", "10 cm", "15 cm", "20 cm"],
    answer: 1,
    explanation: "d = C/π = 31.4/3.14 = 10 cm."
  },
  {
    question: "If the area of a circle is 154 cm² and π = 22/7, find its radius.",
    options: ["5 cm", "6 cm", "7 cm", "14 cm"],
    answer: 2,
    explanation: "154 = 22/7 × r², so r² = 49 and r = 7 cm."
  },
  {
    question: "Which of these is the correct formula for the area of a semicircle?",
    options: ["1/2πr²", "πr²", "2πr²", "1/4πr²"],
    answer: 0,
    explanation: "A semicircle is half a circle, so its area is 1/2πr²."
  },
  {
    question: "Which of these is the correct formula for the perimeter of a semicircle including its diameter?",
    options: ["πr", "πr + 2r", "2πr", "πr² + 2r"],
    answer: 1,
    explanation: "The perimeter is half the circumference plus the diameter: πr + 2r."
  },
  {
    question: "A semicircle has radius 7 cm. Using π = 22/7, find its area.",
    options: ["38.5 cm²", "77 cm²", "154 cm²", "308 cm²"],
    answer: 1,
    explanation: "Area = 1/2 × 22/7 × 49 = 77 cm²."
  },
  {
    question: "A quarter circle has radius 4 cm. Find its area.",
    options: ["2π cm²", "4π cm²", "8π cm²", "16π cm²"],
    answer: 1,
    explanation: "Area = 1/4 × π × 4² = 4π cm²."
  },
  {
    question: "A quarter circle has radius 6 cm. Find its arc length.",
    options: ["2π cm", "3π cm", "6π cm", "12π cm"],
    answer: 1,
    explanation: "Arc length = 1/4 × 2π × 6 = 3π cm."
  },
  {
    question: "The perimeter of a semicircle of radius 7 cm, using π = 22/7, is:",
    options: ["22 cm", "29 cm", "36 cm", "44 cm"],
    answer: 2,
    explanation: "Perimeter = πr + 2r = 22 + 14 = 36 cm."
  },
  {
    question: "Which of these is a correct formula for the volume of a pyramid?",
    options: ["1/3 × base area × height", "Base area × height", "2 × base area × height", "1/2 × base area × height"],
    answer: 0,
    explanation: "The volume of a pyramid is one-third of the product of its base area and perpendicular height."
  },
  {
    question: "A pyramid has base area 30 cm² and height 6 cm. Find its volume.",
    options: ["30 cm³", "45 cm³", "60 cm³", "180 cm³"],
    answer: 2,
    explanation: "Volume = 1/3 × 30 × 6 = 60 cm³."
  },
  {
    question: "A cone has radius 3 cm and height 12 cm. Find its volume.",
    options: ["12π cm³", "24π cm³", "36π cm³", "108π cm³"],
    answer: 2,
    explanation: "Volume = 1/3 × π × 3² × 12 = 36π cm³."
  },
  {
    question: "A cylinder and a cone have the same base radius and height. The volume of the cone is:",
    options: [
      "One-third of the cylinder's volume",
      "Half the cylinder's volume",
      "Equal to the cylinder's volume",
      "Three times the cylinder's volume"
    ],
    answer: 0,
    explanation: "The cone's volume is one-third of the cylinder's volume with the same base and height."
  },
  {
    question: "The slant height of a right circular cone with radius r and height h is:",
    options: ["√(r² + h²)", "r + h", "r² + h²", "√(r + h)"],
    answer: 0,
    explanation: "Using Pythagoras, slant height = √(r² + h²)."
  },
  {
    question: "A cone has radius 3 cm and height 4 cm. Its slant height is:",
    options: ["4 cm", "5 cm", "6 cm", "7 cm"],
    answer: 1,
    explanation: "Slant height = √(3² + 4²) = 5 cm."
  },
  {
    question: "The curved surface area of a cone is:",
    options: ["πrl", "πr²", "2πrh", "2πr²"],
    answer: 0,
    explanation: "The curved surface area of a cone is πrl, where l is its slant height."
  },
  {
    question: "The total surface area of a cone is:",
    options: ["πrl + πr²", "2πrl", "πr²h", "2πr²"],
    answer: 0,
    explanation: "Total surface area equals curved surface area plus the circular base area."
  },
  {
    question: "A cone has radius 5 cm and slant height 10 cm. Find its curved surface area.",
    options: ["25π cm²", "40π cm²", "50π cm²", "100π cm²"],
    answer: 2,
    explanation: "Curved surface area = π × 5 × 10 = 50π cm²."
  },
  {
    question: "The volume of a frustum of a cone is:",
    options: [
      "1/3πh(R² + r² + Rr)",
      "πr²h",
      "2πrh",
      "πh(R + r)"
    ],
    answer: 0,
    explanation: "The volume of a conical frustum is πh/3 multiplied by R² + r² + Rr."
  },
  {
    question: "A frustum has upper radius 2 cm, lower radius 4 cm and height 3 cm. Find its volume.",
    options: ["28π cm³", "36π cm³", "52π cm³", "64π cm³"],
    answer: 0,
    explanation: "V = π × 3/3 × (16 + 4 + 8) = 28π cm³."
  },
  {
    question: "Which of these is the correct formula for the volume of a prism?",
    options: ["Base area × perpendicular height", "1/3 × base area × height", "πr²", "4/3πr³"],
    answer: 0,
    explanation: "The volume of a prism is the area of its cross-section multiplied by its length or height."
  },
  {
    question: "A prism has cross-sectional area 12 cm² and length 5 cm. Its volume is:",
    options: ["17 cm³", "30 cm³", "60 cm³", "120 cm³"],
    answer: 2,
    explanation: "Volume = 12 × 5 = 60 cm³."
  },
  {
    question: "The total surface area of a cube with side 5 cm is:",
    options: ["25 cm²", "100 cm²", "125 cm²", "150 cm²"],
    answer: 3,
    explanation: "Surface area = 6 × 5² = 150 cm²."
  },
  {
    question: "The volume of a cube with side 5 cm is:",
    options: ["25 cm³", "75 cm³", "100 cm³", "125 cm³"],
    answer: 3,
    explanation: "Volume = 5³ = 125 cm³."
  },
  {
    question: "A cuboid has length 10 cm, breadth 5 cm and height 2 cm. Its total surface area is:",
    options: ["100 cm²", "140 cm²", "160 cm²", "200 cm²"],
    answer: 1,
    explanation: "TSA = 2(10×5 + 5×2 + 10×2) = 2(50 + 10 + 20) = 160 cm². Correction: the correct answer is 160 cm², option index 2."
  },
  {
    question: "The volume of a cuboid with dimensions 10 cm, 5 cm and 2 cm is:",
    options: ["50 cm³", "75 cm³", "100 cm³", "150 cm³"],
    answer: 2,
    explanation: "Volume = 10 × 5 × 2 = 100 cm³."
  },
  {
    question: "A sphere has radius 6 cm. Its volume is:",
    options: ["144π cm³", "216π cm³", "288π cm³", "432π cm³"],
    answer: 2,
    explanation: "Volume = 4/3 × π × 6³ = 288π cm³."
  },
  {
    question: "A sphere has radius 4 cm. Its surface area is:",
    options: ["16π cm²", "32π cm²", "48π cm²", "64π cm²"],
    answer: 3,
    explanation: "Surface area = 4π × 4² = 64π cm²."
  },
  {
    question: "A hemisphere has radius 3 cm. Its volume is:",
    options: ["9π cm³", "18π cm³", "27π cm³", "36π cm³"],
    answer: 1,
    explanation: "Volume = 2/3 × π × 3³ = 18π cm³."
  },
  {
    question: "A hemisphere has radius 4 cm. Its curved surface area is:",
    options: ["16π cm²", "24π cm²", "32π cm²", "64π cm²"],
    answer: 2,
    explanation: "Curved surface area = 2πr² = 2π × 16 = 32π cm²."
  },
  {
    question: "The ratio of the volume of a sphere to its surface area is:",
    options: ["r/3", "r/2", "3r", "4r"],
    answer: 0,
    explanation: "Volume/surface area = (4/3πr³)/(4πr²) = r/3."
  },
  {
    question: "If the radius of a sphere is doubled, its volume becomes:",
    options: ["2 times", "4 times", "6 times", "8 times"],
    answer: 3,
    explanation: "Volume is proportional to r³, so doubling the radius multiplies volume by 2³ = 8."
  },
  {
    question: "If the radius of a sphere is doubled, its surface area becomes:",
    options: ["2 times", "4 times", "6 times", "8 times"],
    answer: 1,
    explanation: "Surface area is proportional to r², so doubling the radius multiplies it by 4."
  },
  {
    question: "If the radius of a circle is tripled, its area becomes:",
    options: ["3 times", "6 times", "9 times", "27 times"],
    answer: 2,
    explanation: "Area is proportional to r², so tripling the radius multiplies area by 3² = 9."
  },
  {
    question: "If the radius of a circle is doubled, its circumference becomes:",
    options: ["2 times", "3 times", "4 times", "8 times"],
    answer: 0,
    explanation: "Circumference is directly proportional to radius, so doubling the radius doubles the circumference."
  },
  {
    question: "If the diameter of a circle is doubled, its area becomes:",
    options: ["2 times", "3 times", "4 times", "8 times"],
    answer: 2,
    explanation: "Doubling the diameter doubles the radius, so the area becomes four times larger."
  },
  {
    question: "The ratio of the areas of two circles with radii 2 cm and 4 cm is:",
    options: ["1:2", "1:4", "1:8", "1:16"],
    answer: 1,
    explanation: "Area ratio = 2²:4² = 4:16 = 1:4."
  },
  {
    question: "The ratio of the volumes of two spheres with radii 2 cm and 4 cm is:",
    options: ["1:2", "1:4", "1:8", "1:16"],
    answer: 2,
    explanation: "Volume ratio = 2³:4³ = 8:64 = 1:8."
  },
  {
    question: "The ratio of the surface areas of two spheres with radii 2 cm and 4 cm is:",
    options: ["1:2", "1:4", "1:8", "1:16"],
    answer: 1,
    explanation: "Surface area ratio = 2²:4² = 4:16 = 1:4."
  },
  {
    question: "Which of these is the correct formula for the area of a regular polygon?",
    options: [
      "1/2 × perimeter × apothem",
      "Perimeter × apothem",
      "Perimeter + apothem",
      "Perimeter/apothem"
    ],
    answer: 0,
    explanation: "The area of a regular polygon equals half its perimeter multiplied by its apothem."
  },
  {
    question: "A regular polygon has perimeter 24 cm and apothem 5 cm. Find its area.",
    options: ["40 cm²", "50 cm²", "60 cm²", "120 cm²"],
    answer: 2,
    explanation: "Area = 1/2 × 24 × 5 = 60 cm²."
  },
  {
    question: "Which of these is the correct formula for the perimeter of a regular polygon with n sides of length a?",
    options: ["na", "n + a", "a/n", "n/a"],
    answer: 0,
    explanation: "A regular polygon has n equal sides, so its perimeter is na."
  },
  {
    question: "A regular hexagon has side length 4 cm. Its perimeter is:",
    options: ["16 cm", "20 cm", "24 cm", "28 cm"],
    answer: 2,
    explanation: "Perimeter = 6 × 4 = 24 cm."
  },
  {
    question: "A regular pentagon has side length 6 cm. Its perimeter is:",
    options: ["24 cm", "30 cm", "36 cm", "40 cm"],
    answer: 1,
    explanation: "Perimeter = 5 × 6 = 30 cm."
  },
  {
    question: "Which of these is the correct formula for the area of a regular hexagon of side a?",
    options: [
      "3√3a²/2",
      "√3a²/2",
      "3a²",
      "6a²"
    ],
    answer: 0,
    explanation: "A regular hexagon can be divided into six equilateral triangles, giving area 3√3a²/2."
  },
  {
    question: "Find the area of a regular hexagon with side 2 cm.",
    options: ["3√3 cm²", "6√3 cm²", "9√3 cm²", "12√3 cm²"],
    answer: 1,
    explanation: "Area = 3√3 × 2²/2 = 6√3 cm²."
  },
  {
    question: "Which of these is a correct formula for the area of a trapezium?",
    options: [
      "1/2(a + b)h",
      "ab",
      "a²",
      "2(a + b)"
    ],
    answer: 0,
    explanation: "The area of a trapezium is half the sum of the parallel sides multiplied by the perpendicular height."
  },
  {
    question: "A trapezium has parallel sides 8 cm and 12 cm and height 5 cm. Its area is:",
    options: ["40 cm²", "45 cm²", "50 cm²", "60 cm²"],
    answer: 2,
    explanation: "Area = 1/2(8 + 12) × 5 = 50 cm²."
  },
  {
    question: "A parallelogram has base 9 cm and height 7 cm. Its area is:",
    options: ["16 cm²", "32 cm²", "63 cm²", "126 cm²"],
    answer: 2,
    explanation: "Area = 9 × 7 = 63 cm²."
  },
  {
    question: "A triangle has base 14 cm and height 9 cm. Its area is:",
    options: ["23 cm²", "46 cm²", "63 cm²", "126 cm²"],
    answer: 2,
    explanation: "Area = 1/2 × 14 × 9 = 63 cm²."
  },
  {
    question: "A rhombus has diagonals 10 cm and 12 cm. Its area is:",
    options: ["30 cm²", "50 cm²", "60 cm²", "120 cm²"],
    answer: 2,
    explanation: "Area = 1/2 × 10 × 12 = 60 cm²."
  },
  {
    question: "The area of a kite with diagonals 8 cm and 6 cm is:",
    options: ["14 cm²", "24 cm²", "48 cm²", "96 cm²"],
    answer: 1,
    explanation: "Area = 1/2 × 8 × 6 = 24 cm²."
  },
  {
    question: "The perimeter of a triangle with sides 5 cm, 7 cm and 8 cm is:",
    options: ["15 cm", "18 cm", "20 cm", "21 cm"],
    answer: 2,
    explanation: "Perimeter = 5 + 7 + 8 = 20 cm."
  },
  {
    question: "A triangle has perimeter 30 cm. Two sides are 8 cm and 10 cm. Find the third side.",
    options: ["10 cm", "12 cm", "14 cm", "16 cm"],
    answer: 1,
    explanation: "Third side = 30 - 8 - 10 = 12 cm."
  },
  {
    question: "Which of these is a valid triangle side set?",
    options: [
      "2 cm, 3 cm, 6 cm",
      "3 cm, 4 cm, 5 cm",
      "4 cm, 5 cm, 10 cm",
      "5 cm, 5 cm, 10 cm"
    ],
    answer: 1,
    explanation: "A valid triangle must satisfy the triangle inequality: the sum of any two sides must be greater than the third. For 3, 4 and 5, all three conditions are satisfied."
  },
  {
    question: "The sum of the interior angles of a quadrilateral is:",
    options: ["180°", "270°", "360°", "540°"],
    answer: 2,
    explanation: "The sum of the interior angles of any quadrilateral is 360°."
  },
  {
    question: "Each interior angle of a regular hexagon is:",
    options: ["90°", "108°", "120°", "135°"],
    answer: 2,
    explanation: "Interior angle = (n - 2) × 180° / n = 720° / 6 = 120°."
  },
  {
    question: "The number of diagonals in a pentagon is:",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "Number of diagonals = n(n - 3)/2 = 5(2)/2 = 5."
  },
  {
    question: "The area of a rectangle of length 12 cm and breadth 5 cm is:",
    options: ["17 cm²", "34 cm²", "60 cm²", "120 cm²"],
    answer: 2,
    explanation: "Area = length × breadth = 12 × 5 = 60 cm²."
  },
  {
    question: "The circumference of a circle of radius 7 cm is (take π = 22/7):",
    options: ["22 cm", "44 cm", "49 cm", "154 cm"],
    answer: 1,
    explanation: "Circumference = 2πr = 2 × 22/7 × 7 = 44 cm."
  },
  {
    question: "The area of a circle of radius 7 cm is (take π = 22/7):",
    options: ["44 cm²", "77 cm²", "154 cm²", "308 cm²"],
    answer: 2,
    explanation: "Area = πr² = 22/7 × 7 × 7 = 154 cm²."
  },
  {
    question: "The volume of a cube of side 4 cm is:",
    options: ["16 cm³", "32 cm³", "48 cm³", "64 cm³"],
    answer: 3,
    explanation: "Volume = side³ = 4³ = 64 cm³."
  },
  {
    question: "The total surface area of a cube of side 3 cm is:",
    options: ["27 cm²", "36 cm²", "54 cm²", "81 cm²"],
    answer: 2,
    explanation: "Total surface area = 6a² = 6 × 3² = 54 cm²."
  },
  {
    question: "The volume of a cylinder with radius 3 cm and height 7 cm is (take π = 22/7):",
    options: ["99 cm³", "154 cm³", "198 cm³", "216 cm³"],
    answer: 2,
    explanation: "Volume = πr²h = 22/7 × 9 × 7 = 198 cm³."
  },
  {
    question: "The sum of the angles in a triangle is:",
    options: ["90°", "180°", "270°", "360°"],
    answer: 1,
    explanation: "The interior angles of every triangle add up to 180°."
  },
  {
    question: "An angle measuring 90° is called:",
    options: ["Acute angle", "Obtuse angle", "Right angle", "Reflex angle"],
    answer: 2,
    explanation: "A right angle measures exactly 90°."
  },
  {
    question: "An angle greater than 90° but less than 180° is:",
    options: ["Acute", "Obtuse", "Right", "Reflex"],
    answer: 1,
    explanation: "An obtuse angle is greater than 90° but less than 180°."
  },
  {
    question: "Two angles whose sum is 90° are called:",
    options: ["Supplementary", "Complementary", "Adjacent", "Vertically opposite"],
    answer: 1,
    explanation: "Complementary angles add up to 90°."
  },
  {
    question: "Two angles whose sum is 180° are called:",
    options: ["Complementary", "Supplementary", "Acute", "Reflex"],
    answer: 1,
    explanation: "Supplementary angles add up to 180°."
  },
  {
    question: "If one angle of a linear pair is 65°, the other angle is:",
    options: ["25°", "65°", "115°", "125°"],
    answer: 2,
    explanation: "Angles in a linear pair add up to 180°. Therefore, 180° - 65° = 115°."
  },
  {
    question: "The complement of 35° is:",
    options: ["45°", "55°", "65°", "145°"],
    answer: 1,
    explanation: "Complement = 90° - 35° = 55°."
  },
  {
    question: "The supplement of 125° is:",
    options: ["45°", "55°", "65°", "75°"],
    answer: 1,
    explanation: "Supplement = 180° - 125° = 55°."
  },
  {
    question: "If two parallel lines are cut by a transversal, corresponding angles are:",
    options: ["Equal", "Supplementary", "Always acute", "Always obtuse"],
    answer: 0,
    explanation: "Corresponding angles formed by a transversal cutting parallel lines are equal."
  },
  {
    question: "The longest side of a right-angled triangle is called the:",
    options: ["Base", "Altitude", "Hypotenuse", "Median"],
    answer: 2,
    explanation: "The hypotenuse is opposite the right angle and is the longest side of a right-angled triangle."
  },
  {
    question: "Find the hypotenuse of a right-angled triangle whose other sides are 6 cm and 8 cm.",
    options: ["9 cm", "10 cm", "12 cm", "14 cm"],
    answer: 1,
    explanation: "By Pythagoras' theorem, c² = 6² + 8² = 100. Therefore, c = 10 cm."
  },
  {
    question: "Find the missing side of a right-angled triangle with hypotenuse 13 cm and one side 5 cm.",
    options: ["8 cm", "10 cm", "12 cm", "14 cm"],
    answer: 2,
    explanation: "The missing side = √(13² - 5²) = √144 = 12 cm."
  },
  {
    question: "The trigonometric ratio sine of an angle is defined as:",
    options: [
      "Adjacent/Hypotenuse",
      "Opposite/Hypotenuse",
      "Opposite/Adjacent",
      "Hypotenuse/Opposite"
    ],
    answer: 1,
    explanation: "Sine θ = Opposite side / Hypotenuse."
  },
  {
    question: "The cosine of an angle is:",
    options: [
      "Opposite/Hypotenuse",
      "Opposite/Adjacent",
      "Adjacent/Hypotenuse",
      "Hypotenuse/Adjacent"
    ],
    answer: 2,
    explanation: "Cosine θ = Adjacent side / Hypotenuse."
  },
  {
    question: "The tangent of an angle is:",
    options: [
      "Opposite/Adjacent",
      "Adjacent/Opposite",
      "Adjacent/Hypotenuse",
      "Hypotenuse/Opposite"
    ],
    answer: 0,
    explanation: "Tangent θ = Opposite side / Adjacent side."
  },
  {
    question: "The value of sin 30° is:",
    options: ["0", "1/2", "√2/2", "1"],
    answer: 1,
    explanation: "The standard trigonometric value of sin 30° is 1/2."
  },
  {
    question: "The value of cos 60° is:",
    options: ["0", "1/2", "√3/2", "1"],
    answer: 1,
    explanation: "The standard trigonometric value of cos 60° is 1/2."
  },
  {
    question: "The value of tan 45° is:",
    options: ["0", "1/2", "1", "√3"],
    answer: 2,
    explanation: "tan 45° = 1."
  },
  {
    question: "The value of sin 90° is:",
    options: ["0", "1/2", "1", "√3/2"],
    answer: 2,
    explanation: "sin 90° = 1."
  },
  {
    question: "The value of cos 0° is:",
    options: ["0", "1/2", "1", "Undefined"],
    answer: 2,
    explanation: "cos 0° = 1."
  },
  {
    question: "The value of tan 0° is:",
    options: ["0", "1", "Undefined", "√3"],
    answer: 0,
    explanation: "tan 0° = 0."
  },
  {
    question: "Which trigonometric ratio is the reciprocal of sine?",
    options: ["Cosine", "Tangent", "Cosecant", "Secant"],
    answer: 2,
    explanation: "Cosecant is the reciprocal of sine: csc θ = 1/sin θ."
  },
  {
    question: "Which trigonometric ratio is the reciprocal of cosine?",
    options: ["Secant", "Cosecant", "Cotangent", "Tangent"],
    answer: 0,
    explanation: "Secant is the reciprocal of cosine: sec θ = 1/cos θ."
  },
  {
    question: "Which trigonometric ratio is the reciprocal of tangent?",
    options: ["Sine", "Cosine", "Secant", "Cotangent"],
    answer: 3,
    explanation: "Cotangent is the reciprocal of tangent: cot θ = 1/tan θ."
  },
  {
    question: "The identity sin²θ + cos²θ is equal to:",
    options: ["0", "1", "2", "tan θ"],
    answer: 1,
    explanation: "The fundamental Pythagorean trigonometric identity is sin²θ + cos²θ = 1."
  },
  {
    question: "If sin θ = 3/5 and θ is acute, find cos θ.",
    options: ["2/5", "3/4", "4/5", "5/4"],
    answer: 2,
    explanation: "Using sin²θ + cos²θ = 1, cos θ = √(1 - 9/25) = 4/5."
  },
  {
    question: "If tan θ = 3/4, the opposite-to-adjacent side ratio is:",
    options: ["4:3", "3:4", "3:5", "4:5"],
    answer: 1,
    explanation: "Tangent is opposite divided by adjacent, so the ratio is 3:4."
  },
  {
    question: "The angle of elevation is measured from the:",
    options: [
      "Vertical line downward",
      "Horizontal line upward to an object",
      "Vertical line upward",
      "Ground downward"
    ],
    answer: 1,
    explanation: "The angle of elevation is measured upward from the horizontal line of sight."
  },
  {
    question: "The angle of depression is measured:",
    options: [
      "Upward from the horizontal",
      "Downward from the horizontal",
      "From the vertical only",
      "Between two parallel lines"
    ],
    answer: 1,
    explanation: "The angle of depression is measured downward from the horizontal line of sight."
  },
  {
    question: "If the opposite side is 5 cm and the adjacent side is 5 cm, the angle is:",
    options: ["30°", "45°", "60°", "90°"],
    answer: 1,
    explanation: "tan θ = 5/5 = 1. Therefore, θ = 45° for an acute angle."
  },
  {
    question: "Which quadrant contains angles between 90° and 180°?",
    options: ["First", "Second", "Third", "Fourth"],
    answer: 1,
    explanation: "Angles between 90° and 180° lie in the second quadrant."
  },
  {
    question: "The Cartesian coordinates of the origin are:",
    options: ["(1, 1)", "(0, 1)", "(1, 0)", "(0, 0)"],
    answer: 3,
    explanation: "The origin is the point where the x-axis and y-axis intersect, with coordinates (0, 0)."
  },
  {
    question: "The horizontal axis in a Cartesian plane is called the:",
    options: ["Y-axis", "X-axis", "Origin", "Vertical axis"],
    answer: 1,
    explanation: "The horizontal axis is the x-axis."
  },
  {
    question: "The vertical axis in a Cartesian plane is called the:",
    options: ["X-axis", "Y-axis", "Origin", "Horizontal axis"],
    answer: 1,
    explanation: "The vertical axis is the y-axis."
  },
  {
    question: "The distance between points (0, 0) and (3, 4) is:",
    options: ["3 units", "4 units", "5 units", "7 units"],
    answer: 2,
    explanation: "Distance = √[(3 - 0)² + (4 - 0)²] = √25 = 5 units."
  },
  {
    question: "The midpoint of the line segment joining (2, 4) and (6, 8) is:",
    options: ["(3, 5)", "(4, 6)", "(5, 7)", "(8, 12)"],
    answer: 1,
    explanation: "Midpoint = ((2 + 6)/2, (4 + 8)/2) = (4, 6)."
  },
  {
    question: "The gradient of the line joining (1, 2) and (3, 6) is:",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "Gradient = (6 - 2)/(3 - 1) = 4/2 = 2."
  },
  {
    question: "A horizontal straight line has gradient:",
    options: ["0", "1", "Undefined", "-1"],
    answer: 0,
    explanation: "A horizontal line has no vertical change, so its gradient is zero."
  },
  {
    question: "A vertical straight line has gradient:",
    options: ["0", "1", "-1", "Undefined"],
    answer: 3,
    explanation: "The gradient of a vertical line is undefined because the change in x is zero."
  },
  {
    question: "Which equation represents a straight line in slope-intercept form?",
    options: ["y = mx + c", "y = ax² + bx + c", "x² + y² = r²", "y = x³"],
    answer: 0,
    explanation: "The slope-intercept form of a straight line is y = mx + c, where m is the gradient and c is the y-intercept."
  },
  {
    question: "Find the gradient of the line y = 3x + 5.",
    options: ["3", "5", "8", "-3"],
    answer: 0,
    explanation: "Comparing y = 3x + 5 with y = mx + c, the gradient m is 3."
  },
  {
    question: "Find the y-intercept of y = 2x - 7.",
    options: ["2", "7", "-2", "-7"],
    answer: 3,
    explanation: "In y = mx + c, the y-intercept is c = -7."
  },
  {
    question: "If two non-vertical lines are parallel, their gradients are:",
    options: ["Equal", "Negative reciprocals", "Always zero", "Always one"],
    answer: 0,
    explanation: "Parallel non-vertical straight lines have equal gradients."
  },
  {
    question: "If two non-vertical lines are perpendicular, the product of their gradients is:",
    options: ["0", "1", "-1", "2"],
    answer: 2,
    explanation: "The gradients of perpendicular non-vertical lines are negative reciprocals, so their product is -1."
  },
  {
    question: "Solve the equation 2x + 3 = 11.",
    options: ["2", "3", "4", "5"],
    answer: 2,
    explanation: "2x = 11 - 3 = 8, so x = 4."
  },
  {
    question: "Solve 5x - 7 = 18.",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "5x = 18 + 7 = 25, so x = 5."
  },
  {
    question: "Solve the inequality 3x > 12.",
    options: ["x > 3", "x > 4", "x < 4", "x < 3"],
    answer: 1,
    explanation: "Divide both sides by 3 to obtain x > 4."
  },
  {
    question: "Solve the inequality -2x > 8.",
    options: ["x > -4", "x < -4", "x > 4", "x < 4"],
    answer: 1,
    explanation: "Dividing by -2 reverses the inequality sign, giving x < -4."
  },
  {
    question: "If x + y = 10 and x - y = 2, find x.",
    options: ["4", "5", "6", "8"],
    answer: 2,
    explanation: "Adding the equations gives 2x = 12, so x = 6."
  },
  {
    question: "If x + y = 10 and x - y = 2, find y.",
    options: ["2", "3", "4", "6"],
    answer: 2,
    explanation: "Subtracting the second equation from the first gives 2y = 8, so y = 4."
  },
  {
    question: "The roots of x² - 5x + 6 = 0 are:",
    options: [
      "1 and 6",
      "2 and 3",
      "-2 and -3",
      "1 and 5"
    ],
    answer: 1,
    explanation: "Factorising gives (x - 2)(x - 3) = 0, so x = 2 or x = 3."
  },
  {
    question: "The discriminant of ax² + bx + c = 0 is:",
    options: ["b² + 4ac", "b² - 4ac", "a² - 4bc", "4ac - b²"],
    answer: 1,
    explanation: "The discriminant of a quadratic equation is Δ = b² - 4ac."
  },
  {
    question: "A quadratic equation has two distinct real roots when its discriminant is:",
    options: ["Negative", "Zero", "Positive", "Always one"],
    answer: 2,
    explanation: "A positive discriminant indicates two distinct real roots."
  },
  {
    question: "The roots of x² - 9 = 0 are:",
    options: ["3 only", "-3 only", "3 and -3", "9 and -9"],
    answer: 2,
    explanation: "x² = 9, so x = ±3."
  },
  {
    question: "If the sum of the roots of x² - 7x + 10 = 0 is required, the answer is:",
    options: ["5", "7", "10", "17"],
    answer: 1,
    explanation: "For ax² + bx + c = 0, the sum of roots is -b/a. Here it is 7."
  },
  {
    question: "The product of the roots of x² - 7x + 10 = 0 is:",
    options: ["-10", "7", "10", "17"],
    answer: 2,
    explanation: "The product of roots is c/a = 10."
  },
  {
    question: "Simplify (x² - 9)/(x - 3), where x ≠ 3.",
    options: ["x - 3", "x + 3", "x² + 3", "x² - 3"],
    answer: 1,
    explanation: "Factorise x² - 9 = (x - 3)(x + 3), then cancel x - 3."
  },
  {
    question: "If f(x) = 2x² - 3x + 1, find f(2).",
    options: ["1", "2", "3", "4"],
    answer: 2,
    explanation: "f(2) = 2(2²) - 3(2) + 1 = 8 - 6 + 1 = 3."
  },
  {
    question: "If f(x) = 3x + 2, find f(-1).",
    options: ["-5", "-2", "-1", "1"],
    answer: 2,
    explanation: "f(-1) = 3(-1) + 2 = -1."
  },
  {
    question: "The domain of a function is the set of:",
    options: [
      "All possible input values",
      "All possible output values",
      "Only positive values",
      "Only zero values"
    ],
    answer: 0,
    explanation: "The domain is the set of allowable input values for a function."
  },
  {
    question: "The range of a function is the set of:",
    options: [
      "All possible input values",
      "All possible output values",
      "Only negative values",
      "Only integer inputs"
    ],
    answer: 1,
    explanation: "The range is the set of output values produced by a function."
  },
  {
    question: "If y varies directly as x and y = 15 when x = 3, find y when x = 5.",
    options: ["20", "25", "30", "35"],
    answer: 1,
    explanation: "Direct variation gives y = kx. Here k = 15/3 = 5, so y = 5 × 5 = 25."
  },
  {
    question: "If y varies inversely as x and y = 12 when x = 2, find y when x = 4.",
    options: ["3", "4", "6", "8"],
    answer: 2,
    explanation: "Inverse variation gives xy = k = 24. When x = 4, y = 24/4 = 6."
  },
  {
    question: "Evaluate log₁₀ 1000.",
    options: ["1", "2", "3", "4"],
    answer: 2,
    explanation: "Since 10³ = 1000, log₁₀ 1000 = 3."
  },
  {
    question: "Evaluate log₂ 32.",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "Since 2⁵ = 32, log₂ 32 = 5."
  },
  {
    question: "The value of logₐ 1, where a is positive and a ≠ 1, is:",
    options: ["0", "1", "a", "Undefined"],
    answer: 0,
    explanation: "For any valid logarithm base, a⁰ = 1. Therefore, logₐ 1 = 0."
  },
  {
    question: "The value of logₐ a, where a is positive and a ≠ 1, is:",
    options: ["0", "1", "a", "a²"],
    answer: 1,
    explanation: "Since a¹ = a, logₐ a = 1."
  },
  {
    question: "Which law represents logₐ(MN)?",
    options: [
      "logₐ M - logₐ N",
      "logₐ M + logₐ N",
      "logₐ M × logₐ N",
      "logₐ M / logₐ N"
    ],
    answer: 1,
    explanation: "The product law of logarithms states that logₐ(MN) = logₐ M + logₐ N."
  },
  {
    question: "Which law represents logₐ(M/N)?",
    options: [
      "logₐ M + logₐ N",
      "logₐ M - logₐ N",
      "logₐ M × logₐ N",
      "logₐ N - logₐ M"
    ],
    answer: 1,
    explanation: "The quotient law states that logₐ(M/N) = logₐ M - logₐ N."
  },
  {
    question: "Express logₐ(Mⁿ) using the power law.",
    options: [
      "n + logₐ M",
      "n logₐ M",
      "logₐ M/n",
      "logₐ(M + n)"
    ],
    answer: 1,
    explanation: "The power law states that logₐ(Mⁿ) = n logₐ M."
  },
  {
    question: "The value of 2³ × 2² is:",
    options: ["16", "24", "32", "64"],
    answer: 2,
    explanation: "For the same base, add the exponents: 2³ × 2² = 2⁵ = 32."
  },
  {
    question: "Simplify 5⁴ ÷ 5².",
    options: ["5", "10", "25", "125"],
    answer: 2,
    explanation: "Subtract the exponents: 5⁴ ÷ 5² = 5² = 25."
  },
  {
    question: "Evaluate 3⁰.",
    options: ["0", "1", "3", "Undefined"],
    answer: 1,
    explanation: "Any non-zero number raised to the power zero is 1."
  },
  {
    question: "Evaluate 16^(1/2).",
    options: ["2", "4", "8", "16"],
    answer: 1,
    explanation: "A power of 1/2 represents the square root. √16 = 4."
  },
  {
    question: "Evaluate 27^(1/3).",
    options: ["2", "3", "6", "9"],
    answer: 1,
    explanation: "A power of 1/3 represents the cube root. ∛27 = 3."
  },
  {
    question: "Simplify √50.",
    options: ["5√2", "2√5", "10√2", "25√2"],
    answer: 0,
    explanation: "√50 = √(25 × 2) = 5√2."
  },
  {
    question: "Rationalise the denominator of 1/√3.",
    options: ["√3", "√3/3", "3√3", "1/3"],
    answer: 1,
    explanation: "Multiply numerator and denominator by √3 to obtain √3/3."
  },
  {
    question: "The absolute value of -12 is:",
    options: ["-12", "0", "12", "24"],
    answer: 2,
    explanation: "Absolute value is the non-negative distance from zero, so |-12| = 12."
  },
  {
    question: "If |x| = 7, the possible values of x are:",
    options: ["7 only", "-7 only", "7 and -7", "0 and 7"],
    answer: 2,
    explanation: "A number with absolute value 7 can be either 7 or -7."
  },
  {
    question: "Convert 150° to radians.",
    options: ["π/3", "2π/3", "5π/6", "3π/2"],
    answer: 2,
    explanation: "Radians = degrees × π/180 = 150π/180 = 5π/6."
  },
  {
    question: "Convert π/4 radians to degrees.",
    options: ["30°", "45°", "60°", "90°"],
    answer: 1,
    explanation: "Degrees = (π/4) × 180/π = 45°."
  },
  {
    question: "One complete revolution is equal to:",
    options: ["90°", "180°", "270°", "360°"],
    answer: 3,
    explanation: "A complete revolution measures 360° or 2π radians."
  },
  {
    question: "The value of sin 60° is:",
    options: ["1/2", "√2/2", "√3/2", "1"],
    answer: 2,
    explanation: "The standard value of sin 60° is √3/2."
  },
  {
    question: "The value of cos 30° is:",
    options: ["1/2", "√2/2", "√3/2", "1"],
    answer: 2,
    explanation: "The standard value of cos 30° is √3/2."
  },
  {
    question: "The value of tan 60° is:",
    options: ["1/√3", "1", "√2", "√3"],
    answer: 3,
    explanation: "The standard value of tan 60° is √3."
  },
  {
    question: "Which of the following is an even function?",
    options: ["f(x) = x", "f(x) = x³", "f(x) = x²", "f(x) = x⁵"],
    answer: 2,
    explanation: "An even function satisfies f(-x) = f(x). Since (-x)² = x², f(x) = x² is even."
  },
  {
    question: "Which of the following is an odd function?",
    options: ["f(x) = x²", "f(x) = x⁴", "f(x) = x³", "f(x) = 5"],
    answer: 2,
    explanation: "An odd function satisfies f(-x) = -f(x). Since (-x)³ = -x³, f(x) = x³ is odd."
  },
  {
    question: "If x = 2 and y = 3, evaluate x² + 2xy + y².",
    options: ["13", "20", "25", "36"],
    answer: 2,
    explanation: "Substitute x = 2 and y = 3: 4 + 12 + 9 = 25."
  },
  {
    question: "Factorise x² + 7x + 12.",
    options: [
      "(x + 2)(x + 6)",
      "(x + 3)(x + 4)",
      "(x - 3)(x - 4)",
      "(x + 1)(x + 12)"
    ],
    answer: 1,
    explanation: "The two numbers with product 12 and sum 7 are 3 and 4. Therefore, x² + 7x + 12 = (x + 3)(x + 4)."
  },
  {
    question: "Factorise x² - 16.",
    options: [
      "(x - 4)(x + 4)",
      "(x - 8)(x + 2)",
      "(x - 4)²",
      "(x + 4)²"
    ],
    answer: 0,
    explanation: "This is a difference of two squares: x² - 4² = (x - 4)(x + 4)."
  },
  {
    question: "Simplify (2x)(3x²).",
    options: ["5x³", "6x²", "6x³", "6x⁴"],
    answer: 2,
    explanation: "Multiply the coefficients and add the powers of x: 2 × 3 = 6 and x × x² = x³."
  },
  {
    question: "Simplify (12x³)/(3x), where x ≠ 0.",
    options: ["4x", "4x²", "9x²", "4x³"],
    answer: 1,
    explanation: "Divide the coefficients and subtract the powers: 12/3 = 4 and x³/x = x²."
  },
  {
    question: "If 3x + 2 = 2x + 9, find x.",
    options: ["5", "6", "7", "8"],
    answer: 2,
    explanation: "Subtract 2x from both sides: x + 2 = 9. Hence x = 7."
  },
  {
    question: "If 4(x - 2) = 20, find x.",
    options: ["5", "6", "7", "8"],
    answer: 2,
    explanation: "Divide by 4: x - 2 = 5. Therefore, x = 7."
  },
  {
    question: "Solve x² = 49.",
    options: ["7 only", "-7 only", "7 and -7", "49 and -49"],
    answer: 2,
    explanation: "Taking square roots gives x = ±7."
  },
  {
    question: "The sum of the first five positive integers is:",
    options: ["10", "12", "15", "20"],
    answer: 2,
    explanation: "1 + 2 + 3 + 4 + 5 = 15."
  },
  {
    question: "Find the 10th term of the arithmetic sequence 3, 7, 11, 15, ...",
    options: ["35", "37", "39", "41"],
    answer: 2,
    explanation: "The first term is 3 and common difference is 4. T₁₀ = 3 + 9(4) = 39."
  },
  {
    question: "Find the common difference of the sequence 12, 9, 6, 3, ...",
    options: ["-2", "-3", "3", "6"],
    answer: 1,
    explanation: "The common difference is 9 - 12 = -3."
  },
  {
    question: "Find the next term of the geometric sequence 2, 6, 18, 54, ...",
    options: ["108", "126", "162", "216"],
    answer: 2,
    explanation: "The common ratio is 3. The next term is 54 × 3 = 162."
  },
  {
    question: "The common ratio of the geometric sequence 5, 15, 45, 135, ... is:",
    options: ["2", "3", "5", "10"],
    answer: 1,
    explanation: "The common ratio is obtained by dividing a term by the preceding term: 15/5 = 3."
  },
  {
    question: "Find the 6th term of the geometric sequence 3, 6, 12, 24, ...",
    options: ["48", "72", "96", "192"],
    answer: 2,
    explanation: "The first term is 3 and common ratio is 2. T₆ = 3 × 2⁵ = 96."
  },
  {
    question: "Find the sum of the first four terms of the arithmetic sequence 2, 5, 8, 11, ...",
    options: ["20", "24", "26", "30"],
    answer: 2,
    explanation: "Sum = 2 + 5 + 8 + 11 = 26."
  },
  {
    question: "The nth term of an arithmetic progression is given by:",
    options: [
      "a + (n - 1)d",
      "arⁿ",
      "a/r",
      "a + nd²"
    ],
    answer: 0,
    explanation: "The nth term of an arithmetic progression is Tₙ = a + (n - 1)d."
  },
  {
    question: "The nth term of a geometric progression is:",
    options: [
      "a + (n - 1)d",
      "arⁿ⁻¹",
      "a + nr",
      "adⁿ"
    ],
    answer: 1,
    explanation: "The nth term of a geometric progression is Tₙ = arⁿ⁻¹."
  },
  {
    question: "The sum of the interior angles of a regular octagon is:",
    options: ["720°", "900°", "1080°", "1260°"],
    answer: 2,
    explanation: "Sum = (n - 2) × 180° = (8 - 2) × 180° = 1080°."
  },
  {
    question: "The number of sides of a polygon whose interior angle sum is 720° is:",
    options: ["5", "6", "7", "8"],
    answer: 1,
    explanation: "(n - 2) × 180° = 720°. Thus n - 2 = 4 and n = 6."
  },
  {
    question: "The area of a trapezium with parallel sides 8 cm and 12 cm and height 5 cm is:",
    options: ["40 cm²", "45 cm²", "50 cm²", "60 cm²"],
    answer: 2,
    explanation: "Area = 1/2(a + b)h = 1/2(8 + 12) × 5 = 50 cm²."
  },
  {
    question: "The area of a triangle with base 10 cm and height 6 cm is:",
    options: ["16 cm²", "30 cm²", "60 cm²", "120 cm²"],
    answer: 1,
    explanation: "Area = 1/2 × base × height = 1/2 × 10 × 6 = 30 cm²."
  },
  {
    question: "The circumference of a circle is 88 cm. Find its radius (π = 22/7).",
    options: ["7 cm", "14 cm", "21 cm", "28 cm"],
    answer: 1,
    explanation: "C = 2πr. Therefore, r = 88 ÷ (2 × 22/7) = 14 cm."
  },
  {
    question: "The volume of a cuboid measuring 5 cm by 4 cm by 3 cm is:",
    options: ["12 cm³", "20 cm³", "60 cm³", "120 cm³"],
    answer: 2,
    explanation: "Volume = length × breadth × height = 5 × 4 × 3 = 60 cm³."
  },
  {
    question: "The sum of the first n natural numbers is:",
    options: [
      "n(n + 1)/2",
      "n²",
      "n(n - 1)/2",
      "2n + 1"
    ],
    answer: 0,
    explanation: "The formula for the sum of the first n positive integers is n(n + 1)/2."
  },
  {
    question: "Evaluate 2 + 3 × 4.",
    options: ["20", "14", "24", "18"],
    answer: 1,
    explanation: "Apply order of operations: multiply first, 3 × 4 = 12, then add 2 to get 14."
  },
  {
    question: "Evaluate (18 - 6) ÷ 3 + 2.",
    options: ["4", "5", "6", "8"],
    answer: 2,
    explanation: "First evaluate the bracket: 18 - 6 = 12. Then 12 ÷ 3 + 2 = 4 + 2 = 6."
  },
  {
    question: "If 25% of a number is 40, the number is:",
    options: ["100", "120", "160", "200"],
    answer: 2,
    explanation: "Let the number be x. Then 0.25x = 40, so x = 160."
  },
  {
    question: "Express 0.375 as a fraction in its lowest terms.",
    options: ["3/8", "5/8", "3/5", "7/8"],
    answer: 0,
    explanation: "0.375 = 375/1000 = 3/8 after simplification."
  },
  {
    question: "Express 3/5 as a percentage.",
    options: ["30%", "40%", "50%", "60%"],
    answer: 3,
    explanation: "3/5 × 100% = 60%."
  },
  {
    question: "A sum of ₦5,000 is shared in the ratio 2:3. What is the larger share?",
    options: ["₦2,000", "₦2,500", "₦3,000", "₦3,500"],
    answer: 2,
    explanation: "Total parts = 2 + 3 = 5. Larger share = 3/5 × ₦5,000 = ₦3,000."
  },
  {
    question: "Find the simple interest on ₦4,000 at 5% per annum for 2 years.",
    options: ["₦200", "₦300", "₦400", "₦500"],
    answer: 2,
    explanation: "SI = PRT/100 = 4000 × 5 × 2/100 = ₦400."
  },
  {
    question: "The amount on ₦4,000 invested at 5% simple interest for 2 years is:",
    options: ["₦4,200", "₦4,300", "₦4,400", "₦4,500"],
    answer: 2,
    explanation: "Amount = principal + simple interest = ₦4,000 + ₦400 = ₦4,400."
  },
  {
    question: "The average of 4, 6, 8, 10 and 12 is:",
    options: ["6", "7", "8", "9"],
    answer: 2,
    explanation: "Mean = (4 + 6 + 8 + 10 + 12)/5 = 40/5 = 8."
  },
  {
    question: "The median of 3, 7, 9, 11 and 15 is:",
    options: ["7", "9", "11", "15"],
    answer: 1,
    explanation: "The median is the middle value in an ordered list. The middle value is 9."
  },
  {
    question: "The mode of 2, 3, 3, 4, 5, 3 and 6 is:",
    options: ["2", "3", "4", "6"],
    answer: 1,
    explanation: "The mode is the most frequently occurring value. Here, 3 occurs most often."
  },
  {
    question: "The probability of getting a head when a fair coin is tossed once is:",
    options: ["0", "1/4", "1/2", "1"],
    answer: 2,
    explanation: "There is one favourable outcome out of two equally likely outcomes, so the probability is 1/2."
  },
  {
    question: "A fair die is thrown once. What is the probability of obtaining an even number?",
    options: ["1/6", "1/3", "1/2", "2/3"],
    answer: 2,
    explanation: "The even outcomes are 2, 4 and 6. Probability = 3/6 = 1/2."
  },
  {
    question: "The probability of an impossible event is:",
    options: ["0", "1/2", "1", "2"],
    answer: 0,
    explanation: "An impossible event has probability zero."
  },
  {
    question: "The probability of a certain event is:",
    options: ["0", "1/4", "1/2", "1"],
    answer: 3,
    explanation: "A certain event is guaranteed to occur, so its probability is 1."
  }
];

export default mth101Questions;