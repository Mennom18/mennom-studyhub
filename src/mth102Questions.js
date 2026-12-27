const mth102Questions = [
  {
    question: "What is the derivative of f(x) = x³?",
    options: ["3x²", "x²", "3x", "x⁴/4"],
    answer: 0,
    explanation: "Using the power rule, d(xⁿ)/dx = nxⁿ⁻¹. Therefore, d(x³)/dx = 3x²."
  },
  {
    question: "What is the derivative of f(x) = 5x⁴?",
    options: ["20x³", "5x³", "20x⁴", "x⁵"],
    answer: 0,
    explanation: "Apply the power rule: 5 × 4x³ = 20x³."
  },
  {
    question: "Find the derivative of f(x) = 7x.",
    options: ["7", "x", "7x²", "0"],
    answer: 0,
    explanation: "The derivative of ax, where a is constant, is a."
  },
  {
    question: "What is the derivative of a constant function?",
    options: ["1", "The constant itself", "0", "Undefined"],
    answer: 2,
    explanation: "A constant does not change as x changes, so its derivative is zero."
  },
  {
    question: "Differentiate f(x) = x⁵ + 3x².",
    options: ["5x⁴ + 6x", "5x⁵ + 6x²", "x⁴ + 3x", "5x⁴ + 3x"],
    answer: 0,
    explanation: "Differentiate each term separately using the power rule."
  },
  {
    question: "Find dy/dx if y = 4x³ - 2x + 8.",
    options: ["12x² - 2", "12x² + 2", "4x² - 2", "12x³ - 2"],
    answer: 0,
    explanation: "The derivative of 4x³ is 12x², that of -2x is -2, and the constant disappears."
  },
  {
    question: "Differentiate y = 1/x.",
    options: ["1/x²", "-1/x²", "-x²", "x²"],
    answer: 1,
    explanation: "Rewrite 1/x as x⁻¹. Its derivative is -x⁻² = -1/x²."
  },
  {
    question: "What is the derivative of √x?",
    options: ["1/√x", "1/(2√x)", "2√x", "√x/2"],
    answer: 1,
    explanation: "Rewrite √x as x¹ᐟ² and apply the power rule to obtain ½x⁻¹ᐟ²."
  },
  {
    question: "Differentiate f(x) = 3x⁻².",
    options: ["-6x⁻³", "6x⁻³", "-3x⁻¹", "3x⁻³"],
    answer: 0,
    explanation: "The power rule gives 3(-2)x⁻³ = -6x⁻³."
  },
  {
    question: "If f(x) = 2x² + 5x, find f'(2).",
    options: ["13", "9", "12", "15"],
    answer: 0,
    explanation: "f'(x) = 4x + 5. At x = 2, f'(2) = 8 + 5 = 13."
  },
  {
    question: "Evaluate lim(x→2) (x² + 3x).",
    options: ["8", "10", "12", "14"],
    answer: 1,
    explanation: "Substitute x = 2: 2² + 3(2) = 4 + 6 = 10."
  },
  {
    question: "Evaluate lim(x→3) (2x + 1).",
    options: ["5", "6", "7", "8"],
    answer: 2,
    explanation: "Direct substitution gives 2(3) + 1 = 7."
  },
  {
    question: "Evaluate lim(x→1) (x² - 1)/(x - 1).",
    options: ["0", "1", "2", "Undefined"],
    answer: 2,
    explanation: "Factor x² - 1 = (x - 1)(x + 1). Cancel the common factor and substitute x = 1 to obtain 2."
  },
  {
    question: "Evaluate lim(x→0) (sin x)/x, where x is measured in radians.",
    options: ["0", "1", "∞", "Undefined"],
    answer: 1,
    explanation: "This is a fundamental trigonometric limit, equal to 1."
  },
  {
    question: "What is lim(x→∞) 1/x?",
    options: ["1", "0", "∞", "−1"],
    answer: 1,
    explanation: "As x increases without bound, its reciprocal approaches zero."
  },
  {
    question: "Evaluate lim(x→2) (x² - 4)/(x - 2).",
    options: ["2", "4", "0", "Undefined"],
    answer: 1,
    explanation: "Factor the numerator as (x - 2)(x + 2), cancel and substitute x = 2 to obtain 4."
  },
  {
    question: "A function is continuous at x = a if:",
    options: ["Its limit exists and equals its value at a", "Its derivative is always zero", "It has no domain", "Its value is always positive"],
    answer: 0,
    explanation: "Continuity at a requires the function value and the limit as x approaches a to exist and be equal."
  },
  {
    question: "Which of the following is a discontinuity?",
    options: ["A break in the graph", "A straight line", "A constant function", "A smooth curve"],
    answer: 0,
    explanation: "A discontinuity occurs when a function has a break, jump, hole or other failure of continuity."
  },
  {
    question: "Evaluate lim(x→0) (1 - cos x)/x², where x is in radians.",
    options: ["0", "1/2", "1", "2"],
    answer: 1,
    explanation: "The standard trigonometric limit is ½."
  },
  {
    question: "What does the derivative of a function represent geometrically?",
    options: ["Area under the curve", "Slope of the tangent", "Length of the curve", "Volume under the curve"],
    answer: 1,
    explanation: "The derivative at a point gives the slope of the tangent to the graph at that point."
  },
  {
    question: "Differentiate y = sin x.",
    options: ["cos x", "-cos x", "sin x", "-sin x"],
    answer: 0,
    explanation: "The derivative of sin x is cos x."
  },
  {
    question: "Differentiate y = cos x.",
    options: ["sin x", "-sin x", "cos x", "-cos x"],
    answer: 1,
    explanation: "The derivative of cos x is -sin x."
  },
  {
    question: "Differentiate y = tan x.",
    options: ["sec² x", "cosec² x", "sec x", "−sec² x"],
    answer: 0,
    explanation: "The derivative of tan x is sec² x."
  },
  {
    question: "Differentiate y = eˣ.",
    options: ["xeˣ", "eˣ", "eˣ⁻¹", "1/eˣ"],
    answer: 1,
    explanation: "The exponential function eˣ is its own derivative."
  },
  {
    question: "Differentiate y = ln x.",
    options: ["ln x", "x", "1/x", "eˣ"],
    answer: 2,
    explanation: "The derivative of the natural logarithm ln x is 1/x for x > 0."
  },
  {
    question: "Differentiate y = 2ˣ.",
    options: ["2ˣ", "2ˣ ln 2", "x2ˣ", "2x"],
    answer: 1,
    explanation: "The derivative of aˣ is aˣ ln a. Therefore, the derivative of 2ˣ is 2ˣ ln 2."
  },
  {
    question: "Differentiate y = sin 3x.",
    options: ["cos 3x", "3 cos 3x", "−3 sin 3x", "3 sin 3x"],
    answer: 1,
    explanation: "Using the chain rule, differentiate the outer sine function and multiply by the derivative of 3x."
  },
  {
    question: "Differentiate y = (2x + 1)⁴.",
    options: ["4(2x + 1)³", "8(2x + 1)³", "2(2x + 1)³", "8(2x + 1)⁴"],
    answer: 1,
    explanation: "The chain rule gives 4(2x + 1)³ × 2 = 8(2x + 1)³."
  },
  {
    question: "If y = x² sin x, which rule is most suitable for differentiation?",
    options: ["Product rule", "Quotient rule", "Integration by parts", "Remainder theorem"],
    answer: 0,
    explanation: "The expression is the product of x² and sin x, so the product rule applies."
  },
  {
    question: "Differentiate y = x sin x.",
    options: ["sin x + x cos x", "cos x + x sin x", "x cos x", "sin x - x cos x"],
    answer: 0,
    explanation: "Using the product rule: (x)'sin x + x(sin x)' = sin x + x cos x."
  },
  {
    question: "Differentiate y = x² cos x.",
    options: ["2x cos x - x² sin x", "2x sin x + x² cos x", "x² sin x", "2x cos x + x² sin x"],
    answer: 0,
    explanation: "Apply the product rule and use the fact that the derivative of cos x is -sin x."
  },
  {
    question: "Differentiate y = (x² + 1)/x.",
    options: ["1 + 1/x²", "1 - 1/x²", "2x", "1 - x²"],
    answer: 1,
    explanation: "Simplify first: y = x + 1/x. Its derivative is 1 - 1/x²."
  },
  {
    question: "The quotient rule is used when a function is expressed as:",
    options: ["A sum of two functions", "A product of two functions", "A ratio of two functions", "A constant"],
    answer: 2,
    explanation: "The quotient rule differentiates a function expressed as one differentiable function divided by another."
  },
  {
    question: "Differentiate y = x³ + 4x² - 7x + 2.",
    options: ["3x² + 8x - 7", "3x² + 4x - 7", "x² + 8x - 7", "3x³ + 8x² - 7"],
    answer: 0,
    explanation: "Differentiate each term: 3x² + 8x - 7."
  },
  {
    question: "Find the second derivative of y = x⁴.",
    options: ["4x³", "12x²", "24x", "x³"],
    answer: 1,
    explanation: "The first derivative is 4x³. Differentiating again gives 12x²."
  },
  {
    question: "If y = 3x², find d²y/dx².",
    options: ["3", "6", "6x", "9x"],
    answer: 1,
    explanation: "The first derivative is 6x and the second derivative is 6."
  },
  {
    question: "A stationary point occurs where:",
    options: ["dy/dx = 0", "y = 0", "x = 0", "dy/dx = 1"],
    answer: 0,
    explanation: "At a stationary point, the tangent to the curve is horizontal, so the first derivative is zero."
  },
  {
    question: "A local maximum is generally identified when the first derivative changes from:",
    options: ["Negative to positive", "Positive to negative", "Zero to positive only", "Positive to zero only"],
    answer: 1,
    explanation: "At a local maximum, the function changes from increasing to decreasing, so the derivative changes from positive to negative."
  },
  {
    question: "A local minimum is generally identified when the first derivative changes from:",
    options: ["Negative to positive", "Positive to negative", "Positive to zero", "Zero to negative"],
    answer: 0,
    explanation: "At a local minimum, the function changes from decreasing to increasing."
  },
  {
    question: "If f''(a) > 0 at a stationary point, the point is generally a:",
    options: ["Local maximum", "Local minimum", "Point of inflection", "Discontinuity"],
    answer: 1,
    explanation: "A positive second derivative indicates concave-up behaviour and hence a local minimum, provided the second-derivative test applies."
  },
  {
    question: "If f''(a) < 0 at a stationary point, the point is generally a:",
    options: ["Local minimum", "Local maximum", "Vertical asymptote", "Point of discontinuity"],
    answer: 1,
    explanation: "A negative second derivative indicates concave-down behaviour and hence a local maximum."
  },
  {
    question: "Find the stationary point of y = x² - 4x + 3.",
    options: ["(2, -1)", "(4, 3)", "(2, 1)", "(-2, -1)"],
    answer: 0,
    explanation: "Differentiate to get 2x - 4 = 0, so x = 2. Substitution gives y = 4 - 8 + 3 = -1."
  },
  {
    question: "The gradient of y = 3x² at x = 2 is:",
    options: ["6", "9", "12", "18"],
    answer: 2,
    explanation: "The derivative is 6x. At x = 2, the gradient is 12."
  },
  {
    question: "What is the equation of a straight line with gradient m through (x₁, y₁)?",
    options: ["y - y₁ = m(x - x₁)", "y + y₁ = m(x + x₁)", "y = mx²", "x - x₁ = m(y - y₁)"],
    answer: 0,
    explanation: "The point-slope form of a straight line is y - y₁ = m(x - x₁)."
  },
  {
    question: "What is the derivative of y = 7?",
    options: ["7", "1", "0", "x"],
    answer: 2,
    explanation: "The derivative of any constant is zero."
  },
  {
    question: "Differentiate y = 6x⁻³.",
    options: ["-18x⁻⁴", "18x⁻⁴", "-6x⁻²", "6x⁻⁴"],
    answer: 0,
    explanation: "Using the power rule gives 6(-3)x⁻⁴ = -18x⁻⁴."
  },
  {
    question: "Differentiate y = ln(3x).",
    options: ["3/x", "1/x", "ln 3", "3 ln x"],
    answer: 1,
    explanation: "Using the chain rule, d[ln(3x)]/dx = 3/(3x) = 1/x."
  },
  {
    question: "Differentiate y = e²ˣ.",
    options: ["e²ˣ", "2e²ˣ", "2xe²ˣ", "eˣ"],
    answer: 1,
    explanation: "The chain rule gives e²ˣ multiplied by the derivative of 2x, which is 2."
  },
  {
    question: "What is the derivative of y = sec x?",
    options: ["sec x tan x", "sec² x", "−sec x tan x", "cosec x cot x"],
    answer: 0,
    explanation: "The derivative of sec x is sec x tan x."
  },
  {
    question: "What is the derivative of y = cosec x?",
    options: ["cosec x cot x", "−cosec x cot x", "sec x tan x", "−sec² x"],
    answer: 1,
    explanation: "The derivative of cosec x is -cosec x cot x."
  },
  {
    question: "What is the derivative of y = cot x?",
    options: ["cosec² x", "−cosec² x", "sec² x", "−sec x tan x"],
    answer: 1,
    explanation: "The derivative of cot x is -cosec² x."
  },
  {
    question: "What is integration commonly described as?",
    options: ["The inverse process of differentiation", "The inverse of multiplication", "The process of factorisation", "The process of expansion"],
    answer: 0,
    explanation: "Indefinite integration reverses differentiation by finding an antiderivative."
  },
  {
    question: "Evaluate ∫x² dx.",
    options: ["2x + C", "x³/3 + C", "x²/2 + C", "3x² + C"],
    answer: 1,
    explanation: "Increase the power by one and divide by the new power: x³/3 + C."
  },
  {
    question: "Evaluate ∫5x⁴ dx.",
    options: ["20x³ + C", "x⁵ + C", "5x⁵ + C", "x⁴ + C"],
    answer: 1,
    explanation: "Integrating 5x⁴ gives 5x⁵/5 + C = x⁵ + C."
  },
  {
    question: "Evaluate ∫6x dx.",
    options: ["6x² + C", "3x² + C", "6 + C", "x² + C"],
    answer: 1,
    explanation: "The integral of 6x is 6(x²/2) = 3x² + C."
  },
  {
    question: "What is the integral of a constant k with respect to x?",
    options: ["kx + C", "k + C", "x + C", "0"],
    answer: 0,
    explanation: "The antiderivative of k is kx + C."
  },
  {
    question: "Evaluate ∫1 dx.",
    options: ["1 + C", "x + C", "0", "x² + C"],
    answer: 1,
    explanation: "The derivative of x is 1, so the integral of 1 is x + C."
  },
  {
    question: "Evaluate ∫(3x² + 2x) dx.",
    options: ["x³ + x² + C", "6x + 2 + C", "3x³ + 2x² + C", "x³ + 2x + C"],
    answer: 0,
    explanation: "Integrate term by term: ∫3x² dx = x³ and ∫2x dx = x²."
  },
  {
    question: "Evaluate ∫x⁻¹ dx.",
    options: ["x⁻²/−2 + C", "ln|x| + C", "x + C", "ln x² + C"],
    answer: 1,
    explanation: "The special integral of 1/x is ln|x| + C."
  },
  {
    question: "Evaluate ∫eˣ dx.",
    options: ["xeˣ + C", "eˣ + C", "eˣ⁺¹ + C", "ln x + C"],
    answer: 1,
    explanation: "The antiderivative of eˣ is eˣ + C."
  },
  {
    question: "Evaluate ∫cos x dx.",
    options: ["−sin x + C", "sin x + C", "−cos x + C", "tan x + C"],
    answer: 1,
    explanation: "The derivative of sin x is cos x."
  },
  {
    question: "Evaluate ∫sin x dx.",
    options: ["cos x + C", "−cos x + C", "−sin x + C", "tan x + C"],
    answer: 1,
    explanation: "The derivative of -cos x is sin x."
  },
  {
    question: "Evaluate ∫sec² x dx.",
    options: ["tan x + C", "sec x + C", "cot x + C", "sin x + C"],
    answer: 0,
    explanation: "Since the derivative of tan x is sec² x, the integral is tan x + C."
  },
  {
    question: "Evaluate ∫1/(1 + x²) dx.",
    options: ["ln(1 + x²) + C", "tan⁻¹x + C", "sin⁻¹x + C", "eˣ + C"],
    answer: 1,
    explanation: "The standard integral is arctan x + C."
  },
  {
    question: "Why is the constant of integration included in an indefinite integral?",
    options: ["Because the derivative of a constant is zero", "Because every function is constant", "Because integration always gives zero", "Because x must be positive"],
    answer: 0,
    explanation: "Differentiating any constant gives zero, so antiderivatives differ by an arbitrary constant."
  },
  {
    question: "Evaluate ∫4x³ dx.",
    options: ["x⁴ + C", "4x⁴ + C", "12x² + C", "x³ + C"],
    answer: 0,
    explanation: "Increase the power to four and divide by four: 4x⁴/4 = x⁴."
  },
  {
    question: "Evaluate ∫(2x + 3) dx.",
    options: ["x² + 3x + C", "2x² + 3 + C", "x² + 3 + C", "2x + 3x² + C"],
    answer: 0,
    explanation: "Integrate the terms separately to get x² + 3x + C."
  },
  {
    question: "Evaluate ∫(x³ - 2x) dx.",
    options: ["x⁴/4 - x² + C", "3x² - 2 + C", "x⁴ - 2x² + C", "x³/3 - x + C"],
    answer: 0,
    explanation: "Integrating x³ gives x⁴/4, while integrating -2x gives -x²."
  },
  {
    question: "Evaluate ∫2e²ˣ dx.",
    options: ["e²ˣ + C", "2e²ˣ + C", "eˣ + C", "2xe²ˣ + C"],
    answer: 0,
    explanation: "Since the derivative of e²ˣ is 2e²ˣ, its integral is e²ˣ + C."
  },
  {
    question: "A definite integral has:",
    options: ["No limits", "An upper and a lower limit", "Only a constant", "Only a variable"],
    answer: 1,
    explanation: "A definite integral is evaluated between specified lower and upper limits."
  },
  {
    question: "Evaluate ∫₀² x dx.",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "The antiderivative is x²/2. Evaluating from 0 to 2 gives 2 - 0 = 2."
  },
  {
    question: "Evaluate ∫₀¹ 2x dx.",
    options: ["0", "1", "2", "4"],
    answer: 1,
    explanation: "The antiderivative is x². Evaluating from 0 to 1 gives 1."
  },
  {
    question: "Evaluate ∫₁³ 2 dx.",
    options: ["2", "3", "4", "6"],
    answer: 2,
    explanation: "The integral of 2 is 2x. Evaluating gives 6 - 2 = 4."
  },
  {
    question: "What does a definite integral commonly represent geometrically when the function is non-negative?",
    options: ["Area under the curve", "Gradient of the curve", "Maximum height", "Length of the x-axis"],
    answer: 0,
    explanation: "For a non-negative function, the definite integral gives the area between the curve and the x-axis over the interval."
  },
  {
    question: "Evaluate ∫₀² 3x² dx.",
    options: ["4", "6", "8", "12"],
    answer: 2,
    explanation: "The antiderivative is x³. Evaluating from 0 to 2 gives 8."
  },
  {
    question: "Evaluate ∫₀π sin x dx.",
    options: ["0", "1", "2", "π"],
    answer: 2,
    explanation: "The antiderivative is -cos x. Evaluating from 0 to π gives 1 - (-1) = 2."
  },
  {
    question: "What is the area under y = 1 between x = 0 and x = 5?",
    options: ["1", "2", "5", "10"],
    answer: 2,
    explanation: "The area is the width multiplied by the height: 5 × 1 = 5 square units."
  },
  {
    question: "Evaluate ∫₂² (x² + 1) dx.",
    options: ["0", "1", "2", "4"],
    answer: 0,
    explanation: "A definite integral with identical upper and lower limits is zero."
  },
  {
    question: "Which theorem connects differentiation and integration?",
    options: ["Pythagorean theorem", "Fundamental Theorem of Calculus", "Binomial theorem", "Remainder theorem"],
    answer: 1,
    explanation: "The Fundamental Theorem of Calculus connects definite integration with antiderivatives and differentiation."
  },
  {
    question: "Evaluate ∫₀² (2x + 1) dx.",
    options: ["4", "5", "6", "7"],
    answer: 2,
    explanation: "The antiderivative is x² + x. Evaluating from 0 to 2 gives (4 + 2) - 0 = 6."
  },
  {
    question: "Which method is commonly used to integrate a product such as x eˣ?",
    options: ["Integration by parts", "Long division", "Factor theorem", "Differentiation from first principles"],
    answer: 0,
    explanation: "Integration by parts is based on the product rule for differentiation."
  },
  {
    question: "The formula for integration by parts is:",
    options: ["∫u dv = uv - ∫v du", "∫u dv = u + v", "∫u dv = uv + C only", "∫u dv = du/dv"],
    answer: 0,
    explanation: "Integration by parts is given by ∫u dv = uv - ∫v du."
  },
  {
    question: "Evaluate ∫2x(x² + 1)³ dx.",
    options: ["(x² + 1)⁴/4 + C", "(x² + 1)³ + C", "2(x² + 1)⁴ + C", "(x² + 1)⁴ + C"],
    answer: 0,
    explanation: "Let u = x² + 1, so du = 2x dx. The integral becomes ∫u³ du = u⁴/4 + C."
  },
  {
    question: "What is the integral of 1/x²?",
    options: ["ln|x| + C", "−1/x + C", "1/x + C", "x²/2 + C"],
    answer: 1,
    explanation: "Rewrite as x⁻². Integrating gives x⁻¹/(-1) = -1/x + C."
  },
  {
    question: "Which of the following is an example of an indefinite integral?",
    options: ["∫x² dx", "∫₀² x² dx", "f'(x)", "dy/dx"],
    answer: 0,
    explanation: "An indefinite integral has no specified upper and lower limits."
  },
  {
    question: "If s(t) = t² + 3t describes displacement, what is the velocity?",
    options: ["2t + 3", "t² + 3", "2t", "t + 3"],
    answer: 0,
    explanation: "Velocity is the derivative of displacement with respect to time. Differentiating gives 2t + 3."
  },
  {
    question: "If velocity is v(t) = 6t, what is acceleration?",
    options: ["6", "6t²", "3t", "12t"],
    answer: 0,
    explanation: "Acceleration is the derivative of velocity with respect to time. The derivative of 6t is 6."
  },
  {
    question: "If displacement is s(t) = 4t³, find velocity.",
    options: ["12t²", "4t²", "12t³", "t⁴"],
    answer: 0,
    explanation: "Velocity is ds/dt = 12t²."
  },
  {
    question: "The rate of change of velocity with respect to time is called:",
    options: ["Displacement", "Speed", "Acceleration", "Distance"],
    answer: 2,
    explanation: "Acceleration measures how quickly velocity changes with time."
  },
  {
    question: "If a particle has constant velocity, its acceleration is:",
    options: ["Zero", "Constant and positive", "Increasing", "Infinite"],
    answer: 0,
    explanation: "Constant velocity means there is no change in velocity, so acceleration is zero."
  },
  {
    question: "The derivative of distance with respect to time gives:",
    options: ["Speed", "Force", "Mass", "Energy"],
    answer: 0,
    explanation: "Speed is the rate of change of distance with respect to time."
  },
  {
    question: "If y = x³, what is the gradient at x = 1?",
    options: ["1", "2", "3", "4"],
    answer: 2,
    explanation: "The derivative is 3x². At x = 1, the gradient is 3."
  },
  {
    question: "What is the slope of the tangent to y = x² at x = 3?",
    options: ["3", "6", "9", "12"],
    answer: 1,
    explanation: "Differentiate to obtain 2x. Substituting x = 3 gives 6."
  },
  {
    question: "What is the slope of the tangent to y = 5x² at x = 2?",
    options: ["10", "15", "20", "25"],
    answer: 2,
    explanation: "The derivative is 10x. At x = 2, the slope is 20."
  },
  {
    question: "Find the gradient of y = 4x³ - x at x = 1.",
    options: ["8", "10", "11", "12"],
    answer: 2,
    explanation: "The derivative is 12x² - 1. At x = 1, the gradient is 11."
  },
  {
    question: "A function is increasing on an interval when its derivative is:",
    options: ["Negative throughout", "Positive throughout", "Always zero", "Undefined throughout"],
    answer: 1,
    explanation: "A positive derivative indicates that the function is increasing on the interval."
  },
  {
    question: "A function is decreasing on an interval when its derivative is:",
    options: ["Positive", "Negative", "Always one", "Always infinite"],
    answer: 1,
    explanation: "A negative derivative indicates that the function is decreasing."
  },
  {
    question: "What is the derivative of y = 4sin x + 3cos x?",
    options: ["4cos x - 3sin x", "4cos x + 3sin x", "−4sin x + 3cos x", "4sin x - 3cos x"],
    answer: 0,
    explanation: "Differentiate each term: 4cos x - 3sin x."
  },
  {
    question: "Differentiate y = x⁴ - 4x³ + 2x.",
    options: ["4x³ - 12x² + 2", "4x³ - 4x² + 2", "x³ - 12x² + 2", "4x⁴ - 12x³ + 2"],
    answer: 0,
    explanation: "Apply the power rule to each term to obtain 4x³ - 12x² + 2."
  },
  {
    question: "Find the integral of 8x⁷.",
    options: ["x⁸ + C", "8x⁸ + C", "56x⁶ + C", "x⁷ + C"],
    answer: 0,
    explanation: "Integrating gives 8x⁸/8 = x⁸ + C."
  },
  {
    question: "Evaluate ∫(3x² - 4x + 1) dx.",
    options: ["x³ - 2x² + x + C", "6x - 4 + C", "x³ - 4x² + C", "3x³ - 2x² + x + C"],
    answer: 0,
    explanation: "Integrate each term separately: x³ - 2x² + x + C."
  },
  {
    question: "Evaluate ∫₀¹ 3x² dx.",
    options: ["1", "2", "3", "4"],
    answer: 0,
    explanation: "The antiderivative is x³. Evaluating from 0 to 1 gives 1."
  },
  {
    question: "Evaluate ∫₀² (x + 2) dx.",
    options: ["4", "5", "6", "8"],
    answer: 2,
    explanation: "The antiderivative is x²/2 + 2x. At 2 it equals 2 + 4 = 6."
  },
  {
    question: "Which of the following is the derivative of ln(x²), for x > 0?",
    options: ["1/x", "2/x", "2x", "x²"],
    answer: 1,
    explanation: "Using the chain rule, the derivative is 2x/x² = 2/x."
  },
  {
    question: "If f(x) = x² + 1, what is f'(x)?",
    options: ["2x", "x", "2", "x²"],
    answer: 0,
    explanation: "The derivative of x² is 2x and the derivative of 1 is zero."
  },
  {
    question: "What is the derivative of y = (x + 2)(x - 3)?",
    options: ["2x - 1", "2x + 1", "x² - 1", "2x - 6"],
    answer: 0,
    explanation: "Expand to obtain x² - x - 6. Differentiating gives 2x - 1."
  },
  {
    question: "Find the derivative of y = (3x - 2)².",
    options: ["2(3x - 2)", "6(3x - 2)", "3(3x - 2)", "6x - 2"],
    answer: 1,
    explanation: "By the chain rule, the derivative is 2(3x - 2) × 3 = 6(3x - 2)."
  },
  {
    question: "What is the derivative of y = 1/(x + 1)?",
    options: ["1/(x + 1)²", "−1/(x + 1)²", "−1/(x + 1)", "1/(x + 1)"],
    answer: 1,
    explanation: "Rewrite as (x + 1)⁻¹ and apply the chain rule to obtain -(x + 1)⁻²."
  },
  {
    question: "If f(x) = x³ - 3x, at what values of x is f'(x) = 0?",
    options: ["x = 0 only", "x = 1 and x = -1", "x = 3 and x = -3", "x = 1 only"],
    answer: 1,
    explanation: "f'(x) = 3x² - 3. Setting it equal to zero gives x² = 1, so x = ±1."
  },
  {
    question: "What is the derivative of y = 5ln x?",
    options: ["5x", "5/x", "ln 5", "5ln x"],
    answer: 1,
    explanation: "The derivative of ln x is 1/x, so the derivative is 5/x."
  },
  {
    question: "What is the integral of 5/x?",
    options: ["5ln|x| + C", "5x + C", "ln|5x| + C", "−5/x² + C"],
    answer: 0,
    explanation: "The integral of 1/x is ln|x|, so the result is 5ln|x| + C."
  },
  {
    question: "What is the derivative of y = x⁻⁴?",
    options: ["−4x⁻⁵", "4x⁻⁵", "−x⁻³", "4x⁻³"],
    answer: 0,
    explanation: "Apply the power rule: -4x⁻⁵."
  },
  {
    question: "Evaluate ∫₀¹ (4x³ + 2x) dx.",
    options: ["1", "2", "3", "4"],
    answer: 1,
    explanation: "The antiderivative is x⁴ + x². Evaluating from 0 to 1 gives 2."
  },
  {
    question: "If y = 2x³ - 5x² + 4, find y' at x = 2.",
    options: ["4", "6", "8", "10"],
    answer: 0,
    explanation: "y' = 6x² - 10x. At x = 2, this is 24 - 20 = 4."
  },
  {
    question: "What is the derivative of y = x²eˣ?",
    options: ["eˣ(x² + 2x)", "2xeˣ", "x²eˣ", "eˣ(x² - 2x)"],
    answer: 0,
    explanation: "Using the product rule gives 2xeˣ + x²eˣ = eˣ(x² + 2x)."
  },
  {
    question: "Evaluate lim(x→0) (eˣ - 1)/x.",
    options: ["0", "1", "e", "∞"],
    answer: 1,
    explanation: "This is a standard exponential limit equal to 1."
  },
  {
    question: "If f(x) = 2x² - 8x + 5, what is the minimum value of f(x)?",
    options: ["-3", "-5", "3", "5"],
    answer: 0,
    explanation: "The stationary point occurs at 4x - 8 = 0, so x = 2. Then f(2) = 8 - 16 + 5 = -3."
  },
  {
    question: "The process of finding the rate of change of a function is called:",
    options: ["Integration", "Differentiation", "Factorisation", "Expansion"],
    answer: 1,
    explanation: "Differentiation measures the instantaneous rate of change of a function."
  },
  {
    question: "Which of the following is the correct power rule for differentiation?",
    options: ["d(xⁿ)/dx = nxⁿ⁻¹", "d(xⁿ)/dx = xⁿ⁺¹", "d(xⁿ)/dx = n + x", "d(xⁿ)/dx = xⁿ/n"],
    answer: 0,
    explanation: "The power rule states that the derivative of x raised to n is nx raised to n minus one."
  },
  {
    question: "Which of the following is the correct power rule for integration when n ≠ -1?",
    options: ["∫xⁿ dx = xⁿ⁺¹/(n + 1) + C", "∫xⁿ dx = nxⁿ⁻¹ + C", "∫xⁿ dx = xⁿ/n + C", "∫xⁿ dx = xⁿ⁺¹ + C"],
    answer: 0,
    explanation: "Increase the exponent by one and divide by the new exponent, provided n is not -1."
  },
  {
    question: "What is the derivative of y = 3x² + 2x + 1 at x = 0?",
    options: ["0", "1", "2", "3"],
    answer: 2,
    explanation: "The derivative is 6x + 2. At x = 0, the value is 2."
  },
  {
    question: "Find the second derivative of y = 2x³ - 5x².",
    options: ["12x - 10", "6x² - 10x", "12x² - 10", "6x - 5"],
    answer: 0,
    explanation: "The first derivative is 6x² - 10x. Differentiating again gives 12x - 10."
  },
  {
    question: "What is the integral of 7eˣ?",
    options: ["7eˣ + C", "7xeˣ + C", "e⁷ˣ + C", "7ln x + C"],
    answer: 0,
    explanation: "The integral of eˣ is eˣ, so the constant multiplier remains 7."
  },
  {
    question: "Evaluate ∫(2cos x - 3sin x) dx.",
    options: ["2sin x + 3cos x + C", "2sin x - 3cos x + C", "−2sin x + 3cos x + C", "2cos x + 3sin x + C"],
    answer: 0,
    explanation: "Integrating 2cos x gives 2sin x, and integrating -3sin x gives 3cos x."
  },
  {
    question: "If the position of a particle is s(t) = 2t² - 4t, find its acceleration.",
    options: ["2", "4", "4t - 4", "4t"],
    answer: 1,
    explanation: "Velocity is 4t - 4. Differentiating again gives constant acceleration of 4."
  },
  {
    question: "What is the integral of 12x⁵?",
    options: ["2x⁶ + C", "12x⁶ + C", "60x⁴ + C", "x⁶ + C"],
    answer: 0,
    explanation: "Increase the exponent to six and divide by six: 12x⁶/6 = 2x⁶ + C."
  },
  {
    question: "Evaluate ∫₀² (3x² + 2) dx.",
    options: ["8", "10", "12", "14"],
    answer: 2,
    explanation: "The antiderivative is x³ + 2x. At 2 it is 8 + 4 = 12."
  }
];

export default mth102Questions;