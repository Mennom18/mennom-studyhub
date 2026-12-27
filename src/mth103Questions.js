const courseQuestions = [
  {
    question: "A vector is a quantity that has:",
    options: ["Magnitude only", "Direction only", "Magnitude and direction", "Neither magnitude nor direction"],
    answer: 2,
    explanation: "A vector is a physical or mathematical quantity with both magnitude and direction."
  },
  {
    question: "Which of the following is a scalar quantity?",
    options: ["Velocity", "Force", "Displacement", "Mass"],
    answer: 3,
    explanation: "Mass has magnitude only and no direction, so it is a scalar."
  },
  {
    question: "Which of the following is a vector quantity?",
    options: ["Temperature", "Time", "Acceleration", "Energy"],
    answer: 2,
    explanation: "Acceleration has both magnitude and direction."
  },
  {
    question: "The magnitude of the vector 3i + 4j is:",
    options: ["3", "4", "5", "7"],
    answer: 2,
    explanation: "Magnitude = √(3² + 4²) = √25 = 5."
  },
  {
    question: "The magnitude of the vector 5i + 12j is:",
    options: ["10", "12", "13", "17"],
    answer: 2,
    explanation: "Magnitude = √(5² + 12²) = √169 = 13."
  },
  {
    question: "The magnitude of the vector 6i + 8j is:",
    options: ["8", "10", "12", "14"],
    answer: 1,
    explanation: "Magnitude = √(36 + 64) = √100 = 10."
  },
  {
    question: "A unit vector has a magnitude of:",
    options: ["0", "1", "2", "10"],
    answer: 1,
    explanation: "A unit vector is defined as a vector whose magnitude is exactly one."
  },
  {
    question: "The unit vector in the direction of 3i + 4j is:",
    options: ["3i + 4j", "(3/5)i + (4/5)j", "(4/5)i + (3/5)j", "5i + 5j"],
    answer: 1,
    explanation: "Divide the vector by its magnitude, 5, to obtain (3/5)i + (4/5)j."
  },
  {
    question: "The zero vector is a vector whose magnitude is:",
    options: ["Zero", "One", "Two", "Infinite"],
    answer: 0,
    explanation: "The zero vector has all components equal to zero and therefore has zero magnitude."
  },
  {
    question: "Two vectors are equal if they have the same:",
    options: ["Magnitude only", "Direction only", "Magnitude and direction", "Starting point only"],
    answer: 2,
    explanation: "Equal vectors have the same magnitude and direction, regardless of their initial positions."
  },
  {
    question: "The negative of a vector has:",
    options: ["The same direction", "Opposite direction but equal magnitude", "Double magnitude", "Zero magnitude"],
    answer: 1,
    explanation: "A negative vector has the same magnitude as the original vector but points in the opposite direction."
  },
  {
    question: "If a = 2i + 3j and b = 4i + j, find a + b.",
    options: ["6i + 4j", "2i + 2j", "6i + 3j", "8i + 4j"],
    answer: 0,
    explanation: "Add corresponding components: (2 + 4)i + (3 + 1)j = 6i + 4j."
  },
  {
    question: "If a = 5i + 7j and b = 2i + 3j, find a - b.",
    options: ["7i + 10j", "3i + 4j", "3i + 10j", "7i + 4j"],
    answer: 1,
    explanation: "Subtract corresponding components: (5 - 2)i + (7 - 3)j = 3i + 4j."
  },
  {
    question: "If a = 3i + 2j, find 2a.",
    options: ["3i + 4j", "5i + 4j", "6i + 4j", "6i + 2j"],
    answer: 2,
    explanation: "Multiply each component by 2: 2a = 6i + 4j."
  },
  {
    question: "If a = i - 2j, find -3a.",
    options: ["-3i + 6j", "3i - 6j", "-3i - 6j", "3i + 6j"],
    answer: 0,
    explanation: "Multiply each component by -3: -3a = -3i + 6j."
  },
  {
    question: "If a = 2i + 3j and b = i - j, find 2a + b.",
    options: ["5i + 5j", "5i + 6j", "4i + 5j", "3i + 5j"],
    answer: 0,
    explanation: "2a = 4i + 6j. Adding b gives 5i + 5j."
  },
  {
    question: "The position vector of a point P(3, 5) is:",
    options: ["3i + 5j", "5i + 3j", "3i - 5j", "5i - 3j"],
    answer: 0,
    explanation: "The position vector of P(x, y) from the origin is xi + yj."
  },
  {
    question: "The position vector of the point A(-2, 4) is:",
    options: ["2i + 4j", "-2i + 4j", "-2i - 4j", "4i - 2j"],
    answer: 1,
    explanation: "The coordinates (-2, 4) give the position vector -2i + 4j."
  },
  {
    question: "Find the vector from A(1, 2) to B(4, 6).",
    options: ["3i + 4j", "5i + 8j", "4i + 3j", "-3i - 4j"],
    answer: 0,
    explanation: "AB = B - A = (4 - 1)i + (6 - 2)j = 3i + 4j."
  },
  {
    question: "Find the distance between A(1, 2) and B(4, 6).",
    options: ["3", "4", "5", "7"],
    answer: 2,
    explanation: "Distance = √[(4 - 1)² + (6 - 2)²] = √25 = 5."
  },
  {
    question: "The midpoint of the line joining (2, 4) and (6, 8) is:",
    options: ["(3, 5)", "(4, 6)", "(5, 7)", "(8, 12)"],
    answer: 1,
    explanation: "Midpoint = ((2 + 6)/2, (4 + 8)/2) = (4, 6)."
  },
  {
    question: "If a vector has components 7i and 24j, its magnitude is:",
    options: ["24", "25", "31", "17"],
    answer: 1,
    explanation: "Magnitude = √(7² + 24²) = √625 = 25."
  },
  {
    question: "The dot product of two vectors is also called the:",
    options: ["Vector product", "Scalar product", "Cross product", "Triple product"],
    answer: 1,
    explanation: "The dot product is known as the scalar product because its result is a scalar."
  },
  {
    question: "The dot product of a and b is given by:",
    options: ["|a||b| sin θ", "|a||b| cos θ", "|a| + |b|", "|a| - |b|"],
    answer: 1,
    explanation: "The scalar product is a · b = |a||b| cos θ."
  },
  {
    question: "Find the dot product of a = 2i + 3j and b = 4i + 5j.",
    options: ["15", "20", "23", "25"],
    answer: 2,
    explanation: "a · b = (2 × 4) + (3 × 5) = 8 + 15 = 23."
  },
  {
    question: "Find the dot product of 3i + 2j and i - 4j.",
    options: ["-5", "-3", "5", "11"],
    answer: 0,
    explanation: "The dot product is (3 × 1) + (2 × -4) = 3 - 8 = -5."
  },
  {
    question: "If two non-zero vectors are perpendicular, their dot product is:",
    options: ["-1", "0", "1", "Infinite"],
    answer: 1,
    explanation: "For perpendicular vectors, θ = 90° and cos 90° = 0."
  },
  {
    question: "If two vectors point in the same direction, the angle between them is:",
    options: ["0°", "45°", "90°", "180°"],
    answer: 0,
    explanation: "Vectors pointing in exactly the same direction have an angle of 0° between them."
  },
  {
    question: "If two vectors point in opposite directions, the angle between them is:",
    options: ["0°", "45°", "90°", "180°"],
    answer: 3,
    explanation: "Oppositely directed vectors form an angle of 180°."
  },
  {
    question: "If a · b = 0 for two non-zero vectors, the vectors are:",
    options: ["Parallel", "Perpendicular", "Equal", "Opposite"],
    answer: 1,
    explanation: "A zero dot product indicates that the angle between two non-zero vectors is 90°."
  },
  {
    question: "The dot product of i with i is:",
    options: ["0", "1", "-1", "2"],
    answer: 1,
    explanation: "The unit vector i has magnitude 1, so i · i = 1."
  },
  {
    question: "The dot product of i with j is:",
    options: ["0", "1", "-1", "2"],
    answer: 0,
    explanation: "The Cartesian unit vectors i and j are perpendicular, so i · j = 0."
  },
  {
    question: "The cross product of two vectors is also known as the:",
    options: ["Scalar product", "Vector product", "Arithmetic product", "Ordinary product"],
    answer: 1,
    explanation: "The cross product is called the vector product because its result is a vector."
  },
  {
    question: "The magnitude of the cross product a × b is:",
    options: ["|a||b| cos θ", "|a||b| sin θ", "|a| + |b|", "|a| - |b|"],
    answer: 1,
    explanation: "The magnitude of the cross product is |a||b| sin θ."
  },
  {
    question: "The cross product of two parallel vectors is:",
    options: ["Zero vector", "Unit vector", "Infinite vector", "A scalar"],
    answer: 0,
    explanation: "Parallel vectors have θ = 0°, and sin 0° = 0."
  },
  {
    question: "The magnitude of i × j is:",
    options: ["0", "1", "2", "-1"],
    answer: 1,
    explanation: "The unit vectors i and j are perpendicular and each has magnitude 1, so |i × j| = 1."
  },
  {
    question: "The direction of i × j is:",
    options: ["i", "j", "k", "-k"],
    answer: 2,
    explanation: "Using the right-hand rule, i × j = k."
  },
  {
    question: "The value of j × k is:",
    options: ["i", "-i", "j", "-j"],
    answer: 0,
    explanation: "The cyclic cross-product relationship gives j × k = i."
  },
  {
    question: "The value of k × i is:",
    options: ["i", "j", "k", "-j"],
    answer: 1,
    explanation: "The cyclic cross-product relationship gives k × i = j."
  },
  {
    question: "The value of j × i is:",
    options: ["k", "-k", "i", "-i"],
    answer: 1,
    explanation: "The cross product is anti-commutative, so j × i = -(i × j) = -k."
  },
  {
    question: "The cross product of a vector with itself is:",
    options: ["The same vector", "A unit vector", "Zero vector", "Twice the vector"],
    answer: 2,
    explanation: "The angle between a vector and itself is zero, so its cross product has zero magnitude."
  },
  {
    question: "The area of the parallelogram formed by vectors a and b is:",
    options: ["a · b", "|a × b|", "|a + b|", "|a - b|"],
    answer: 1,
    explanation: "The magnitude of the cross product gives the area of the parallelogram formed by two vectors."
  },
  {
    question: "The area of a triangle formed by vectors a and b is:",
    options: ["|a × b|", "2|a × b|", "1/2|a × b|", "a · b"],
    answer: 2,
    explanation: "A triangle occupies half the area of the parallelogram formed by the same two vectors."
  },
  {
    question: "A force of 10 N acts through a displacement of 5 m in the same direction. The work done is:",
    options: ["2 J", "15 J", "50 J", "100 J"],
    answer: 2,
    explanation: "Work = Fs cos θ = 10 × 5 × cos 0° = 50 J."
  },
  {
    question: "A force of 20 N acts at 60° to a displacement of 4 m. Find the work done.",
    options: ["20 J", "40 J", "60 J", "80 J"],
    answer: 1,
    explanation: "Work = Fs cos θ = 20 × 4 × cos 60° = 40 J."
  },
  {
    question: "Work done by a force perpendicular to displacement is:",
    options: ["Zero", "Maximum", "Negative", "Infinite"],
    answer: 0,
    explanation: "Work = Fs cos 90° = 0."
  },
  {
    question: "The SI unit of work is:",
    options: ["Newton", "Watt", "Joule", "Pascal"],
    answer: 2,
    explanation: "Work is measured in joules (J) in the SI system."
  },
  {
    question: "The SI unit of force is:",
    options: ["Joule", "Newton", "Watt", "Metre"],
    answer: 1,
    explanation: "The SI unit of force is the newton (N)."
  },
  {
    question: "Newton's first law of motion is also known as the law of:",
    options: ["Acceleration", "Inertia", "Gravitation", "Momentum"],
    answer: 1,
    explanation: "Newton's first law describes inertia: the tendency of a body to resist changes in its state of motion."
  },
  {
    question: "Newton's second law of motion is commonly expressed as:",
    options: ["F = ma", "F = mv", "F = m/a", "F = a/m"],
    answer: 0,
    explanation: "The resultant force on a body equals its mass multiplied by its acceleration."
  },
  {
    question: "A force of 20 N acts on a mass of 5 kg. Find the acceleration.",
    options: ["2 m/s²", "4 m/s²", "5 m/s²", "10 m/s²"],
    answer: 1,
    explanation: "Using F = ma, acceleration = 20/5 = 4 m/s²."
  },
  {
    question: "A body of mass 10 kg accelerates at 3 m/s². The resultant force is:",
    options: ["13 N", "20 N", "30 N", "40 N"],
    answer: 2,
    explanation: "Force = mass × acceleration = 10 × 3 = 30 N."
  },
  {
    question: "A force of 50 N produces an acceleration of 5 m/s². Find the mass.",
    options: ["5 kg", "10 kg", "15 kg", "25 kg"],
    answer: 1,
    explanation: "Mass = force/acceleration = 50/5 = 10 kg."
  },
  {
    question: "The tendency of a body to resist a change in its motion is called:",
    options: ["Friction", "Inertia", "Momentum", "Impulse"],
    answer: 1,
    explanation: "Inertia is the resistance of a body to any change in its state of rest or uniform motion."
  },
  {
    question: "The momentum of a body is the product of:",
    options: ["Mass and acceleration", "Mass and velocity", "Force and time", "Weight and distance"],
    answer: 1,
    explanation: "Linear momentum is defined as p = mv."
  },
  {
    question: "A body of mass 4 kg moves at 5 m/s. Its momentum is:",
    options: ["9 kg m/s", "15 kg m/s", "20 kg m/s", "25 kg m/s"],
    answer: 2,
    explanation: "Momentum = mv = 4 × 5 = 20 kg m/s."
  },
  {
    question: "The SI unit of momentum is:",
    options: ["kg m/s", "N/m", "J/s", "kg m/s²"],
    answer: 0,
    explanation: "Momentum is measured in kilogram metre per second (kg m/s)."
  },
  {
    question: "Impulse is equal to the change in:",
    options: ["Energy", "Momentum", "Displacement", "Mass"],
    answer: 1,
    explanation: "Impulse equals force multiplied by time and is equal to the change in momentum."
  },
  {
    question: "A force of 10 N acts for 3 seconds. The impulse is:",
    options: ["10 Ns", "20 Ns", "30 Ns", "40 Ns"],
    answer: 2,
    explanation: "Impulse = force × time = 10 × 3 = 30 Ns."
  },
  {
    question: "The law of conservation of linear momentum states that total momentum remains constant when:",
    options: ["External resultant force is zero", "Velocity is zero", "Mass is increasing", "Friction is maximum"],
    answer: 0,
    explanation: "In an isolated system with no resultant external force, total linear momentum is conserved."
  },
  {
    question: "The weight of a body is given by:",
    options: ["W = m/g", "W = mg", "W = g/m", "W = mv"],
    answer: 1,
    explanation: "Weight is the gravitational force acting on a body and is calculated as W = mg."
  },
  {
    question: "Find the weight of a 5 kg body if g = 10 m/s².",
    options: ["5 N", "10 N", "50 N", "100 N"],
    answer: 2,
    explanation: "Weight = mg = 5 × 10 = 50 N."
  },
  {
    question: "Mass is measured in:",
    options: ["Newton", "Kilogram", "Joule", "Watt"],
    answer: 1,
    explanation: "The SI unit of mass is the kilogram."
  },
  {
    question: "Weight is measured in:",
    options: ["Kilogram", "Metre", "Newton", "Second"],
    answer: 2,
    explanation: "Weight is a force, so its SI unit is the newton."
  },
  {
    question: "The acceleration due to gravity near the Earth's surface is approximately:",
    options: ["4.9 m/s²", "9.8 m/s²", "15 m/s²", "20 m/s²"],
    answer: 1,
    explanation: "The standard approximate value of gravitational acceleration near Earth's surface is 9.8 m/s²."
  },
  {
    question: "A body moving with constant velocity has:",
    options: ["Zero acceleration", "Increasing acceleration", "Constant positive acceleration", "Infinite acceleration"],
    answer: 0,
    explanation: "Constant velocity means velocity does not change with time, so acceleration is zero."
  },
  {
    question: "Acceleration is defined as the rate of change of:",
    options: ["Distance", "Displacement", "Velocity", "Mass"],
    answer: 2,
    explanation: "Acceleration is the change in velocity per unit time."
  },
  {
    question: "The SI unit of acceleration is:",
    options: ["m/s", "m/s²", "km/h", "N/kg²"],
    answer: 1,
    explanation: "Acceleration is measured in metres per second squared (m/s²)."
  },
  {
    question: "A car increases its velocity from 10 m/s to 30 m/s in 5 seconds. Its acceleration is:",
    options: ["2 m/s²", "4 m/s²", "5 m/s²", "8 m/s²"],
    answer: 1,
    explanation: "Acceleration = (30 - 10)/5 = 4 m/s²."
  },
  {
    question: "A body starts from rest and accelerates at 2 m/s² for 5 seconds. Its final velocity is:",
    options: ["5 m/s", "10 m/s", "15 m/s", "20 m/s"],
    answer: 1,
    explanation: "Using v = u + at, v = 0 + 2 × 5 = 10 m/s."
  },
  {
    question: "A body starts from rest and accelerates at 3 m/s² for 4 seconds. The distance travelled is:",
    options: ["12 m", "18 m", "24 m", "36 m"],
    answer: 2,
    explanation: "Using s = ut + 1/2 at², s = 0 + 1/2 × 3 × 16 = 24 m."
  },
  {
    question: "Which equation relates final velocity, initial velocity, acceleration and time?",
    options: ["v = u + at", "s = vt", "F = ma", "p = mv"],
    answer: 0,
    explanation: "The first equation of uniformly accelerated motion is v = u + at."
  },
  {
    question: "Which equation relates displacement, initial velocity, time and acceleration?",
    options: ["v = u + at", "s = ut + 1/2 at²", "v² = u² + 2as", "F = ma"],
    answer: 1,
    explanation: "The displacement equation is s = ut + 1/2 at²."
  },
  {
    question: "Which equation relates velocity, acceleration and displacement without time?",
    options: ["v = u + at", "s = ut + 1/2 at²", "v² = u² + 2as", "p = mv"],
    answer: 2,
    explanation: "The third equation of motion is v² = u² + 2as."
  },
  {
    question: "A body moving at 20 m/s comes to rest in 4 seconds. Its acceleration is:",
    options: ["-5 m/s²", "-4 m/s²", "4 m/s²", "5 m/s²"],
    answer: 0,
    explanation: "Acceleration = (0 - 20)/4 = -5 m/s². The negative sign indicates retardation."
  },
  {
    question: "A body moving at 10 m/s accelerates uniformly at 2 m/s² for 3 seconds. Its final velocity is:",
    options: ["12 m/s", "14 m/s", "16 m/s", "18 m/s"],
    answer: 2,
    explanation: "v = u + at = 10 + (2 × 3) = 16 m/s."
  },
  {
    question: "A body moves with an initial velocity of 5 m/s and acceleration of 2 m/s² for 4 seconds. Find its displacement.",
    options: ["20 m", "28 m", "36 m", "40 m"],
    answer: 2,
    explanation: "s = ut + 1/2 at² = 5 × 4 + 1/2 × 2 × 16 = 36 m."
  },
  {
    question: "A body starts from rest and reaches 20 m/s after travelling 50 m. Its acceleration is:",
    options: ["2 m/s²", "4 m/s²", "5 m/s²", "8 m/s²"],
    answer: 1,
    explanation: "Using v² = u² + 2as, 400 = 2a × 50, so a = 4 m/s²."
  },
  {
    question: "A freely falling body near Earth's surface experiences:",
    options: ["Uniform downward acceleration", "Uniform upward acceleration", "Zero acceleration", "Increasing mass"],
    answer: 0,
    explanation: "Ignoring air resistance, a freely falling body experiences approximately constant downward acceleration due to gravity."
  },
  {
    question: "At the highest point of vertical upward motion, the instantaneous velocity is:",
    options: ["Maximum", "Zero", "Equal to g", "Infinite"],
    answer: 1,
    explanation: "At the highest point, the body momentarily stops before changing direction, so its vertical velocity is zero."
  },
  {
    question: "At the highest point of vertical upward motion, the acceleration is:",
    options: ["Zero", "Upward at g", "Downward at g", "Infinite"],
    answer: 2,
    explanation: "Gravity continues acting downward even at the highest point."
  },
  {
    question: "The trajectory of an ideal projectile launched at an angle to the horizontal is:",
    options: ["Circular", "Straight", "Parabolic", "Elliptical"],
    answer: 2,
    explanation: "Under uniform gravity and neglecting air resistance, projectile motion follows a parabolic path."
  },
  {
    question: "The horizontal component of velocity in ideal projectile motion is:",
    options: ["Constant", "Zero throughout", "Increasing uniformly", "Decreasing uniformly"],
    answer: 0,
    explanation: "When air resistance is neglected, there is no horizontal acceleration, so horizontal velocity remains constant."
  },
  {
    question: "The vertical component of velocity in projectile motion changes because of:",
    options: ["Horizontal force", "Gravity", "Mass loss", "Centripetal force"],
    answer: 1,
    explanation: "Gravity provides a constant downward acceleration that changes the vertical component of velocity."
  },
  {
    question: "The horizontal range of a projectile is maximum at an angle of:",
    options: ["30°", "45°", "60°", "90°"],
    answer: 1,
    explanation: "For a fixed launch speed and equal launch and landing heights, the range is maximum at 45°."
  },
  {
    question: "The time of flight of a projectile launched and landing at the same height is:",
    options: ["u sin θ/g", "2u sin θ/g", "u cos θ/g", "2u cos θ/g"],
    answer: 1,
    explanation: "The vertical motion gives T = 2u sin θ/g when launch and landing heights are equal."
  },
  {
    question: "The horizontal range of a projectile on level ground is:",
    options: ["u² sin 2θ/g", "u² cos 2θ/g", "2u sin θ/g", "u cos θ/g"],
    answer: 0,
    explanation: "For level-ground projectile motion, R = u² sin 2θ/g."
  },
  {
    question: "The maximum height of a projectile is:",
    options: ["u² sin² θ/2g", "u² cos² θ/2g", "u² sin 2θ/g", "2u sin θ/g"],
    answer: 0,
    explanation: "The maximum height is H = u² sin² θ/(2g)."
  },
  {
    question: "A projectile is launched horizontally from a height. Its initial vertical velocity is:",
    options: ["Equal to its horizontal velocity", "Zero", "Equal to g", "Negative infinity"],
    answer: 1,
    explanation: "A horizontal launch has no initial vertical component of velocity."
  },
  {
    question: "Uniform circular motion occurs when a body moves in a circle with constant:",
    options: ["Velocity", "Speed", "Acceleration direction", "Displacement"],
    answer: 1,
    explanation: "In uniform circular motion, speed is constant although velocity changes direction continuously."
  },
  {
    question: "The direction of the velocity of a body in circular motion is:",
    options: ["Radially inward", "Radially outward", "Tangential to the circle", "Always vertical"],
    answer: 2,
    explanation: "The instantaneous velocity of a body in circular motion is tangent to its circular path."
  },
  {
    question: "Centripetal acceleration is directed:",
    options: ["Away from the centre", "Towards the centre", "Along the tangent", "Opposite to gravity always"],
    answer: 1,
    explanation: "Centripetal acceleration always points towards the centre of the circular path."
  },
  {
    question: "The formula for centripetal acceleration is:",
    options: ["v/r", "v²/r", "vr", "r/v²"],
    answer: 1,
    explanation: "Centripetal acceleration is a = v²/r."
  },
  {
    question: "A body moves in a circle of radius 2 m at a speed of 4 m/s. Its centripetal acceleration is:",
    options: ["2 m/s²", "4 m/s²", "8 m/s²", "16 m/s²"],
    answer: 2,
    explanation: "a = v²/r = 16/2 = 8 m/s²."
  },
  {
    question: "The SI unit of angular velocity is:",
    options: ["m/s", "rad/s", "m/s²", "N m"],
    answer: 1,
    explanation: "Angular velocity is measured in radians per second."
  },
  {
    question: "One complete revolution is equal to:",
    options: ["π radians", "2π radians", "3π radians", "4π radians"],
    answer: 1,
    explanation: "A full revolution corresponds to 360°, which is 2π radians."
  },
  {
    question: "The relationship between linear speed v and angular speed ω is:",
    options: ["v = ω/r", "v = rω", "v = r/ω", "v = r + ω"],
    answer: 1,
    explanation: "Linear speed is the product of radius and angular speed: v = rω."
  },
  {
    question: "A wheel rotates at 2 rad/s with a radius of 3 m. The linear speed at its rim is:",
    options: ["1.5 m/s", "5 m/s", "6 m/s", "9 m/s"],
    answer: 2,
    explanation: "v = rω = 3 × 2 = 6 m/s."
  },
  {
    question: "The period of circular motion is the time taken to complete:",
    options: ["Half a revolution", "One revolution", "Two revolutions", "One metre"],
    answer: 1,
    explanation: "The period is the time required to complete one full revolution."
  },
  {
    question: "Frequency is measured in:",
    options: ["Metres", "Seconds", "Hertz", "Newtons"],
    answer: 2,
    explanation: "Frequency is measured in hertz (Hz), equivalent to cycles per second."
  },
  {
    question: "The relationship between frequency f and period T is:",
    options: ["f = T", "f = 1/T", "f = T²", "f = 2T"],
    answer: 1,
    explanation: "Frequency is the reciprocal of period: f = 1/T."
  },
  {
    question: "A body completes 10 revolutions in 5 seconds. Its frequency is:",
    options: ["1 Hz", "2 Hz", "5 Hz", "10 Hz"],
    answer: 1,
    explanation: "Frequency = number of revolutions/time = 10/5 = 2 Hz."
  },
  {
    question: "The angular velocity of a body completing one revolution in 2 seconds is:",
    options: ["π/2 rad/s", "π rad/s", "2π rad/s", "4π rad/s"],
    answer: 1,
    explanation: "Angular velocity = 2π/T = 2π/2 = π rad/s."
  },
  {
    question: "The moment of a force about a point is the product of force and:",
    options: ["Mass", "Perpendicular distance from the point to the line of action", "Velocity", "Time"],
    answer: 1,
    explanation: "Moment = force × perpendicular distance from the pivot to the force's line of action."
  },
  {
    question: "The SI unit of moment of force is:",
    options: ["N", "N m", "J/s", "kg m/s"],
    answer: 1,
    explanation: "Moment is measured in newton metres (N m)."
  },
  {
    question: "A force of 10 N acts perpendicularly at a distance of 2 m from a pivot. The moment is:",
    options: ["5 N m", "10 N m", "20 N m", "40 N m"],
    answer: 2,
    explanation: "Moment = force × perpendicular distance = 10 × 2 = 20 N m."
  },
  {
    question: "The principle of moments states that for rotational equilibrium:",
    options: ["Clockwise moments equal anticlockwise moments", "All forces must be zero individually", "Mass equals weight", "Velocity must be maximum"],
    answer: 0,
    explanation: "For a body in rotational equilibrium, the sum of clockwise moments equals the sum of anticlockwise moments."
  },
  {
    question: "The centre of gravity of a body is the point through which its:",
    options: ["Friction acts", "Weight acts", "Velocity acts", "Acceleration disappears"],
    answer: 1,
    explanation: "The centre of gravity is the point through which the resultant gravitational force on a body acts."
  },
  {
    question: "A body is in translational equilibrium when:",
    options: ["Its resultant force is zero", "Its speed is maximum", "Its mass is zero", "Its weight is infinite"],
    answer: 0,
    explanation: "Translational equilibrium requires the vector sum of all external forces to be zero."
  },
  {
    question: "A body is in rotational equilibrium when its resultant:",
    options: ["Force is maximum", "Moment is zero", "Mass is zero", "Velocity is zero"],
    answer: 1,
    explanation: "Rotational equilibrium requires the net moment or torque about a point to be zero."
  },
  {
    question: "The frictional force acts:",
    options: ["In the direction of relative motion", "Opposite to relative motion or its tendency", "Always vertically upward", "Always towards the centre"],
    answer: 1,
    explanation: "Friction opposes relative motion or the tendency of surfaces to move relative to each other."
  },
  {
    question: "The coefficient of friction is:",
    options: ["Measured in newtons", "Measured in metres", "Dimensionless", "Measured in seconds"],
    answer: 2,
    explanation: "The coefficient of friction is a ratio of frictional force to normal reaction, so it has no unit."
  },
  {
    question: "The limiting friction is the maximum frictional force acting:",
    options: ["When surfaces are moving freely", "Just before motion begins", "Only in a vacuum", "When the normal reaction is zero"],
    answer: 1,
    explanation: "Limiting friction is the maximum static friction just before relative motion starts."
  },
  {
    question: "The coefficient of friction μ is related to limiting friction F and normal reaction R by:",
    options: ["μ = F + R", "μ = F/R", "μ = R/F", "μ = FR"],
    answer: 1,
    explanation: "The coefficient of friction is the ratio of limiting friction to normal reaction."
  },
  {
    question: "If the limiting friction is 20 N and the normal reaction is 50 N, the coefficient of friction is:",
    options: ["0.2", "0.4", "0.5", "2.5"],
    answer: 1,
    explanation: "μ = F/R = 20/50 = 0.4."
  },
  {
    question: "The normal reaction on a body resting on a horizontal surface, with no other vertical forces, is equal to its:",
    options: ["Mass", "Weight", "Acceleration", "Momentum"],
    answer: 1,
    explanation: "For vertical equilibrium on a horizontal surface, the normal reaction balances the weight."
  },
  {
    question: "The kinetic energy of a body is given by:",
    options: ["mv", "mv²", "1/2 mv²", "mgh"],
    answer: 2,
    explanation: "Kinetic energy is the energy of motion and is calculated as KE = 1/2 mv²."
  },
  {
    question: "A body of mass 2 kg moves at 3 m/s. Its kinetic energy is:",
    options: ["3 J", "6 J", "9 J", "18 J"],
    answer: 2,
    explanation: "KE = 1/2 × 2 × 3² = 9 J."
  },
  {
    question: "Gravitational potential energy near Earth's surface is:",
    options: ["1/2 mv²", "mgh", "F/t", "mv"],
    answer: 1,
    explanation: "Gravitational potential energy is calculated as mass × gravitational acceleration × height."
  },
  {
    question: "A 2 kg object is raised 5 m above the ground. If g = 10 m/s², its gain in potential energy is:",
    options: ["10 J", "50 J", "100 J", "200 J"],
    answer: 2,
    explanation: "PE = mgh = 2 × 10 × 5 = 100 J."
  },
  {
    question: "The SI unit of power is:",
    options: ["Joule", "Newton", "Watt", "Pascal"],
    answer: 2,
    explanation: "Power is the rate of doing work and its SI unit is the watt."
  },
  {
    question: "Power is defined as:",
    options: ["Work × time", "Work/time", "Force × distance", "Mass × velocity"],
    answer: 1,
    explanation: "Power is the rate at which work is done: P = W/t."
  },
  {
    question: "A machine does 600 J of work in 10 seconds. Its power is:",
    options: ["30 W", "50 W", "60 W", "100 W"],
    answer: 2,
    explanation: "Power = work/time = 600/10 = 60 W."
  },
  {
    question: "The principle of conservation of mechanical energy applies when:",
    options: ["Only conservative forces do work", "Friction always increases", "Mass disappears", "External energy is continuously supplied"],
    answer: 0,
    explanation: "When only conservative forces act, the total mechanical energy (kinetic plus potential) remains constant."
  },
  {
    question: "A simple pendulum consists of a small mass suspended by:",
    options: ["A rigid horizontal rod", "A light inextensible string", "A spring only", "A circular disc"],
    answer: 1,
    explanation: "An ideal simple pendulum consists of a point mass suspended by a light, inextensible string from a fixed support."
  },
  {
    question: "For small oscillations, the period of a simple pendulum depends on:",
    options: ["Mass of the bob", "Length and gravitational acceleration", "Colour of the bob", "Amplitude only"],
    answer: 1,
    explanation: "For small oscillations, T = 2π√(l/g), so the period depends on length and gravitational acceleration, not mass."
  },
  {
    question: "If the length of a simple pendulum is increased, its period:",
    options: ["Increases", "Decreases", "Becomes zero", "Remains unchanged"],
    answer: 0,
    explanation: "The period is proportional to the square root of the length, so increasing length increases the period."
  },
  {
    question: "Simple harmonic motion is motion in which acceleration is:",
    options: ["Constant and positive", "Proportional to displacement and directed towards equilibrium", "Always zero", "Proportional to velocity only"],
    answer: 1,
    explanation: "In simple harmonic motion, acceleration is proportional to displacement from equilibrium and acts in the opposite direction."
  },
  {
    question: "The restoring force in simple harmonic motion acts:",
    options: ["Away from equilibrium", "Towards equilibrium", "Along the velocity always", "Only downward"],
    answer: 1,
    explanation: "The restoring force always acts towards the equilibrium position."
  },
  {
    question: "The maximum speed in simple harmonic motion occurs at:",
    options: ["Extreme position", "Equilibrium position", "Halfway to the extreme position", "Every position equally"],
    answer: 1,
    explanation: "The speed is greatest at equilibrium because the displacement and potential energy are zero there."
  },
  {
    question: "The velocity of a particle in simple harmonic motion is zero at:",
    options: ["Equilibrium position", "Extreme positions", "All positions", "The midpoint only"],
    answer: 1,
    explanation: "At the extreme positions, the particle momentarily stops before reversing direction."
  },
  {
    question: "The SI unit of angular acceleration is:",
    options: ["rad/s", "rad/s²", "m/s", "m/s²"],
    answer: 1,
    explanation: "Angular acceleration is the rate of change of angular velocity and is measured in radians per second squared."
  },
  {
    question: "The rate of change of angular displacement is called:",
    options: ["Angular acceleration", "Angular velocity", "Linear acceleration", "Torque"],
    answer: 1,
    explanation: "Angular velocity measures angular displacement per unit time."
  },
  {
    question: "The product of mass and velocity is known as:",
    options: ["Force", "Work", "Momentum", "Power"],
    answer: 2,
    explanation: "Linear momentum is the product of mass and velocity."
  },
  {
    question: "A 1,000 kg car travels at 20 m/s. Its momentum is:",
    options: ["2,000 kg m/s", "10,000 kg m/s", "20,000 kg m/s", "40,000 kg m/s"],
    answer: 2,
    explanation: "Momentum = mv = 1,000 × 20 = 20,000 kg m/s."
  },
  {
    question: "A 2 kg body moving at 6 m/s collides with a stationary 4 kg body. If they stick together, their common velocity is:",
    options: ["1 m/s", "2 m/s", "3 m/s", "4 m/s"],
    answer: 1,
    explanation: "Conservation of momentum gives (2 × 6 + 4 × 0)/(2 + 4) = 12/6 = 2 m/s."
  },
  {
    question: "In a perfectly elastic collision, which quantities are conserved?",
    options: ["Momentum only", "Kinetic energy only", "Both momentum and kinetic energy", "Neither momentum nor kinetic energy"],
    answer: 2,
    explanation: "A perfectly elastic collision conserves both total momentum and total kinetic energy."
  },
  {
    question: "In an isolated system, total linear momentum is conserved during:",
    options: ["A collision", "A change in temperature only", "A change in colour", "Any process with external force"],
    answer: 0,
    explanation: "Momentum conservation applies to collisions in an isolated system with zero net external force."
  },
  {
    question: "A particle moves 10 m east and then 10 m west. Its total displacement is:",
    options: ["0 m", "10 m east", "10 m west", "20 m"],
    answer: 0,
    explanation: "Displacement is the change in position. Returning to the starting point gives zero displacement."
  },
  {
    question: "A body travels 100 m in 20 seconds. Its average speed is:",
    options: ["2 m/s", "4 m/s", "5 m/s", "10 m/s"],
    answer: 2,
    explanation: "Average speed = total distance/time = 100/20 = 5 m/s."
  },
  {
    question: "A body moves 30 m east in 5 seconds. Its average velocity is:",
    options: ["5 m/s east", "6 m/s east", "10 m/s east", "15 m/s east"],
    answer: 1,
    explanation: "Average velocity = displacement/time = 30/5 = 6 m/s east."
  },
  {
    question: "Which statement correctly distinguishes speed from velocity?",
    options: ["Speed has direction but velocity does not", "Velocity has direction but speed does not", "Both are always scalars", "Both are always vectors"],
    answer: 1,
    explanation: "Speed is a scalar quantity, while velocity is a vector with both magnitude and direction."
  }
];

export default courseQuestions;