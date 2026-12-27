const courseQuestions = [
  {
    question: "What is the SI unit of length?",
    options: ["Kilogram", "Metre", "Second", "Newton"],
    answer: 1,
    explanation: "The metre (m) is the SI base unit of length."
  },
  {
    question: "Which of the following is a fundamental physical quantity?",
    options: ["Force", "Velocity", "Mass", "Energy"],
    answer: 2,
    explanation: "Mass is a fundamental quantity; force, velocity and energy are derived quantities."
  },
  {
    question: "What is the SI unit of time?",
    options: ["Minute", "Hour", "Second", "Day"],
    answer: 2,
    explanation: "The second (s) is the SI base unit of time."
  },
  {
    question: "Which instrument measures the diameter of a thin wire accurately?",
    options: ["Metre rule", "Micrometer screw gauge", "Stopwatch", "Spring balance"],
    answer: 1,
    explanation: "A micrometer screw gauge measures very small dimensions accurately."
  },
  {
    question: "The dimensional formula for velocity is:",
    options: ["[LT⁻¹]", "[LT⁻²]", "[MLT⁻¹]", "[MLT⁻²]"],
    answer: 0,
    explanation: "Velocity is displacement divided by time, giving [LT⁻¹]."
  },
  {
    question: "The dimensional formula for acceleration is:",
    options: ["[LT⁻¹]", "[LT⁻²]", "[MLT⁻²]", "[ML²T⁻²]"],
    answer: 1,
    explanation: "Acceleration is velocity divided by time, giving [LT⁻²]."
  },
  {
    question: "Which of the following is a vector quantity?",
    options: ["Temperature", "Mass", "Distance", "Displacement"],
    answer: 3,
    explanation: "Displacement has both magnitude and direction."
  },
  {
    question: "Which of the following is a scalar quantity?",
    options: ["Force", "Velocity", "Speed", "Acceleration"],
    answer: 2,
    explanation: "Speed has magnitude only and no direction."
  },
  {
    question: "A physical quantity having both magnitude and direction is called:",
    options: ["Scalar", "Vector", "Constant", "Dimension"],
    answer: 1,
    explanation: "A vector quantity is defined by both magnitude and direction."
  },
  {
    question: "What is the SI unit of mass?",
    options: ["Gram", "Kilogram", "Pound", "Newton"],
    answer: 1,
    explanation: "The kilogram (kg) is the SI base unit of mass."
  },
  {
    question: "Which of the following is a derived quantity?",
    options: ["Time", "Length", "Mass", "Force"],
    answer: 3,
    explanation: "Force is derived from mass multiplied by acceleration."
  },
  {
    question: "The SI unit of force is:",
    options: ["Joule", "Watt", "Newton", "Pascal"],
    answer: 2,
    explanation: "Force is measured in newtons (N)."
  },
  {
    question: "One newton is equivalent to:",
    options: ["1 kg m s⁻¹", "1 kg m s⁻²", "1 kg m² s⁻²", "1 kg s⁻²"],
    answer: 1,
    explanation: "From F = ma, one newton equals one kilogram metre per second squared."
  },
  {
    question: "A body travels 100 m in 20 seconds. What is its average speed?",
    options: ["2 m/s", "4 m/s", "5 m/s", "10 m/s"],
    answer: 2,
    explanation: "Average speed = distance/time = 100/20 = 5 m/s."
  },
  {
    question: "A car moves at 15 m/s for 10 seconds. What distance does it cover?",
    options: ["25 m", "100 m", "150 m", "200 m"],
    answer: 2,
    explanation: "Distance = speed × time = 15 × 10 = 150 m."
  },
  {
    question: "A body starts from rest and reaches 20 m/s in 5 seconds. Its acceleration is:",
    options: ["2 m/s²", "4 m/s²", "5 m/s²", "10 m/s²"],
    answer: 1,
    explanation: "Acceleration = (20 − 0)/5 = 4 m/s²."
  },
  {
    question: "A body moving with uniform velocity has:",
    options: ["Increasing acceleration", "Zero acceleration", "Increasing speed", "Changing direction"],
    answer: 1,
    explanation: "Uniform velocity means constant speed and direction, so acceleration is zero."
  },
  {
    question: "Which equation represents the first equation of uniformly accelerated motion?",
    options: ["v = u + at", "s = vt²", "v² = u + 2as", "s = u − at"],
    answer: 0,
    explanation: "The first equation of motion is v = u + at."
  },
  {
    question: "In the equation v = u + at, the symbol u represents:",
    options: ["Final velocity", "Initial velocity", "Acceleration", "Displacement"],
    answer: 1,
    explanation: "The symbol u represents the initial velocity."
  },
  {
    question: "A body starts from rest and accelerates at 2 m/s² for 6 seconds. Its final velocity is:",
    options: ["8 m/s", "10 m/s", "12 m/s", "14 m/s"],
    answer: 2,
    explanation: "v = u + at = 0 + (2 × 6) = 12 m/s."
  },
  {
    question: "A body has an initial velocity of 5 m/s and accelerates at 3 m/s² for 4 seconds. Find its final velocity.",
    options: ["12 m/s", "15 m/s", "17 m/s", "20 m/s"],
    answer: 2,
    explanation: "v = 5 + (3 × 4) = 17 m/s."
  },
  {
    question: "Which equation calculates displacement when initial velocity, acceleration and time are known?",
    options: ["s = ut + ½at²", "v = u + at", "F = ma", "P = W/t"],
    answer: 0,
    explanation: "The second equation of motion is s = ut + ½at²."
  },
  {
    question: "A body starts from rest and accelerates at 4 m/s² for 3 seconds. Calculate its displacement.",
    options: ["12 m", "18 m", "24 m", "36 m"],
    answer: 1,
    explanation: "s = ½at² = ½ × 4 × 9 = 18 m."
  },
  {
    question: "The slope of a displacement-time graph represents:",
    options: ["Acceleration", "Velocity", "Force", "Momentum"],
    answer: 1,
    explanation: "The gradient of a displacement-time graph gives velocity."
  },
  {
    question: "The slope of a velocity-time graph represents:",
    options: ["Distance", "Displacement", "Acceleration", "Momentum"],
    answer: 2,
    explanation: "The gradient of a velocity-time graph gives acceleration."
  },
  {
    question: "The area under a velocity-time graph represents:",
    options: ["Acceleration", "Displacement", "Force", "Power"],
    answer: 1,
    explanation: "The signed area under a velocity-time graph gives displacement."
  },
  {
    question: "A body moving with constant acceleration undergoes:",
    options: ["Uniform circular motion", "Uniformly accelerated motion", "Random motion", "Oscillatory motion"],
    answer: 1,
    explanation: "Uniform acceleration means velocity changes at a constant rate."
  },
  {
    question: "Acceleration due to gravity near Earth's surface is approximately:",
    options: ["4.9 m/s²", "8.0 m/s²", "9.8 m/s²", "12.0 m/s²"],
    answer: 2,
    explanation: "The standard approximate value of gravitational acceleration is 9.8 m/s²."
  },
  {
    question: "A stone is dropped from rest. Ignoring air resistance, its velocity after 2 seconds is approximately:",
    options: ["9.8 m/s", "19.6 m/s", "29.4 m/s", "39.2 m/s"],
    answer: 1,
    explanation: "v = gt = 9.8 × 2 = 19.6 m/s downward."
  },
  {
    question: "At the highest point of a vertically thrown ball, its instantaneous vertical velocity is:",
    options: ["Maximum", "Zero", "Equal to g", "Infinite"],
    answer: 1,
    explanation: "The ball momentarily has zero vertical velocity at its highest point."
  },
  {
    question: "Ignoring air resistance, the horizontal acceleration of a projectile is:",
    options: ["g", "2g", "Zero", "Dependent on mass"],
    answer: 2,
    explanation: "Gravity acts vertically, so horizontal acceleration is zero in ideal projectile motion."
  },
  {
    question: "The path followed by an ideal projectile is:",
    options: ["Circular", "Parabolic", "Straight", "Elliptical"],
    answer: 1,
    explanation: "Under uniform gravitational acceleration and no air resistance, projectile motion follows a parabolic path."
  },
  {
    question: "The horizontal range of a projectile on level ground is maximum at an angle of:",
    options: ["30°", "45°", "60°", "90°"],
    answer: 1,
    explanation: "For a fixed launch speed without air resistance, the range is maximum at 45°."
  },
  {
    question: "Which force keeps planets in orbit around the Sun?",
    options: ["Frictional force", "Magnetic force", "Gravitational force", "Nuclear force"],
    answer: 2,
    explanation: "Gravitational attraction provides the centripetal force that keeps planets in orbit."
  },
  {
    question: "Newton's first law of motion is also called the law of:",
    options: ["Acceleration", "Inertia", "Gravitation", "Momentum"],
    answer: 1,
    explanation: "Newton's first law describes inertia, the resistance of a body to changes in its motion."
  },
  {
    question: "The tendency of a body to resist a change in its state of motion is called:",
    options: ["Momentum", "Inertia", "Impulse", "Friction"],
    answer: 1,
    explanation: "Inertia is the property that makes a body resist changes in velocity."
  },
  {
    question: "Newton's second law relates force to:",
    options: ["Mass and acceleration", "Mass and volume", "Distance and time", "Work and energy"],
    answer: 0,
    explanation: "Newton's second law states that resultant force equals mass multiplied by acceleration."
  },
  {
    question: "A force of 20 N acts on a mass of 5 kg. Calculate the acceleration.",
    options: ["2 m/s²", "4 m/s²", "5 m/s²", "10 m/s²"],
    answer: 1,
    explanation: "a = F/m = 20/5 = 4 m/s²."
  },
  {
    question: "A mass of 10 kg accelerates at 3 m/s². What is the resultant force?",
    options: ["13 N", "20 N", "30 N", "40 N"],
    answer: 2,
    explanation: "F = ma = 10 × 3 = 30 N."
  },
  {
    question: "Newton's third law states that:",
    options: ["Force equals mass times acceleration", "Every action has an equal and opposite reaction", "Energy is conserved", "A body remains at rest forever"],
    answer: 1,
    explanation: "Newton's third law states that forces occur in equal and opposite action-reaction pairs."
  },
  {
    question: "Action and reaction forces act on:",
    options: ["The same body", "Different bodies", "Only stationary bodies", "Only moving bodies"],
    answer: 1,
    explanation: "Action and reaction forces act simultaneously on two different interacting bodies."
  },
  {
    question: "The weight of a body is the:",
    options: ["Amount of matter in it", "Gravitational force acting on it", "Volume it occupies", "Density of the body"],
    answer: 1,
    explanation: "Weight is the gravitational force acting on a body, calculated using W = mg."
  },
  {
    question: "What is the weight of a 5 kg object on Earth if g = 9.8 m/s²?",
    options: ["14.8 N", "24.5 N", "49 N", "98 N"],
    answer: 2,
    explanation: "W = mg = 5 × 9.8 = 49 N."
  },
  {
    question: "The mass of a body on the Moon compared with its mass on Earth is:",
    options: ["Greater", "Smaller", "The same", "Zero"],
    answer: 2,
    explanation: "Mass is an intrinsic property of matter and does not change with location."
  },
  {
    question: "The weight of an object on the Moon is less than on Earth because:",
    options: ["Its mass disappears", "The Moon has weaker gravitational acceleration", "The object loses its density", "The Moon has no gravity"],
    answer: 1,
    explanation: "The Moon's gravitational acceleration is much lower than Earth's."
  },
  {
    question: "The force that opposes relative motion between surfaces in contact is:",
    options: ["Tension", "Friction", "Thrust", "Upthrust"],
    answer: 1,
    explanation: "Friction acts between contacting surfaces and opposes relative motion or its tendency."
  },
  {
    question: "The coefficient of friction is:",
    options: ["Measured in newtons", "Measured in joules", "Dimensionless", "Measured in metres"],
    answer: 2,
    explanation: "It is a ratio of frictional force to normal reaction and therefore has no unit."
  },
  {
    question: "The normal reaction on a body resting on a horizontal surface, with no other vertical forces, is equal to:",
    options: ["Its mass", "Its weight", "Its acceleration", "Its momentum"],
    answer: 1,
    explanation: "For vertical equilibrium, the normal reaction balances the body's weight."
  },
  {
    question: "The momentum of a body is defined as:",
    options: ["Mass × velocity", "Mass × acceleration", "Force × distance", "Work × time"],
    answer: 0,
    explanation: "Linear momentum is the product of mass and velocity."
  },
  {
    question: "The SI unit of momentum is:",
    options: ["kg m/s", "kg m/s²", "N/m", "J/s"],
    answer: 0,
    explanation: "Momentum is measured in kilogram metres per second."
  },
  {
    question: "A 4 kg object moves at 3 m/s. Its momentum is:",
    options: ["7 kg m/s", "12 kg m/s", "16 kg m/s", "24 kg m/s"],
    answer: 1,
    explanation: "Momentum = mv = 4 × 3 = 12 kg m/s."
  },
  {
    question: "Impulse is equal to:",
    options: ["Change in momentum", "Change in mass", "Force divided by distance", "Mass divided by velocity"],
    answer: 0,
    explanation: "Impulse equals the change in momentum of a body."
  },
  {
    question: "The SI unit of impulse is:",
    options: ["Newton per metre", "Newton-second", "Joule per second", "Kilogram per metre"],
    answer: 1,
    explanation: "Impulse is measured in newton-seconds (N s), equivalent to kg m/s."
  },
  {
    question: "The law of conservation of linear momentum applies to an isolated system when:",
    options: ["External resultant force is zero", "Internal forces are zero", "All objects are stationary", "Mass is increasing"],
    answer: 0,
    explanation: "Total linear momentum remains constant when the net external force on a system is zero."
  },
  {
    question: "In a perfectly elastic collision, which quantities are conserved?",
    options: ["Momentum only", "Kinetic energy only", "Both momentum and kinetic energy", "Neither momentum nor kinetic energy"],
    answer: 2,
    explanation: "Both total momentum and total kinetic energy are conserved in a perfectly elastic collision."
  },
  {
    question: "In a perfectly inelastic collision, the colliding bodies:",
    options: ["Bounce apart with the same speed", "Stick together after collision", "Lose all their momentum", "Must have equal masses"],
    answer: 1,
    explanation: "In a perfectly inelastic collision, the bodies stick together and move with a common velocity."
  },
  {
    question: "Work is done by a constant force when:",
    options: ["There is displacement with a component along the force", "The body has mass", "The body is at rest", "The force is zero"],
    answer: 0,
    explanation: "Work is the scalar product of force and displacement."
  },
  {
    question: "The SI unit of work is:",
    options: ["Watt", "Newton", "Joule", "Pascal"],
    answer: 2,
    explanation: "Work is measured in joules (J)."
  },
  {
    question: "A force of 10 N moves an object 5 m in the direction of the force. Calculate the work done.",
    options: ["2 J", "15 J", "50 J", "100 J"],
    answer: 2,
    explanation: "W = Fs = 10 × 5 = 50 J."
  },
  {
    question: "When a force acts perpendicular to displacement, the work done by that force is:",
    options: ["Maximum", "Zero", "Negative", "Infinite"],
    answer: 1,
    explanation: "W = Fs cos θ, and cos 90° = 0."
  },
  {
    question: "The SI unit of energy is:",
    options: ["Newton", "Joule", "Watt", "Pascal"],
    answer: 1,
    explanation: "Energy is measured in joules (J)."
  },
  {
    question: "The energy possessed by a body due to its motion is:",
    options: ["Potential energy", "Chemical energy", "Kinetic energy", "Nuclear energy"],
    answer: 2,
    explanation: "Kinetic energy is the energy associated with motion."
  },
  {
    question: "The formula for translational kinetic energy is:",
    options: ["mgh", "½mv²", "Fv", "ma"],
    answer: 1,
    explanation: "Kinetic energy is given by KE = ½mv²."
  },
  {
    question: "Calculate the kinetic energy of a 2 kg body moving at 4 m/s.",
    options: ["8 J", "12 J", "16 J", "32 J"],
    answer: 2,
    explanation: "KE = ½ × 2 × 4² = 16 J."
  },
  {
    question: "The energy possessed by a body due to its position is:",
    options: ["Kinetic energy", "Potential energy", "Heat energy", "Sound energy"],
    answer: 1,
    explanation: "Potential energy is energy associated with position or configuration."
  },
  {
    question: "The gravitational potential energy of a body near Earth's surface is:",
    options: ["½mv²", "mgh", "ma", "F/t"],
    answer: 1,
    explanation: "Gravitational potential energy near Earth's surface is given by mgh."
  },
  {
    question: "A 3 kg object is raised through a height of 2 m. Taking g = 10 m/s², its gain in potential energy is:",
    options: ["15 J", "30 J", "60 J", "90 J"],
    answer: 2,
    explanation: "PE = mgh = 3 × 10 × 2 = 60 J."
  },
  {
    question: "The principle of conservation of mechanical energy states that:",
    options: ["Energy is always destroyed", "Total mechanical energy remains constant when only conservative forces do work", "Kinetic energy is always zero", "Potential energy cannot change"],
    answer: 1,
    explanation: "Without non-conservative work, the sum of kinetic and potential energy remains constant."
  },
  {
    question: "Power is defined as:",
    options: ["Force per unit area", "Work done per unit time", "Momentum per unit mass", "Energy multiplied by time"],
    answer: 1,
    explanation: "Power is the rate at which work is done or energy is transferred."
  },
  {
    question: "The SI unit of power is:",
    options: ["Joule", "Watt", "Newton", "Pascal"],
    answer: 1,
    explanation: "Power is measured in watts (W); one watt equals one joule per second."
  },
  {
    question: "A machine does 600 J of work in 10 seconds. Its power is:",
    options: ["6 W", "60 W", "100 W", "6000 W"],
    answer: 1,
    explanation: "Power = work/time = 600/10 = 60 W."
  },
  {
    question: "A machine is efficient when:",
    options: ["Its input energy is zero", "Its useful output is a large fraction of its input", "It produces more energy than it receives", "It has no moving parts"],
    answer: 1,
    explanation: "Efficiency is the ratio of useful output work or energy to input work or energy."
  },
  {
    question: "The efficiency of a machine is usually expressed as:",
    options: ["A percentage", "A distance", "A force", "A temperature"],
    answer: 0,
    explanation: "Efficiency is commonly expressed as a percentage."
  },
  {
    question: "A machine receives 500 J of energy and produces 400 J of useful output. Its efficiency is:",
    options: ["20%", "40%", "80%", "125%"],
    answer: 2,
    explanation: "Efficiency = (400/500) × 100 = 80%."
  },
  {
    question: "Circular motion at constant speed involves:",
    options: ["Constant velocity", "Changing velocity", "Zero acceleration", "No resultant force"],
    answer: 1,
    explanation: "The direction of velocity changes continuously, even when speed is constant."
  },
  {
    question: "The acceleration directed towards the centre of a circular path is called:",
    options: ["Tangential acceleration", "Centripetal acceleration", "Gravitational potential", "Angular displacement"],
    answer: 1,
    explanation: "Centripetal acceleration points towards the centre of the circular path."
  },
  {
    question: "The formula for centripetal acceleration is:",
    options: ["v/r", "v²/r", "vr", "r/v²"],
    answer: 1,
    explanation: "Centripetal acceleration is given by a = v²/r."
  },
  {
    question: "A body moves in a circle of radius 2 m at a speed of 4 m/s. Its centripetal acceleration is:",
    options: ["2 m/s²", "4 m/s²", "8 m/s²", "16 m/s²"],
    answer: 2,
    explanation: "a = v²/r = 16/2 = 8 m/s²."
  },
  {
    question: "The force responsible for keeping a body moving in a circular path is called:",
    options: ["Centrifugal force", "Centripetal force", "Frictionless force", "Elastic force"],
    answer: 1,
    explanation: "Centripetal force is the resultant inward force required for circular motion."
  },
  {
    question: "Angular displacement is measured in:",
    options: ["Metres", "Radians", "Newtons", "Joules"],
    answer: 1,
    explanation: "The SI unit of angular displacement is the radian."
  },
  {
    question: "One complete revolution is equivalent to:",
    options: ["π radians", "2π radians", "3π radians", "4π radians"],
    answer: 1,
    explanation: "A complete revolution is 360°, which equals 2π radians."
  },
  {
    question: "The time taken to complete one revolution is called:",
    options: ["Frequency", "Period", "Amplitude", "Wavelength"],
    answer: 1,
    explanation: "The period is the time required for one complete cycle or revolution."
  },
  {
    question: "The number of complete cycles per second is called:",
    options: ["Period", "Frequency", "Amplitude", "Displacement"],
    answer: 1,
    explanation: "Frequency measures the number of cycles completed per second."
  },
  {
    question: "The SI unit of frequency is:",
    options: ["Second", "Metre", "Hertz", "Newton"],
    answer: 2,
    explanation: "Frequency is measured in hertz (Hz), equivalent to cycles per second."
  },
  {
    question: "The relationship between frequency f and period T is:",
    options: ["f = T", "f = 1/T", "f = T²", "f = 2T"],
    answer: 1,
    explanation: "Frequency is the reciprocal of period."
  },
  {
    question: "A rotating object completes 20 revolutions in 5 seconds. Its frequency is:",
    options: ["2 Hz", "4 Hz", "5 Hz", "10 Hz"],
    answer: 1,
    explanation: "Frequency = number of revolutions/time = 20/5 = 4 Hz."
  },
  {
    question: "The moment of a force about a point is the product of:",
    options: ["Force and perpendicular distance from the point to its line of action", "Mass and velocity", "Force and time", "Mass and acceleration"],
    answer: 0,
    explanation: "Moment = force × perpendicular distance from the pivot to the force's line of action."
  },
  {
    question: "The SI unit of moment of force is:",
    options: ["N/m", "N m", "J/s", "kg/m"],
    answer: 1,
    explanation: "Moment of force is expressed in newton-metres (N m)."
  },
  {
    question: "The turning effect of a force is known as:",
    options: ["Impulse", "Moment", "Momentum", "Pressure"],
    answer: 1,
    explanation: "The moment of a force describes its turning effect about a point or axis."
  },
  {
    question: "For a rigid body to be in rotational equilibrium, the sum of moments about any point must be:",
    options: ["Maximum", "Zero", "Equal to its mass", "Infinite"],
    answer: 1,
    explanation: "Rotational equilibrium requires the resultant moment or torque to be zero."
  },
  {
    question: "The centre of gravity of a body is the point through which:",
    options: ["Its entire mass disappears", "Its resultant weight acts", "Its volume is measured", "Its velocity becomes zero"],
    answer: 1,
    explanation: "The centre of gravity is the point through which the resultant gravitational force acts."
  },
  {
    question: "A body is in stable equilibrium if, after a small displacement, it:",
    options: ["Moves farther from its original position", "Returns towards its original position", "Remains permanently displaced", "Breaks apart"],
    answer: 1,
    explanation: "In stable equilibrium, a small displacement produces a restoring tendency."
  },
  {
    question: "Pressure is defined as:",
    options: ["Force × area", "Force per unit area", "Mass per unit volume", "Work per unit time"],
    answer: 1,
    explanation: "Pressure is the normal force acting per unit area."
  },
  {
    question: "The SI unit of pressure is:",
    options: ["Joule", "Pascal", "Watt", "Newton"],
    answer: 1,
    explanation: "Pressure is measured in pascals (Pa), equivalent to N/m²."
  },
  {
    question: "A force of 100 N acts normally on an area of 2 m². Calculate the pressure.",
    options: ["25 Pa", "50 Pa", "100 Pa", "200 Pa"],
    answer: 1,
    explanation: "Pressure = force/area = 100/2 = 50 Pa."
  },
  {
    question: "Density is defined as:",
    options: ["Mass per unit volume", "Volume per unit mass", "Force per unit area", "Weight per unit time"],
    answer: 0,
    explanation: "Density is the mass of a substance divided by its volume."
  },
  {
    question: "The SI unit of density is:",
    options: ["kg/m", "kg/m²", "kg/m³", "N/m³"],
    answer: 2,
    explanation: "Density is measured in kilograms per cubic metre (kg/m³)."
  },
  {
    question: "A substance has a mass of 12 kg and a volume of 3 m³. Its density is:",
    options: ["3 kg/m³", "4 kg/m³", "9 kg/m³", "36 kg/m³"],
    answer: 1,
    explanation: "Density = mass/volume = 12/3 = 4 kg/m³."
  },
  {
    question: "The upward force exerted by a fluid on an immersed body is called:",
    options: ["Friction", "Upthrust", "Tension", "Weight"],
    answer: 1,
    explanation: "Upthrust is the upward buoyant force exerted by a fluid."
  },
  {
    question: "Archimedes' principle states that the upthrust on an immersed body equals:",
    options: ["The mass of the body", "The weight of the fluid displaced", "The volume of the body", "The density of the body"],
    answer: 1,
    explanation: "The buoyant force equals the weight of the fluid displaced."
  },
  {
    question: "A body floats in a liquid when:",
    options: ["Its weight is greater than the maximum upthrust", "The upthrust balances its weight", "Its density is zero", "Gravity is absent"],
    answer: 1,
    explanation: "A floating body is in vertical equilibrium when upthrust equals its weight."
  },
  {
    question: "The pressure at a depth h in a liquid of density ρ is given by:",
    options: ["P = ρgh", "P = ρg/h", "P = gh/ρ", "P = ρh/g"],
    answer: 0,
    explanation: "Hydrostatic pressure due to a liquid column is P = ρgh."
  },
  {
    question: "The pressure in a liquid at rest increases with:",
    options: ["Decreasing depth", "Increasing depth", "Decreasing density only", "Increasing surface area only"],
    answer: 1,
    explanation: "Hydrostatic pressure increases with depth because of the increasing weight of liquid above."
  },
  {
    question: "The SI unit of temperature is:",
    options: ["Degree Celsius", "Kelvin", "Fahrenheit", "Joule"],
    answer: 1,
    explanation: "The kelvin (K) is the SI base unit of thermodynamic temperature."
  },
  {
    question: "The Kelvin temperature corresponding to 0°C is:",
    options: ["0 K", "100 K", "273.15 K", "373.15 K"],
    answer: 2,
    explanation: "Kelvin temperature = Celsius temperature + 273.15."
  },
  {
    question: "Heat is a form of energy transferred because of:",
    options: ["A temperature difference", "A difference in mass", "A difference in colour", "A difference in shape"],
    answer: 0,
    explanation: "Heat flows between bodies or regions because of a temperature difference."
  },
  {
    question: "The SI unit of heat energy is:",
    options: ["Kelvin", "Joule", "Watt", "Pascal"],
    answer: 1,
    explanation: "Heat is energy and its SI unit is the joule."
  },
  {
    question: "The amount of heat required to raise the temperature of 1 kg of a substance by 1 K is its:",
    options: ["Latent heat", "Specific heat capacity", "Thermal conductivity", "Heat capacity per unit area"],
    answer: 1,
    explanation: "Specific heat capacity is the heat required per unit mass for a unit temperature rise."
  },
  {
    question: "The SI unit of specific heat capacity is:",
    options: ["J kg⁻¹ K⁻¹", "J kg K", "W m⁻¹ K⁻¹", "N m⁻²"],
    answer: 0,
    explanation: "Specific heat capacity is measured in joules per kilogram per kelvin."
  },
  {
    question: "Which mode of heat transfer can occur through a vacuum?",
    options: ["Conduction", "Convection", "Radiation", "None of them"],
    answer: 2,
    explanation: "Radiation transfers energy through electromagnetic waves and does not require a material medium."
  },
  {
    question: "The transfer of heat through the bulk movement of a fluid is called:",
    options: ["Conduction", "Convection", "Radiation", "Reflection"],
    answer: 1,
    explanation: "Convection transfers heat through the movement of liquids or gases."
  },
  {
    question: "The transfer of heat through a material without bulk movement of the material is:",
    options: ["Conduction", "Convection", "Evaporation", "Radiation"],
    answer: 0,
    explanation: "Conduction transfers thermal energy through microscopic interactions within a material."
  },
  {
    question: "Simple harmonic motion occurs when the restoring acceleration is:",
    options: ["Constant and positive", "Proportional to displacement and directed towards equilibrium", "Independent of displacement", "Always zero"],
    answer: 1,
    explanation: "In simple harmonic motion, acceleration is proportional to displacement and opposite in direction."
  },
  {
    question: "The maximum displacement from the equilibrium position in oscillatory motion is called:",
    options: ["Frequency", "Period", "Amplitude", "Wavelength"],
    answer: 2,
    explanation: "Amplitude is the greatest displacement from the equilibrium position."
  },
  {
    question: "The time taken for one complete oscillation is called:",
    options: ["Frequency", "Period", "Amplitude", "Phase"],
    answer: 1,
    explanation: "The period is the time required for one complete oscillation."
  },
  {
    question: "For a simple pendulum undergoing small oscillations, its period depends on:",
    options: ["Mass of the bob", "Length of the pendulum and gravitational acceleration", "Colour of the bob", "Material of the string only"],
    answer: 1,
    explanation: "For small oscillations, T = 2π√(L/g)."
  },
  {
    question: "The period of a simple pendulum is given by:",
    options: ["T = 2π√(L/g)", "T = 2π√(g/L)", "T = Lg", "T = 1/√(Lg)"],
    answer: 0,
    explanation: "For small angular displacements, the simple pendulum period is T = 2π√(L/g)."
  },
  {
    question: "A wave transfers:",
    options: ["Matter only", "Energy without net transfer of matter", "Mass permanently", "Objects from one place to another"],
    answer: 1,
    explanation: "A wave transports energy without requiring net transport of matter."
  },
  {
    question: "The distance between two successive crests of a wave is called:",
    options: ["Amplitude", "Frequency", "Wavelength", "Period"],
    answer: 2,
    explanation: "Wavelength is the distance between successive points in the same phase, such as adjacent crests."
  },
  {
    question: "The relationship between wave speed v, frequency f and wavelength λ is:",
    options: ["v = f/λ", "v = fλ", "v = λ/f", "v = f + λ"],
    answer: 1,
    explanation: "Wave speed is the product of frequency and wavelength."
  },
  {
    question: "A wave has a frequency of 5 Hz and a wavelength of 2 m. Its speed is:",
    options: ["2.5 m/s", "5 m/s", "10 m/s", "20 m/s"],
    answer: 2,
    explanation: "v = fλ = 5 × 2 = 10 m/s."
  },
  {
    question: "Sound waves in air are generally:",
    options: ["Transverse electromagnetic waves", "Longitudinal mechanical waves", "Matter waves", "Transverse mechanical waves only"],
    answer: 1,
    explanation: "Sound in air propagates through longitudinal pressure variations and requires a material medium."
  },
  {
    question: "Sound cannot travel through:",
    options: ["Water", "Steel", "Air", "A vacuum"],
    answer: 3,
    explanation: "Sound is a mechanical wave and requires a medium to propagate."
  },
  {
    question: "The pitch of a sound is mainly determined by its:",
    options: ["Frequency", "Amplitude", "Speed", "Intensity only"],
    answer: 0,
    explanation: "Higher frequency is generally perceived as higher pitch."
  },
  {
    question: "The loudness of a sound is related mainly to its:",
    options: ["Frequency", "Amplitude or intensity", "Wavelength only", "Direction"],
    answer: 1,
    explanation: "Loudness is related to sound intensity, which increases with wave amplitude."
  },
  {
    question: "The phenomenon in which a wave changes direction as it enters a different medium is called:",
    options: ["Reflection", "Refraction", "Diffraction", "Interference"],
    answer: 1,
    explanation: "Refraction occurs when a wave changes speed and direction as it enters another medium at an angle."
  },
  {
    question: "The bouncing back of a wave from a surface is called:",
    options: ["Refraction", "Reflection", "Diffraction", "Polarisation"],
    answer: 1,
    explanation: "Reflection occurs when a wave returns into its original medium after striking a boundary."
  },
  {
    question: "The spreading of waves around obstacles or through openings is known as:",
    options: ["Diffraction", "Reflection", "Absorption", "Dispersion"],
    answer: 0,
    explanation: "Diffraction is the bending or spreading of waves around obstacles and through apertures."
  },
  {
    question: "The superposition of two or more waves can produce:",
    options: ["Interference", "Only absorption", "Only refraction", "Gravitational force"],
    answer: 0,
    explanation: "Interference occurs when overlapping waves combine according to the principle of superposition."
  },
  {
    question: "The speed of light in a vacuum is approximately:",
    options: ["3 × 10⁶ m/s", "3 × 10⁷ m/s", "3 × 10⁸ m/s", "3 × 10⁹ m/s"],
    answer: 2,
    explanation: "The speed of light in vacuum is approximately 3.0 × 10⁸ m/s."
  },
  {
    question: "Which of the following is an electromagnetic wave?",
    options: ["Sound wave", "Water wave", "Light wave", "Seismic wave"],
    answer: 2,
    explanation: "Light is an electromagnetic wave and can travel through a vacuum."
  },
  {
    question: "The property of a material that describes its ability to regain its original shape after deformation is:",
    options: ["Elasticity", "Density", "Temperature", "Frequency"],
    answer: 0,
    explanation: "Elasticity describes the ability of a material to regain its original shape after a deforming force is removed, within its elastic limit."
  },
  {
    question: "Stress is defined as:",
    options: ["Force per unit area", "Extension per unit length", "Mass per unit volume", "Work per unit time"],
    answer: 0,
    explanation: "Stress is the applied force divided by the cross-sectional area."
  },
  {
    question: "Strain is defined as:",
    options: ["Force per unit area", "Change in length divided by original length", "Mass divided by volume", "Work divided by time"],
    answer: 1,
    explanation: "Longitudinal strain is the change in length divided by the original length."
  },
  {
    question: "Young's modulus is the ratio of:",
    options: ["Stress to strain", "Strain to stress", "Force to velocity", "Mass to acceleration"],
    answer: 0,
    explanation: "Young's modulus equals tensile stress divided by tensile strain within the elastic limit."
  },
  {
    question: "The SI unit of Young's modulus is:",
    options: ["Metre", "Joule", "Pascal", "Hertz"],
    answer: 2,
    explanation: "Since strain is dimensionless, Young's modulus has the same unit as stress: the pascal."
  },
  {
    question: "The law stating that extension is proportional to applied force within the elastic limit is:",
    options: ["Newton's law", "Hooke's law", "Boyle's law", "Ohm's law"],
    answer: 1,
    explanation: "Hooke's law states that extension is proportional to force within the elastic limit."
  },
  {
    question: "The spring constant of a spring is measured in:",
    options: ["N/m", "N m", "J/s", "kg/m³"],
    answer: 0,
    explanation: "From F = kx, the spring constant has units of newtons per metre."
  },
  {
    question: "A spring extends by 0.05 m when a force of 10 N is applied. Its spring constant is:",
    options: ["50 N/m", "100 N/m", "200 N/m", "500 N/m"],
    answer: 2,
    explanation: "k = F/x = 10/0.05 = 200 N/m."
  },
  {
    question: "Which of the following best describes a simple machine?",
    options: ["A device that creates energy", "A device that makes work easier by changing force or its direction", "A device that eliminates all friction", "A device that increases total energy"],
    answer: 1,
    explanation: "A simple machine helps perform work by changing the magnitude or direction of an applied force."
  },
  {
    question: "Mechanical advantage is the ratio of:",
    options: ["Effort to load", "Load to effort", "Work input to work output", "Distance moved by load to time"],
    answer: 1,
    explanation: "Mechanical advantage is the load divided by the effort."
  },
  {
    question: "A machine lifts a load of 200 N using an effort of 50 N. Its mechanical advantage is:",
    options: ["2", "3", "4", "5"],
    answer: 2,
    explanation: "Mechanical advantage = load/effort = 200/50 = 4."
  },
  {
    question: "A machine has a mechanical advantage of 4 and a velocity ratio of 5. Its efficiency is:",
    options: ["20%", "40%", "80%", "125%"],
    answer: 2,
    explanation: "Efficiency = (MA/VR) × 100 = (4/5) × 100 = 80%."
  },
  {
    question: "The principle of moments states that for a body in rotational equilibrium:",
    options: ["Clockwise moments equal anticlockwise moments", "All forces must act upwards", "The mass must be zero", "The resultant force must be infinite"],
    answer: 0,
    explanation: "For rotational equilibrium, the sum of clockwise moments equals the sum of anticlockwise moments."
  },
  {
    question: "A force of 20 N acts perpendicular to a lever at a distance of 0.5 m from its pivot. The moment is:",
    options: ["5 N m", "10 N m", "20 N m", "40 N m"],
    answer: 1,
    explanation: "Moment = force × perpendicular distance = 20 × 0.5 = 10 N m."
  },
  {
    question: "Which of the following is a non-contact force?",
    options: ["Friction", "Tension", "Gravitational force", "Normal reaction"],
    answer: 2,
    explanation: "Gravitational force acts between masses without requiring physical contact."
  },
  {
    question: "The gravitational force between two masses increases when:",
    options: ["Their separation increases", "Either mass increases", "Both masses decrease", "Their separation becomes infinite"],
    answer: 1,
    explanation: "Gravitational force is directly proportional to the product of the two masses."
  },
  {
    question: "According to Newton's law of universal gravitation, gravitational force varies inversely with:",
    options: ["Distance", "Square of the separation", "Mass", "Time"],
    answer: 1,
    explanation: "Gravitational force is inversely proportional to the square of the distance between the centres of the masses."
  },
  {
    question: "The value of gravitational acceleration generally decreases as one moves:",
    options: ["Closer to Earth's centre from the surface", "Farther from Earth's centre outside the planet", "Towards sea level", "Towards the equator only"],
    answer: 1,
    explanation: "Outside Earth, gravitational acceleration decreases with increasing distance from Earth's centre."
  },
  {
    question: "The escape velocity from a planet is the minimum speed required for an object to:",
    options: ["Enter a circular orbit", "Escape the planet's gravitational field without further propulsion", "Remain at rest on the surface", "Fall freely towards the surface"],
    answer: 1,
    explanation: "Escape velocity is the minimum launch speed needed to reach infinitely far away with zero remaining speed, neglecting other bodies and air resistance."
  },
  {
    question: "Which of the following is the correct SI unit of angular velocity?",
    options: ["m/s", "rad/s", "N m", "kg m/s"],
    answer: 1,
    explanation: "Angular velocity is the rate of change of angular displacement and is measured in radians per second."
  },
  {
    question: "The relationship between linear speed v and angular speed ω for circular motion is:",
    options: ["v = ωr", "v = ω/r", "v = r/ω", "v = ω + r"],
    answer: 0,
    explanation: "Linear speed equals angular speed multiplied by the radius."
  },
  {
    question: "A wheel of radius 0.5 m rotates at 4 rad/s. The linear speed of a point on its rim is:",
    options: ["0.5 m/s", "2 m/s", "4 m/s", "8 m/s"],
    answer: 1,
    explanation: "v = ωr = 4 × 0.5 = 2 m/s."
  },
  {
    question: "The quantity that measures the resistance of a rotating body to angular acceleration is:",
    options: ["Linear momentum", "Moment of inertia", "Pressure", "Impulse"],
    answer: 1,
    explanation: "Moment of inertia measures how strongly a body resists changes in rotational motion."
  },
  {
    question: "The rotational equivalent of mass in linear motion is:",
    options: ["Torque", "Moment of inertia", "Angular velocity", "Angular displacement"],
    answer: 1,
    explanation: "Moment of inertia plays a role in rotational dynamics similar to mass in linear dynamics."
  },
  {
    question: "Torque is the rotational equivalent of:",
    options: ["Force", "Distance", "Speed", "Energy"],
    answer: 0,
    explanation: "Torque is the turning effect of a force and is the rotational analogue of force."
  },
  {
    question: "The SI unit of angular acceleration is:",
    options: ["rad/s", "rad/s²", "m/s²", "N m"],
    answer: 1,
    explanation: "Angular acceleration is the rate of change of angular velocity and is measured in radians per second squared."
  },
  {
    question: "A body has an angular velocity of 2 rad/s and an angular acceleration of 3 rad/s². Its angular velocity after 4 seconds is:",
    options: ["8 rad/s", "10 rad/s", "12 rad/s", "14 rad/s"],
    answer: 3,
    explanation: "ω = ω₀ + αt = 2 + (3 × 4) = 14 rad/s."
  },
  {
    question: "Which statement about dimensions is correct?",
    options: ["Dimensional analysis can prove every physical equation correct", "Both sides of a valid physical equation must have the same dimensions", "Dimensions depend on the choice of unit", "A dimensionless quantity must always equal one"],
    answer: 1,
    explanation: "Dimensional homogeneity requires both sides of a physically valid equation to have matching dimensions."
  },
  {
    question: "Which of the following quantities is dimensionless?",
    options: ["Force", "Density", "Coefficient of friction", "Momentum"],
    answer: 2,
    explanation: "The coefficient of friction is a ratio of two forces and therefore has no dimensions."
  },
  {
    question: "The dimensional formula for work is:",
    options: ["[MLT⁻²]", "[ML²T⁻²]", "[ML²T⁻³]", "[M⁰LT⁻¹]"],
    answer: 1,
    explanation: "Work = force × distance, giving dimensions [MLT⁻²] × [L] = [ML²T⁻²]."
  },
  {
    question: "The dimensional formula for power is:",
    options: ["[ML²T⁻²]", "[ML²T⁻³]", "[MLT⁻²]", "[MT⁻¹]"],
    answer: 1,
    explanation: "Power is work per unit time, so its dimensions are [ML²T⁻³]."
  },
  {
    question: "The dimensional formula for pressure is:",
    options: ["[ML⁻¹T⁻²]", "[MLT⁻²]", "[ML²T⁻²]", "[ML⁻³]"],
    answer: 0,
    explanation: "Pressure = force/area, giving [MLT⁻²]/[L²] = [ML⁻¹T⁻²]."
  },
  {
    question: "The dimensional formula for density is:",
    options: ["[ML⁻³]", "[ML³]", "[M⁻¹L³]", "[ML⁻²T⁻¹]"],
    answer: 0,
    explanation: "Density = mass/volume, so its dimensions are [M]/[L³] = [ML⁻³]."
  },
  {
    question: "The dimensional formula for momentum is:",
    options: ["[MLT⁻¹]", "[MLT⁻²]", "[ML²T⁻²]", "[MT⁻²]"],
    answer: 0,
    explanation: "Momentum = mass × velocity, giving [M] × [LT⁻¹] = [MLT⁻¹]."
  },
  {
    question: "A measurement recorded as 2.50 m contains how many significant figures?",
    options: ["Two", "Three", "Four", "Five"],
    answer: 1,
    explanation: "The digits 2, 5 and the trailing zero after the decimal point are significant."
  },
  {
    question: "The number 0.00450 contains how many significant figures?",
    options: ["Two", "Three", "Four", "Five"],
    answer: 1,
    explanation: "Leading zeros are not significant; the digits 4, 5 and the trailing decimal zero are significant."
  },
  {
    question: "The main purpose of taking repeated measurements is to:",
    options: ["Increase random error", "Improve reliability and estimate random uncertainty", "Change the physical quantity", "Eliminate all systematic errors"],
    answer: 1,
    explanation: "Repeated measurements help estimate the average and reduce the influence of random variations, but do not automatically remove systematic errors."
  },
  {
    question: "A systematic error is an error that:",
    options: ["Changes randomly from reading to reading", "Produces a consistent bias in measurements", "Is always caused by carelessness", "Can always be removed by averaging"],
    answer: 1,
    explanation: "Systematic errors consistently shift measurements in a particular direction or by a predictable amount."
  },
  {
    question: "The least count of a measuring instrument refers to:",
    options: ["Its maximum range", "The smallest measurement it can reliably resolve", "Its total mass", "The largest possible error"],
    answer: 1,
    explanation: "The least count is the smallest scale division or increment an instrument can measure."
  },
  {
    question: "Which instrument is commonly used to measure the internal diameter of a tube?",
    options: ["Vernier calipers", "Thermometer", "Ammeter", "Stopwatch"],
    answer: 0,
    explanation: "The inside jaws of vernier calipers are designed to measure internal dimensions."
  },
  {
    question: "A vernier caliper has a main scale reading of 2.3 cm and a vernier contribution of 0.04 cm. The total reading is:",
    options: ["2.26 cm", "2.30 cm", "2.34 cm", "2.70 cm"],
    answer: 2,
    explanation: "Total reading = 2.30 + 0.04 = 2.34 cm."
  },
  {
    question: "A body moves 3 m east and then 4 m west. Its displacement is:",
    options: ["7 m east", "7 m west", "1 m west", "1 m east"],
    answer: 2,
    explanation: "Taking east as positive, displacement = 3 − 4 = −1 m, meaning 1 m west."
  },
  {
    question: "A person walks 3 m east and then 4 m north. The magnitude of the displacement is:",
    options: ["1 m", "5 m", "7 m", "12 m"],
    answer: 1,
    explanation: "The movements are perpendicular, so displacement = √(3² + 4²) = 5 m."
  },
  {
    question: "Two perpendicular forces of 6 N and 8 N act on a body. The magnitude of their resultant is:",
    options: ["2 N", "10 N", "14 N", "48 N"],
    answer: 1,
    explanation: "Resultant = √(6² + 8²) = √100 = 10 N."
  },
  {
    question: "The horizontal component of a force F acting at an angle θ above the horizontal is:",
    options: ["F sin θ", "F cos θ", "F tan θ", "F/cos θ"],
    answer: 1,
    explanation: "The horizontal component is adjacent to the angle, so it equals F cos θ."
  },
  {
    question: "The vertical component of a force F acting at an angle θ above the horizontal is:",
    options: ["F cos θ", "F sin θ", "F cot θ", "F/sin θ"],
    answer: 1,
    explanation: "The vertical component is opposite the angle, so it equals F sin θ."
  },
  {
    question: "A 10 N force acts at 60° above the horizontal. Its horizontal component is:",
    options: ["2.5 N", "5 N", "8.66 N", "10 N"],
    answer: 1,
    explanation: "Horizontal component = 10 cos 60° = 5 N."
  },
  {
    question: "A 10 N force acts at 30° above the horizontal. Its vertical component is:",
    options: ["2.5 N", "5 N", "8.66 N", "10 N"],
    answer: 1,
    explanation: "Vertical component = 10 sin 30° = 5 N."
  },
  {
    question: "A body is in translational equilibrium when:",
    options: ["Its resultant force is zero", "Its velocity must be zero", "Its mass is zero", "Its kinetic energy is maximum"],
    answer: 0,
    explanation: "Translational equilibrium requires the vector sum of all forces to be zero."
  },
  {
    question: "A body moving at constant velocity on a straight path has:",
    options: ["A non-zero resultant force", "Zero resultant force", "Increasing acceleration", "Increasing momentum"],
    answer: 1,
    explanation: "Constant velocity means zero acceleration, so the resultant force is zero."
  },
  {
    question: "Which of the following best describes free fall?",
    options: ["Motion under gravity alone", "Motion under friction alone", "Motion with constant speed", "Motion without acceleration"],
    answer: 0,
    explanation: "Free fall is motion in which gravity is the only force acting on the body."
  },
  {
    question: "In the absence of air resistance, two objects of different masses dropped from the same height will:",
    options: ["The heavier object fall faster", "The lighter object fall faster", "Reach the ground at the same time", "Remain suspended"],
    answer: 2,
    explanation: "In ideal free fall, all objects have the same gravitational acceleration regardless of mass."
  },
  {
    question: "The work done by gravity on an object moving downward is:",
    options: ["Positive", "Negative", "Always zero", "Infinite"],
    answer: 0,
    explanation: "During downward motion, gravitational force and displacement are in the same direction, so gravity does positive work."
  },
  {
    question: "The work done by friction on a sliding object is usually:",
    options: ["Positive", "Negative", "Always zero", "Infinite"],
    answer: 1,
    explanation: "Friction generally acts opposite to displacement, so it does negative work."
  },
  {
    question: "Which statement about energy is correct?",
    options: ["Energy can be created from nothing", "Energy can be destroyed completely", "Energy can be transformed from one form to another", "Energy has no unit"],
    answer: 2,
    explanation: "Energy can change form or be transferred, while total energy is conserved in an isolated system."
  },
  {
    question: "A body has a mass of 2 kg and moves at 10 m/s. Its kinetic energy is:",
    options: ["20 J", "50 J", "100 J", "200 J"],
    answer: 2,
    explanation: "KE = ½ × 2 × 10² = 100 J."
  },
  {
    question: "If the speed of a body is doubled while its mass remains constant, its kinetic energy becomes:",
    options: ["Twice as large", "Three times as large", "Four times as large", "Eight times as large"],
    answer: 2,
    explanation: "Kinetic energy is proportional to the square of speed, so doubling speed makes it four times as large."
  },
  {
    question: "If the mass of a body is doubled while its speed remains constant, its kinetic energy:",
    options: ["Halves", "Doubles", "Quadruples", "Remains unchanged"],
    answer: 1,
    explanation: "Kinetic energy is directly proportional to mass when speed is constant."
  },
  {
    question: "Which of the following best describes a conservative force?",
    options: ["Its work depends only on the initial and final positions", "Its work always depends on path length", "It always increases mechanical energy", "It acts only when bodies are touching"],
    answer: 0,
    explanation: "For a conservative force, work between two points is path-independent."
  },
  {
    question: "Which of the following is an example of a conservative force?",
    options: ["Sliding friction", "Air resistance", "Gravitational force", "Viscous drag"],
    answer: 2,
    explanation: "Gravitational force is conservative because its work depends only on initial and final positions."
  },
  {
    question: "The centre of mass of a system is the point that:",
    options: ["Moves as if the total mass were concentrated there for translational motion", "Must always lie inside the material", "Always coincides with the geometric centre", "Has no relation to mass distribution"],
    answer: 0,
    explanation: "The centre of mass represents the mass-weighted average position of a system."
  },
  {
    question: "A uniform rod has its centre of mass located:",
    options: ["At one end", "At its midpoint", "One-quarter of its length from an end", "Outside the rod"],
    answer: 1,
    explanation: "For a uniform rod, mass is evenly distributed, so its centre of mass is at the midpoint."
  },
  {
    question: "Which condition is necessary for static equilibrium of a rigid body?",
    options: ["Zero resultant force and zero resultant torque", "Maximum speed and maximum acceleration", "Zero mass and zero volume", "Equal kinetic and potential energy"],
    answer: 0,
    explanation: "Static equilibrium requires both translational and rotational equilibrium."
  }
];

export default courseQuestions;