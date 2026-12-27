const phy104Questions = [
  {
    question: "Which of the following best describes simple harmonic motion?",
    options: [
      "Motion with constant velocity",
      "Motion in which acceleration is proportional to displacement and directed towards equilibrium",
      "Motion with constant acceleration in one direction",
      "Motion along a straight line at constant speed"
    ],
    answer: 1,
    explanation: "In simple harmonic motion, acceleration is proportional to displacement from equilibrium and acts in the opposite direction."
  },
  {
    question: "The SI unit of frequency is:",
    options: ["Metre", "Hertz", "Second", "Newton"],
    answer: 1,
    explanation: "Frequency is measured in hertz (Hz), equivalent to cycles per second."
  },
  {
    question: "The period of a wave is the:",
    options: [
      "Distance between two crests",
      "Number of cycles per second",
      "Time taken to complete one cycle",
      "Maximum displacement from equilibrium"
    ],
    answer: 2,
    explanation: "The period is the time required for one complete oscillation or wave cycle."
  },
  {
    question: "A body makes 20 oscillations in 5 seconds. Its frequency is:",
    options: ["2 Hz", "4 Hz", "5 Hz", "10 Hz"],
    answer: 1,
    explanation: "Frequency = number of oscillations / time = 20 / 5 = 4 Hz."
  },
  {
    question: "The relationship between period T and frequency f is:",
    options: ["T = f", "T = 1/f", "T = f²", "T = 2f"],
    answer: 1,
    explanation: "Period and frequency are reciprocals: T = 1/f."
  },
  {
    question: "The maximum displacement of an oscillating body from its equilibrium position is called:",
    options: ["Frequency", "Amplitude", "Wavelength", "Phase"],
    answer: 1,
    explanation: "Amplitude is the maximum displacement from the equilibrium position."
  },
  {
    question: "The time period of a simple pendulum depends primarily on:",
    options: [
      "Mass of the bob",
      "Colour of the bob",
      "Length of the pendulum and gravitational acceleration",
      "Material of the bob"
    ],
    answer: 2,
    explanation: "For small oscillations, T = 2π√(L/g), where L is length and g is gravitational acceleration."
  },
  {
    question: "If the length of a simple pendulum is increased four times, its period becomes:",
    options: [
      "Twice the original period",
      "Four times the original period",
      "Half the original period",
      "One-quarter of the original period"
    ],
    answer: 0,
    explanation: "Since T is proportional to √L, quadrupling the length doubles the period."
  },
  {
    question: "For small oscillations, the period of a simple pendulum is independent of:",
    options: [
      "Its length",
      "Gravitational acceleration",
      "Mass of the bob",
      "The local value of gravity"
    ],
    answer: 2,
    explanation: "The pendulum period formula contains length and gravitational acceleration, but not mass."
  },
  {
    question: "The restoring force in simple harmonic motion is:",
    options: [
      "Constant",
      "Proportional to displacement and opposite in direction",
      "Always zero",
      "Proportional to velocity"
    ],
    answer: 1,
    explanation: "The restoring force follows F = -kx, where the negative sign indicates that it acts towards equilibrium."
  },
  {
    question: "The total mechanical energy of an ideal undamped harmonic oscillator is:",
    options: [
      "Constant",
      "Always increasing",
      "Always decreasing",
      "Always zero"
    ],
    answer: 0,
    explanation: "In an ideal undamped oscillator, energy continuously changes between kinetic and potential forms while total mechanical energy remains constant."
  },
  {
    question: "At the equilibrium position of a simple harmonic oscillator, its speed is:",
    options: [
      "Zero",
      "Maximum",
      "Minimum but not zero",
      "Always constant"
    ],
    answer: 1,
    explanation: "At equilibrium, potential energy is minimum and kinetic energy is maximum, so speed is greatest."
  },
  {
    question: "At maximum displacement in simple harmonic motion, the velocity is:",
    options: ["Maximum", "Zero", "Infinite", "Constant"],
    answer: 1,
    explanation: "The oscillator momentarily stops before reversing direction at either extreme position."
  },
  {
    question: "A spring has a force constant of 200 N/m and is stretched by 0.05 m. The restoring force magnitude is:",
    options: ["5 N", "10 N", "20 N", "40 N"],
    answer: 1,
    explanation: "Using F = kx = 200 × 0.05 = 10 N."
  },
  {
    question: "The period of a mass-spring system is given by:",
    options: [
      "2π√(m/k)",
      "2π√(k/m)",
      "√(mk)",
      "2πmk"
    ],
    answer: 0,
    explanation: "For an ideal spring-mass oscillator, T = 2π√(m/k)."
  },
  {
    question: "If the mass attached to a spring is increased four times, the period becomes:",
    options: [
      "Four times",
      "Twice",
      "Half",
      "One-quarter"
    ],
    answer: 1,
    explanation: "Since T is proportional to √m, multiplying the mass by four doubles the period."
  },
  {
    question: "Damping in an oscillating system causes:",
    options: [
      "Increasing amplitude",
      "Decreasing amplitude",
      "Increasing frequency without limit",
      "No change in motion"
    ],
    answer: 1,
    explanation: "Damping removes energy from an oscillator, causing its amplitude to decrease over time."
  },
  {
    question: "Resonance occurs when the driving frequency is:",
    options: [
      "Much smaller than the natural frequency",
      "Equal or very close to the natural frequency",
      "Always zero",
      "Twice the damping coefficient"
    ],
    answer: 1,
    explanation: "Resonance occurs when a periodic driving frequency matches or approaches a system's natural frequency."
  },
  {
    question: "Which of the following is an example of forced oscillation?",
    options: [
      "A freely swinging pendulum after being released",
      "A swing pushed periodically",
      "A stationary stone",
      "A falling object"
    ],
    answer: 1,
    explanation: "A swing pushed repeatedly by an external force undergoes forced oscillation."
  },
  {
    question: "The dimension of frequency is:",
    options: ["T", "T⁻¹", "L", "MLT⁻²"],
    answer: 1,
    explanation: "Frequency is the reciprocal of time, so its dimension is T⁻¹."
  },
  {
    question: "A wave transfers:",
    options: [
      "Matter permanently from one point to another",
      "Energy from one point to another",
      "Mass without energy",
      "Only particles"
    ],
    answer: 1,
    explanation: "Waves transfer energy through a medium or through space without requiring permanent transfer of matter."
  },
  {
    question: "In a transverse wave, particles of the medium vibrate:",
    options: [
      "Parallel to the direction of propagation",
      "Perpendicular to the direction of propagation",
      "In circular paths only",
      "Without any displacement"
    ],
    answer: 1,
    explanation: "In a transverse wave, particle vibration is perpendicular to the direction in which the wave travels."
  },
  {
    question: "In a longitudinal wave, particles vibrate:",
    options: [
      "Perpendicular to wave motion",
      "Parallel to wave motion",
      "At right angles to gravity",
      "Only vertically"
    ],
    answer: 1,
    explanation: "Longitudinal waves involve particle vibrations parallel to the direction of propagation."
  },
  {
    question: "Sound waves in air are mainly:",
    options: [
      "Transverse electromagnetic waves",
      "Longitudinal mechanical waves",
      "Radio waves",
      "Stationary light waves"
    ],
    answer: 1,
    explanation: "Sound travels through air as successive compressions and rarefactions, making it a longitudinal mechanical wave."
  },
  {
    question: "The speed of a wave is related to frequency and wavelength by:",
    options: ["v = f/λ", "v = fλ", "v = λ/f", "v = f + λ"],
    answer: 1,
    explanation: "Wave speed equals frequency multiplied by wavelength."
  },
  {
    question: "A wave has a frequency of 50 Hz and wavelength of 2 m. Its speed is:",
    options: ["25 m/s", "50 m/s", "100 m/s", "200 m/s"],
    answer: 2,
    explanation: "Using v = fλ = 50 × 2 = 100 m/s."
  },
  {
    question: "The distance between two successive crests is called:",
    options: ["Amplitude", "Frequency", "Wavelength", "Period"],
    answer: 2,
    explanation: "Wavelength is the distance between corresponding points on successive wave cycles, such as crest to crest."
  },
  {
    question: "The region of maximum pressure in a longitudinal wave is called:",
    options: ["Rarefaction", "Compression", "Node", "Crest"],
    answer: 1,
    explanation: "A compression is a region where particles are close together and pressure is relatively high."
  },
  {
    question: "The region of minimum pressure in a longitudinal wave is called:",
    options: ["Compression", "Rarefaction", "Antinode", "Crest"],
    answer: 1,
    explanation: "A rarefaction is a region where particles are farther apart and pressure is relatively low."
  },
  {
    question: "The pitch of a sound depends mainly on its:",
    options: ["Amplitude", "Frequency", "Intensity", "Speed"],
    answer: 1,
    explanation: "Higher-frequency sound is perceived as higher-pitched."
  },
  {
    question: "The loudness of sound is most closely related to its:",
    options: ["Amplitude or intensity", "Wavelength only", "Frequency only", "Speed only"],
    answer: 0,
    explanation: "Greater sound-wave amplitude generally corresponds to greater intensity and perceived loudness."
  },
  {
    question: "The approximate range of hearing for a healthy young human is:",
    options: [
      "2–200 Hz",
      "20–20,000 Hz",
      "200–200,000 Hz",
      "0–10 Hz"
    ],
    answer: 1,
    explanation: "Human hearing is commonly described as extending from about 20 Hz to 20,000 Hz."
  },
  {
    question: "Sound with a frequency above 20,000 Hz is called:",
    options: ["Infrasound", "Ultrasound", "Audible sound", "Radio sound"],
    answer: 1,
    explanation: "Ultrasound refers to sound waves with frequencies above the typical upper limit of human hearing."
  },
  {
    question: "Sound with a frequency below 20 Hz is called:",
    options: ["Ultrasound", "Infrasound", "Supersonic sound", "Microwave sound"],
    answer: 1,
    explanation: "Infrasound refers to sound waves below the typical lower limit of human hearing."
  },
  {
    question: "An echo is produced by:",
    options: [
      "Refraction of sound",
      "Reflection of sound",
      "Absorption of sound",
      "Polarisation of sound"
    ],
    answer: 1,
    explanation: "An echo occurs when sound reflects from a surface and returns to the listener."
  },
  {
    question: "The phenomenon in which two or more waves combine is called:",
    options: ["Interference", "Evaporation", "Conduction", "Ionisation"],
    answer: 0,
    explanation: "Interference is the result of superposition of two or more waves."
  },
  {
    question: "Constructive interference occurs when waves meet:",
    options: [
      "Out of phase by half a cycle",
      "In phase",
      "At unrelated frequencies only",
      "With zero amplitude"
    ],
    answer: 1,
    explanation: "Waves meeting in phase reinforce each other, producing a larger resultant amplitude."
  },
  {
    question: "Destructive interference occurs when two equal-amplitude waves meet:",
    options: [
      "In phase",
      "Exactly out of phase",
      "At the same crest",
      "With identical displacement"
    ],
    answer: 1,
    explanation: "Equal-amplitude waves exactly out of phase cancel one another."
  },
  {
    question: "The bending of waves around obstacles is called:",
    options: ["Reflection", "Diffraction", "Refraction", "Dispersion"],
    answer: 1,
    explanation: "Diffraction is the spreading or bending of waves around obstacles or through openings."
  },
  {
    question: "The change in direction of a wave due to a change in speed between media is called:",
    options: ["Reflection", "Refraction", "Interference", "Polarisation"],
    answer: 1,
    explanation: "Refraction occurs when a wave enters a different medium and its speed changes, often changing its direction."
  },
  {
    question: "The principle of superposition states that the resultant displacement is:",
    options: [
      "The product of individual displacements",
      "The algebraic sum of individual displacements",
      "Always zero",
      "The average frequency"
    ],
    answer: 1,
    explanation: "When waves overlap, the resultant displacement is the algebraic sum of their individual displacements."
  },
  {
    question: "A stationary wave is formed by the superposition of two waves:",
    options: [
      "With different frequencies travelling in the same direction",
      "Of the same frequency and amplitude travelling in opposite directions",
      "With unrelated wavelengths",
      "Travelling in perpendicular directions only"
    ],
    answer: 1,
    explanation: "Two waves of the same frequency and amplitude travelling in opposite directions can produce a stationary wave."
  },
  {
    question: "A point of zero displacement in a stationary wave is called:",
    options: ["Antinode", "Node", "Crest", "Focus"],
    answer: 1,
    explanation: "A node is a point where the resultant displacement remains zero."
  },
  {
    question: "A point of maximum displacement in a stationary wave is called:",
    options: ["Node", "Antinode", "Trough", "Origin"],
    answer: 1,
    explanation: "An antinode is a point where the stationary wave has maximum amplitude."
  },
  {
    question: "The speed of sound in air generally increases when:",
    options: [
      "Temperature increases",
      "Temperature decreases",
      "Air pressure becomes zero",
      "Frequency decreases"
    ],
    answer: 0,
    explanation: "In air, sound travels faster at higher temperatures because the molecules move faster."
  },
  {
    question: "The Doppler effect refers to the apparent change in:",
    options: [
      "Mass of a source",
      "Frequency due to relative motion between source and observer",
      "Amplitude due to reflection only",
      "Wavelength due to temperature only"
    ],
    answer: 1,
    explanation: "Relative motion between a wave source and an observer changes the observed frequency."
  },
  {
    question: "Which electromagnetic wave has the longest wavelength?",
    options: ["Gamma rays", "X-rays", "Visible light", "Radio waves"],
    answer: 3,
    explanation: "Radio waves occupy the long-wavelength end of the electromagnetic spectrum."
  },
  {
    question: "Which electromagnetic radiation has the highest frequency?",
    options: ["Radio waves", "Infrared", "Visible light", "Gamma rays"],
    answer: 3,
    explanation: "Gamma rays have the highest frequencies and photon energies in the electromagnetic spectrum."
  },
  {
    question: "All electromagnetic waves travel in vacuum at approximately:",
    options: [
      "3 × 10⁶ m/s",
      "3 × 10⁸ m/s",
      "3 × 10¹⁰ m/s",
      "3 × 10⁴ m/s"
    ],
    answer: 1,
    explanation: "The speed of electromagnetic radiation in vacuum is approximately 3 × 10⁸ m/s."
  },
  {
    question: "The phenomenon that demonstrates the wave nature of light is:",
    options: [
      "Interference",
      "Photoelectric emission only",
      "Radioactive decay",
      "Nuclear fission"
    ],
    answer: 0,
    explanation: "Interference is a characteristic wave phenomenon and provides evidence for the wave nature of light."
  },
  {
    question: "The bending of light as it passes from one medium into another is:",
    options: ["Reflection", "Refraction", "Diffraction only", "Absorption"],
    answer: 1,
    explanation: "Refraction occurs because the speed of light changes when it enters a different optical medium."
  },
  {
    question: "The law of reflection states that:",
    options: [
      "Angle of incidence equals angle of reflection",
      "Angle of incidence is always twice the angle of reflection",
      "The reflected ray is always parallel to the surface",
      "The angle of reflection is always zero"
    ],
    answer: 0,
    explanation: "The angle of incidence equals the angle of reflection, measured from the normal."
  },
  {
    question: "The normal to a reflecting surface is a line:",
    options: [
      "Parallel to the surface",
      "Perpendicular to the surface",
      "At 45 degrees to the surface in every case",
      "Along the reflected ray"
    ],
    answer: 1,
    explanation: "The normal is an imaginary line perpendicular to the surface at the point of incidence."
  },
  {
    question: "The refractive index of a medium is defined as:",
    options: [
      "Speed in medium divided by speed in vacuum",
      "Speed in vacuum divided by speed in medium",
      "Wavelength multiplied by frequency",
      "Mass divided by volume"
    ],
    answer: 1,
    explanation: "Absolute refractive index is n = c/v, where c is light speed in vacuum and v is light speed in the medium."
  },
  {
    question: "If the speed of light in a medium is 2 × 10⁸ m/s, its refractive index is:",
    options: ["1.0", "1.2", "1.5", "2.0"],
    answer: 2,
    explanation: "n = c/v = (3 × 10⁸)/(2 × 10⁸) = 1.5."
  },
  {
    question: "Snell's law is expressed as:",
    options: [
      "n₁ sin θ₁ = n₂ sin θ₂",
      "n₁ cos θ₁ = n₂ cos θ₂",
      "n₁θ₁ = n₂θ₂",
      "n₁ + n₂ = θ₁ + θ₂"
    ],
    answer: 0,
    explanation: "Snell's law relates the refractive indices and angles of incidence and refraction."
  },
  {
    question: "When light passes from air into glass, it generally:",
    options: [
      "Speeds up and bends away from the normal",
      "Slows down and bends towards the normal",
      "Stops completely",
      "Changes into sound"
    ],
    answer: 1,
    explanation: "Glass has a higher refractive index than air, so light slows down and normally bends towards the normal."
  },
  {
    question: "Total internal reflection can occur when light travels:",
    options: [
      "From a less optically dense medium to a denser medium",
      "From a denser medium to a less dense medium at an angle greater than the critical angle",
      "Only through a vacuum",
      "At normal incidence from air into glass"
    ],
    answer: 1,
    explanation: "Total internal reflection requires travel from higher to lower refractive index and an incidence angle greater than the critical angle."
  },
  {
    question: "Optical fibres work mainly by:",
    options: [
      "Diffraction",
      "Total internal reflection",
      "Photoelectric emission",
      "Magnetic induction"
    ],
    answer: 1,
    explanation: "Optical fibres guide light along their cores through repeated total internal reflection."
  },
  {
    question: "A convex lens is also known as a:",
    options: [
      "Diverging lens",
      "Converging lens",
      "Plane lens",
      "Reflecting lens"
    ],
    answer: 1,
    explanation: "A convex lens brings parallel rays of light together at a focal point."
  },
  {
    question: "A concave lens is generally:",
    options: [
      "Converging",
      "Diverging",
      "A plane mirror",
      "A prism"
    ],
    answer: 1,
    explanation: "A concave lens spreads parallel incident rays apart and is therefore diverging."
  },
  {
    question: "The focal length of a lens is the distance between:",
    options: [
      "The lens and its optical centre",
      "The optical centre and principal focus",
      "Two surfaces of the lens",
      "The object and its image in every case"
    ],
    answer: 1,
    explanation: "The focal length is the distance from the optical centre of a thin lens to its principal focus."
  },
  {
    question: "The power of a lens is measured in:",
    options: ["Metres", "Dioptres", "Watts", "Newtons"],
    answer: 1,
    explanation: "Lens power is measured in dioptres and is the reciprocal of focal length in metres."
  },
  {
    question: "A converging lens has a focal length of 0.5 m. Its power is:",
    options: ["0.5 D", "1 D", "2 D", "5 D"],
    answer: 2,
    explanation: "P = 1/f = 1/0.5 = 2 dioptres."
  },
  {
    question: "A plane mirror forms an image that is:",
    options: [
      "Real and inverted",
      "Virtual, upright and the same size as the object",
      "Real and enlarged",
      "Virtual and always smaller"
    ],
    answer: 1,
    explanation: "A plane mirror forms a virtual, upright image with the same size as the object."
  },
  {
    question: "A convex mirror is commonly used as a vehicle rear-view mirror because it:",
    options: [
      "Forms enlarged real images",
      "Provides a wider field of view",
      "Absorbs all incident light",
      "Produces no image"
    ],
    answer: 1,
    explanation: "Convex mirrors produce diminished upright virtual images and provide a wide field of view."
  },
  {
    question: "The splitting of white light into its component colours is called:",
    options: ["Reflection", "Dispersion", "Polarisation", "Interference"],
    answer: 1,
    explanation: "Dispersion occurs because different wavelengths of light are refracted by different amounts."
  },
  {
    question: "The colour of visible light with the longest wavelength is:",
    options: ["Violet", "Blue", "Green", "Red"],
    answer: 3,
    explanation: "Red light has the longest wavelength in the visible spectrum."
  },
  {
    question: "The colour of visible light with the highest frequency is:",
    options: ["Red", "Yellow", "Green", "Violet"],
    answer: 3,
    explanation: "Violet light has the highest frequency and shortest wavelength in the visible spectrum."
  },
  {
    question: "Polarisation is a property that applies to:",
    options: [
      "Longitudinal waves only",
      "Transverse waves",
      "All mechanical waves without exception",
      "Static pressure"
    ],
    answer: 1,
    explanation: "Polarisation restricts the direction of oscillation and is a characteristic of transverse waves."
  },
  {
    question: "The photoelectric effect involves the emission of electrons from a material when it is illuminated by:",
    options: [
      "Light of sufficient frequency",
      "Sound of sufficient loudness",
      "Any light regardless of frequency",
      "A magnetic field only"
    ],
    answer: 0,
    explanation: "Photoelectric emission occurs when incident photons have sufficient energy to overcome the material's work function."
  },
  {
    question: "The energy of a photon is given by:",
    options: ["E = mc", "E = hf", "E = mv", "E = f/h"],
    answer: 1,
    explanation: "Photon energy is E = hf, where h is Planck's constant and f is frequency."
  },
  {
    question: "The SI unit of Planck's constant is:",
    options: ["J s", "J/s", "N/m", "kg/m"],
    answer: 0,
    explanation: "Since E = hf, Planck's constant has units of joule-seconds."
  },
  {
    question: "The minimum energy required to remove an electron from a material's surface is called:",
    options: ["Kinetic energy", "Work function", "Potential energy", "Binding pressure"],
    answer: 1,
    explanation: "The work function is the minimum energy needed to release an electron from a material's surface."
  },
  {
    question: "Increasing the intensity of light above the threshold frequency in the photoelectric effect generally increases the:",
    options: [
      "Maximum kinetic energy of emitted electrons",
      "Number of emitted electrons per unit time",
      "Work function of the material",
      "Threshold frequency"
    ],
    answer: 1,
    explanation: "Higher intensity means more photons arrive per unit time, generally increasing the number of emitted electrons."
  },
  {
    question: "The de Broglie wavelength of a particle is given by:",
    options: ["λ = p/h", "λ = h/p", "λ = hp", "λ = h + p"],
    answer: 1,
    explanation: "The de Broglie relation states that wavelength λ equals Planck's constant divided by momentum."
  },
  {
    question: "The uncertainty principle is associated with:",
    options: [
      "Newton",
      "Heisenberg",
      "Faraday",
      "Ohm"
    ],
    answer: 1,
    explanation: "Heisenberg's uncertainty principle states that certain pairs of physical quantities, such as position and momentum, cannot both be known with unlimited precision."
  },
  {
    question: "The nucleus of an atom contains:",
    options: [
      "Electrons and photons",
      "Protons and neutrons",
      "Only electrons",
      "Only neutrons in every atom"
    ],
    answer: 1,
    explanation: "An atomic nucleus contains protons and, in most atoms, neutrons."
  },
  {
    question: "The atomic number of an element is equal to its number of:",
    options: ["Neutrons", "Protons", "Nucleons", "Electron shells"],
    answer: 1,
    explanation: "Atomic number is the number of protons in the nucleus."
  },
  {
    question: "Isotopes of an element have the same number of:",
    options: ["Neutrons", "Protons", "Nucleons", "Neutrons and nucleons"],
    answer: 1,
    explanation: "Isotopes have the same atomic number but different numbers of neutrons."
  },
  {
    question: "Radioactivity is the:",
    options: [
      "Artificial production of ordinary sound",
      "Spontaneous disintegration of unstable atomic nuclei",
      "Reflection of light",
      "Movement of electrons in a wire"
    ],
    answer: 1,
    explanation: "Radioactivity is the spontaneous transformation of unstable nuclei accompanied by radiation."
  },
  {
    question: "An alpha particle is equivalent to:",
    options: [
      "An electron",
      "A helium nucleus",
      "A proton only",
      "A neutron only"
    ],
    answer: 1,
    explanation: "An alpha particle contains two protons and two neutrons, like a helium-4 nucleus."
  },
  {
    question: "A beta-minus particle is:",
    options: [
      "A helium nucleus",
      "A high-speed electron",
      "A proton",
      "An ordinary photon"
    ],
    answer: 1,
    explanation: "Beta-minus decay emits an electron from the nucleus during a neutron-to-proton transformation."
  },
  {
    question: "Gamma radiation consists of:",
    options: [
      "Helium nuclei",
      "High-energy electromagnetic photons",
      "Electrons",
      "Neutrons"
    ],
    answer: 1,
    explanation: "Gamma rays are high-energy electromagnetic radiation emitted by atomic nuclei."
  },
  {
    question: "Which of the following has the greatest penetrating power?",
    options: ["Alpha radiation", "Beta radiation", "Gamma radiation", "All have equal penetration"],
    answer: 2,
    explanation: "Gamma radiation is generally more penetrating than alpha and beta radiation."
  },
  {
    question: "The SI unit of radioactive activity is:",
    options: ["Gray", "Sievert", "Becquerel", "Joule"],
    answer: 2,
    explanation: "One becquerel represents one nuclear decay per second."
  },
  {
    question: "The half-life of a radioactive substance is the time required for:",
    options: [
      "All nuclei to decay",
      "Half of the undecayed nuclei to decay",
      "The mass to double",
      "The activity to become infinite"
    ],
    answer: 1,
    explanation: "Half-life is the time taken for the number of undecayed radioactive nuclei, or activity, to fall to half its initial value."
  },
  {
    question: "A radioactive sample has a half-life of 10 days. What fraction remains after 20 days?",
    options: ["1/2", "1/4", "1/8", "1/16"],
    answer: 1,
    explanation: "Twenty days represents two half-lives, so the remaining fraction is (1/2)² = 1/4."
  },
  {
    question: "Nuclear fission is the process in which:",
    options: [
      "Two light nuclei combine",
      "A heavy nucleus splits into lighter nuclei",
      "Electrons combine to form atoms",
      "Light changes into sound"
    ],
    answer: 1,
    explanation: "Nuclear fission involves splitting a heavy nucleus into smaller nuclei, often releasing energy and neutrons."
  },
  {
    question: "Nuclear fusion is the process in which:",
    options: [
      "A heavy nucleus splits",
      "Light nuclei combine to form a heavier nucleus",
      "Electrons leave a metal surface",
      "Atoms lose all their protons"
    ],
    answer: 1,
    explanation: "Fusion combines light nuclei to form a heavier nucleus, releasing energy under suitable conditions."
  },
  {
    question: "The main source of energy in the Sun is:",
    options: ["Chemical combustion", "Nuclear fusion", "Nuclear fission", "Friction"],
    answer: 1,
    explanation: "The Sun produces energy mainly through nuclear fusion involving hydrogen nuclei."
  },
  {
    question: "The mass defect in a nucleus is related to:",
    options: [
      "The binding energy of the nucleus",
      "The colour of the atom",
      "The speed of sound",
      "The electrical resistance of the nucleus"
    ],
    answer: 0,
    explanation: "The mass defect corresponds to the binding energy through Einstein's relation E = Δmc²."
  },
  {
    question: "Einstein's mass-energy equivalence is expressed as:",
    options: ["E = mc²", "E = mv", "E = mgh", "E = hf²"],
    answer: 0,
    explanation: "Einstein's equation relates mass and energy through E = mc²."
  },
  {
    question: "A semiconductor has electrical conductivity that is generally:",
    options: [
      "Greater than that of a good conductor",
      "Between that of a conductor and an insulator",
      "Always zero",
      "Independent of temperature and impurities"
    ],
    answer: 1,
    explanation: "Semiconductors have conductivity between that of conductors and insulators, and their conductivity can be controlled."
  },
  {
    question: "Which of the following is a common semiconductor material?",
    options: ["Copper", "Silicon", "Rubber", "Glass"],
    answer: 1,
    explanation: "Silicon is widely used in semiconductor devices such as diodes and transistors."
  },
  {
    question: "A pure semiconductor without added impurities is called:",
    options: [
      "Extrinsic semiconductor",
      "Intrinsic semiconductor",
      "Superconductor",
      "Insulator"
    ],
    answer: 1,
    explanation: "An intrinsic semiconductor is a pure semiconductor whose charge carriers arise from its own electronic structure."
  },
  {
    question: "Adding controlled impurities to a semiconductor is called:",
    options: ["Diffraction", "Doping", "Polarisation", "Ionisation only"],
    answer: 1,
    explanation: "Doping introduces selected impurity atoms to change a semiconductor's electrical conductivity."
  },
  {
    question: "An n-type semiconductor has electrons as its:",
    options: [
      "Minority carriers",
      "Majority carriers",
      "Only possible carriers",
      "Insulating particles"
    ],
    answer: 1,
    explanation: "In n-type material, donor impurities provide additional electrons, making electrons the majority carriers."
  },
  {
    question: "A p-type semiconductor has holes as its:",
    options: [
      "Majority carriers",
      "Minority carriers",
      "Neutrons",
      "Only immobile particles"
    ],
    answer: 0,
    explanation: "Acceptor doping creates holes, which become the majority charge carriers in p-type material."
  },
  {
    question: "A p-n junction diode allows current to pass most easily when it is:",
    options: [
      "Reverse biased",
      "Forward biased",
      "Disconnected",
      "At zero temperature only"
    ],
    answer: 1,
    explanation: "Forward bias reduces the potential barrier across a p-n junction and allows substantial current to flow."
  },
  {
    question: "A transistor is commonly used for:",
    options: [
      "Amplification and switching",
      "Measuring mass directly",
      "Producing gravity",
      "Blocking all electric current permanently"
    ],
    answer: 0,
    explanation: "Transistors are widely used as electronic switches and signal amplifiers."
  },
  {
    question: "The three terminals of a bipolar junction transistor are:",
    options: [
      "Anode, cathode and gate",
      "Emitter, base and collector",
      "Source, drain and gate",
      "Positive, negative and earth"
    ],
    answer: 1,
    explanation: "A bipolar junction transistor has emitter, base and collector terminals."
  },
  {
    question: "A rectifier is a device used to convert:",
    options: [
      "Direct current to alternating current",
      "Alternating current to direct current",
      "Heat to sound",
      "Light to mass"
    ],
    answer: 1,
    explanation: "Rectifiers use components such as diodes to convert alternating current into unidirectional current."
  },
  {
    question: "A logic gate that produces an output of 1 only when all its inputs are 1 is:",
    options: ["OR gate", "AND gate", "NOT gate", "NOR gate"],
    answer: 1,
    explanation: "An AND gate produces a high output only when every input is high."
  },
  {
    question: "A NOT gate performs the operation of:",
    options: [
      "Addition",
      "Inversion",
      "Multiplication",
      "Division"
    ],
    answer: 1,
    explanation: "A NOT gate reverses its input: 0 becomes 1 and 1 becomes 0."
  },
  {
    question: "The binary number system uses:",
    options: ["Two digits: 0 and 1", "Eight digits", "Ten digits", "Sixteen digits"],
    answer: 0,
    explanation: "Binary is a base-two number system using only the digits 0 and 1."
  },
  {
    question: "The decimal equivalent of binary 1010 is:",
    options: ["8", "9", "10", "12"],
    answer: 2,
    explanation: "Binary 1010 = 1(8) + 0(4) + 1(2) + 0(1) = 10."
  },
  {
    question: "Which instrument is used to measure electric current?",
    options: ["Voltmeter", "Ammeter", "Barometer", "Thermometer"],
    answer: 1,
    explanation: "An ammeter measures electric current and is connected in series with the circuit component."
  },
  {
    question: "Which instrument is used to measure potential difference?",
    options: ["Ammeter", "Voltmeter", "Hydrometer", "Calorimeter"],
    answer: 1,
    explanation: "A voltmeter measures potential difference and is connected in parallel across the component."
  },
  {
    question: "The SI unit of electrical resistance is:",
    options: ["Ampere", "Volt", "Ohm", "Coulomb"],
    answer: 2,
    explanation: "Electrical resistance is measured in ohms (Ω)."
  },
  {
    question: "Ohm's law is expressed as:",
    options: ["V = IR", "P = IV²", "F = ma", "Q = mc"],
    answer: 0,
    explanation: "Ohm's law states that voltage equals current multiplied by resistance for an ohmic conductor under constant physical conditions."
  },
  {
    question: "A 12 V battery is connected across a 4 Ω resistor. The current is:",
    options: ["2 A", "3 A", "4 A", "48 A"],
    answer: 1,
    explanation: "I = V/R = 12/4 = 3 A."
  },
  {
    question: "The electrical power consumed by a device is:",
    options: ["P = IV", "P = I/V", "P = V + I", "P = IR"],
    answer: 0,
    explanation: "Electrical power is the product of voltage and current: P = IV."
  },
  {
    question: "The SI unit of electrical energy is:",
    options: ["Watt", "Joule", "Ampere", "Ohm"],
    answer: 1,
    explanation: "The joule is the SI unit of energy. Electrical energy can also be expressed in kilowatt-hours for practical billing."
  },
  {
    question: "A 100 W bulb operates for 10 seconds. The energy used is:",
    options: ["10 J", "100 J", "1,000 J", "10,000 J"],
    answer: 2,
    explanation: "Energy = power × time = 100 × 10 = 1,000 J."
  },
  {
    question: "In a series circuit, the current through each resistor is:",
    options: [
      "Different in every resistor",
      "The same",
      "Always zero",
      "Proportional to its resistance"
    ],
    answer: 1,
    explanation: "A series circuit has only one path for current, so the same current passes through every component."
  },
  {
    question: "In a parallel circuit, the potential difference across each branch is:",
    options: [
      "The same",
      "Always zero",
      "Different in every branch",
      "Equal to the total current"
    ],
    answer: 0,
    explanation: "Each parallel branch is connected across the same two points, so each branch has the same potential difference."
  },
  {
    question: "The equivalent resistance of 2 Ω and 3 Ω resistors connected in series is:",
    options: ["1 Ω", "2.5 Ω", "5 Ω", "6 Ω"],
    answer: 2,
    explanation: "Series resistances add: R = 2 + 3 = 5 Ω."
  },
  {
    question: "The equivalent resistance of two 6 Ω resistors connected in parallel is:",
    options: ["3 Ω", "6 Ω", "12 Ω", "36 Ω"],
    answer: 0,
    explanation: "For two equal resistors in parallel, equivalent resistance is half of either resistance: 6/2 = 3 Ω."
  },
  {
    question: "The resistance of a wire depends on:",
    options: [
      "Its length, cross-sectional area and material",
      "Its colour only",
      "Its mass only",
      "Its position in the room only"
    ],
    answer: 0,
    explanation: "Resistance depends on resistivity, length and cross-sectional area according to R = ρL/A."
  },
  {
    question: "The SI unit of resistivity is:",
    options: ["Ω m", "Ω/m", "A m", "V/s"],
    answer: 0,
    explanation: "Resistivity is measured in ohm-metres (Ω m)."
  },
  {
    question: "Electromagnetic induction occurs when:",
    options: [
      "Magnetic flux linking a circuit changes",
      "A conductor remains permanently at rest in a uniform field",
      "An electric charge disappears",
      "A resistor is heated without current"
    ],
    answer: 0,
    explanation: "A changing magnetic flux through a circuit induces an electromotive force."
  },
  {
    question: "Faraday's law relates induced emf to the rate of change of:",
    options: [
      "Electric resistance",
      "Magnetic flux linkage",
      "Mass",
      "Temperature"
    ],
    answer: 1,
    explanation: "Faraday's law states that induced emf is proportional to the rate of change of magnetic flux linkage."
  },
  {
    question: "Lenz's law states that an induced current flows in a direction that:",
    options: [
      "Always increases the change causing it",
      "Opposes the change producing it",
      "Is always clockwise",
      "Is independent of magnetic flux"
    ],
    answer: 1,
    explanation: "Lenz's law gives the direction of induced current: its magnetic effect opposes the change in magnetic flux that produces it."
  },
  {
    question: "A transformer operates on the principle of:",
    options: [
      "Electromagnetic induction",
      "Electrolysis",
      "Photoelectric emission",
      "Radioactive decay"
    ],
    answer: 0,
    explanation: "A transformer transfers energy between coils through mutual electromagnetic induction."
  },
  {
    question: "A transformer with more turns in the secondary coil than in the primary coil is generally:",
    options: [
      "A step-down transformer",
      "A step-up transformer",
      "An isolation resistor",
      "A rectifier"
    ],
    answer: 1,
    explanation: "A step-up transformer has a greater secondary turns count and increases the voltage in an ideal transformer."
  },
  {
    question: "The frequency of alternating current supplied by a source is measured in:",
    options: ["Ohms", "Hertz", "Coulombs", "Joules"],
    answer: 1,
    explanation: "AC frequency is the number of complete cycles per second and is measured in hertz."
  },
  {
    question: "The root mean square value of a sinusoidal alternating voltage is approximately:",
    options: [
      "The peak value multiplied by √2",
      "The peak value divided by √2",
      "Twice the peak value",
      "Half the peak value"
    ],
    answer: 1,
    explanation: "For a sinusoidal voltage, Vrms = Vpeak/√2."
  },
  {
    question: "The main purpose of earthing an electrical appliance is to:",
    options: [
      "Increase its operating temperature",
      "Provide a safe path for fault current",
      "Increase its voltage",
      "Make it consume more energy"
    ],
    answer: 1,
    explanation: "Earthing provides a low-resistance path for fault current, helping protective devices disconnect dangerous supplies."
  }
];

export default phy104Questions;