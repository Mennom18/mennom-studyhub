const phy102Questions = [
  {
    question: "What is the SI unit of electric charge?",
    options: ["Ampere", "Coulomb", "Volt", "Ohm"],
    answer: 1,
    explanation: "The coulomb (C) is the SI unit of electric charge."
  },
  {
    question: "Which particles carry a positive electric charge?",
    options: ["Electrons", "Neutrons", "Protons", "Photons"],
    answer: 2,
    explanation: "Protons carry positive electric charge, while electrons carry negative charge."
  },
  {
    question: "What is the magnitude of the charge on an electron?",
    options: ["1.6 × 10⁻¹⁹ C", "1.6 × 10⁻¹⁶ C", "9.1 × 10⁻³¹ C", "6.0 × 10²³ C"],
    answer: 0,
    explanation: "The magnitude of the elementary charge is approximately 1.6 × 10⁻¹⁹ coulomb."
  },
  {
    question: "What happens when two negatively charged bodies are brought close together?",
    options: ["They attract", "They repel", "They become neutral", "They produce heat only"],
    answer: 1,
    explanation: "Like electric charges repel each other, while unlike charges attract."
  },
  {
    question: "Which law describes the electrostatic force between two point charges?",
    options: ["Newton's law", "Ohm's law", "Coulomb's law", "Faraday's law"],
    answer: 2,
    explanation: "Coulomb's law states that the force between two point charges is proportional to the product of their charges and inversely proportional to the square of their separation."
  },
  {
    question: "According to Coulomb's law, if the distance between two charges is doubled, the force becomes:",
    options: ["Twice as large", "Four times as large", "Half as large", "One-quarter as large"],
    answer: 3,
    explanation: "The electrostatic force varies inversely with the square of distance. Doubling the distance reduces the force to one-quarter."
  },
  {
    question: "What is an electric field?",
    options: ["A region where electric charges experience force", "A region containing only magnets", "A region without matter", "A region of constant temperature"],
    answer: 0,
    explanation: "An electric field is a region in which an electric charge experiences an electric force."
  },
  {
    question: "The SI unit of electric field strength is:",
    options: ["Coulomb", "Newton per coulomb", "Joule", "Ampere per metre"],
    answer: 1,
    explanation: "Electric field strength is force per unit positive test charge, measured in N/C."
  },
  {
    question: "The direction of an electric field at a point is defined as the direction of force on:",
    options: ["A negative test charge", "A neutral body", "A positive test charge", "A magnetic pole"],
    answer: 2,
    explanation: "By convention, the electric field points in the direction of the force on a positive test charge."
  },
  {
    question: "What is the electric field inside an ideal conductor in electrostatic equilibrium?",
    options: ["Maximum", "Infinite", "Equal to its surface charge", "Zero"],
    answer: 3,
    explanation: "Free charges redistribute until the electric field inside a conductor becomes zero in electrostatic equilibrium."
  },
  {
    question: "What is electric potential difference?",
    options: ["Work done per unit charge", "Charge per unit time", "Force per unit area", "Energy per unit mass"],
    answer: 0,
    explanation: "Potential difference is the work done per unit charge in moving a charge between two points."
  },
  {
    question: "The SI unit of electric potential difference is:",
    options: ["Ohm", "Volt", "Coulomb", "Watt"],
    answer: 1,
    explanation: "The volt (V) is the SI unit of electric potential difference."
  },
  {
    question: "A capacitor is primarily used to store:",
    options: ["Mechanical energy", "Magnetic poles", "Electric charge and electrical energy", "Sound energy"],
    answer: 2,
    explanation: "A capacitor stores electric charge on its plates and energy in the electric field between them."
  },
  {
    question: "The SI unit of capacitance is:",
    options: ["Tesla", "Henry", "Farad", "Weber"],
    answer: 2,
    explanation: "Capacitance is measured in farads (F)."
  },
  {
    question: "Capacitance is defined as the ratio of:",
    options: ["Voltage to current", "Charge to potential difference", "Resistance to current", "Energy to power"],
    answer: 1,
    explanation: "Capacitance is given by C = Q/V, where Q is charge and V is potential difference."
  },
  {
    question: "If a capacitor stores 12 C of charge at a potential difference of 4 V, its capacitance is:",
    options: ["2 F", "3 F", "4 F", "48 F"],
    answer: 1,
    explanation: "Using C = Q/V, C = 12/4 = 3 F."
  },
  {
    question: "When capacitors are connected in parallel, their equivalent capacitance is:",
    options: ["The sum of their capacitances", "The reciprocal of their sum", "Always zero", "Always less than the smallest capacitor"],
    answer: 0,
    explanation: "For capacitors in parallel, the equivalent capacitance is the sum of the individual capacitances."
  },
  {
    question: "Two capacitors of 2 F and 3 F are connected in parallel. Their equivalent capacitance is:",
    options: ["1.2 F", "2.5 F", "5 F", "6 F"],
    answer: 2,
    explanation: "In parallel, capacitances add: 2 F + 3 F = 5 F."
  },
  {
    question: "When capacitors are connected in series, the reciprocal of equivalent capacitance equals:",
    options: ["The sum of individual capacitances", "The sum of their reciprocals", "The product of their capacitances", "The difference between their capacitances"],
    answer: 1,
    explanation: "For capacitors in series, 1/Ceq = 1/C1 + 1/C2 + ... ."
  },
  {
    question: "What is the main function of a dielectric placed between capacitor plates?",
    options: ["To increase capacitance", "To eliminate all charge", "To convert charge into sound", "To reduce plate area"],
    answer: 0,
    explanation: "A dielectric increases the capacitance of a capacitor by reducing the effective electric field for a given charge."
  },
  {
    question: "Electric current is defined as the rate of flow of:",
    options: ["Energy", "Electric charge", "Resistance", "Voltage"],
    answer: 1,
    explanation: "Electric current is the amount of electric charge flowing per unit time."
  },
  {
    question: "The SI unit of electric current is:",
    options: ["Volt", "Coulomb", "Ampere", "Ohm"],
    answer: 2,
    explanation: "The ampere (A) is the SI unit of electric current."
  },
  {
    question: "A current of 2 A flows for 5 seconds. How much charge passes through the conductor?",
    options: ["2 C", "5 C", "7 C", "10 C"],
    answer: 3,
    explanation: "Using Q = It, Q = 2 × 5 = 10 C."
  },
  {
    question: "Which instrument is used to measure electric current?",
    options: ["Ammeter", "Voltmeter", "Barometer", "Thermometer"],
    answer: 0,
    explanation: "An ammeter measures electric current and is connected in series with the component."
  },
  {
    question: "Which instrument is used to measure potential difference?",
    options: ["Ammeter", "Voltmeter", "Galvanometer only", "Hydrometer"],
    answer: 1,
    explanation: "A voltmeter measures potential difference and is connected in parallel across a component."
  },
  {
    question: "Ohm's law states that, at constant temperature, current is directly proportional to:",
    options: ["Resistance", "Power", "Potential difference", "Length squared"],
    answer: 2,
    explanation: "Ohm's law states that V = IR, so current is directly proportional to voltage when resistance is constant."
  },
  {
    question: "A conductor has a resistance of 5 Ω and carries a current of 2 A. What is the voltage across it?",
    options: ["2.5 V", "5 V", "7 V", "10 V"],
    answer: 3,
    explanation: "Using V = IR, V = 2 × 5 = 10 V."
  },
  {
    question: "The SI unit of electrical resistance is:",
    options: ["Ohm", "Farad", "Tesla", "Watt"],
    answer: 0,
    explanation: "Resistance is measured in ohms (Ω)."
  },
  {
    question: "Electrical resistance of a uniform wire depends on:",
    options: ["Length and cross-sectional area", "Colour only", "Temperature of the surroundings only", "Mass only"],
    answer: 0,
    explanation: "Resistance depends on the wire's length, cross-sectional area, material resistivity and temperature."
  },
  {
    question: "The resistance of a wire is directly proportional to its:",
    options: ["Cross-sectional area", "Length", "Volume only", "Diameter squared"],
    answer: 1,
    explanation: "For a uniform wire, R = ρL/A. Increasing length increases resistance."
  },
  {
    question: "If the cross-sectional area of a wire is doubled while other factors remain constant, its resistance becomes:",
    options: ["Twice as large", "Four times as large", "Half as large", "Unchanged"],
    answer: 2,
    explanation: "Resistance is inversely proportional to cross-sectional area, so doubling the area halves the resistance."
  },
  {
    question: "What is the SI unit of resistivity?",
    options: ["Ω m", "Ω/m", "A m", "V/m"],
    answer: 0,
    explanation: "Resistivity is measured in ohm metres (Ω m)."
  },
  {
    question: "Two resistors of 4 Ω and 6 Ω are connected in series. Their total resistance is:",
    options: ["2 Ω", "10 Ω", "24 Ω", "1.5 Ω"],
    answer: 1,
    explanation: "Resistances in series add directly: 4 + 6 = 10 Ω."
  },
  {
    question: "Two resistors of 6 Ω each are connected in parallel. Their equivalent resistance is:",
    options: ["12 Ω", "6 Ω", "3 Ω", "1 Ω"],
    answer: 2,
    explanation: "For two equal resistors in parallel, the equivalent resistance is half of either resistance: 6/2 = 3 Ω."
  },
  {
    question: "In a series circuit, which quantity is the same through every resistor?",
    options: ["Voltage", "Power", "Resistance", "Current"],
    answer: 3,
    explanation: "The same current flows through all components connected in series."
  },
  {
    question: "In a parallel circuit, which quantity is the same across each branch?",
    options: ["Potential difference", "Current", "Resistance", "Power"],
    answer: 0,
    explanation: "Every branch in a parallel circuit has the same potential difference across it."
  },
  {
    question: "Kirchhoff's current law is based on the conservation of:",
    options: ["Energy", "Electric charge", "Momentum", "Mass"],
    answer: 1,
    explanation: "Kirchhoff's current law states that the total current entering a junction equals the total current leaving it, reflecting charge conservation."
  },
  {
    question: "Kirchhoff's voltage law states that the algebraic sum of potential differences around a closed loop is:",
    options: ["One", "Equal to the resistance", "Zero", "Always positive"],
    answer: 2,
    explanation: "Kirchhoff's voltage law follows from energy conservation and states that the net voltage change around a closed loop is zero."
  },
  {
    question: "What is the electromotive force (emf) of a cell?",
    options: ["Its internal resistance", "Charge stored in it", "Current flowing through it", "Energy supplied per unit charge"],
    answer: 3,
    explanation: "Emf is the energy supplied by a source per unit charge passing through it."
  },
  {
    question: "A cell has an emf of 12 V and an internal resistance of 1 Ω. If it supplies 2 A, its terminal voltage is:",
    options: ["10 V", "12 V", "14 V", "24 V"],
    answer: 0,
    explanation: "For a discharging cell, terminal voltage V = E - Ir = 12 - (2 × 1) = 10 V."
  },
  {
    question: "Electrical power is the rate at which electrical energy is:",
    options: ["Stored only", "Transferred or converted", "Destroyed", "Measured as resistance"],
    answer: 1,
    explanation: "Power is the rate of energy transfer or conversion."
  },
  {
    question: "The SI unit of power is:",
    options: ["Joule", "Volt", "Watt", "Coulomb"],
    answer: 2,
    explanation: "The watt (W) is the SI unit of power and is equal to one joule per second."
  },
  {
    question: "A device operates at 12 V and draws 3 A. Its electrical power is:",
    options: ["4 W", "9 W", "15 W", "36 W"],
    answer: 3,
    explanation: "Using P = VI, P = 12 × 3 = 36 W."
  },
  {
    question: "Which formula gives the electrical energy consumed by a device?",
    options: ["E = Pt", "E = P/t", "E = V/I", "E = IR"],
    answer: 0,
    explanation: "Electrical energy is power multiplied by time: E = Pt."
  },
  {
    question: "A 100 W bulb operates for 10 seconds. How much energy does it consume?",
    options: ["10 J", "100 J", "1,000 J", "10,000 J"],
    answer: 2,
    explanation: "Energy = power × time = 100 × 10 = 1,000 J."
  },
  {
    question: "The magnetic field around a long straight current-carrying wire consists of:",
    options: ["Straight parallel lines", "Concentric circles", "Radial lines only", "Elliptical waves"],
    answer: 1,
    explanation: "The magnetic field lines around a long straight current-carrying conductor form concentric circles."
  },
  {
    question: "Which rule can be used to determine the direction of the magnetic field around a straight current-carrying wire?",
    options: ["Right-hand grip rule", "Newton's third law", "Snell's law", "Hooke's law"],
    answer: 0,
    explanation: "The right-hand grip rule gives the direction of the magnetic field around a current-carrying wire."
  },
  {
    question: "The SI unit of magnetic flux density is:",
    options: ["Weber", "Tesla", "Henry", "Farad"],
    answer: 1,
    explanation: "Magnetic flux density is measured in teslas (T)."
  },
  {
    question: "A magnetic field can exert a force on:",
    options: ["A stationary electric charge in every case", "A moving electric charge", "A neutral object regardless of its properties", "A body with no interaction with the field"],
    answer: 1,
    explanation: "A magnetic field exerts a magnetic force on a moving charge, depending on its velocity and direction relative to the field."
  },
  {
    question: "The magnetic force on a moving charge is greatest when its velocity is:",
    options: ["Parallel to the magnetic field", "Opposite to the magnetic field", "Perpendicular to the magnetic field", "Zero"],
    answer: 2,
    explanation: "The magnetic force is F = qvB sin θ, which is greatest when θ = 90°."
  },
  {
    question: "A charged particle moving parallel to a uniform magnetic field experiences what magnetic force?",
    options: ["Maximum force", "Half the maximum force", "A force equal to its weight", "Zero magnetic force"],
    answer: 3,
    explanation: "When velocity is parallel to the field, θ = 0° and sin 0° = 0, so the magnetic force is zero."
  },
  {
    question: "What is the force on a current-carrying conductor in a magnetic field given by, when the conductor is perpendicular to the field?",
    options: ["F = BIL", "F = IR", "F = VQ", "F = mc²"],
    answer: 0,
    explanation: "The force on a straight current-carrying conductor is F = BIL sin θ. For a perpendicular conductor, sin 90° = 1."
  },
  {
    question: "What is the magnetic field inside a long ideal solenoid approximately like?",
    options: ["Zero everywhere", "Uniform and parallel to its axis", "Random in direction", "Circular around every point"],
    answer: 1,
    explanation: "Inside a long solenoid, the magnetic field is approximately uniform and directed along its axis."
  },
  {
    question: "Which material is commonly used as a core in an electromagnet?",
    options: ["Wood", "Plastic", "Soft iron", "Glass"],
    answer: 2,
    explanation: "Soft iron is commonly used because it is easily magnetised and demagnetised."
  },
  {
    question: "Electromagnetic induction is the production of an emf due to a change in:",
    options: ["Temperature only", "Mass", "Density", "Magnetic flux linkage"],
    answer: 3,
    explanation: "Electromagnetic induction occurs when magnetic flux linkage through a circuit changes."
  },
  {
    question: "Which scientist is associated with the discovery of electromagnetic induction?",
    options: ["Michael Faraday", "Isaac Newton", "James Watt", "Galileo Galilei"],
    answer: 0,
    explanation: "Michael Faraday discovered electromagnetic induction in the nineteenth century."
  },
  {
    question: "Faraday's law states that induced emf is proportional to the:",
    options: ["Resistance of the coil only", "Rate of change of magnetic flux linkage", "Mass of the magnet", "Temperature of the wire"],
    answer: 1,
    explanation: "Faraday's law states that the magnitude of induced emf depends on the rate of change of magnetic flux linkage."
  },
  {
    question: "Lenz's law determines the direction of:",
    options: ["Gravitational force", "Electric resistance", "Induced current", "Sound waves"],
    answer: 2,
    explanation: "Lenz's law states that the induced current flows in a direction that opposes the change in magnetic flux producing it."
  },
  {
    question: "A transformer operates on the principle of:",
    options: ["Electrostatic attraction", "Chemical reaction", "Direct heating", "Mutual electromagnetic induction"],
    answer: 3,
    explanation: "A transformer transfers energy between coils through mutual electromagnetic induction."
  },
  {
    question: "A transformer can normally operate with:",
    options: ["Alternating current", "Steady direct current only", "No current", "Static electric charge only"],
    answer: 0,
    explanation: "A transformer requires changing magnetic flux, which is normally produced by alternating current."
  },
  {
    question: "A step-up transformer increases:",
    options: ["Current only", "Voltage", "Frequency", "The total energy supplied"],
    answer: 1,
    explanation: "A step-up transformer increases the output voltage while reducing current in an ideal transformer."
  },
  {
    question: "An ideal transformer has 100 turns in its primary coil and 500 turns in its secondary coil. If the primary voltage is 20 V, the secondary voltage is:",
    options: ["4 V", "20 V", "100 V", "500 V"],
    answer: 2,
    explanation: "Using Vs/Vp = Ns/Np, Vs = 20 × 500/100 = 100 V."
  },
  {
    question: "What is the frequency of a standard alternating current that completes 50 cycles per second?",
    options: ["25 Hz", "100 Hz", "5 Hz", "50 Hz"],
    answer: 3,
    explanation: "Frequency is the number of cycles per second, so 50 cycles per second is 50 Hz."
  },
  {
    question: "The SI unit of frequency is:",
    options: ["Hertz", "Second", "Metre", "Newton"],
    answer: 0,
    explanation: "Frequency is measured in hertz (Hz), equivalent to cycles per second."
  },
  {
    question: "The RMS value of an alternating sinusoidal voltage is approximately:",
    options: ["Equal to its peak value", "0.707 times its peak value", "Twice its peak value", "Half its peak value"],
    answer: 1,
    explanation: "For a sinusoidal voltage, Vrms = Vpeak/√2, approximately 0.707 Vpeak."
  },
  {
    question: "What is the angular frequency of an alternating current with frequency f?",
    options: ["ω = f/2π", "ω = 2f", "ω = 2πf", "ω = π/f"],
    answer: 2,
    explanation: "Angular frequency is related to ordinary frequency by ω = 2πf."
  },
  {
    question: "A wave is a disturbance that transfers:",
    options: ["Matter permanently from one point to another", "Mass only", "Electric charge only", "Energy from one place to another"],
    answer: 3,
    explanation: "Waves transfer energy without requiring a net transfer of matter."
  },
  {
    question: "Which of the following is a transverse wave?",
    options: ["Light wave", "Sound wave in air", "Compression wave in a spring", "Sound wave in water"],
    answer: 0,
    explanation: "Light is an electromagnetic transverse wave, with oscillations perpendicular to its direction of propagation."
  },
  {
    question: "In a longitudinal wave, particles of the medium vibrate:",
    options: ["Perpendicular to the direction of travel", "Parallel to the direction of travel", "In circular paths only", "Without moving"],
    answer: 1,
    explanation: "In a longitudinal wave, particle vibrations are parallel to the direction in which the wave travels."
  },
  {
    question: "The distance between two successive crests of a wave is called:",
    options: ["Amplitude", "Frequency", "Wavelength", "Period"],
    answer: 2,
    explanation: "Wavelength is the distance between two successive points in phase, such as adjacent crests."
  },
  {
    question: "The SI unit of wavelength is:",
    options: ["Hertz", "Second", "Newton", "Metre"],
    answer: 3,
    explanation: "Wavelength is a distance, so its SI unit is the metre."
  },
  {
    question: "The number of complete oscillations made per second is called:",
    options: ["Frequency", "Amplitude", "Wavelength", "Velocity"],
    answer: 0,
    explanation: "Frequency measures the number of complete cycles or oscillations per second."
  },
  {
    question: "A wave has a frequency of 5 Hz and a wavelength of 2 m. Its speed is:",
    options: ["2.5 m/s", "10 m/s", "7 m/s", "15 m/s"],
    answer: 1,
    explanation: "Wave speed v = fλ = 5 × 2 = 10 m/s."
  },
  {
    question: "The time taken to complete one full oscillation is called:",
    options: ["Amplitude", "Frequency", "Period", "Wavelength"],
    answer: 2,
    explanation: "The period is the time taken for one complete cycle."
  },
  {
    question: "The relationship between period T and frequency f is:",
    options: ["T = f", "T = f²", "T = 2f", "T = 1/f"],
    answer: 3,
    explanation: "Period and frequency are reciprocals: T = 1/f."
  },
  {
    question: "Sound waves cannot travel through:",
    options: ["A vacuum", "Water", "Air", "Steel"],
    answer: 0,
    explanation: "Sound is a mechanical wave and requires a material medium for propagation."
  },
  {
    question: "The pitch of a sound mainly depends on its:",
    options: ["Amplitude", "Frequency", "Speed", "Intensity only"],
    answer: 1,
    explanation: "Higher frequency is perceived as higher pitch."
  },
  {
    question: "The loudness of a sound is mainly related to its:",
    options: ["Wavelength", "Frequency only", "Amplitude or intensity", "Speed in a vacuum"],
    answer: 2,
    explanation: "Loudness is related to sound intensity, which increases with wave amplitude."
  },
  {
    question: "The approximate speed of sound in air at room temperature is:",
    options: ["30 m/s", "150 m/s", "3,000 m/s", "340 m/s"],
    answer: 3,
    explanation: "The speed of sound in air at room temperature is approximately 340 m/s."
  },
  {
    question: "The bending of waves around obstacles or through openings is called:",
    options: ["Diffraction", "Reflection", "Polarisation", "Dispersion"],
    answer: 0,
    explanation: "Diffraction is the spreading or bending of waves around obstacles and through openings."
  },
  {
    question: "The superposition of two or more waves produces:",
    options: ["Refraction only", "Interference", "Conduction", "Evaporation"],
    answer: 1,
    explanation: "Interference occurs when waves overlap and combine through superposition."
  },
  {
    question: "Constructive interference occurs when two waves meet:",
    options: ["Exactly out of phase", "With unrelated frequencies only", "In phase", "At right angles only"],
    answer: 2,
    explanation: "Constructive interference occurs when waves meet in phase, producing a larger resultant amplitude."
  },
  {
    question: "Destructive interference occurs when two equal-amplitude waves meet:",
    options: ["In phase", "With identical displacement", "At the same crest", "In opposite phase"],
    answer: 3,
    explanation: "Equal-amplitude waves in opposite phase can cancel one another, producing zero resultant displacement."
  },
  {
    question: "The bouncing back of light from a surface is called:",
    options: ["Reflection", "Refraction", "Diffraction", "Absorption"],
    answer: 0,
    explanation: "Reflection occurs when light returns into the original medium after striking a surface."
  },
  {
    question: "According to the law of reflection, the angle of incidence is:",
    options: ["Twice the angle of reflection", "Equal to the angle of reflection", "Always 90°", "Always zero"],
    answer: 1,
    explanation: "The law of reflection states that the angle of incidence equals the angle of reflection, measured from the normal."
  },
  {
    question: "The bending of light as it passes from one medium into another is called:",
    options: ["Reflection", "Interference", "Refraction", "Polarisation"],
    answer: 2,
    explanation: "Refraction is the change in direction of light due to a change in speed as it enters a different medium."
  },
  {
    question: "The refractive index of a medium is defined as:",
    options: ["The speed of light in the medium divided by its speed in vacuum", "The speed of sound divided by the speed of light", "The speed of light in vacuum divided by its speed in the medium", "The wavelength divided by frequency"],
    answer: 2,
    explanation: "The refractive index is n = c/v, where c is the speed of light in vacuum and v is its speed in the medium."
  },
  {
    question: "Snell's law relates the angles of incidence and refraction to:",
    options: ["The masses of the media", "The temperatures of the media", "The electrical resistance of the media", "The refractive indices of the media"],
    answer: 3,
    explanation: "Snell's law is n₁ sin θ₁ = n₂ sin θ₂."
  },
  {
    question: "When light travels from a denser optical medium into a less dense optical medium, it generally bends:",
    options: ["Away from the normal", "Towards the normal", "Along the normal in every case", "Backwards"],
    answer: 0,
    explanation: "Light speeds up when it enters a less optically dense medium and bends away from the normal, unless it travels along the normal."
  },
  {
    question: "Total internal reflection can occur when light travels:",
    options: ["From a less dense to a denser medium at any angle", "From a denser to a less dense medium at an angle greater than the critical angle", "From air into glass at every angle", "Only through a vacuum"],
    answer: 1,
    explanation: "Total internal reflection requires light to travel from a higher to a lower refractive index and strike the boundary above the critical angle."
  },
  {
    question: "Which optical device uses total internal reflection to transmit light?",
    options: ["Plane mirror", "Magnifying glass", "Optical fibre", "Pinhole camera"],
    answer: 2,
    explanation: "Optical fibres guide light through repeated total internal reflection."
  },
  {
    question: "A convex lens is also known as a:",
    options: ["Diverging lens", "Plane lens", "Reflecting lens", "Converging lens"],
    answer: 3,
    explanation: "A convex lens brings parallel rays of light together at a focal point."
  },
  {
    question: "A concave lens is also known as a:",
    options: ["Diverging lens", "Converging lens", "Cylindrical mirror", "Plane mirror"],
    answer: 0,
    explanation: "A concave lens spreads parallel light rays apart and is therefore called a diverging lens."
  },
  {
    question: "The SI unit of the focal length of a lens is:",
    options: ["Dioptre", "Metre", "Hertz", "Watt"],
    answer: 1,
    explanation: "Focal length is a distance and is measured in metres."
  },
  {
    question: "The power of a lens is measured in:",
    options: ["Metres", "Joules", "Dioptres", "Newtons"],
    answer: 2,
    explanation: "Lens power is measured in dioptres and equals the reciprocal of focal length in metres."
  },
  {
    question: "A converging lens has a focal length of 0.5 m. Its power is:",
    options: ["0.5 D", "1 D", "1.5 D", "2 D"],
    answer: 3,
    explanation: "Power P = 1/f = 1/0.5 = 2 dioptres."
  },
  {
    question: "Which type of mirror is commonly used as a shaving mirror?",
    options: ["Concave mirror", "Plane mirror", "Convex mirror", "Parabolic mirror only"],
    answer: 0,
    explanation: "A concave mirror can produce an enlarged, upright virtual image when the face is placed within its focal length."
  },
  {
    question: "Which mirror is commonly used as a vehicle's side-view mirror?",
    options: ["Concave mirror", "Convex mirror", "Plane mirror only", "Spherical concave mirror"],
    answer: 1,
    explanation: "A convex mirror provides a wider field of view and forms upright, diminished images."
  },
  {
    question: "The splitting of white light into its component colours is called:",
    options: ["Reflection", "Interference", "Dispersion", "Diffraction"],
    answer: 2,
    explanation: "Dispersion occurs because different wavelengths of light are refracted by different amounts in a medium."
  },
  {
    question: "Which colour of visible light has the longest wavelength?",
    options: ["Violet", "Blue", "Green", "Red"],
    answer: 3,
    explanation: "Red light has the longest wavelength in the visible spectrum, while violet has the shortest."
  },
  {
    question: "Which phenomenon demonstrates that light is a transverse wave?",
    options: ["Polarisation", "Reflection", "Refraction", "Absorption"],
    answer: 0,
    explanation: "Polarisation is a characteristic property of transverse waves and demonstrates the transverse nature of light."
  },
  {
    question: "The approximate speed of light in a vacuum is:",
    options: ["3 × 10⁶ m/s", "3 × 10⁸ m/s", "3 × 10¹⁰ m/s", "3 × 10⁴ m/s"],
    answer: 1,
    explanation: "The speed of light in vacuum is approximately 3.0 × 10⁸ metres per second."
  },
  {
    question: "Heat is a form of energy transferred because of a difference in:",
    options: ["Mass", "Density", "Temperature", "Volume"],
    answer: 2,
    explanation: "Heat flows spontaneously from a region of higher temperature to a region of lower temperature."
  },
  {
    question: "The SI unit of heat energy is:",
    options: ["Watt", "Kelvin", "Celsius", "Joule"],
    answer: 3,
    explanation: "Heat is energy, and its SI unit is the joule (J)."
  },
  {
    question: "The SI unit of temperature is:",
    options: ["Kelvin", "Joule", "Coulomb", "Watt"],
    answer: 0,
    explanation: "The kelvin (K) is the SI base unit of thermodynamic temperature."
  },
  {
    question: "The quantity of heat required to raise the temperature of a unit mass of a substance by one degree is called:",
    options: ["Latent heat", "Specific heat capacity", "Thermal conductivity", "Heat flux"],
    answer: 1,
    explanation: "Specific heat capacity is the heat required to raise the temperature of one kilogram of a substance by one kelvin."
  },
  {
    question: "Which formula is used to calculate heat gained or lost when temperature changes without a change of state?",
    options: ["Q = mcΔT", "Q = IV", "Q = m/v", "Q = Fd"],
    answer: 0,
    explanation: "The heat energy transferred is Q = mcΔT, where m is mass, c is specific heat capacity and ΔT is temperature change."
  },
  {
    question: "What is latent heat?",
    options: ["Heat that always raises temperature", "Heat transferred during a change of state without a temperature change", "Heat produced only by electricity", "Heat stored in a vacuum"],
    answer: 1,
    explanation: "Latent heat is energy absorbed or released during a change of state without a change in temperature."
  },
  {
    question: "Which mode of heat transfer can occur through a vacuum?",
    options: ["Conduction", "Convection", "Radiation", "All three equally"],
    answer: 2,
    explanation: "Radiation transfers energy through electromagnetic waves and does not require a material medium."
  },
  {
    question: "Conduction is the main mode of heat transfer in:",
    options: ["A vacuum", "Moving fluids only", "Outer space", "Solids"],
    answer: 3,
    explanation: "Conduction transfers heat through particle interactions and is particularly effective in solids."
  },
  {
    question: "Convection mainly occurs in:",
    options: ["Liquids and gases", "A vacuum", "Perfectly rigid solids only", "Empty space"],
    answer: 0,
    explanation: "Convection transfers heat through the bulk movement of fluids such as liquids and gases."
  },
  {
    question: "The expansion of most substances when heated is known as:",
    options: ["Thermal contraction", "Thermal expansion", "Condensation", "Sublimation"],
    answer: 1,
    explanation: "Thermal expansion is the increase in dimensions that usually occurs when a material is heated."
  },
  {
    question: "Boyle's law states that for a fixed mass of gas at constant temperature:",
    options: ["Pressure is directly proportional to volume", "Pressure is proportional to temperature", "Pressure is inversely proportional to volume", "Volume is always constant"],
    answer: 2,
    explanation: "Boyle's law states that pressure multiplied by volume remains constant for a fixed mass of gas at constant temperature."
  },
  {
    question: "Charles's law states that at constant pressure, the volume of a fixed mass of gas is directly proportional to its:",
    options: ["Pressure", "Density", "Mass", "Absolute temperature"],
    answer: 3,
    explanation: "Charles's law states that gas volume is directly proportional to absolute temperature when pressure is constant."
  },
  {
    question: "The ideal gas equation is:",
    options: ["PV = nRT", "P = IV", "F = ma", "V = IR"],
    answer: 0,
    explanation: "The ideal gas equation relates pressure, volume, amount of gas and absolute temperature."
  },
  {
    question: "The first law of thermodynamics expresses the conservation of:",
    options: ["Electric charge", "Energy", "Momentum only", "Volume"],
    answer: 1,
    explanation: "The first law of thermodynamics states that energy is conserved during thermodynamic processes."
  },
  {
    question: "In a heat engine, some absorbed heat is converted into:",
    options: ["Mass", "Electric charge", "Useful work", "Temperature only"],
    answer: 2,
    explanation: "A heat engine converts part of the heat energy supplied to it into useful mechanical work."
  }
];

export default phy102Questions;