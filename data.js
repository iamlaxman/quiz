/**
 * Quiz Data - All questions and answers
 * Maroon Theme Version
 */

const quizData = {
    // Round 1: General Subjective Round
    round1: {
        comMathematics: [
            { q: "If the lines 2x+3y=5 and Kx+y=2 are parallel to each other, what is the value of K?", a: "-2/3" },
            { q: "What is the equation of a circle touching the Y-axis?", a: "(x-h)²+(y-k)²=h²" },
            { q: "From a pack of 52 cards, a card is drawn at random. What is the probability of getting a face card or an ace?", a: "4/13" },
            { q: "If the 10th term of an A.P is 24, what is the sum of first 19 terms?", a: "456" },
            { q: "What is the relation between areas of two triangles standing on the same base and between the same parallels?", a: "Equal" },
            { q: "Solve: 11^(x+1) + 11^x = 12", a: "x = 0" },
            { q: "The observation having highest frequency is called?", a: "Mode" },
            { q: "A woman is 1.6m tall and the length of her shadow in the sun is 1.6m. What will be the altitude of the sun?", a: "45°" },
            { q: "What is the value of a+b when a=117 and b=118?", a: "235" },
            { q: "The product of age of a boy before 2 years and after 2 years is 60, what is his present age?", a: "8 years" },
            { q: "What is the formula for sum of first n terms of an A.P?", a: "Sₙ = n/2[2a + (n-1)d]" },
            { q: "What is the value of sin²θ + cos²θ?", a: "1" },
            { q: "Define collinear points.", a: "Three or more points that lie on the same straight line." },
            { q: "What is the formula for area of a triangle?", a: "½ × base × height" },
            { q: "What is the HCF of two consecutive numbers?", a: "1" },
            { q: "What is the probability of getting a head when a coin is tossed?", a: "½ or 0.5" }
        ],
        optMathematics: [
            { q: "If the lines 2x+3y=5 and Kx+y=2 are parallel to each other, what is the value of K?", a: "-2/3" },
            { q: "What is the equation of a circle touching the Y-axis?", a: "(x-h)²+(y-k)²=h²" },
            { q: "From a pack of 52 cards, a card is drawn at random. What is the probability of getting a face card or an ace?", a: "4/13" },
            { q: "If the 10th term of an A.P is 24, what is the sum of first 19 terms?", a: "456" },
            { q: "What is the relation between areas of two triangles standing on the same base and between the same parallels?", a: "Equal" },
            { q: "Solve: 11^(x+1) + 11^x = 12", a: "x = 0" },
            { q: "The observation having highest frequency is called?", a: "Mode" },
            { q: "A woman is 1.6m tall and the length of her shadow in the sun is 1.6m. What will be the altitude of the sun?", a: "45°" },
            { q: "What is the value of a+b when a=117 and b=118?", a: "235" },
            { q: "The product of age of a boy before 2 years and after 2 years is 60, what is his present age?", a: "8 years" },
            { q: "What is the formula for sum of first n terms of an A.P?", a: "Sₙ = n/2[2a + (n-1)d]" },
            { q: "What is the value of sin²θ + cos²θ?", a: "1" },
            { q: "Define collinear points.", a: "Three or more points that lie on the same straight line." },
            { q: "What is the formula for area of a triangle?", a: "½ × base × height" },
            { q: "What is the HCF of two consecutive numbers?", a: "1" },
            { q: "What is the probability of getting a head when a coin is tossed?", a: "½ or 0.5" }
        ],
        samajikSikshya: [
            { q: "हाल नेपालको प्रधानमन्त्री सुशिला कार्की कहिले प्रधानमन्त्रीमा नियुक्त हुनुभयो?", a: "बि.सं. २०८२ भाद्र २७ गते" },
            { q: "नेपालमा पछिल्लो जनगणना अनुसार १५ देखि ६० बर्ष मुनिको जनसंख्याको अनुपात कति रहेको छ?", a: "६१.६ प्रतिशत" },
            { q: "नेपालको कुन प्रदेशमा सबैभन्दा उच्च जनघनत्व रहेको छ?", a: "मधेस प्रदेशमा" },
            { q: "संयुक्त राष्ट्रसंघको ब्यवस्थापकीय अङ्ग कुन हो?", a: "महासभा" },
            { q: "हालसम्म नेपालको सबैभन्दा ठुलो जलविद्युत आयोजना कुन हो?", a: "माथिल्लो तामाकोशी जलविद्युत आयोजना" },
            { q: "दुर्गानन्द झालाई किन मृत्यदण्डको सजाय सुनाइयो?", a: "राजा महेन्द्रको सवारीमा बम फ्याकी मार्न खोजेकोले" },
            { q: "नेपालको पहिलो सहकारी कुन हो?", a: "बखान सहकारी" },
            { q: "जानकी मन्दिर कुन बास्तुशैलीमा निर्माण भएको छ?", a: "मुगल बास्तुशैलिमा" },
            { q: "देवपत्तन र श्लेष्मान्तक बन कुन क्षेत्रभित्र पर्छन्?", a: "पशुपति क्षेत्रभित्र" },
            { q: "हिमाली भेगमा प्रचलित कुन लोकबाजा गुराँसको काठबाट बनाइएको हुन्छ?", a: "टुङ्ग्ना लोकबाजा" },
            { q: "नेपालको कुल क्षेत्रफल कति हो?", a: "१,४७,१८१ वर्ग किलोमिटर" },
            { q: "नेपालको सबैभन्दा लामो नदी कुन हो?", a: "कर्णाली नदी" },
            { q: "नेपालको सबैभन्दा अग्लो हिमशिखर कुन हो?", a: "सगरमाथा (८,८४८.८६ मिटर)" },
            { q: "नेपालमा कति प्रदेश रहेका छन्?", a: "७ प्रदेश" },
            { q: "नेपालको राष्ट्रिय फूल कुन हो?", a: "लालीगुराँस" },
            { q: "नेपालको राष्ट्रिय चरा कुन हो?", a: "डाँफे" }
        ],
        science: [
            { q: "If 1.33 is the refractive index of water, what is the critical angle of water?", a: "49°" },
            { q: "Which device is used to measure heat?", a: "Calorimeter" },
            { q: "What is the dimensional formula of force?", a: "MLT⁻²" },
            { q: "Which disease is caused due to lack of insulin hormone?", a: "Diabetes" },
            { q: "What is the scientific name of honey bee?", a: "Apis mellifera or Apis indica" },
            { q: "Which disease is caused due to deficiency of platelets?", a: "Haemophilia" },
            { q: "What is the molecular weight of CaCO₃?", a: "100 amu" },
            { q: "Which scientist proposed the energy levels K, L, M, N orbits?", a: "Bohr" },
            { q: "What is the percentage of oxygen gas present in atmosphere?", a: "21%" },
            { q: "What is the unit of Hubble constant?", a: "Km/sec/Mpc" },
            { q: "What is the chemical formula of water?", a: "H₂O" },
            { q: "What is the SI unit of electric current?", a: "Ampere (A)" },
            { q: "What is the powerhouse of the cell?", a: "Mitochondria" },
            { q: "What is the speed of light in vacuum?", a: "3 × 10⁸ m/s" },
            { q: "What is the pH of pure water?", a: "7 (neutral)" },
            { q: "What is the main gas in Earth's atmosphere?", a: "Nitrogen (78%)" }
        ]
    },

    // Round 2: Visual / Image Round
    round2: {
        visual: [
            { q: "Identify this famous scientist.", a: "Albert Einstein - Known for the theory of relativity and E=mc²", type: "image", src: "../quiz-app/assets/round2/einstein.jpg" },
            { q: "Name this laboratory equipment.", a: "Microscope - Used to magnify small objects invisible to the naked eye", type: "image", src: "../quiz-app/assets/round2/microscope.jpg" },
            { q: "Identify this periodic table element symbol.", a: "Fe - Iron (Ferrum in Latin)", type: "image", src: "../quiz-app/assets/round2/iron-symbol.jpg" },
            { q: "What type of angle is shown here?", a: "Right angle - Exactly 90 degrees", type: "image", src: "../quiz-app/assets/round2/right-angle.jpg" },
            { q: "Name this human organ.", a: "The Heart - The muscular organ that pumps blood throughout the body", type: "image", src: "../quiz-app/assets/round2/heart.jpg" },
            { q: "Identify this geometric shape.", a: "Hexagon - A six-sided polygon", type: "image", src: "../quiz-app/assets/round2/hexagon.jpg" },
            { q: "What is this chemical apparatus called?", a: "Bunsen Burner - Used for heating in laboratories", type: "image", src: "../quiz-app/assets/round2/bunsen-burner.jpg" },
            { q: "Name this famous mathematical constant symbol.", a: "π (Pi) - The ratio of a circle's circumference to its diameter", type: "image", src: "../quiz-app/assets/round2/pi-symbol.jpg" },
            { q: "Identify this cell structure.", a: "Nucleus - The control center of the cell containing DNA", type: "image", src: "../quiz-app/assets/round2/nucleus.jpg" },
            { q: "What does this road sign represent?", a: "Speed Limit - Indicates maximum legal speed", type: "image", src: "../quiz-app/assets/round2/speed-limit.jpg" },
            { q: "Watch this video and identify the process shown.", a: "Cell Division (Mitosis) - The process of cell replication", type: "video", src: "../quiz-app/assets/round2/mitosis.mp4" },
            { q: "Identify this type of triangle.", a: "Equilateral Triangle - All three sides and angles are equal (60° each)", type: "image", src: "../quiz-app/assets/round2/equilateral-triangle.jpg" },
            { q: "Watch this video and name the phenomenon.", a: "Photosynthesis - Plants converting light energy into chemical energy", type: "video", src: "../quiz-app/assets/round2/photosynthesis.mp4" },
            { q: "Name this planet.", a: "Saturn - The sixth planet, famous for its prominent ring system", type: "image", src: "../quiz-app/assets/round2/saturn.jpg" },
            { q: "Identify this mathematical graph type.", a: "Parabola - The graph of a quadratic function", type: "image", src: "../quiz-app/assets/round2/parabola.jpg" },
            { q: "What laboratory glassware is this?", a: "Erlenmeyer Flask - Used for mixing and heating liquids", type: "image", src: "../quiz-app/assets/round2/erlenmeyer-flask.jpg" },
            { q: "Name this part of a plant cell.", a: "Chloroplast - Contains chlorophyll for photosynthesis", type: "image", src: "../quiz-app/assets/round2/chloroplast.jpg" },
            { q: "Identify this physical quantity symbol.", a: "Ω (Omega) - Represents electrical resistance in ohms", type: "image", src: "../quiz-app/assets/round2/omega-symbol.jpg" },
            { q: "What is this scientific instrument?", a: "Telescope - Used to observe distant objects in space", type: "image", src: "../quiz-app/assets/round2/telescope.jpg" },
            { q: "Watch this video and identify the chemical reaction type.", a: "Combustion Reaction - A rapid chemical reaction with oxygen producing heat and light", type: "video", src: "../quiz-app/assets/round2/combustion.mp4" }
        ]
    },

    // Round 3: Rapid Fire Round
    rapidFire: [
        // Set 1
        [
            { q: "What is 7 × 8?", a: "56" },
            { q: "What gas do plants absorb from the atmosphere?", a: "Carbon Dioxide (CO₂)" },
            { q: "Who wrote 'Romeo and Juliet'?", a: "William Shakespeare" },
            { q: "What is the capital of Nepal?", a: "Kathmandu" },
            { q: "How many sides does a pentagon have?", a: "5" }
        ],
        // Set 2
        [
            { q: "What is the square root of 144?", a: "12" },
            { q: "What is H₂O commonly known as?", a: "Water" },
            { q: "In which year did Nepal become a republic?", a: "2008" },
            { q: "What is the largest mammal?", a: "Blue Whale" },
            { q: "How many continents are there?", a: "7" }
        ],
        // Set 3
        [
            { q: "What is 15% of 200?", a: "30" },
            { q: "What planet is known as the Red Planet?", a: "Mars" },
            { q: "Who is known as the Father of the Nation in India?", a: "Mahatma Gandhi" },
            { q: "What is the chemical symbol for gold?", a: "Au" },
            { q: "How many bones are in the adult human body?", a: "206" }
        ],
        // Set 4
        [
            { q: "What is 9 × 12?", a: "108" },
            { q: "What is the hardest natural substance?", a: "Diamond" },
            { q: "Which is the longest river in the world?", a: "Nile River" },
            { q: "What does DNA stand for?", a: "Deoxyribonucleic Acid" },
            { q: "How many degrees are in a circle?", a: "360" }
        ],
        // Set 5
        [
            { q: "What is the cube of 4?", a: "64" },
            { q: "What is the speed of light?", a: "300,000 km/s (or 3 × 10⁸ m/s)" },
            { q: "Who painted the Mona Lisa?", a: "Leonardo da Vinci" },
            { q: "What is the smallest prime number?", a: "2" },
            { q: "How many colors are in a rainbow?", a: "7" }
        ],
        // Set 6
        [
            { q: "What is 25 × 4?", a: "100" },
            { q: "What gas do humans exhale?", a: "Carbon Dioxide" },
            { q: "What is the national game of Nepal?", a: "Volleyball" },
            { q: "What is the formula for area of rectangle?", a: "Length × Width" },
            { q: "How many teeth does an adult human have?", a: "32" }
        ],
        // Set 7
        [
            { q: "What is the value of π to 2 decimal places?", a: "3.14" },
            { q: "What is the powerhouse of the cell?", a: "Mitochondria" },
            { q: "Who discovered gravity?", a: "Isaac Newton" },
            { q: "What is the freezing point of water?", a: "0°C (32°F)" },
            { q: "How many players are in a cricket team?", a: "11" }
        ],
        // Set 8
        [
            { q: "What is 11 × 11?", a: "121" },
            { q: "What element has the chemical symbol O?", a: "Oxygen" },
            { q: "What is the tallest mountain in the world?", a: "Mount Everest" },
            { q: "What is the sum of angles in a triangle?", a: "180 degrees" },
            { q: "How many days are in a leap year?", a: "366" }
        ],
        // Set 9
        [
            { q: "What is the square of 15?", a: "225" },
            { q: "What is the largest planet in our solar system?", a: "Jupiter" },
            { q: "Who invented the telephone?", a: "Alexander Graham Bell" },
            { q: "What is the chemical formula of methane?", a: "CH₄" },
            { q: "How many hours are in 3 days?", a: "72" }
        ]
    ]
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = quizData;
}
