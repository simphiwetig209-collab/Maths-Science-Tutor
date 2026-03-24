import { db } from "@workspace/db";
import {
  gradesTable,
  subjectsTable,
  termsTable,
  topicsTable,
  questionsTable,
} from "@workspace/db";

async function seed() {
  console.log("Seeding database...");

  await db.delete(questionsTable);
  await db.delete(topicsTable);
  await db.delete(termsTable);
  await db.delete(subjectsTable);
  await db.delete(gradesTable);

  const grades = [
    { id: "grade-10", name: "Grade 10", number: 10 },
    { id: "grade-11", name: "Grade 11", number: 11 },
    { id: "grade-12", name: "Grade 12", number: 12 },
  ];
  await db.insert(gradesTable).values(grades);

  const subjects = [
    { id: "math-10", name: "Mathematics", gradeId: "grade-10", color: "#3B82F6", icon: "📐" },
    { id: "sci-10", name: "Physical Sciences", gradeId: "grade-10", color: "#8B5CF6", icon: "⚗️" },
    { id: "math-11", name: "Mathematics", gradeId: "grade-11", color: "#3B82F6", icon: "📐" },
    { id: "sci-11", name: "Physical Sciences", gradeId: "grade-11", color: "#8B5CF6", icon: "⚗️" },
    { id: "math-12", name: "Mathematics", gradeId: "grade-12", color: "#3B82F6", icon: "📐" },
    { id: "sci-12", name: "Physical Sciences", gradeId: "grade-12", color: "#8B5CF6", icon: "⚗️" },
  ];
  await db.insert(subjectsTable).values(subjects);

  const terms = [
    { id: "math10-t1", number: 1, name: "Mathematics Grade 10 Term 1", gradeId: "grade-10", subjectId: "math-10", topicCount: 3, durationWeeks: 10 },
    { id: "math10-t2", number: 2, name: "Mathematics Grade 10 Term 2", gradeId: "grade-10", subjectId: "math-10", topicCount: 3, durationWeeks: 10 },
    { id: "math10-t3", number: 3, name: "Mathematics Grade 10 Term 3", gradeId: "grade-10", subjectId: "math-10", topicCount: 3, durationWeeks: 10 },
    { id: "math10-t4", number: 4, name: "Mathematics Grade 10 Term 4", gradeId: "grade-10", subjectId: "math-10", topicCount: 3, durationWeeks: 7 },
    { id: "sci10-t1", number: 1, name: "Physical Sciences Grade 10 Term 1", gradeId: "grade-10", subjectId: "sci-10", topicCount: 3, durationWeeks: 10 },
    { id: "sci10-t2", number: 2, name: "Physical Sciences Grade 10 Term 2", gradeId: "grade-10", subjectId: "sci-10", topicCount: 3, durationWeeks: 10 },
    { id: "sci10-t3", number: 3, name: "Physical Sciences Grade 10 Term 3", gradeId: "grade-10", subjectId: "sci-10", topicCount: 3, durationWeeks: 10 },
    { id: "sci10-t4", number: 4, name: "Physical Sciences Grade 10 Term 4", gradeId: "grade-10", subjectId: "sci-10", topicCount: 3, durationWeeks: 7 },
    { id: "math11-t1", number: 1, name: "Mathematics Grade 11 Term 1", gradeId: "grade-11", subjectId: "math-11", topicCount: 3, durationWeeks: 10 },
    { id: "math11-t2", number: 2, name: "Mathematics Grade 11 Term 2", gradeId: "grade-11", subjectId: "math-11", topicCount: 3, durationWeeks: 10 },
    { id: "math11-t3", number: 3, name: "Mathematics Grade 11 Term 3", gradeId: "grade-11", subjectId: "math-11", topicCount: 3, durationWeeks: 10 },
    { id: "math11-t4", number: 4, name: "Mathematics Grade 11 Term 4", gradeId: "grade-11", subjectId: "math-11", topicCount: 3, durationWeeks: 7 },
    { id: "sci11-t1", number: 1, name: "Physical Sciences Grade 11 Term 1", gradeId: "grade-11", subjectId: "sci-11", topicCount: 3, durationWeeks: 10 },
    { id: "sci11-t2", number: 2, name: "Physical Sciences Grade 11 Term 2", gradeId: "grade-11", subjectId: "sci-11", topicCount: 3, durationWeeks: 10 },
    { id: "sci11-t3", number: 3, name: "Physical Sciences Grade 11 Term 3", gradeId: "grade-11", subjectId: "sci-11", topicCount: 3, durationWeeks: 10 },
    { id: "sci11-t4", number: 4, name: "Physical Sciences Grade 11 Term 4", gradeId: "grade-11", subjectId: "sci-11", topicCount: 3, durationWeeks: 7 },
    { id: "math12-t1", number: 1, name: "Mathematics Grade 12 Term 1", gradeId: "grade-12", subjectId: "math-12", topicCount: 3, durationWeeks: 10 },
    { id: "math12-t2", number: 2, name: "Mathematics Grade 12 Term 2", gradeId: "grade-12", subjectId: "math-12", topicCount: 3, durationWeeks: 10 },
    { id: "math12-t3", number: 3, name: "Mathematics Grade 12 Term 3", gradeId: "grade-12", subjectId: "math-12", topicCount: 3, durationWeeks: 10 },
    { id: "math12-t4", number: 4, name: "Mathematics Grade 12 Term 4", gradeId: "grade-12", subjectId: "math-12", topicCount: 3, durationWeeks: 7 },
    { id: "sci12-t1", number: 1, name: "Physical Sciences Grade 12 Term 1", gradeId: "grade-12", subjectId: "sci-12", topicCount: 3, durationWeeks: 10 },
    { id: "sci12-t2", number: 2, name: "Physical Sciences Grade 12 Term 2", gradeId: "grade-12", subjectId: "sci-12", topicCount: 3, durationWeeks: 10 },
    { id: "sci12-t3", number: 3, name: "Physical Sciences Grade 12 Term 3", gradeId: "grade-12", subjectId: "sci-12", topicCount: 3, durationWeeks: 10 },
    { id: "sci12-t4", number: 4, name: "Physical Sciences Grade 12 Term 4", gradeId: "grade-12", subjectId: "sci-12", topicCount: 3, durationWeeks: 7 },
  ];
  await db.insert(termsTable).values(terms);

  const topics = [
    // ===== GRADE 10 MATHEMATICS =====
    // Term 1
    {
      id: "math10-t1-1", termId: "math10-t1", name: "Algebraic Expressions", order: 1,
      summary: "Algebraic expressions are combinations of numbers, variables, and operations. In this topic you will learn to simplify, expand, and factorise expressions. Understanding these skills is foundational for all further mathematics.",
      keyFormulas: [
        { name: "Difference of Squares", expression: "a² - b² = (a+b)(a-b)", description: "Used to factorise expressions that are a perfect square minus another perfect square." },
        { name: "Perfect Square Trinomial", expression: "(a+b)² = a² + 2ab + b²", description: "Used to expand or recognise perfect square expressions." },
        { name: "Sum/Difference of Cubes", expression: "a³ ± b³ = (a ± b)(a² ∓ ab + b²)", description: "Used to factorise cubic expressions." },
      ],
      tips: [
        "Always check for a common factor first before using any other factoring method.",
        "When multiplying brackets, use FOIL: First, Outer, Inner, Last.",
        "A negative sign outside brackets reverses all signs inside.",
        "Check your factorisation by expanding back to the original expression.",
      ],
      workedExamples: [
        {
          id: "we-m10t1-1", problem: "Factorise: x² - 9",
          steps: [
            { stepNumber: 1, description: "Identify the pattern", expression: "x² - 9 = x² - 3²", explanation: "Recognise this as a difference of two squares: a² - b² where a=x and b=3." },
            { stepNumber: 2, description: "Apply difference of squares formula", expression: "(x+3)(x-3)", explanation: "Apply a² - b² = (a+b)(a-b) with a=x, b=3." },
          ],
          finalAnswer: "(x+3)(x-3)"
        },
        {
          id: "we-m10t1-2", problem: "Expand and simplify: (2x+3)²",
          steps: [
            { stepNumber: 1, description: "Apply perfect square formula", expression: "(2x)² + 2(2x)(3) + 3²", explanation: "Use (a+b)² = a² + 2ab + b² where a=2x, b=3." },
            { stepNumber: 2, description: "Calculate each term", expression: "4x² + 12x + 9", explanation: "(2x)²=4x², 2(2x)(3)=12x, 3²=9." },
          ],
          finalAnswer: "4x² + 12x + 9"
        }
      ],
    },
    {
      id: "math10-t1-2", termId: "math10-t1", name: "Exponents", order: 2,
      summary: "Exponents (also called powers or indices) are a way of expressing repeated multiplication. This topic covers the laws of exponents and how to simplify expressions involving them.",
      keyFormulas: [
        { name: "Product Rule", expression: "aᵐ × aⁿ = aᵐ⁺ⁿ", description: "When multiplying powers with the same base, add the exponents." },
        { name: "Quotient Rule", expression: "aᵐ ÷ aⁿ = aᵐ⁻ⁿ", description: "When dividing powers with the same base, subtract the exponents." },
        { name: "Power Rule", expression: "(aᵐ)ⁿ = aᵐⁿ", description: "When raising a power to a power, multiply the exponents." },
        { name: "Zero Exponent", expression: "a⁰ = 1 (a ≠ 0)", description: "Any non-zero number raised to the power of zero equals 1." },
        { name: "Negative Exponent", expression: "a⁻ⁿ = 1/aⁿ", description: "A negative exponent means take the reciprocal." },
      ],
      tips: [
        "You can only add or subtract like terms with the same base and exponent.",
        "Always simplify the exponent first before evaluating.",
        "Remember: a⁰ = 1 for any non-zero a.",
        "To compare exponential expressions, try to write them with the same base.",
      ],
      workedExamples: [
        {
          id: "we-m10t1-3", problem: "Simplify: (3x²y)³",
          steps: [
            { stepNumber: 1, description: "Apply power to each factor", expression: "3³ × (x²)³ × y³", explanation: "(ab)ⁿ = aⁿbⁿ, distribute the power to all factors inside the brackets." },
            { stepNumber: 2, description: "Simplify", expression: "27x⁶y³", explanation: "3³=27, (x²)³=x^(2×3)=x⁶, y³=y³." },
          ],
          finalAnswer: "27x⁶y³"
        }
      ],
    },
    {
      id: "math10-t1-3", termId: "math10-t1", name: "Number Patterns", order: 3,
      summary: "Number patterns involve sequences of numbers that follow a specific rule. We study arithmetic sequences (constant difference) and look for formulae to describe the general term.",
      keyFormulas: [
        { name: "General Term (Arithmetic)", expression: "Tₙ = a + (n-1)d", description: "Where a is the first term, d is the common difference, and n is the term number." },
        { name: "Common Difference", expression: "d = T₂ - T₁ = T₃ - T₂", description: "The constant difference between consecutive terms in an arithmetic sequence." },
      ],
      tips: [
        "Always check that the difference is constant before assuming arithmetic sequence.",
        "The first term (T₁) is found by substituting n=1 into the formula.",
        "Work backwards to find a missing term: if Tₙ = a + (n-1)d, solve for the unknown.",
      ],
      workedExamples: [
        {
          id: "we-m10t1-4", problem: "Find the 10th term of: 3, 7, 11, 15, ...",
          steps: [
            { stepNumber: 1, description: "Find a and d", expression: "a = 3, d = 7-3 = 4", explanation: "First term a=3. Common difference d = second term minus first term = 7-3 = 4." },
            { stepNumber: 2, description: "Apply formula", expression: "T₁₀ = 3 + (10-1)×4 = 3 + 36 = 39", explanation: "Substitute n=10 into Tₙ = a + (n-1)d." },
          ],
          finalAnswer: "T₁₀ = 39"
        }
      ],
    },
    // Term 2
    {
      id: "math10-t2-1", termId: "math10-t2", name: "Equations and Inequalities", order: 1,
      summary: "Equations are mathematical statements where two expressions are equal. We solve linear equations, quadratic equations, and simultaneous equations. Inequalities are solved similarly but require attention to direction changes when multiplying/dividing by negatives.",
      keyFormulas: [
        { name: "Quadratic Formula", expression: "x = (-b ± √(b²-4ac)) / 2a", description: "Solves ax² + bx + c = 0 for any values of a, b, c." },
        { name: "Discriminant", expression: "Δ = b² - 4ac", description: "If Δ > 0: two real roots. If Δ = 0: one real root. If Δ < 0: no real roots." },
      ],
      tips: [
        "Always collect all terms on one side before solving a quadratic.",
        "When multiplying or dividing an inequality by a negative number, flip the inequality sign.",
        "Check your solutions by substituting back into the original equation.",
        "For simultaneous equations, use substitution or elimination — choose the easier method.",
      ],
      workedExamples: [
        {
          id: "we-m10t2-1", problem: "Solve: x² - 5x + 6 = 0",
          steps: [
            { stepNumber: 1, description: "Try to factorise", expression: "(x-2)(x-3) = 0", explanation: "Find two numbers that multiply to 6 and add to -5. Those are -2 and -3." },
            { stepNumber: 2, description: "Apply zero product property", expression: "x-2=0 or x-3=0", explanation: "If ab=0, then a=0 or b=0." },
            { stepNumber: 3, description: "Solve each equation", expression: "x=2 or x=3", explanation: "Solve each simple linear equation." },
          ],
          finalAnswer: "x = 2 or x = 3"
        }
      ],
    },
    {
      id: "math10-t2-2", termId: "math10-t2", name: "Trigonometry (Basics)", order: 2,
      summary: "Trigonometry studies the relationships between angles and sides in right-angled triangles. The three primary ratios — sine, cosine, and tangent — form the foundation of this powerful branch of mathematics.",
      keyFormulas: [
        { name: "Sine", expression: "sin θ = opposite / hypotenuse", description: "The ratio of the side opposite the angle to the hypotenuse." },
        { name: "Cosine", expression: "cos θ = adjacent / hypotenuse", description: "The ratio of the side adjacent to the angle to the hypotenuse." },
        { name: "Tangent", expression: "tan θ = opposite / adjacent", description: "The ratio of the side opposite to the side adjacent." },
        { name: "Pythagorean Identity", expression: "sin²θ + cos²θ = 1", description: "A fundamental identity derived from the Pythagorean theorem." },
      ],
      tips: [
        "Use the mnemonic SOH-CAH-TOA to remember the trig ratios.",
        "Always identify the hypotenuse first — it is always opposite the right angle and the longest side.",
        "Use the inverse trig functions (sin⁻¹, cos⁻¹, tan⁻¹) to find angles.",
        "Check: sin and cos values are always between -1 and 1.",
      ],
      workedExamples: [
        {
          id: "we-m10t2-2", problem: "In a right triangle with hypotenuse 10 and opposite side 6, find sin θ and θ.",
          steps: [
            { stepNumber: 1, description: "Apply sine ratio", expression: "sin θ = opposite/hypotenuse = 6/10 = 0.6", explanation: "SOH: sin = opposite over hypotenuse." },
            { stepNumber: 2, description: "Find the angle", expression: "θ = sin⁻¹(0.6) ≈ 36.87°", explanation: "Use inverse sine function on calculator." },
          ],
          finalAnswer: "sin θ = 0.6, θ ≈ 36.87°"
        }
      ],
    },
    {
      id: "math10-t2-3", termId: "math10-t2", name: "Functions and Graphs", order: 3,
      summary: "A function is a rule that assigns exactly one output to each input. We study linear functions, quadratic functions, and their graphs. Key features include intercepts, turning points, and domain & range.",
      keyFormulas: [
        { name: "Linear Function", expression: "y = mx + c", description: "m is the gradient (slope) and c is the y-intercept." },
        { name: "Gradient", expression: "m = (y₂-y₁)/(x₂-x₁)", description: "The rate of change between two points." },
        { name: "Quadratic Function", expression: "y = ax² + bx + c", description: "A parabola. a>0 opens up, a<0 opens down." },
        { name: "Turning Point", expression: "x = -b/2a", description: "The x-coordinate of the vertex of a parabola." },
      ],
      tips: [
        "The y-intercept is found by setting x=0.",
        "The x-intercept(s) are found by setting y=0.",
        "A steeper gradient means a faster rate of change.",
        "For a parabola, the axis of symmetry passes through the turning point.",
      ],
      workedExamples: [
        {
          id: "we-m10t2-3", problem: "Find the x and y intercepts of y = 2x - 6",
          steps: [
            { stepNumber: 1, description: "Find y-intercept (set x=0)", expression: "y = 2(0) - 6 = -6, so (0, -6)", explanation: "Substitute x=0 to find where the line crosses the y-axis." },
            { stepNumber: 2, description: "Find x-intercept (set y=0)", expression: "0 = 2x - 6 → 2x = 6 → x = 3, so (3, 0)", explanation: "Set y=0 and solve for x." },
          ],
          finalAnswer: "y-intercept: (0, -6), x-intercept: (3, 0)"
        }
      ],
    },
    // Term 3
    {
      id: "math10-t3-1", termId: "math10-t3", name: "Analytical Geometry (Co-ordinate Geometry)", order: 1,
      summary: "Analytical geometry connects algebra and geometry by using coordinates to represent geometric figures. We study the distance formula, midpoint formula, and gradient to describe lines and shapes.",
      keyFormulas: [
        { name: "Distance Formula", expression: "d = √[(x₂-x₁)² + (y₂-y₁)²]", description: "Distance between two points." },
        { name: "Midpoint Formula", expression: "M = ((x₁+x₂)/2, (y₁+y₂)/2)", description: "The midpoint of a line segment." },
        { name: "Gradient Formula", expression: "m = (y₂-y₁)/(x₂-x₁)", description: "The slope of a line through two points." },
        { name: "Parallel Lines", expression: "m₁ = m₂", description: "Parallel lines have equal gradients." },
        { name: "Perpendicular Lines", expression: "m₁ × m₂ = -1", description: "Perpendicular lines have gradients whose product is -1." },
      ],
      tips: [
        "Always subtract consistently: x₂-x₁ and y₂-y₁ (not mixed).",
        "Midpoint is the average of the x-values and the average of the y-values.",
        "To find if lines are parallel, compare their gradients.",
        "For perpendicular gradient, flip the fraction and change the sign.",
      ],
      workedExamples: [
        {
          id: "we-m10t3-1", problem: "Find the distance between A(1,2) and B(4,6)",
          steps: [
            { stepNumber: 1, description: "Apply distance formula", expression: "d = √[(4-1)² + (6-2)²]", explanation: "Substitute (x₁,y₁)=(1,2) and (x₂,y₂)=(4,6) into the distance formula." },
            { stepNumber: 2, description: "Simplify", expression: "d = √[9 + 16] = √25 = 5", explanation: "(4-1)²=9, (6-2)²=16, 9+16=25, √25=5." },
          ],
          finalAnswer: "d = 5 units"
        }
      ],
    },
    {
      id: "math10-t3-2", termId: "math10-t3", name: "Statistics", order: 2,
      summary: "Statistics involves collecting, organising, and interpreting data. We study measures of central tendency (mean, median, mode) and measures of spread (range, quartiles, interquartile range) and use graphs to display data.",
      keyFormulas: [
        { name: "Mean", expression: "x̄ = Σx / n", description: "The average: sum of all values divided by the number of values." },
        { name: "Interquartile Range", expression: "IQR = Q₃ - Q₁", description: "The range of the middle 50% of the data." },
        { name: "Range", expression: "Range = Max - Min", description: "The difference between the largest and smallest values." },
      ],
      tips: [
        "Always sort the data in ascending order before finding the median or quartiles.",
        "The median is the middle value (or average of the two middle values for even datasets).",
        "Outliers can skew the mean significantly — the median is more robust.",
        "A box-and-whisker plot visually shows the five-number summary: Min, Q1, Median, Q3, Max.",
      ],
      workedExamples: [
        {
          id: "we-m10t3-2", problem: "Find the mean and median of: 3, 7, 5, 9, 1",
          steps: [
            { stepNumber: 1, description: "Calculate the mean", expression: "Mean = (3+7+5+9+1)/5 = 25/5 = 5", explanation: "Add all values and divide by the count (5 values)." },
            { stepNumber: 2, description: "Sort data for median", expression: "1, 3, 5, 7, 9", explanation: "Arrange in ascending order." },
            { stepNumber: 3, description: "Find median", expression: "Median = 5 (middle value, n=5)", explanation: "With 5 values, the median is the 3rd value: 5." },
          ],
          finalAnswer: "Mean = 5, Median = 5"
        }
      ],
    },
    {
      id: "math10-t3-3", termId: "math10-t3", name: "Trigonometry (Graphs)", order: 3,
      summary: "In this topic we study the graphs of the sine, cosine, and tangent functions. We explore their key properties: period, amplitude, and shifts.",
      keyFormulas: [
        { name: "Sine Graph", expression: "y = a·sin(bx + c) + d", description: "Amplitude |a|, period 360°/b, phase shift -c/b, vertical shift d." },
        { name: "Cosine Graph", expression: "y = a·cos(bx + c) + d", description: "Same properties as sine but starts at maximum (cos0°=1)." },
        { name: "Tangent Graph", expression: "y = a·tan(bx + c)", description: "Period 180°/b, asymptotes where cosine equals zero." },
      ],
      tips: [
        "The amplitude is the distance from the midline to the peak (or trough).",
        "The period is the length of one complete cycle.",
        "Tangent has asymptotes (undefined values) at 90° + 180°n.",
        "Sketching: mark key points at 0°, 90°, 180°, 270°, 360°.",
      ],
      workedExamples: [
        {
          id: "we-m10t3-3", problem: "State the amplitude and period of y = 2sin(3x)",
          steps: [
            { stepNumber: 1, description: "Identify amplitude", expression: "Amplitude = |a| = |2| = 2", explanation: "The coefficient of sin gives the amplitude." },
            { stepNumber: 2, description: "Identify period", expression: "Period = 360°/b = 360°/3 = 120°", explanation: "The period of a·sin(bx) is 360°/b." },
          ],
          finalAnswer: "Amplitude = 2, Period = 120°"
        }
      ],
    },
    // Term 4
    {
      id: "math10-t4-1", termId: "math10-t4", name: "Financial Mathematics", order: 1,
      summary: "Financial mathematics involves calculations related to money — simple interest, compound interest, and related problems. These skills are essential for understanding loans, investments, and savings.",
      keyFormulas: [
        { name: "Simple Interest", expression: "A = P(1 + rt)", description: "A = final amount, P = principal, r = rate (decimal), t = time in years." },
        { name: "Compound Interest", expression: "A = P(1 + r/n)^(nt)", description: "A = amount, P = principal, r = annual rate, n = compounds per year, t = years." },
      ],
      tips: [
        "Always convert the percentage rate to a decimal (divide by 100).",
        "Compound interest grows faster than simple interest over time.",
        "If compounded monthly, n=12; quarterly n=4; semi-annually n=2; annually n=1.",
        "To find the interest earned, calculate Interest = A - P.",
      ],
      workedExamples: [
        {
          id: "we-m10t4-1", problem: "R5000 invested at 8% per annum simple interest for 3 years. Find the final amount.",
          steps: [
            { stepNumber: 1, description: "Identify values", expression: "P=5000, r=0.08, t=3", explanation: "P=principal, r=rate as decimal (8%÷100=0.08), t=time in years." },
            { stepNumber: 2, description: "Apply formula", expression: "A = 5000(1 + 0.08×3) = 5000(1.24) = R6200", explanation: "Substitute into A = P(1 + rt)." },
          ],
          finalAnswer: "A = R6 200"
        }
      ],
    },
    {
      id: "math10-t4-2", termId: "math10-t4", name: "Probability", order: 2,
      summary: "Probability measures the likelihood of an event occurring. We study the probability scale, event types (mutually exclusive, complementary), and use Venn diagrams and contingency tables.",
      keyFormulas: [
        { name: "Probability Formula", expression: "P(E) = n(E) / n(S)", description: "Probability = number of favourable outcomes / total number of outcomes." },
        { name: "Complementary Events", expression: "P(not E) = 1 - P(E)", description: "The probability of an event NOT happening." },
        { name: "Addition Rule", expression: "P(A or B) = P(A) + P(B) - P(A and B)", description: "For non-mutually exclusive events." },
        { name: "Mutually Exclusive", expression: "P(A or B) = P(A) + P(B)", description: "When events cannot happen simultaneously." },
      ],
      tips: [
        "Probability is always between 0 and 1 inclusive.",
        "List the sample space carefully before calculating probability.",
        "For 'at least one' problems, use P(at least one) = 1 - P(none).",
        "Venn diagrams are very helpful for visualising overlapping events.",
      ],
      workedExamples: [
        {
          id: "we-m10t4-2", problem: "A bag has 3 red, 4 blue, and 5 green balls. Find P(blue).",
          steps: [
            { stepNumber: 1, description: "Count total outcomes", expression: "n(S) = 3+4+5 = 12", explanation: "Total number of balls." },
            { stepNumber: 2, description: "Count favourable outcomes", expression: "n(blue) = 4", explanation: "4 blue balls." },
            { stepNumber: 3, description: "Apply formula", expression: "P(blue) = 4/12 = 1/3 ≈ 0.333", explanation: "P(E) = n(E)/n(S)." },
          ],
          finalAnswer: "P(blue) = 1/3"
        }
      ],
    },
    {
      id: "math10-t4-3", termId: "math10-t4", name: "Euclidean Geometry", order: 3,
      summary: "Euclidean geometry studies the properties of shapes, lines, and angles. We apply theorems about triangles, parallel lines, and polygons to solve geometric problems.",
      keyFormulas: [
        { name: "Sum of Triangle Angles", expression: "∠A + ∠B + ∠C = 180°", description: "The interior angles of any triangle add up to 180°." },
        { name: "Exterior Angle", expression: "Exterior angle = sum of non-adjacent interior angles", description: "An exterior angle equals the sum of the two non-adjacent interior angles." },
        { name: "Isosceles Triangle", expression: "If AB = AC, then ∠B = ∠C", description: "Base angles of an isosceles triangle are equal." },
      ],
      tips: [
        "Always give reasons for each geometric statement in a proof.",
        "Look for parallel lines and use corresponding, alternate, and co-interior angle properties.",
        "Mark equal sides and angles on diagrams to keep track.",
        "The sum of exterior angles of any polygon = 360°.",
      ],
      workedExamples: [
        {
          id: "we-m10t4-3", problem: "In triangle ABC, ∠A = 50° and ∠B = 70°. Find ∠C.",
          steps: [
            { stepNumber: 1, description: "Use angle sum of triangle", expression: "∠A + ∠B + ∠C = 180°", explanation: "Angles in a triangle sum to 180°." },
            { stepNumber: 2, description: "Substitute known angles", expression: "50° + 70° + ∠C = 180°", explanation: "Substitute the known values." },
            { stepNumber: 3, description: "Solve", expression: "∠C = 180° - 120° = 60°", explanation: "Subtract 120° from both sides." },
          ],
          finalAnswer: "∠C = 60°"
        }
      ],
    },

    // ===== GRADE 10 PHYSICAL SCIENCES =====
    // Term 1
    {
      id: "sci10-t1-1", termId: "sci10-t1", name: "Introduction to Chemistry (Matter and Classification)", order: 1,
      summary: "Chemistry is the study of matter — its properties, composition, and transformations. We classify matter as pure substances (elements and compounds) or mixtures (homogeneous and heterogeneous). Understanding the periodic table is fundamental.",
      keyFormulas: [
        { name: "Molar Mass", expression: "M = Σ(atomic masses)", description: "The mass of one mole of a substance in g/mol." },
        { name: "Moles", expression: "n = m/M", description: "Number of moles = mass (g) ÷ molar mass (g/mol)." },
      ],
      tips: [
        "Elements are made of one type of atom; compounds are made of two or more types chemically bonded.",
        "Mixtures can be separated by physical means (filtration, distillation, etc.).",
        "The periodic table is organised by increasing atomic number.",
        "Metals are on the left, non-metals on the right of the periodic table.",
      ],
      workedExamples: [
        {
          id: "we-s10t1-1", problem: "Calculate the molar mass of water (H₂O).",
          steps: [
            { stepNumber: 1, description: "Find atomic masses", expression: "H = 1 g/mol, O = 16 g/mol", explanation: "Use the periodic table: Hydrogen ≈ 1, Oxygen ≈ 16." },
            { stepNumber: 2, description: "Sum for formula", expression: "M(H₂O) = 2(1) + 16 = 18 g/mol", explanation: "2 hydrogen atoms + 1 oxygen atom." },
          ],
          finalAnswer: "Molar mass of H₂O = 18 g/mol"
        }
      ],
    },
    {
      id: "sci10-t1-2", termId: "sci10-t1", name: "Atomic Structure", order: 2,
      summary: "Every element is made of atoms. Atoms consist of a nucleus (protons and neutrons) surrounded by electrons in shells (energy levels). The number of protons determines the element; the arrangement of electrons determines its chemical properties.",
      keyFormulas: [
        { name: "Atomic Number", expression: "Z = number of protons", description: "The atomic number identifies the element. In a neutral atom: protons = electrons." },
        { name: "Mass Number", expression: "A = protons + neutrons", description: "The total number of nucleons (protons + neutrons) in the nucleus." },
        { name: "Neutrons", expression: "n = A - Z", description: "Number of neutrons = mass number minus atomic number." },
      ],
      tips: [
        "In a neutral atom, the number of protons equals the number of electrons.",
        "Electrons fill energy levels in order: 2, 8, 8, 18...",
        "Isotopes have the same atomic number but different mass numbers (different neutrons).",
        "Ions are formed when atoms gain or lose electrons.",
      ],
      workedExamples: [
        {
          id: "we-s10t1-2", problem: "An atom has Z=11 and A=23. How many protons, neutrons and electrons does it have?",
          steps: [
            { stepNumber: 1, description: "Protons from Z", expression: "Protons = Z = 11", explanation: "Atomic number Z equals the number of protons." },
            { stepNumber: 2, description: "Neutrons from A-Z", expression: "Neutrons = A - Z = 23 - 11 = 12", explanation: "Subtract atomic number from mass number." },
            { stepNumber: 3, description: "Electrons (neutral atom)", expression: "Electrons = Protons = 11", explanation: "In a neutral atom, electrons equal protons." },
          ],
          finalAnswer: "Protons = 11, Neutrons = 12, Electrons = 11"
        }
      ],
    },
    {
      id: "sci10-t1-3", termId: "sci10-t1", name: "Physical and Chemical Change", order: 3,
      summary: "Matter undergoes two types of changes: physical changes (no new substances formed, reversible) and chemical changes (new substances formed, usually irreversible). We identify evidence of chemical reactions and balance chemical equations.",
      keyFormulas: [
        { name: "Conservation of Mass", expression: "Mass of reactants = Mass of products", description: "Matter cannot be created or destroyed in a chemical reaction." },
        { name: "Balanced Equation", expression: "Reactants → Products (atoms balanced)", description: "The number of each type of atom must be equal on both sides." },
      ],
      tips: [
        "Signs of a chemical change: colour change, gas produced, precipitate forms, energy released or absorbed.",
        "Balance equations by adjusting coefficients, never by changing subscripts.",
        "Check your balance by counting atoms of each element on both sides.",
        "Physical changes: melting, boiling, dissolving — the substance remains the same.",
      ],
      workedExamples: [
        {
          id: "we-s10t1-3", problem: "Balance: H₂ + O₂ → H₂O",
          steps: [
            { stepNumber: 1, description: "Count atoms on each side", expression: "Left: H=2, O=2 | Right: H=2, O=1", explanation: "Count each element: Left has 2 H and 2 O; Right has 2 H but only 1 O." },
            { stepNumber: 2, description: "Balance oxygen", expression: "H₂ + O₂ → 2H₂O", explanation: "Put a coefficient of 2 in front of H₂O to get 2 oxygen on the right." },
            { stepNumber: 3, description: "Balance hydrogen", expression: "2H₂ + O₂ → 2H₂O", explanation: "Now the right has 4 H, so put a 2 in front of H₂." },
          ],
          finalAnswer: "2H₂ + O₂ → 2H₂O"
        }
      ],
    },
    // Sci10 Term 2
    {
      id: "sci10-t2-1", termId: "sci10-t2", name: "Mechanics: Motion in One Dimension", order: 1,
      summary: "Mechanics is the study of motion and forces. In this topic we study kinematics — describing motion using displacement, velocity, acceleration, and time — using equations and graphs.",
      keyFormulas: [
        { name: "Displacement", expression: "Δx = x_f - x_i", description: "Change in position (vector quantity — has direction)." },
        { name: "Average Velocity", expression: "v_avg = Δx/Δt", description: "Rate of change of displacement." },
        { name: "Equation 1", expression: "v = u + at", description: "Final velocity = initial velocity + acceleration × time." },
        { name: "Equation 2", expression: "Δx = ut + ½at²", description: "Displacement with constant acceleration." },
        { name: "Equation 3", expression: "v² = u² + 2aΔx", description: "Velocity-displacement relation." },
      ],
      tips: [
        "Choose a positive direction at the start and stick with it throughout the problem.",
        "Acceleration due to gravity is g = 9.8 m/s² downward.",
        "On a velocity-time graph, the gradient is acceleration and the area is displacement.",
        "Average speed = total distance / total time (scalar), not the same as average velocity.",
      ],
      workedExamples: [
        {
          id: "we-s10t2-1", problem: "A car accelerates from rest at 3 m/s² for 4 seconds. Find its final velocity and displacement.",
          steps: [
            { stepNumber: 1, description: "Identify knowns", expression: "u=0 m/s, a=3 m/s², t=4 s", explanation: "'From rest' means initial velocity u=0." },
            { stepNumber: 2, description: "Find final velocity", expression: "v = u + at = 0 + 3(4) = 12 m/s", explanation: "Use v = u + at." },
            { stepNumber: 3, description: "Find displacement", expression: "Δx = ut + ½at² = 0 + ½(3)(4²) = 24 m", explanation: "Use Δx = ut + ½at²." },
          ],
          finalAnswer: "v = 12 m/s, Δx = 24 m"
        }
      ],
    },
    {
      id: "sci10-t2-2", termId: "sci10-t2", name: "Energy", order: 2,
      summary: "Energy is the capacity to do work. We study kinetic energy, gravitational potential energy, mechanical energy, and the conservation of energy. Work done by a force transfers energy.",
      keyFormulas: [
        { name: "Kinetic Energy", expression: "KE = ½mv²", description: "Energy of motion. m = mass (kg), v = velocity (m/s)." },
        { name: "Gravitational Potential Energy", expression: "PE = mgh", description: "Energy due to height. m = mass, g = 9.8 m/s², h = height (m)." },
        { name: "Mechanical Energy", expression: "ME = KE + PE", description: "Total mechanical energy (conserved when no friction)." },
        { name: "Work Done", expression: "W = F·d·cosθ", description: "Work = Force × displacement × cos of angle between them." },
      ],
      tips: [
        "Energy is conserved: ME at top = ME at bottom (no friction).",
        "At the highest point, all energy is potential (velocity = 0 at max height).",
        "At the lowest point, all energy is kinetic (height = 0).",
        "Joule (J) is the unit of energy; Watt (W) = Joule per second (J/s).",
      ],
      workedExamples: [
        {
          id: "we-s10t2-2", problem: "A 2 kg ball falls from a height of 5 m. Find its speed just before hitting the ground (ignore air resistance).",
          steps: [
            { stepNumber: 1, description: "Use conservation of energy", expression: "PE_top = KE_bottom → mgh = ½mv²", explanation: "At the top, all energy is potential; at the bottom, all is kinetic." },
            { stepNumber: 2, description: "Simplify (m cancels)", expression: "gh = ½v² → v² = 2gh", explanation: "Mass cancels from both sides." },
            { stepNumber: 3, description: "Solve for v", expression: "v = √(2×9.8×5) = √98 ≈ 9.9 m/s", explanation: "Substitute g=9.8, h=5 and take the square root." },
          ],
          finalAnswer: "v ≈ 9.9 m/s"
        }
      ],
    },
    {
      id: "sci10-t2-3", termId: "sci10-t2", name: "Waves, Sound and Light", order: 3,
      summary: "Waves transfer energy without transferring matter. Transverse waves oscillate perpendicular to direction of travel; longitudinal waves oscillate parallel. Sound is a longitudinal wave; light is transverse. We study wave properties and calculations.",
      keyFormulas: [
        { name: "Wave Equation", expression: "v = fλ", description: "Wave speed = frequency × wavelength." },
        { name: "Period and Frequency", expression: "T = 1/f", description: "Period is the time for one cycle; frequency is cycles per second (Hz)." },
        { name: "Speed of Light", expression: "c = 3×10⁸ m/s", description: "Speed of light in a vacuum." },
        { name: "Speed of Sound", expression: "v_sound ≈ 340 m/s (in air at 20°C)", description: "Speed of sound in air at room temperature." },
      ],
      tips: [
        "Frequency and wavelength are inversely proportional for a given wave speed.",
        "Higher frequency = higher pitch for sound; higher frequency = shorter wavelength for light.",
        "Amplitude determines the loudness of sound and the brightness of light.",
        "The speed of a wave depends on the medium it travels through, not on frequency.",
      ],
      workedExamples: [
        {
          id: "we-s10t2-3", problem: "A wave has frequency 200 Hz and wavelength 1.7 m. Find its speed.",
          steps: [
            { stepNumber: 1, description: "Apply wave equation", expression: "v = fλ = 200 × 1.7", explanation: "Substitute f=200 Hz, λ=1.7 m into v=fλ." },
            { stepNumber: 2, description: "Calculate", expression: "v = 340 m/s", explanation: "This matches the speed of sound in air." },
          ],
          finalAnswer: "v = 340 m/s"
        }
      ],
    },
    // Sci10 Term 3
    {
      id: "sci10-t3-1", termId: "sci10-t3", name: "Electricity and Magnetism", order: 1,
      summary: "Electricity involves the flow of electric charge. We study electrostatic forces, electric circuits, Ohm's Law, and the relationship between electricity and magnetism.",
      keyFormulas: [
        { name: "Ohm's Law", expression: "V = IR", description: "Voltage = Current × Resistance." },
        { name: "Power", expression: "P = VI = I²R = V²/R", description: "Electrical power dissipated in a component." },
        { name: "Series Resistance", expression: "R_total = R₁ + R₂ + R₃", description: "Resistors in series add up." },
        { name: "Parallel Resistance", expression: "1/R_total = 1/R₁ + 1/R₂", description: "Reciprocal of total resistance in parallel." },
      ],
      tips: [
        "In a series circuit: same current, voltages add up.",
        "In a parallel circuit: same voltage, currents add up.",
        "Ohm's Law only applies to ohmic conductors (constant resistance).",
        "Always identify the circuit type (series/parallel) before applying formulas.",
      ],
      workedExamples: [
        {
          id: "we-s10t3-1", problem: "A 6Ω resistor is connected to a 12V battery. Find the current.",
          steps: [
            { stepNumber: 1, description: "Apply Ohm's Law", expression: "V = IR → I = V/R = 12/6 = 2A", explanation: "Rearrange Ohm's Law to solve for current I." },
          ],
          finalAnswer: "I = 2 A"
        }
      ],
    },
    {
      id: "sci10-t3-2", termId: "sci10-t3", name: "Chemical Bonding", order: 2,
      summary: "Atoms bond together to form molecules or lattice structures. We study ionic bonding (transfer of electrons), covalent bonding (sharing of electrons), and metallic bonding. The type of bonding determines the properties of the substance.",
      keyFormulas: [
        { name: "Ionic Bond", expression: "Metal + Non-metal → Ionic compound", description: "Formed by electron transfer from metal to non-metal." },
        { name: "Covalent Bond", expression: "Non-metal + Non-metal → Covalent molecule", description: "Formed by electron sharing between non-metals." },
        { name: "Electronegativity Difference", expression: "ΔEN > 1.7: ionic; < 1.7: covalent", description: "Guides prediction of bond type." },
      ],
      tips: [
        "Metals tend to lose electrons and form positive ions (cations).",
        "Non-metals tend to gain electrons and form negative ions (anions).",
        "Electronegativity increases across a period and up a group.",
        "Draw Lewis structures to visualise covalent bonding.",
      ],
      workedExamples: [
        {
          id: "we-s10t3-2", problem: "Describe the bonding in NaCl.",
          steps: [
            { stepNumber: 1, description: "Identify elements", expression: "Na (Group 1 metal), Cl (Group 17 non-metal)", explanation: "Sodium is a metal, chlorine is a non-metal." },
            { stepNumber: 2, description: "Determine bond type", expression: "Metal + Non-metal → Ionic bond", explanation: "When a metal combines with a non-metal, ionic bonding occurs." },
            { stepNumber: 3, description: "Describe the process", expression: "Na loses 1e⁻ → Na⁺; Cl gains 1e⁻ → Cl⁻; electrostatic attraction forms NaCl", explanation: "Electrons transfer to complete outer shells." },
          ],
          finalAnswer: "NaCl is held together by ionic bonds between Na⁺ and Cl⁻ ions."
        }
      ],
    },
    {
      id: "sci10-t3-3", termId: "sci10-t3", name: "Reactions in Aqueous Solution", order: 3,
      summary: "When substances dissolve in water, they dissociate into ions. Reactions in aqueous solution include precipitation, acid-base, and redox reactions. We use conductivity and the activity series to predict reactions.",
      keyFormulas: [
        { name: "Concentration", expression: "c = n/V", description: "Concentration (mol/L) = moles ÷ volume (L)." },
        { name: "Dilution Formula", expression: "c₁V₁ = c₂V₂", description: "Used when diluting a solution." },
      ],
      tips: [
        "A precipitate is an insoluble solid that forms when two solutions are mixed.",
        "Use the solubility rules to predict whether a precipitate will form.",
        "Electrolytes conduct electricity; non-electrolytes do not.",
        "Strong acids and strong bases fully ionise in water.",
      ],
      workedExamples: [
        {
          id: "we-s10t3-3", problem: "What is the concentration of a solution with 0.5 mol NaCl in 250 mL?",
          steps: [
            { stepNumber: 1, description: "Convert volume to litres", expression: "V = 250 mL = 0.25 L", explanation: "Divide by 1000 to convert mL to L." },
            { stepNumber: 2, description: "Apply concentration formula", expression: "c = n/V = 0.5/0.25 = 2 mol/L", explanation: "Substitute n=0.5 mol, V=0.25 L." },
          ],
          finalAnswer: "c = 2 mol/L"
        }
      ],
    },
    // Sci10 Term 4
    {
      id: "sci10-t4-1", termId: "sci10-t4", name: "Electricity: Magnetism and Electromagnetic Induction", order: 1,
      summary: "Moving charges create magnetic fields; changing magnetic fields induce electric currents. This topic covers magnetism, electromagnetic induction, and the motor and generator effect.",
      keyFormulas: [
        { name: "Faraday's Law", expression: "EMF = -N(ΔΦ/Δt)", description: "Induced EMF is proportional to the rate of change of magnetic flux." },
        { name: "Magnetic Force on Wire", expression: "F = BIL sin θ", description: "Force on a current-carrying conductor in a magnetic field." },
      ],
      tips: [
        "Use the right-hand rule to find the direction of magnetic force or field.",
        "A generator converts mechanical energy to electrical energy.",
        "A motor converts electrical energy to mechanical energy.",
        "Lenz's Law: the induced current opposes the change causing it.",
      ],
      workedExamples: [
        {
          id: "we-s10t4-1", problem: "A 0.5 m wire carries 3 A in a 0.4 T magnetic field perpendicular to the wire. Find the force.",
          steps: [
            { stepNumber: 1, description: "Identify values", expression: "B=0.4T, I=3A, L=0.5m, θ=90°", explanation: "Perpendicular means sin90°=1." },
            { stepNumber: 2, description: "Apply formula", expression: "F = BIL sin90° = 0.4×3×0.5×1 = 0.6 N", explanation: "Substitute all values." },
          ],
          finalAnswer: "F = 0.6 N"
        }
      ],
    },
    {
      id: "sci10-t4-2", termId: "sci10-t4", name: "Optical Phenomena (Photoelectric Effect Basics)", order: 2,
      summary: "Light exhibits both wave and particle properties. The photoelectric effect demonstrates the particle nature of light. Photons (light particles) can eject electrons from metal surfaces if their frequency is high enough.",
      keyFormulas: [
        { name: "Photon Energy", expression: "E = hf", description: "E = energy (J), h = Planck's constant (6.63×10⁻³⁴ J·s), f = frequency (Hz)." },
        { name: "Photoelectric Equation", expression: "KE_max = hf - W", description: "Maximum kinetic energy of ejected electron = photon energy minus work function W." },
        { name: "Threshold Frequency", expression: "f₀ = W/h", description: "Minimum frequency needed to eject an electron." },
      ],
      tips: [
        "Higher intensity (brightness) means more photons, not more energetic photons.",
        "Higher frequency means more energetic photons.",
        "If f < f₀, no electrons are emitted regardless of intensity.",
        "The work function W is the minimum energy needed to remove an electron from the metal surface.",
      ],
      workedExamples: [
        {
          id: "we-s10t4-2", problem: "Calculate the energy of a photon with frequency 5×10¹⁴ Hz.",
          steps: [
            { stepNumber: 1, description: "Apply photon energy formula", expression: "E = hf = 6.63×10⁻³⁴ × 5×10¹⁴", explanation: "h = 6.63×10⁻³⁴ J·s, f = 5×10¹⁴ Hz." },
            { stepNumber: 2, description: "Calculate", expression: "E = 3.315×10⁻¹⁹ J ≈ 3.32×10⁻¹⁹ J", explanation: "Multiply and combine powers of 10." },
          ],
          finalAnswer: "E ≈ 3.32×10⁻¹⁹ J"
        }
      ],
    },
    {
      id: "sci10-t4-3", termId: "sci10-t4", name: "Introduction to Organic Chemistry", order: 3,
      summary: "Organic chemistry studies carbon-based compounds. Carbon forms four bonds and creates a vast variety of molecules. We study hydrocarbons (alkanes, alkenes, alkynes), their naming, and basic properties.",
      keyFormulas: [
        { name: "Alkane general formula", expression: "CₙH₂ₙ₊₂", description: "Saturated hydrocarbons with only single C-C bonds." },
        { name: "Alkene general formula", expression: "CₙH₂ₙ", description: "Unsaturated hydrocarbons with at least one C=C double bond." },
        { name: "Alkyne general formula", expression: "CₙH₂ₙ₋₂", description: "Unsaturated hydrocarbons with at least one C≡C triple bond." },
      ],
      tips: [
        "Use prefixes to name carbon chains: meth(1), eth(2), prop(3), but(4), pent(5), hex(6).",
        "Alkanes (-ane) are saturated; alkenes (-ene) are unsaturated.",
        "Longer carbon chains have higher boiling points (more dispersion forces).",
        "Isomers have the same molecular formula but different structural formulas.",
      ],
      workedExamples: [
        {
          id: "we-s10t4-3", problem: "Name the compound CH₃-CH₂-CH₃",
          steps: [
            { stepNumber: 1, description: "Count carbon atoms", expression: "3 carbon atoms", explanation: "C-C-C chain has 3 carbons." },
            { stepNumber: 2, description: "Identify the type", expression: "All single bonds → alkane", explanation: "Only single bonds between carbons: it is an alkane." },
            { stepNumber: 3, description: "Apply naming", expression: "prop- (3C) + -ane = propane", explanation: "Prefix for 3 carbons is 'prop', suffix for alkane is '-ane'." },
          ],
          finalAnswer: "Propane"
        }
      ],
    },

    // ===== GRADE 11 MATHEMATICS =====
    { id: "math11-t1-1", termId: "math11-t1", name: "Exponents and Surds", order: 1, summary: "Building on Grade 10 exponent laws, we extend to rational exponents and surds (irrational roots). Simplifying surd expressions and solving equations with surds are key skills.", keyFormulas: [{ name: "Rational Exponent", expression: "aᵐ/ⁿ = ⁿ√(aᵐ)", description: "Rational exponent can be written as a root." }, { name: "Surd Product", expression: "√a × √b = √(ab)", description: "Product of surds." }, { name: "Rationalising", expression: "a/√b = a√b/b", description: "Multiply numerator and denominator by the surd to rationalise." }], tips: ["Never leave a surd in the denominator — rationalise.", "Add or subtract surds only if they have the same radicand.", "Check answers by squaring: √a × √a = a."], workedExamples: [{ id: "we-m11t1-1", problem: "Simplify: √48", steps: [{ stepNumber: 1, description: "Factor under the root", expression: "√(16×3) = √16 × √3 = 4√3", explanation: "Find the largest perfect square factor of 48, which is 16." }], finalAnswer: "4√3" }] },
    { id: "math11-t1-2", termId: "math11-t1", name: "Equations and Inequalities (Grade 11)", order: 2, summary: "We solve quadratic inequalities, nature of roots using the discriminant, equations with rational expressions, and simultaneous equations involving quadratics.", keyFormulas: [{ name: "Discriminant", expression: "Δ = b² - 4ac", description: "Δ > 0 two real roots; Δ = 0 equal roots; Δ < 0 no real roots." }, { name: "Quadratic Formula", expression: "x = (-b ± √Δ) / 2a", description: "Solve any quadratic equation." }], tips: ["For quadratic inequalities, find roots first then use a number line or table.", "Rational equations: multiply both sides by LCD, then check for excluded values.", "Nature of roots: look at the sign of the discriminant."], workedExamples: [{ id: "we-m11t1-2", problem: "Determine the nature of roots of x² - 4x + 5 = 0", steps: [{ stepNumber: 1, description: "Calculate discriminant", expression: "Δ = (-4)² - 4(1)(5) = 16 - 20 = -4", explanation: "a=1, b=-4, c=5 → Δ = b²-4ac = 16-20 = -4." }, { stepNumber: 2, description: "Interpret", expression: "Δ < 0: No real roots", explanation: "Since discriminant is negative, there are no real roots (complex roots)." }], finalAnswer: "No real roots (Δ < 0)" }] },
    { id: "math11-t1-3", termId: "math11-t1", name: "Number Patterns (Quadratic Sequences)", order: 3, summary: "Quadratic sequences have a constant second difference. We find the general term of quadratic sequences and solve related problems.", keyFormulas: [{ name: "General Term (Quadratic)", expression: "Tₙ = an² + bn + c", description: "The general term of a quadratic sequence." }, { name: "Second Difference", expression: "2a = constant second difference", description: "Twice the a-coefficient equals the constant second difference." }], tips: ["First find the first differences, then the second differences.", "The second difference is always 2a.", "Substitute known terms to find a, b, c by solving simultaneous equations."], workedExamples: [{ id: "we-m11t1-3", problem: "Find Tₙ for: 2, 7, 14, 23, ...", steps: [{ stepNumber: 1, description: "First differences", expression: "5, 7, 9 → increasing by 2", explanation: "7-2=5, 14-7=7, 23-14=9." }, { stepNumber: 2, description: "Second differences", expression: "2, 2 → constant (2a=2, so a=1)", explanation: "Constant second difference = 2a = 2, so a = 1." }, { stepNumber: 3, description: "Find b and c", expression: "T₁: 1+b+c=2; T₂: 4+2b+c=7 → b=2, c=-1", explanation: "Set up and solve simultaneous equations." }], finalAnswer: "Tₙ = n² + 2n - 1" }] },

    { id: "math11-t2-1", termId: "math11-t2", name: "Analytical Geometry (Grade 11)", order: 1, summary: "We study lines and circles in the coordinate plane. New work includes the equation of a circle centered at the origin or any point, and proving geometric properties using coordinates.", keyFormulas: [{ name: "Circle (center origin)", expression: "x² + y² = r²", description: "Equation of circle with radius r centred at origin." }, { name: "Circle (any center)", expression: "(x-a)² + (y-b)² = r²", description: "Equation of circle centred at (a,b) with radius r." }, { name: "Tangent is perpendicular to radius", expression: "m_radius × m_tangent = -1", description: "The tangent at a point is perpendicular to the radius at that point." }], tips: ["To find radius from equation, take the square root of r².", "Complete the square to convert to standard circle form.", "A tangent touches the circle at exactly one point."], workedExamples: [{ id: "we-m11t2-1", problem: "Find the equation of the circle with center (2,3) and radius 5.", steps: [{ stepNumber: 1, description: "Apply formula", expression: "(x-2)² + (y-3)² = 25", explanation: "Substitute (a,b)=(2,3) and r=5 (r²=25)." }], finalAnswer: "(x-2)² + (y-3)² = 25" }] },
    { id: "math11-t2-2", termId: "math11-t2", name: "Functions (Grade 11)", order: 2, summary: "We study a wider range of functions: hyperbola (y=a/x+q), exponential (y=aᵇˣ), and logarithmic functions. We investigate transformations and inverses.", keyFormulas: [{ name: "Hyperbola", expression: "y = a/(x-p) + q", description: "Has vertical asymptote x=p and horizontal asymptote y=q." }, { name: "Exponential", expression: "y = ab^x + q", description: "Rapid growth (b>1) or decay (0<b<1)." }, { name: "Logarithm", expression: "y = log_b(x) ↔ x = b^y", description: "The inverse of an exponential function." }], tips: ["The inverse of a function is its reflection in the line y=x.", "To find vertical asymptote of hyperbola: set denominator = 0.", "Exponential functions never reach 0 — they approach it asymptotically."], workedExamples: [{ id: "we-m11t2-2", problem: "Find the asymptotes of y = 3/(x-2) + 1", steps: [{ stepNumber: 1, description: "Vertical asymptote", expression: "x - 2 = 0 → x = 2", explanation: "Set denominator equal to zero." }, { stepNumber: 2, description: "Horizontal asymptote", expression: "y = q = 1", explanation: "The horizontal asymptote is at y=q." }], finalAnswer: "Vertical: x=2; Horizontal: y=1" }] },
    { id: "math11-t2-3", termId: "math11-t2", name: "Trigonometry (Grade 11)", order: 3, summary: "We extend trigonometry to angles beyond 90°, all four quadrants, and identities. We solve trigonometric equations and use reduction formulas.", keyFormulas: [{ name: "Quadrant Signs (CAST)", expression: "Q1: all +; Q2: sin +; Q3: tan +; Q4: cos +", description: "CAST rule for signs of trig ratios in each quadrant." }, { name: "Co-function", expression: "sin(90°-x) = cos x; cos(90°-x) = sin x", description: "Complementary angle relationships." }, { name: "Negative Angles", expression: "sin(-x) = -sin x; cos(-x) = cos x", description: "Sine is odd; cosine is even." }], tips: ["For angles in other quadrants, use reference angle (acute angle to x-axis).", "Always check which quadrant the angle is in to determine the sign.", "CAST: starting from Q4 going anticlockwise: Cos, All, Sin, Tan positive."], workedExamples: [{ id: "we-m11t2-3", problem: "Find sin(210°) without a calculator.", steps: [{ stepNumber: 1, description: "Identify quadrant", expression: "210° is in Q3 (180° to 270°)", explanation: "210° is between 180° and 270°, so it is in the third quadrant." }, { stepNumber: 2, description: "Find reference angle", expression: "210° - 180° = 30°", explanation: "Reference angle = angle from x-axis = 210-180=30°." }, { stepNumber: 3, description: "Apply sign rule", expression: "In Q3: sin is negative → sin(210°) = -sin(30°) = -0.5", explanation: "Only tangent is positive in Q3; sine is negative." }], finalAnswer: "sin(210°) = -0.5" }] },

    { id: "math11-t3-1", termId: "math11-t3", name: "Measurement (Surface Area and Volume)", order: 1, summary: "We calculate surface area and volume of 3D solids including prisms, pyramids, cylinders, cones, and spheres. The effect of scaling on these quantities is also studied.", keyFormulas: [{ name: "Sphere Volume", expression: "V = (4/3)πr³", description: "Volume of a sphere." }, { name: "Sphere Surface Area", expression: "SA = 4πr²", description: "Surface area of a sphere." }, { name: "Cylinder Volume", expression: "V = πr²h", description: "Volume of a cylinder." }, { name: "Cone Volume", expression: "V = (1/3)πr²h", description: "Volume of a cone (one third of a cylinder)." }], tips: ["Always use consistent units throughout a problem.", "Surface area is measured in square units; volume in cubic units.", "A pyramid's volume is always 1/3 of the corresponding prism's volume.", "When lengths are scaled by factor k: area scales by k², volume by k³."], workedExamples: [{ id: "we-m11t3-1", problem: "Find the volume of a sphere with radius 3 cm.", steps: [{ stepNumber: 1, description: "Apply formula", expression: "V = (4/3)π(3)³ = (4/3)π(27) = 36π ≈ 113.1 cm³", explanation: "Substitute r=3 into V=(4/3)πr³." }], finalAnswer: "V = 36π ≈ 113.1 cm³" }] },
    { id: "math11-t3-2", termId: "math11-t3", name: "Euclidean Geometry (Grade 11)", order: 2, summary: "We study circle geometry including theorems about chords, angles in circles, tangents, and cyclic quadrilaterals. Formal proofs are required.", keyFormulas: [{ name: "Angle at Centre", expression: "Angle at centre = 2 × angle at circumference", description: "The angle subtended by an arc at the centre is double the angle at the circumference." }, { name: "Angles in Same Segment", expression: "Angles in same segment are equal", description: "Angles subtended by the same chord (on same side) are equal." }, { name: "Angle in Semicircle", expression: "Angle in semicircle = 90°", description: "Angles subtended by a diameter are right angles." }], tips: ["Always state the theorem name as a reason when doing a proof.", "Mark equal angles and sides on diagrams.", "For cyclic quadrilaterals: opposite angles are supplementary (sum to 180°)."], workedExamples: [{ id: "we-m11t3-2", problem: "If the angle at the centre is 80°, find the angle at the circumference subtended by the same arc.", steps: [{ stepNumber: 1, description: "Apply theorem", expression: "Angle at circumference = 80°/2 = 40°", explanation: "Angle at centre = 2 × angle at circumference, so angle at circumference = centre angle/2." }], finalAnswer: "40°" }] },
    { id: "math11-t3-3", termId: "math11-t3", name: "Statistics (Grade 11)", order: 3, summary: "We study the standard deviation as a measure of spread, bivariate data, scatter plots, and the line of best fit (regression line). Correlation vs causation is also discussed.", keyFormulas: [{ name: "Standard Deviation", expression: "σ = √[Σ(xᵢ-x̄)²/n]", description: "Measures how spread out the data is from the mean." }, { name: "Variance", expression: "σ² = Σ(xᵢ-x̄)²/n", description: "Average squared deviation from the mean." }], tips: ["Low standard deviation: data clustered near the mean. High: data is spread out.", "A positive correlation: as x increases, y increases.", "A correlation coefficient of 1 or -1 is a perfect linear relationship; 0 means no linear relationship.", "The regression line minimises the sum of squared residuals."], workedExamples: [{ id: "we-m11t3-3", problem: "Find the standard deviation of: 2, 4, 4, 4, 5, 5, 7, 9", steps: [{ stepNumber: 1, description: "Find mean", expression: "x̄ = (2+4+4+4+5+5+7+9)/8 = 40/8 = 5", explanation: "Sum all values and divide by count." }, { stepNumber: 2, description: "Calculate deviations squared", expression: "(-3)²+(-1)²+(-1)²+(-1)²+0²+0²+2²+4² = 9+1+1+1+0+0+4+16 = 32", explanation: "Subtract mean from each value, then square." }, { stepNumber: 3, description: "Apply formula", expression: "σ = √(32/8) = √4 = 2", explanation: "Divide sum by n, then take square root." }], finalAnswer: "σ = 2" }] },

    { id: "math11-t4-1", termId: "math11-t4", name: "Probability (Grade 11)", order: 1, summary: "We study the counting principle, factorial notation, combinations, and permutations to count outcomes in complex probability situations.", keyFormulas: [{ name: "Fundamental Counting Principle", expression: "Total = n₁ × n₂ × n₃ × ...", description: "Multiply the number of options at each stage." }, { name: "Factorial", expression: "n! = n×(n-1)×(n-2)×...×1", description: "The number of ways to arrange n items." }, { name: "Permutations", expression: "ⁿPᵣ = n!/(n-r)!", description: "Arrangements of r items from n (order matters)." }, { name: "Combinations", expression: "ⁿCᵣ = n!/[r!(n-r)!]", description: "Selections of r items from n (order doesn't matter)." }], tips: ["Use permutations when ORDER matters; combinations when it doesn't.", "Always identify whether you're arranging or selecting.", "P(A and B) = P(A) × P(B) only if events are INDEPENDENT."], workedExamples: [{ id: "we-m11t4-1", problem: "How many ways can 5 books be arranged on a shelf?", steps: [{ stepNumber: 1, description: "Apply factorial", expression: "5! = 5×4×3×2×1 = 120", explanation: "5 choices for the first position, 4 for second, etc. Multiply using factorial." }], finalAnswer: "120 ways" }] },
    { id: "math11-t4-2", termId: "math11-t4", name: "Finance, Growth and Decay (Grade 11)", order: 2, summary: "We extend financial calculations to include depreciation (straight-line and reducing balance), the effects of different compounding periods, and annuities/future value.", keyFormulas: [{ name: "Compound Growth", expression: "A = P(1+r)ⁿ", description: "Compound interest formula (annual compounding)." }, { name: "Straight-line Depreciation", expression: "A = P(1-rn)", description: "Value decreases by the same amount each year." }, { name: "Reducing Balance Depreciation", expression: "A = P(1-r)ⁿ", description: "Value decreases by the same percentage each year." }], tips: ["Growth: use (1+r)ⁿ; decay/depreciation: use (1-r)ⁿ.", "For more frequent compounding, divide r by n and multiply time by n.", "The nominal rate and effective rate differ when compounding is not annual."], workedExamples: [{ id: "we-m11t4-2", problem: "A car worth R200 000 depreciates at 12% per year on reducing balance for 5 years. Find its value.", steps: [{ stepNumber: 1, description: "Identify formula", expression: "A = P(1-r)ⁿ", explanation: "Reducing balance depreciation." }, { stepNumber: 2, description: "Substitute values", expression: "A = 200000(1-0.12)⁵ = 200000(0.88)⁵", explanation: "P=200000, r=0.12, n=5." }, { stepNumber: 3, description: "Calculate", expression: "A = 200000 × 0.5277 ≈ R105 540", explanation: "0.88⁵ ≈ 0.5277." }], finalAnswer: "≈ R105 540" }] },
    { id: "math11-t4-3", termId: "math11-t4", name: "Trigonometry: 2D and 3D Problems", order: 3, summary: "We apply trigonometry to solve real-world 2D and 3D problems involving angles of elevation and depression, bearings, and the sine and cosine rules for non-right triangles.", keyFormulas: [{ name: "Sine Rule", expression: "a/sinA = b/sinB = c/sinC", description: "Use when you know angle-side pairs." }, { name: "Cosine Rule", expression: "a² = b² + c² - 2bc·cosA", description: "Use when you know three sides or two sides and included angle." }, { name: "Area Formula", expression: "Area = ½ab·sinC", description: "Area of a triangle given two sides and included angle." }], tips: ["Use the sine rule when you have ASA or AAS; use the cosine rule for SAS or SSS.", "Angles of elevation are measured upwards from horizontal; depression downwards.", "In 3D problems, identify the right triangles within the figure.", "Always check: does the answer make geometric sense?"], workedExamples: [{ id: "we-m11t4-3", problem: "In triangle ABC: AB=8, AC=5, angle A=60°. Find BC.", steps: [{ stepNumber: 1, description: "Apply cosine rule", expression: "BC² = 8² + 5² - 2(8)(5)cos60°", explanation: "We know two sides and the included angle — use cosine rule." }, { stepNumber: 2, description: "Calculate", expression: "BC² = 64 + 25 - 80×0.5 = 89 - 40 = 49", explanation: "cos60°=0.5, evaluate each term." }, { stepNumber: 3, description: "Find BC", expression: "BC = √49 = 7", explanation: "Take square root." }], finalAnswer: "BC = 7" }] },

    // ===== GRADE 12 MATHEMATICS =====
    { id: "math12-t1-1", termId: "math12-t1", name: "Sequences and Series", order: 1, summary: "We study arithmetic and geometric sequences in depth, including sigma notation, sums of sequences, and series. The sum to infinity of a convergent geometric series is also covered.", keyFormulas: [{ name: "Arithmetic Sum", expression: "Sₙ = n/2[2a + (n-1)d]", description: "Sum of first n terms of arithmetic sequence." }, { name: "Geometric Sum (r≠1)", expression: "Sₙ = a(rⁿ-1)/(r-1)", description: "Sum of first n terms of geometric sequence." }, { name: "Sum to Infinity", expression: "S∞ = a/(1-r), |r| < 1", description: "Sum of infinite geometric series (only when |r| < 1)." }, { name: "Geometric General Term", expression: "Tₙ = ar^(n-1)", description: "General term of geometric sequence with first term a and ratio r." }], tips: ["For geometric series to converge, |r| must be less than 1.", "Sigma notation: Σ means 'sum of', the limits give the first and last term numbers.", "To find the sum to infinity, the common ratio must be between -1 and 1 (not inclusive)."], workedExamples: [{ id: "we-m12t1-1", problem: "Find the sum to infinity of: 8, 4, 2, 1, ...", steps: [{ stepNumber: 1, description: "Find r", expression: "r = 4/8 = 0.5 (|r| < 1 ✓)", explanation: "r = second term / first term = 4÷8 = 0.5. Since |r|<1, sum to infinity exists." }, { stepNumber: 2, description: "Apply formula", expression: "S∞ = 8/(1-0.5) = 8/0.5 = 16", explanation: "S∞ = a/(1-r) with a=8, r=0.5." }], finalAnswer: "S∞ = 16" }] },
    { id: "math12-t1-2", termId: "math12-t1", name: "Functions and Inverses (Grade 12)", order: 2, summary: "We study inverse functions formally, including conditions for inverses to be functions (one-to-one). We work with inverses of linear, quadratic, and exponential functions, and introduce logarithmic functions.", keyFormulas: [{ name: "Finding Inverse", expression: "Swap x and y, then solve for y", description: "Method to find the inverse function." }, { name: "Logarithm Definition", expression: "y = logₐx ↔ x = aʸ", description: "Logarithm is the inverse of the exponential." }, { name: "Log Laws", expression: "log(ab) = log a + log b; log(a/b) = log a - log b; log(aⁿ) = n log a", description: "Laws of logarithms for simplification." }], tips: ["To restrict domain of y=x² for a function inverse: use x≥0 or x≤0.", "The graph of a function and its inverse are reflections in y=x.", "log without a base usually means log₁₀; ln means logₑ."], workedExamples: [{ id: "we-m12t1-2", problem: "Find the inverse of y = 2x + 3", steps: [{ stepNumber: 1, description: "Swap x and y", expression: "x = 2y + 3", explanation: "Interchange x and y to start finding inverse." }, { stepNumber: 2, description: "Solve for y", expression: "2y = x - 3 → y = (x-3)/2", explanation: "Rearrange to isolate y." }], finalAnswer: "f⁻¹(x) = (x-3)/2" }] },
    { id: "math12-t1-3", termId: "math12-t1", name: "Finance, Growth and Decay (Grade 12)", order: 3, summary: "We advance to annuities: future value (savings) and present value (loans). We also study timelines, changing interest rates, and real-world financial problem solving.", keyFormulas: [{ name: "Future Value Annuity", expression: "Fv = x[(1+i)ⁿ - 1]/i", description: "Used for regular savings (payments at end of each period)." }, { name: "Present Value Annuity", expression: "Pv = x[1-(1+i)⁻ⁿ]/i", description: "Used for loans — find loan amount or repayment." }], tips: ["For loans: use present value annuity formula to find repayment x.", "Always check whether the payment is at the beginning or end of the period.", "The effective annual rate converts from nominal rate: EAR = (1+r/n)ⁿ - 1."], workedExamples: [{ id: "we-m12t1-3", problem: "R500 saved monthly at 12% p.a. compounded monthly for 3 years. Find future value.", steps: [{ stepNumber: 1, description: "Identify values", expression: "x=500, i=12%/12=1%=0.01, n=36", explanation: "Monthly savings: x=500, monthly rate=12%/12=1%, 3 years = 36 months." }, { stepNumber: 2, description: "Apply formula", expression: "Fv = 500[(1.01)³⁶-1]/0.01 = 500[1.4308-1]/0.01 = 500×43.08 = R21 540", explanation: "(1.01)³⁶≈1.4308." }], finalAnswer: "Fv ≈ R21 540" }] },

    { id: "math12-t2-1", termId: "math12-t2", name: "Trigonometry (Compound Angles)", order: 1, summary: "We study compound angle identities, double angle formulae, and solve more complex trigonometric equations. These are powerful tools used in engineering, physics, and advanced mathematics.", keyFormulas: [{ name: "sin(A±B)", expression: "sin(A±B) = sinA·cosB ± cosA·sinB", description: "Compound angle identity for sine." }, { name: "cos(A±B)", expression: "cos(A±B) = cosA·cosB ∓ sinA·sinB", description: "Compound angle identity for cosine." }, { name: "Double Angle: sin", expression: "sin(2A) = 2sinA·cosA", description: "Double angle formula for sine." }, { name: "Double Angle: cos", expression: "cos(2A) = cos²A - sin²A = 2cos²A - 1 = 1 - 2sin²A", description: "Three equivalent forms for cosine double angle." }], tips: ["Memorise the compound angle formulae — they will not be given in the exam.", "The minus sign in cos(A+B) is easy to forget — double-check.", "Use identities to simplify before substituting specific angles."], workedExamples: [{ id: "we-m12t2-1", problem: "Prove: sin(2x) = 2sin(x)cos(x)", steps: [{ stepNumber: 1, description: "Write 2x as x+x", expression: "sin(2x) = sin(x+x)", explanation: "Express 2x as a compound angle." }, { stepNumber: 2, description: "Apply compound formula", expression: "= sin(x)cos(x) + cos(x)sin(x) = 2sin(x)cos(x)", explanation: "Use sin(A+B) = sinAcosB + cosAsinB with A=B=x." }], finalAnswer: "sin(2x) = 2sin(x)cos(x) ✓" }] },
    { id: "math12-t2-2", termId: "math12-t2", name: "Polynomial Functions (Grade 12)", order: 2, summary: "We study cubic functions in depth: factorising, finding roots, sketching graphs, and solving cubic equations. The factor theorem and remainder theorem are key tools.", keyFormulas: [{ name: "Factor Theorem", expression: "If f(a)=0, then (x-a) is a factor of f(x)", description: "Test whether a linear expression is a factor of a polynomial." }, { name: "Remainder Theorem", expression: "f(a) = remainder when f(x) is divided by (x-a)", description: "Find the remainder without performing full division." }], tips: ["To solve a cubic, first find one factor by trial (substituting ±1, ±2, ±3...).", "After finding one factor, divide to get a quadratic, then factorise or use formula.", "For the graph of a cubic: find roots (x-intercepts), y-intercept, and stationary points."], workedExamples: [{ id: "we-m12t2-2", problem: "Show that (x-2) is a factor of f(x) = x³ - 3x² + 4", steps: [{ stepNumber: 1, description: "Apply factor theorem", expression: "f(2) = (2)³ - 3(2)² + 4 = 8 - 12 + 4 = 0", explanation: "Substitute x=2 into f(x). If f(2)=0, then (x-2) is a factor." }], finalAnswer: "(x-2) is a factor since f(2)=0 ✓" }] },
    { id: "math12-t2-3", termId: "math12-t2", name: "Differential Calculus", order: 3, summary: "Calculus is the mathematics of change. We study limits, the definition of the derivative, rules for differentiation, and applications including rates of change, optimisation, and graph sketching.", keyFormulas: [{ name: "Definition of Derivative", expression: "f'(x) = lim[h→0] [f(x+h)-f(x)]/h", description: "The derivative is the limit of the difference quotient." }, { name: "Power Rule", expression: "d/dx(xⁿ) = nxⁿ⁻¹", description: "Differentiate a power function." }, { name: "Constant Rule", expression: "d/dx(c) = 0", description: "Derivative of a constant is 0." }, { name: "Sum Rule", expression: "d/dx[f(x)+g(x)] = f'(x) + g'(x)", description: "Differentiate term by term." }], tips: ["Bring the exponent down, then reduce exponent by 1 (power rule).", "At stationary points, f'(x) = 0.", "For maximum: f''(x) < 0; for minimum: f''(x) > 0.", "Units of the derivative: units of y per unit of x (rate of change)."], workedExamples: [{ id: "we-m12t2-3", problem: "Find f'(x) if f(x) = 3x⁴ - 2x² + 7", steps: [{ stepNumber: 1, description: "Differentiate each term", expression: "f'(x) = 3(4x³) - 2(2x) + 0", explanation: "Apply power rule to each term. Derivative of constant = 0." }, { stepNumber: 2, description: "Simplify", expression: "f'(x) = 12x³ - 4x", explanation: "Multiply coefficients." }], finalAnswer: "f'(x) = 12x³ - 4x" }] },

    { id: "math12-t3-1", termId: "math12-t3", name: "Calculus: Applications", order: 1, summary: "We apply calculus to graph cubic functions, solve optimisation problems (minimum/maximum), and calculate rates of change. These skills are essential in physics, economics, and engineering.", keyFormulas: [{ name: "Turning Points", expression: "Set f'(x) = 0 and solve", description: "Find x-values where gradient is zero." }, { name: "Point of Inflection", expression: "Set f''(x) = 0 and solve", description: "Where the concavity changes." }, { name: "Optimisation", expression: "Find f'(x)=0, test with f''(x)", description: "Find where the function reaches a maximum or minimum." }], tips: ["Second derivative test: f''(x)<0 at turning point → maximum; f''(x)>0 → minimum.", "For optimisation: identify the function to maximise/minimise and the constraint.", "A cubic has at most 2 turning points and 1 point of inflection."], workedExamples: [{ id: "we-m12t3-1", problem: "Find the x-values of stationary points of f(x) = x³ - 3x", steps: [{ stepNumber: 1, description: "Differentiate", expression: "f'(x) = 3x² - 3", explanation: "Apply power rule to each term." }, { stepNumber: 2, description: "Set f'(x) = 0", expression: "3x² - 3 = 0 → x² = 1 → x = ±1", explanation: "Stationary points where f'(x)=0." }], finalAnswer: "Stationary points at x = -1 and x = 1" }] },
    { id: "math12-t3-2", termId: "math12-t3", name: "Probability (Grade 12)", order: 2, summary: "We study conditional probability, tree diagrams, Venn diagrams for complex events, and the multiplication rule for dependent and independent events.", keyFormulas: [{ name: "Conditional Probability", expression: "P(A|B) = P(A and B)/P(B)", description: "Probability of A given that B has occurred." }, { name: "Independence", expression: "P(A and B) = P(A)×P(B)", description: "If A and B are independent events." }, { name: "Dependent Events", expression: "P(A and B) = P(A)×P(B|A)", description: "Multiplication rule for dependent events." }], tips: ["If P(A|B) = P(A), the events are independent.", "Use tree diagrams to systematically list all outcomes.", "The probability of all outcomes in a sample space must sum to 1."], workedExamples: [{ id: "we-m12t3-2", problem: "P(A)=0.4, P(B)=0.3, P(A and B)=0.12. Are A and B independent?", steps: [{ stepNumber: 1, description: "Test independence", expression: "P(A)×P(B) = 0.4×0.3 = 0.12", explanation: "For independent events: P(A and B) should equal P(A)×P(B)." }, { stepNumber: 2, description: "Compare", expression: "0.12 = 0.12 ✓ → Independent", explanation: "Since P(A and B) = P(A)×P(B), events A and B are independent." }], finalAnswer: "A and B are independent events." }] },
    { id: "math12-t3-3", termId: "math12-t3", name: "Statistics (Grade 12 — Regression)", order: 3, summary: "We analyse bivariate data using scatter plots, the regression line (least squares), and the correlation coefficient. We interpret and make predictions using the regression model.", keyFormulas: [{ name: "Regression Line", expression: "ŷ = a + bx", description: "Predicted y = y-intercept + slope × x." }, { name: "Correlation Coefficient", expression: "r = Σ[(xᵢ-x̄)(yᵢ-ȳ)] / √[Σ(xᵢ-x̄)² × Σ(yᵢ-ȳ)²]", description: "Measures strength and direction of linear relationship (-1 to 1)." }], tips: ["r close to 1: strong positive; r close to -1: strong negative; r near 0: weak/no linear.", "Use the regression equation to predict y-values for given x-values (interpolation is safer than extrapolation).", "Correlation does not imply causation."], workedExamples: [{ id: "we-m12t3-3", problem: "The regression equation is ŷ = 2.5x + 10. Predict y when x=6.", steps: [{ stepNumber: 1, description: "Substitute x=6", expression: "ŷ = 2.5(6) + 10 = 15 + 10 = 25", explanation: "Replace x with 6 in the regression equation." }], finalAnswer: "Predicted y = 25" }] },

    { id: "math12-t4-1", termId: "math12-t4", name: "Euclidean Geometry (Grade 12)", order: 1, summary: "We study similarity and proportionality theorems for triangles and polygons. The Midpoint Theorem, Proportionality Theorem, and properties of similar triangles are the focus.", keyFormulas: [{ name: "Midpoint Theorem", expression: "Midpoint theorem: line joining midpoints of two sides ∥ third side and = ½ third side", description: "A line segment joining midpoints of two sides of a triangle." }, { name: "Similar Triangles", expression: "If AA or SSS or SAS, triangles are similar", description: "Similar triangles have equal angles and proportional sides." }, { name: "Proportional Intercepts", expression: "DE ∥ BC → AD/DB = AE/EC", description: "Line parallel to base divides the other two sides proportionally." }], tips: ["To prove similarity, show two pairs of equal angles (AA is sufficient).", "In similar triangles, corresponding sides are in the same ratio.", "State every reason explicitly in a geometric proof."], workedExamples: [{ id: "we-m12t4-1", problem: "In △ABC, D and E are midpoints of AB and AC. DE=5cm. Find BC.", steps: [{ stepNumber: 1, description: "Apply midpoint theorem", expression: "BC = 2×DE = 2×5 = 10 cm", explanation: "By the midpoint theorem, BC = 2×DE." }], finalAnswer: "BC = 10 cm" }] },
    { id: "math12-t4-2", termId: "math12-t4", name: "Counting and Probability (Grade 12)", order: 2, summary: "We revise and extend combinations, permutations with restrictions, and apply these to probability problems. Arrangements with repeated elements are also covered.", keyFormulas: [{ name: "Arrangements with repeats", expression: "n! / (p! × q! × ...)", description: "Where p, q are counts of repeated elements." }, { name: "Permutations with restrictions", expression: "Fix restricted elements, then arrange the rest", description: "Handle restrictions by treating constrained items first." }], tips: ["For 'identical elements' problems, divide by the factorial of each group of identical items.", "For restrictions: count unrestricted arrangements minus restricted ones, OR treat restricted items first.", "Always verify your answer makes sense by checking edge cases."], workedExamples: [{ id: "we-m12t4-2", problem: "How many ways can the letters of MISSISSIPPI be arranged?", steps: [{ stepNumber: 1, description: "Count letters", expression: "M=1, I=4, S=4, P=2 → Total=11 letters", explanation: "Identify each letter and how many times it repeats." }, { stepNumber: 2, description: "Apply formula", expression: "11!/(1!×4!×4!×2!) = 39916800/1152 = 34650", explanation: "Divide total arrangements by factorials of repeated letters." }], finalAnswer: "34 650 arrangements" }] },
    { id: "math12-t4-3", termId: "math12-t4", name: "Integration (Introduction)", order: 3, summary: "Integration is the reverse of differentiation. We study indefinite integrals, definite integrals, and the area under a curve. The Fundamental Theorem of Calculus connects integration and differentiation.", keyFormulas: [{ name: "Power Rule for Integration", expression: "∫xⁿ dx = xⁿ⁺¹/(n+1) + C, n≠-1", description: "Increase power by 1, divide by new power, add constant C." }, { name: "Definite Integral", expression: "∫[a to b] f(x) dx = F(b) - F(a)", description: "Area under the curve from a to b." }, { name: "Integral of constant", expression: "∫k dx = kx + C", description: "Integral of a constant k." }], tips: ["Always add the constant of integration C to indefinite integrals.", "The definite integral gives the NET area (below x-axis is negative).", "To find total area when graph crosses x-axis, split at roots and take |absolute values|."], workedExamples: [{ id: "we-m12t4-3", problem: "Find ∫(3x² + 2x - 1)dx", steps: [{ stepNumber: 1, description: "Integrate each term", expression: "∫3x² dx + ∫2x dx + ∫-1 dx = 3(x³/3) + 2(x²/2) - x + C", explanation: "Apply power rule to each term: bring power up by 1, divide by new power." }, { stepNumber: 2, description: "Simplify", expression: "x³ + x² - x + C", explanation: "Simplify each term." }], finalAnswer: "x³ + x² - x + C" }] },

    // ===== GRADE 11 PHYSICAL SCIENCES =====
    { id: "sci11-t1-1", termId: "sci11-t1", name: "Vectors in 2D", order: 1, summary: "Vectors have both magnitude and direction. We resolve vectors into components and find resultant vectors using the component method and the triangle/parallelogram law.", keyFormulas: [{ name: "Vector Components", expression: "Fₓ = F·cosθ, Fᵧ = F·sinθ", description: "Resolve a vector into horizontal and vertical components." }, { name: "Resultant Magnitude", expression: "R = √(Rₓ² + Rᵧ²)", description: "Find magnitude of resultant from components." }, { name: "Resultant Direction", expression: "tanθ = Rᵧ/Rₓ", description: "Find direction of resultant." }], tips: ["Always choose a consistent x-y axis before resolving vectors.", "Add all x-components to get Rₓ; add all y-components to get Rᵧ.", "The direction is measured from the positive x-axis (East) by convention."], workedExamples: [{ id: "we-s11t1-1", problem: "A 10N force acts at 30° above the horizontal. Find its x and y components.", steps: [{ stepNumber: 1, description: "x-component", expression: "Fₓ = 10cos30° = 10×0.866 = 8.66 N", explanation: "Horizontal component = F cosθ." }, { stepNumber: 2, description: "y-component", expression: "Fᵧ = 10sin30° = 10×0.5 = 5 N", explanation: "Vertical component = F sinθ." }], finalAnswer: "Fₓ = 8.66 N, Fᵧ = 5 N" }] },
    { id: "sci11-t1-2", termId: "sci11-t1", name: "Newton's Laws (Grade 11)", order: 2, summary: "Newton's three laws of motion describe the relationship between forces and motion. We apply them to various scenarios including friction, inclined planes, and connected objects.", keyFormulas: [{ name: "Newton's 2nd Law", expression: "F_net = ma", description: "Net force = mass × acceleration." }, { name: "Weight", expression: "W = mg", description: "Weight is the gravitational force on an object." }, { name: "Friction", expression: "f = μN", description: "Friction force = coefficient of friction × normal force." }], tips: ["Always draw a free-body diagram before applying Newton's laws.", "Normal force is perpendicular to the surface — not always equal to weight.", "On an inclined plane: weight component along slope = mg sinθ; normal = mg cosθ.", "Static friction ≤ μₛN; kinetic friction = μₖN."], workedExamples: [{ id: "we-s11t1-2", problem: "A 5 kg block is pulled with 30N on a surface with μ=0.2. Find acceleration.", steps: [{ stepNumber: 1, description: "Find normal force", expression: "N = mg = 5×9.8 = 49 N", explanation: "On flat surface, N = weight." }, { stepNumber: 2, description: "Find friction", expression: "f = μN = 0.2×49 = 9.8 N", explanation: "Kinetic friction opposes motion." }, { stepNumber: 3, description: "Apply Newton's 2nd Law", expression: "F_net = 30 - 9.8 = 20.2 N; a = F_net/m = 20.2/5 = 4.04 m/s²", explanation: "Net force = applied force minus friction. a = F_net/m." }], finalAnswer: "a = 4.04 m/s²" }] },
    { id: "sci11-t1-3", termId: "sci11-t1", name: "Momentum and Impulse", order: 3, summary: "Momentum is the product of mass and velocity. The law of conservation of momentum states that total momentum is conserved in a closed system. Impulse is the change in momentum caused by a force.", keyFormulas: [{ name: "Momentum", expression: "p = mv", description: "Momentum = mass × velocity (vector)." }, { name: "Law of Conservation", expression: "p_total initial = p_total final", description: "Total momentum conserved if no net external force." }, { name: "Impulse", expression: "J = FΔt = Δp", description: "Impulse = force × time = change in momentum." }], tips: ["Momentum is a vector — direction matters. Choose positive direction carefully.", "For collisions: use conservation of momentum. Check if elastic (KE conserved too).", "Elastic collision: both momentum and kinetic energy are conserved.", "Inelastic collision: only momentum conserved; objects may stick together."], workedExamples: [{ id: "we-s11t1-3", problem: "2 kg ball at 5 m/s collides with stationary 3 kg ball. They stick together. Find v_final.", steps: [{ stepNumber: 1, description: "Apply conservation of momentum", expression: "m₁v₁ + m₂v₂ = (m₁+m₂)v_f", explanation: "Total initial momentum = total final momentum." }, { stepNumber: 2, description: "Substitute", expression: "(2)(5) + (3)(0) = (2+3)v_f → 10 = 5v_f", explanation: "m₁=2, v₁=5, m₂=3, v₂=0 (stationary)." }, { stepNumber: 3, description: "Solve", expression: "v_f = 10/5 = 2 m/s", explanation: "Divide both sides by 5." }], finalAnswer: "v_f = 2 m/s" }] },

    { id: "sci11-t2-1", termId: "sci11-t2", name: "Longitudinal Waves", order: 1, summary: "Sound is a longitudinal wave. We study compression and rarefaction, the Doppler effect, and ultrasound. Calculations involve wave speed, frequency, and wavelength in different media.", keyFormulas: [{ name: "Wave Equation", expression: "v = fλ", description: "Wave speed = frequency × wavelength." }, { name: "Doppler Effect", expression: "f_L = f_S[(v±v_L)/(v∓v_S)]", description: "Observed frequency when source and listener are in relative motion." }], tips: ["Sound travels faster in solids than in liquids, and faster in liquids than gases.", "Moving towards each other: frequencies add (higher pitch).", "Moving away: frequencies subtract (lower pitch).", "The Doppler effect is used in radar, sonar, and medical ultrasound."], workedExamples: [{ id: "we-s11t2-1", problem: "A siren emits 500 Hz. The ambulance moves at 20 m/s towards a stationary observer. v_sound = 340 m/s. Find observed frequency.", steps: [{ stepNumber: 1, description: "Apply Doppler formula", expression: "f_L = 500[(340+0)/(340-20)] = 500[340/320]", explanation: "Source moves towards observer: use f_L = f_S[v/(v-v_S)]. Listener is stationary (v_L=0)." }, { stepNumber: 2, description: "Calculate", expression: "f_L = 500×1.0625 = 531.25 Hz", explanation: "340/320 = 1.0625." }], finalAnswer: "f_L ≈ 531 Hz" }] },
    { id: "sci11-t2-2", termId: "sci11-t2", name: "Electromagnetic Radiation", order: 2, summary: "Electromagnetic (EM) radiation is a family of transverse waves that travel at the speed of light. We study the EM spectrum and the wave and particle models of light.", keyFormulas: [{ name: "Speed of Light", expression: "c = 3×10⁸ m/s", description: "All EM waves travel at this speed in a vacuum." }, { name: "Photon Energy", expression: "E = hf = hc/λ", description: "Energy of a photon (particle of light)." }], tips: ["Order of EM spectrum (high to low frequency): γ rays, X-rays, UV, visible, IR, microwaves, radio.", "All EM waves travel at the same speed in a vacuum (c = 3×10⁸ m/s).", "Higher frequency = higher energy = shorter wavelength.", "Visible light is only a tiny part of the EM spectrum."], workedExamples: [{ id: "we-s11t2-2", problem: "Calculate the frequency of red light with wavelength 700 nm.", steps: [{ stepNumber: 1, description: "Convert nm to m", expression: "λ = 700 nm = 700×10⁻⁹ m = 7×10⁻⁷ m", explanation: "1 nm = 10⁻⁹ m." }, { stepNumber: 2, description: "Use v = fλ", expression: "f = c/λ = (3×10⁸)/(7×10⁻⁷) = 4.3×10¹⁴ Hz", explanation: "Rearrange v=fλ to f=v/λ, substitute c=3×10⁸ m/s." }], finalAnswer: "f ≈ 4.3×10¹⁴ Hz" }] },
    { id: "sci11-t2-3", termId: "sci11-t2", name: "Electrochemistry: Oxidation and Reduction", order: 3, summary: "Redox reactions involve the transfer of electrons. We identify oxidation (electron loss) and reduction (electron gain) and use oxidation numbers to balance redox equations.", keyFormulas: [{ name: "Oxidation Number Rules", expression: "Pure element: 0; Monatomic ion: charge; O: usually -2; H: usually +1", description: "Rules to assign oxidation numbers." }, { name: "Redox", expression: "OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons)", description: "Mnemonic for redox reactions." }], tips: ["The reducing agent is oxidised (loses electrons); the oxidising agent is reduced.", "Total change in oxidation number for species being oxidised = total change for species being reduced.", "Check: oxidation numbers must be consistent with ionic charges in the compound."], workedExamples: [{ id: "we-s11t2-3", problem: "In the reaction Zn + CuSO₄ → ZnSO₄ + Cu, identify what is oxidised and what is reduced.", steps: [{ stepNumber: 1, description: "Assign oxidation numbers", expression: "Zn: 0 → +2 (oxidised); Cu: +2 → 0 (reduced)", explanation: "Zn goes from 0 to +2 (loses electrons); Cu goes from +2 to 0 (gains electrons)." }, { stepNumber: 2, description: "Identify agents", expression: "Zn = reducing agent; CuSO₄ = oxidising agent", explanation: "The species that gets oxidised is the reducing agent; the one that gets reduced is the oxidising agent." }], finalAnswer: "Zn is oxidised; Cu²⁺ is reduced" }] },

    { id: "sci11-t3-1", termId: "sci11-t3", name: "Electrostatics", order: 1, summary: "Electrostatics studies electric charges at rest. We investigate Coulomb's Law, electric fields, and electric potential (voltage). These concepts underpin all of electricity.", keyFormulas: [{ name: "Coulomb's Law", expression: "F = kq₁q₂/r²", description: "k = 9×10⁹ N·m²/C², q in coulombs, r in metres." }, { name: "Electric Field", expression: "E = F/q = kQ/r²", description: "Electric field strength at a distance r from charge Q." }], tips: ["Like charges repel; unlike charges attract.", "Electric field lines point away from positive charges and towards negative charges.", "Coulomb's Law is an inverse square law — double the distance, quarter the force.", "Electric field is a vector — has direction (away from + charge, towards - charge)."], workedExamples: [{ id: "we-s11t3-1", problem: "Find the force between charges q₁=2×10⁻⁶C and q₂=3×10⁻⁶C separated by 0.1m.", steps: [{ stepNumber: 1, description: "Apply Coulomb's Law", expression: "F = kq₁q₂/r² = (9×10⁹)(2×10⁻⁶)(3×10⁻⁶)/(0.1)²", explanation: "Substitute values into F=kq₁q₂/r²." }, { stepNumber: 2, description: "Calculate", expression: "F = (9×10⁹)(6×10⁻¹²)/0.01 = 54×10⁻³/0.01 = 5.4 N", explanation: "Multiply numerator: 9e9 × 6e-12 = 54e-3; divide by r²=0.01." }], finalAnswer: "F = 5.4 N (repulsive)" }] },
    { id: "sci11-t3-2", termId: "sci11-t3", name: "Electric Circuits (Grade 11)", order: 2, summary: "We advance from Grade 10 circuits to include EMF, internal resistance, power, and energy calculations. We solve complex series-parallel networks.", keyFormulas: [{ name: "EMF and Terminal Voltage", expression: "V_terminal = EMF - Ir", description: "Terminal voltage of battery = EMF minus voltage drop across internal resistance." }, { name: "Power", expression: "P = VI = I²R = V²/R", description: "Electrical power." }, { name: "Energy", expression: "E = Pt = VIt", description: "Electrical energy consumed." }], tips: ["Internal resistance causes the terminal voltage to be less than the EMF.", "Kilowatt-hour (kWh) is the unit of electrical energy on your electricity bill.", "Short circuit: very low resistance path → very high current and voltage drop.", "All circuits: energy supplied by battery = energy dissipated in resistors."], workedExamples: [{ id: "we-s11t3-2", problem: "Battery has EMF=12V, internal resistance=0.5Ω, external resistance=5.5Ω. Find current and terminal voltage.", steps: [{ stepNumber: 1, description: "Find total resistance", expression: "R_total = r + R_ext = 0.5 + 5.5 = 6 Ω", explanation: "Total circuit resistance includes internal resistance." }, { stepNumber: 2, description: "Find current", expression: "I = EMF/R_total = 12/6 = 2 A", explanation: "Ohm's law applied to full circuit: I = EMF/R_total." }, { stepNumber: 3, description: "Find terminal voltage", expression: "V = EMF - Ir = 12 - 2(0.5) = 12 - 1 = 11 V", explanation: "Voltage drop across internal resistance = Ir = 2×0.5=1V." }], finalAnswer: "I = 2 A, V_terminal = 11 V" }] },
    { id: "sci11-t3-3", termId: "sci11-t3", name: "Chemical Equilibrium", order: 3, summary: "Many reactions are reversible and reach a state of dynamic equilibrium where the rate of forward reaction equals the reverse reaction. We use Le Chatelier's Principle and the equilibrium constant to analyse these systems.", keyFormulas: [{ name: "Equilibrium Constant Kc", expression: "Kc = [products]^coeff / [reactants]^coeff", description: "Ratio of product to reactant concentrations at equilibrium (raised to power of coefficients)." }, { name: "Le Chatelier's Principle", expression: "System shifts to counteract any imposed change", description: "If conditions change, the equilibrium shifts to minimise the change." }], tips: ["Kc > 1: products favoured; Kc < 1: reactants favoured.", "Increasing concentration of reactant shifts equilibrium to the right.", "Increasing temperature shifts equilibrium in the endothermic direction.", "A catalyst increases rate of BOTH reactions equally — does not change equilibrium position."], workedExamples: [{ id: "we-s11t3-3", problem: "For A(g) + B(g) ⇌ 2C(g), if concentration of A is increased, which way does equilibrium shift?", steps: [{ stepNumber: 1, description: "Apply Le Chatelier's Principle", expression: "System shifts to reduce [A] → forward reaction favoured", explanation: "Increasing A concentration → system shifts right to consume the added A." }], finalAnswer: "Equilibrium shifts to the right (forward reaction)" }] },

    { id: "sci11-t4-1", termId: "sci11-t4", name: "Acids and Bases (Grade 11)", order: 1, summary: "We study the Arrhenius and Brønsted-Lowry definitions of acids and bases, pH calculations, neutralisation reactions, and acid-base titrations.", keyFormulas: [{ name: "pH Formula", expression: "pH = -log[H₃O⁺]", description: "pH is the negative log of the hydronium ion concentration." }, { name: "pOH", expression: "pOH = -log[OH⁻]", description: "pOH is the negative log of hydroxide concentration." }, { name: "pH + pOH = 14", expression: "pH + pOH = 14 (at 25°C)", description: "The relationship between pH and pOH." }, { name: "Neutralisation", expression: "Acid + Base → Salt + Water", description: "Neutralisation reaction." }], tips: ["pH < 7: acidic; pH = 7: neutral; pH > 7: basic.", "Strong acids fully ionise; weak acids partially ionise.", "At equivalence point in titration: moles acid = moles base (adjusted for stoichiometry).", "n(acid)×c_a×V_a = n(base)×c_b×V_b for 1:1 acid-base reaction."], workedExamples: [{ id: "we-s11t4-1", problem: "What is the pH of 0.01 mol/L HCl (strong acid)?", steps: [{ stepNumber: 1, description: "Strong acid fully ionises", expression: "[H₃O⁺] = 0.01 mol/L = 1×10⁻² mol/L", explanation: "HCl is strong and fully dissociates: [H₃O⁺] = [HCl] = 0.01 mol/L." }, { stepNumber: 2, description: "Apply pH formula", expression: "pH = -log(10⁻²) = 2", explanation: "pH = -log[H₃O⁺] = -log(0.01) = -(-2) = 2." }], finalAnswer: "pH = 2" }] },
    { id: "sci11-t4-2", termId: "sci11-t4", name: "Organic Chemistry (Grade 11)", order: 2, summary: "We extend organic chemistry to include functional groups, reactions of organic compounds (addition, substitution, elimination, condensation/esterification), and physical properties of organic molecules.", keyFormulas: [{ name: "Esterification", expression: "Alcohol + Carboxylic Acid ⇌ Ester + Water", description: "Condensation reaction to form esters." }, { name: "Halogenation of Alkene", expression: "Alkene + X₂ → Dihalide", description: "Addition reaction across C=C double bond." }], tips: ["Boiling point increases with chain length, branching lowers boiling point.", "Alcohols have higher boiling points than alkanes of similar mass due to H-bonding.", "Substitution in alkanes; addition to alkenes.", "Esters have fruity smells and are used in perfumes and flavours."], workedExamples: [{ id: "we-s11t4-2", problem: "Ethanol + ethanoic acid. Name the ester formed.", steps: [{ stepNumber: 1, description: "Write reactants", expression: "CH₃CH₂OH + CH₃COOH → CH₃COOCH₂CH₃ + H₂O", explanation: "Alcohol + carboxylic acid → ester + water." }, { stepNumber: 2, description: "Name the ester", expression: "ethyl ethanoate", explanation: "Named from the alcohol (ethyl) and the acid (ethanoate)." }], finalAnswer: "Ethyl ethanoate (with H₂O as byproduct)" }] },
    { id: "sci11-t4-3", termId: "sci11-t4", name: "Fertilisers (Nitrogen Chemistry)", order: 3, summary: "The Haber process synthesises ammonia; the Ostwald process makes nitric acid. These are used to produce fertilisers. We study the industrial applications of chemical equilibrium and acid-base chemistry.", keyFormulas: [{ name: "Haber Process", expression: "N₂ + 3H₂ ⇌ 2NH₃ (ΔH = -92 kJ)", description: "Synthesis of ammonia (exothermic, reversible)." }, { name: "Ostwald Process", expression: "4NH₃ + 5O₂ → 4NO + 6H₂O (first step)", description: "Catalytic oxidation of ammonia." }], tips: ["The Haber process uses: high pressure (200 atm), moderate temperature (450°C), and iron catalyst.", "High pressure favours side with fewer moles of gas (product side).", "Moderate temperature is a compromise: higher T speeds up reaction but reduces yield.", "NPK fertilisers provide Nitrogen (N), Phosphorus (P), and Potassium (K) for plants."], workedExamples: [{ id: "we-s11t4-3", problem: "In the Haber process, what happens to the yield of NH₃ if temperature is increased?", steps: [{ stepNumber: 1, description: "Determine reaction type", expression: "N₂+3H₂⇌2NH₃ is exothermic (ΔH<0)", explanation: "The reaction is exothermic (releases heat)." }, { stepNumber: 2, description: "Apply Le Chatelier's Principle", expression: "Increasing T → shifts equilibrium LEFT → less NH₃ produced", explanation: "Increasing temperature favours the endothermic direction (reverse), so equilibrium shifts left." }], finalAnswer: "Yield of NH₃ decreases when temperature is increased." }] },

    // ===== GRADE 12 PHYSICAL SCIENCES =====
    { id: "sci12-t1-1", termId: "sci12-t1", name: "Momentum and Impulse (Grade 12)", order: 1, summary: "We extend momentum to include elastic and perfectly inelastic collisions in detail, and apply Newton's laws to collision analysis. Momentum-time graphs and force-time graphs are also studied.", keyFormulas: [{ name: "Conservation of Momentum", expression: "Σp_before = Σp_after", description: "Total momentum is conserved in isolated system." }, { name: "Elastic Collision", expression: "KE_before = KE_after AND p_before = p_after", description: "Both kinetic energy and momentum are conserved." }, { name: "Impulse-Momentum", expression: "FΔt = Δp = mv_f - mv_i", description: "The impulse equals the change in momentum." }], tips: ["Elastic: billiard balls. Inelastic: cars that crumple. Perfectly inelastic: objects that stick.", "Always define the positive direction before starting momentum calculations.", "Check your answer: total momentum before = total momentum after."], workedExamples: [{ id: "we-s12t1-1", problem: "3 kg object moving at 4 m/s hits stationary 1 kg object elastically. Find both velocities after.", steps: [{ stepNumber: 1, description: "Set up equations", expression: "p: 3(4) = 3v₁ + 1v₂ → 12 = 3v₁+v₂; KE: ½(3)(4²) = ½(3)v₁² + ½(1)v₂²", explanation: "Use both conservation of momentum and conservation of kinetic energy for elastic collision." }, { stepNumber: 2, description: "Solve simultaneous equations", expression: "v₁ = 2 m/s, v₂ = 6 m/s", explanation: "Solving the system: use v₂ = v₁ + 4 from elastic relation and substitute." }], finalAnswer: "v₁ = 2 m/s, v₂ = 6 m/s" }] },
    { id: "sci12-t1-2", termId: "sci12-t1", name: "Vertical Projectile Motion", order: 2, summary: "Projectile motion is motion under gravity. We study objects launched vertically (up or down) and analyse their motion using kinematic equations and motion graphs.", keyFormulas: [{ name: "Free fall equations", expression: "v=u+at; Δy=ut+½at²; v²=u²+2aΔy", description: "Kinematic equations with a=g=9.8 m/s² downward." }, { name: "Maximum height", expression: "At max height, v=0", description: "Velocity is zero at the peak of upward motion." }], tips: ["Take upward as positive: g = -9.8 m/s² (or -10 m/s² for approximation).", "At maximum height, velocity = 0 (momentarily at rest).", "Time up = time down for symmetric launches from same height.", "On a velocity-time graph: straight line with slope = g."], workedExamples: [{ id: "we-s12t1-2", problem: "Ball thrown upward at 15 m/s. Find max height. (g=10 m/s²)", steps: [{ stepNumber: 1, description: "At max height, v=0", expression: "v²=u²+2aΔy → 0=(15)²+2(-10)Δy", explanation: "At maximum height, final velocity v=0. Take up as positive, a=-10." }, { stepNumber: 2, description: "Solve for Δy", expression: "-20Δy = -225 → Δy = 11.25 m", explanation: "Rearrange to find Δy." }], finalAnswer: "Max height = 11.25 m" }] },
    { id: "sci12-t1-3", termId: "sci12-t1", name: "Organic Chemistry (Grade 12)", order: 3, summary: "We complete the study of organic chemistry with an in-depth look at reaction mechanisms, polymers (addition and condensation), and the chemistry of drugs and medicines.", keyFormulas: [{ name: "Addition Polymerisation", expression: "n(CH₂=CH₂) → (-CH₂-CH₂-)ₙ", description: "Monomers with double bonds link up to form a polymer chain." }, { name: "Condensation Polymerisation", expression: "Monomer A + Monomer B → Polymer + small molecule (H₂O, HCl)", description: "Two functional groups react, releasing a small molecule each step." }], tips: ["Addition polymers from alkene monomers (double bond opens up).", "Condensation polymers lose small molecules at each join.", "Plastics: polyethylene, PVC, polystyrene (addition); nylon, polyester (condensation).", "Degree of unsaturation indicates double bonds / rings in a molecule."], workedExamples: [{ id: "we-s12t1-3", problem: "Draw the repeat unit of polyethylene from ethylene monomers.", steps: [{ stepNumber: 1, description: "Start with monomer", expression: "CH₂=CH₂ (ethylene)", explanation: "The monomer of polyethylene is ethylene (ethene)." }, { stepNumber: 2, description: "Open double bond and link", expression: "(-CH₂-CH₂-)ₙ", explanation: "The double bond breaks and the monomers chain together." }], finalAnswer: "Repeat unit: -CH₂-CH₂- (subscript n)" }] },

    { id: "sci12-t2-1", termId: "sci12-t2", name: "Work, Energy and Power (Grade 12)", order: 1, summary: "We analyse work done by variable forces, power in machines, and apply the work-energy theorem to solve complex problems involving friction and inclined planes.", keyFormulas: [{ name: "Work-Energy Theorem", expression: "W_net = ΔKE = KE_final - KE_initial", description: "The net work done equals the change in kinetic energy." }, { name: "Power", expression: "P = W/t = Fv", description: "Power = work done per unit time = force × velocity." }, { name: "Efficiency", expression: "η = (useful energy out / total energy in) × 100%", description: "Efficiency as a percentage." }], tips: ["Work is only done when there is displacement in the direction of force.", "Friction always does NEGATIVE work on moving objects.", "At constant velocity, net work = 0 (kinetic energy unchanged).", "Power is measured in watts (W) = J/s."], workedExamples: [{ id: "we-s12t2-1", problem: "A 1200W motor lifts a 60kg load at constant speed. Find the velocity.", steps: [{ stepNumber: 1, description: "At constant speed, F=W=mg", expression: "F = mg = 60×9.8 = 588 N", explanation: "At constant velocity, net force = 0, so applied force = weight." }, { stepNumber: 2, description: "Use P = Fv", expression: "v = P/F = 1200/588 ≈ 2.04 m/s", explanation: "Rearrange P=Fv to v=P/F." }], finalAnswer: "v ≈ 2.04 m/s" }] },
    { id: "sci12-t2-2", termId: "sci12-t2", name: "Doppler Effect and Applications", order: 2, summary: "We apply the Doppler effect to sound and light (red and blue shift). Real-world applications include speed cameras, medical ultrasound, and cosmology (redshift of galaxies).", keyFormulas: [{ name: "Doppler (sound)", expression: "f_L = f_S[(v±v_L)/(v∓v_S)]", description: "Observed frequency for moving source and/or listener." }, { name: "Red/Blue Shift", expression: "z = Δλ/λ₀ ≈ v/c", description: "Redshift (z): wavelength increases when source moves away; blueshift when approaching." }], tips: ["Moving towards: observed frequency HIGHER than emitted (blueshift for light).", "Moving away: observed frequency LOWER than emitted (redshift for light).", "Hubble's Law: galaxies are moving away — universe is expanding.", "Medical ultrasound uses Doppler to measure blood flow velocity."], workedExamples: [{ id: "we-s12t2-2", problem: "A train horn at 800 Hz approaches at 30 m/s. v_sound=340 m/s. Observed frequency?", steps: [{ stepNumber: 1, description: "Identify", expression: "f_S=800 Hz, v_S=30 m/s (towards), v_L=0, v=340 m/s", explanation: "Source moves towards stationary listener." }, { stepNumber: 2, description: "Apply formula", expression: "f_L = 800[340/(340-30)] = 800[340/310] = 800×1.0968 ≈ 877 Hz", explanation: "Source moving towards listener: denominator = v - v_S." }], finalAnswer: "f_L ≈ 877 Hz" }] },
    { id: "sci12-t2-3", termId: "sci12-t2", name: "Electrochemistry: Galvanic and Electrolytic Cells", order: 3, summary: "We study galvanic cells (spontaneous redox → electricity) and electrolytic cells (electricity → non-spontaneous redox). Applications include batteries, electroplating, and the chlor-alkali process.", keyFormulas: [{ name: "Standard EMF", expression: "E°_cell = E°_cathode - E°_anode", description: "Cell potential from standard reduction potentials." }, { name: "Spontaneous Reaction", expression: "If E°_cell > 0, reaction is spontaneous", description: "Positive cell potential → galvanic cell." }], tips: ["Galvanic cell: oxidation at anode (negative), reduction at cathode (positive).", "Electrolytic cell: anode is positive (external power supply), cathode is negative.", "OILRIG: Oxidation Is Loss, Reduction Is Gain of electrons.", "Electroplating: the metal being plated is the cathode; the source metal is the anode."], workedExamples: [{ id: "we-s12t2-3", problem: "Zn|Zn²⁺ || Cu²⁺|Cu cell. E°(Zn²⁺/Zn)=-0.76V, E°(Cu²⁺/Cu)=+0.34V. Find E°_cell.", steps: [{ stepNumber: 1, description: "Identify cathode and anode", expression: "Zn is oxidised (anode), Cu is reduced (cathode)", explanation: "More negative reduction potential = anode." }, { stepNumber: 2, description: "Apply formula", expression: "E°_cell = E°_cathode - E°_anode = 0.34 - (-0.76) = 0.34 + 0.76 = 1.10 V", explanation: "Subtract standard reduction potential of anode from cathode." }], finalAnswer: "E°_cell = 1.10 V" }] },

    { id: "sci12-t3-1", termId: "sci12-t3", name: "Electric and Magnetic Fields (Grade 12)", order: 1, summary: "We revisit and deepen understanding of electric fields, magnetic fields, and electromagnetic induction. Faraday's and Lenz's laws, AC vs DC, and transformers are key topics.", keyFormulas: [{ name: "Faraday's Law", expression: "EMF = -N(ΔΦ/Δt)", description: "Induced EMF proportional to rate of change of magnetic flux." }, { name: "Transformer", expression: "V_p/V_s = N_p/N_s", description: "Ratio of primary to secondary voltage equals ratio of turns." }, { name: "Transformer Power", expression: "V_pI_p = V_sI_s (100% efficient)", description: "Power in = power out for ideal transformer." }], tips: ["Step-up transformer: more turns on secondary → higher voltage.", "Step-down transformer: fewer turns on secondary → lower voltage.", "AC is used for power transmission; transformers only work with AC.", "Lenz's law: induced current creates a magnetic field opposing the change."], workedExamples: [{ id: "we-s12t3-1", problem: "Transformer: N_p=200, N_s=50, V_p=240V. Find V_s.", steps: [{ stepNumber: 1, description: "Apply transformer ratio", expression: "V_s/V_p = N_s/N_p → V_s = V_p×(N_s/N_p) = 240×(50/200) = 60 V", explanation: "Rearrange the transformer ratio formula to find V_s." }], finalAnswer: "V_s = 60 V" }] },
    { id: "sci12-t3-2", termId: "sci12-t3", name: "Optical Phenomena (Grade 12)", order: 2, summary: "We study the photoelectric effect in depth, the dual nature of light and matter (wave-particle duality), and emission/absorption spectra of atoms.", keyFormulas: [{ name: "Photoelectric Effect", expression: "KE_max = hf - W₀", description: "KE of ejected electron = photon energy minus work function." }, { name: "Work Function", expression: "W₀ = hf₀", description: "Minimum energy to eject an electron (threshold frequency f₀)." }, { name: "de Broglie Wavelength", expression: "λ = h/mv", description: "Wavelength associated with a moving particle (wave-particle duality)." }], tips: ["Increasing intensity: more photons → more electrons ejected (not faster).", "Increasing frequency: more energetic photons → electrons with higher KE.", "Each metal has a different work function (different threshold frequency).", "Emission spectra: bright lines on dark background; absorption: dark lines on bright background."], workedExamples: [{ id: "we-s12t3-2", problem: "Light of frequency 7×10¹⁴ Hz hits metal with work function 3×10⁻¹⁹ J. Find KE_max.", steps: [{ stepNumber: 1, description: "Find photon energy", expression: "E = hf = 6.63×10⁻³⁴ × 7×10¹⁴ = 4.64×10⁻¹⁹ J", explanation: "E = hf where h = Planck's constant." }, { stepNumber: 2, description: "Apply photoelectric equation", expression: "KE_max = E - W₀ = 4.64×10⁻¹⁹ - 3×10⁻¹⁹ = 1.64×10⁻¹⁹ J", explanation: "KE_max = photon energy minus work function." }], finalAnswer: "KE_max = 1.64×10⁻¹⁹ J" }] },
    { id: "sci12-t3-3", termId: "sci12-t3", name: "Chemical Systems (Industrial Chemistry)", order: 3, summary: "We study important industrial chemical processes: Haber process (ammonia), Ostwald process (nitric acid), Contact process (sulfuric acid), and chlor-alkali process. Economic and environmental impacts are discussed.", keyFormulas: [{ name: "Haber Process", expression: "N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = -92 kJ", description: "Synthesis of ammonia." }, { name: "Contact Process", expression: "2SO₂ + O₂ ⇌ 2SO₃ (catalyst: V₂O₅)", description: "Key step in sulfuric acid manufacture." }], tips: ["All industrial processes are optimisations: maximum yield at minimum cost.", "Le Chatelier's Principle is central to understanding all industrial equilibria.", "High pressure favours the side with fewer moles of gas.", "Compromise conditions: temperature and pressure chosen for rate AND yield."], workedExamples: [{ id: "we-s12t3-3", problem: "In the Contact process 2SO₂ + O₂ ⇌ 2SO₃. Would increasing pressure increase the yield of SO₃?", steps: [{ stepNumber: 1, description: "Count gas moles", expression: "Left: 2+1=3 moles gas; Right: 2 moles gas", explanation: "Count the moles of gas on each side." }, { stepNumber: 2, description: "Apply Le Chatelier", expression: "Increasing pressure → shifts to side with fewer gas moles → RIGHT → more SO₃", explanation: "System responds to reduce pressure by shifting to side with fewer moles of gas." }], finalAnswer: "Yes, increasing pressure increases yield of SO₃." }] },

    { id: "sci12-t4-1", termId: "sci12-t4", name: "Wave Nature of Matter", order: 1, summary: "De Broglie proposed that matter has wave properties. We study electron diffraction as evidence, and the implications for atomic structure and quantum mechanics.", keyFormulas: [{ name: "de Broglie", expression: "λ = h/mv = h/p", description: "Wavelength of matter wave. h=6.63×10⁻³⁴ J·s, p=momentum." }], tips: ["Smaller particles (electrons) have longer de Broglie wavelengths — easier to observe.", "Wave-particle duality: particles can exhibit wave behaviour.", "Electron diffraction in crystalline materials confirms wave nature of electrons."], workedExamples: [{ id: "we-s12t4-1", problem: "Find the de Broglie wavelength of an electron (m=9.11×10⁻³¹kg) moving at 2×10⁶ m/s.", steps: [{ stepNumber: 1, description: "Apply de Broglie formula", expression: "λ = h/mv = (6.63×10⁻³⁴)/(9.11×10⁻³¹ × 2×10⁶)", explanation: "Substitute h, m, and v." }, { stepNumber: 2, description: "Calculate", expression: "λ = (6.63×10⁻³⁴)/(1.822×10⁻²⁴) ≈ 3.64×10⁻¹⁰ m", explanation: "Denominator: 9.11×10⁻³¹ × 2×10⁶ = 18.22×10⁻²⁵ = 1.822×10⁻²⁴." }], finalAnswer: "λ ≈ 3.64×10⁻¹⁰ m = 0.364 nm" }] },
    { id: "sci12-t4-2", termId: "sci12-t4", name: "Cosmology and Origin of the Universe", order: 2, summary: "We study current scientific understanding of the origin and evolution of the universe: the Big Bang theory, evidence (cosmic microwave background, redshift of galaxies), and the expanding universe.", keyFormulas: [{ name: "Hubble's Law", expression: "v = H₀d", description: "Recession velocity of a galaxy = Hubble constant × distance." }, { name: "Redshift", expression: "z = (λ_observed - λ_emitted)/λ_emitted", description: "Redshift parameter z for receding objects." }], tips: ["The Big Bang was not an explosion IN space — it was an expansion OF space itself.", "Cosmic Microwave Background (CMB) is leftover radiation from the Big Bang.", "Hubble's constant H₀ ≈ 70 km/s/Mpc.", "The universe is approximately 13.8 billion years old."], workedExamples: [{ id: "we-s12t4-2", problem: "A galaxy shows a redshift of z=0.05. Calculate its recession velocity.", steps: [{ stepNumber: 1, description: "Apply redshift to velocity", expression: "z ≈ v/c → v = z×c = 0.05 × 3×10⁸ = 1.5×10⁷ m/s", explanation: "For small z, z ≈ v/c gives the recession velocity." }], finalAnswer: "v = 1.5×10⁷ m/s = 15 000 km/s" }] },
    { id: "sci12-t4-3", termId: "sci12-t4", name: "Nuclear Physics", order: 3, summary: "We study radioactive decay, types of radiation (alpha, beta, gamma), nuclear fission and fusion, and their applications. Half-life calculations and nuclear equations are key skills.", keyFormulas: [{ name: "Half-life", expression: "N = N₀(½)^(t/t½)", description: "Amount remaining after t time with half-life t½." }, { name: "Nuclear Equation", expression: "ᴬZ → ᴬ⁻⁴Z-2 + ⁴₂He (alpha)", description: "Alpha decay: nucleus loses 2 protons, 2 neutrons." }, { name: "E=mc²", expression: "E = mc²", description: "Einstein's mass-energy equivalence." }], tips: ["Alpha radiation: stopped by paper; beta: stopped by aluminium; gamma: reduced by lead/concrete.", "Half-life is the time for half the radioactive nuclei to decay.", "Nuclear fusion releases more energy than fission per unit mass.", "E=mc² shows that tiny mass converts to enormous energy (c²=9×10¹⁶ m²/s²)."], workedExamples: [{ id: "we-s12t4-3", problem: "A sample starts with 400 g of a radioactive isotope. After 30 years (half-life=10 years), how much remains?", steps: [{ stepNumber: 1, description: "Find number of half-lives", expression: "n = t/t½ = 30/10 = 3 half-lives", explanation: "Divide total time by half-life." }, { stepNumber: 2, description: "Apply half-life formula", expression: "N = 400×(½)³ = 400×(1/8) = 50 g", explanation: "After 3 half-lives: 400→200→100→50 g." }], finalAnswer: "50 g remains after 30 years" }] },
  ];

  for (const topic of topics) {
    await db.insert(topicsTable).values({
      id: topic.id,
      termId: topic.termId,
      name: topic.name,
      order: topic.order,
      summary: topic.summary,
      keyFormulas: topic.keyFormulas as any,
      tips: topic.tips as any,
      workedExamples: topic.workedExamples as any,
    });
  }

  console.log(`Inserted ${topics.length} topics`);

  // Questions — comprehensive coverage for all topics
  const questions: any[] = [];

  const addQ = (id: string, topicId: string, type: string, text: string, opts: string[] | null, correct: string, hint: string, explanation: string, marks: number, difficulty: string, isExam: boolean) => {
    questions.push({ id, topicId, type, questionText: text, options: opts, correctAnswer: correct, hint, explanation, marks, difficulty, isExamQuestion: isExam });
  };

  // Math10 T1 - Algebraic Expressions
  addQ("q-m10t1-1-1","math10-t1-1","multiple_choice","Factorise: x² - 16",["(x+4)(x-4)","(x+8)(x-2)","(x-4)²","(x+4)²"],"(x+4)(x-4)","Look for a difference of two squares pattern: a² - b²","x²-16 = x²-4² = (x+4)(x-4) using the difference of squares formula",2,"easy",false);
  addQ("q-m10t1-1-2","math10-t1-1","multiple_choice","Expand: (x+3)(x-5)",["x²-2x-15","x²-8x-15","x²+2x-15","x²-2x+15"],"x²-2x-15","Use FOIL: First, Outer, Inner, Last","F: x×x=x²; O: x×(-5)=-5x; I: 3×x=3x; L: 3×(-5)=-15. Sum: x²-2x-15",2,"easy",false);
  addQ("q-m10t1-1-3","math10-t1-1","multiple_choice","Factorise completely: 2x² - 8",["2(x+2)(x-2)","(2x+4)(x-2)","2(x-2)²","(x+4)(x-4)"],"2(x+2)(x-2)","First take out the common factor, then look for a further factorisation","Take out 2: 2(x²-4). Then x²-4=(x+2)(x-2). Final: 2(x+2)(x-2)",2,"medium",false);
  addQ("q-m10t1-1-4","math10-t1-1","short_answer","Factorise: x² + 7x + 12",null,"(x+3)(x+4)","Find two numbers that multiply to 12 and add to 7","The two numbers are 3 and 4: 3×4=12, 3+4=7. So (x+3)(x+4)",3,"medium",false);
  addQ("q-m10t1-1-5","math10-t1-1","multiple_choice","What is (a-b)²?",["a²-b²","a²-2ab+b²","a²+2ab+b²","a²-ab+b²"],"a²-2ab+b²","Use the perfect square formula: (a-b)² = a² - 2ab + b²","Expanding: (a-b)(a-b) = a² - ab - ab + b² = a² - 2ab + b²",2,"easy",true);
  addQ("q-m10t1-1-6","math10-t1-1","multiple_choice","Simplify: (3x²)(4x³)",["7x⁵","12x⁵","12x⁶","7x⁶"],"12x⁵","Multiply coefficients and add exponents","Coefficients: 3×4=12. Exponents: x²×x³=x^(2+3)=x⁵. Answer: 12x⁵",2,"easy",true);

  // Math10 T1 - Exponents
  addQ("q-m10t1-2-1","math10-t1-2","multiple_choice","Simplify: 2³ × 2⁴",["2⁷","2¹²","4⁷","2⁷"],"2⁷","When multiplying same base, add exponents","2³ × 2⁴ = 2^(3+4) = 2⁷",2,"easy",false);
  addQ("q-m10t1-2-2","math10-t1-2","multiple_choice","What is 5⁰?",["0","5","1","Undefined"],"1","Any non-zero number to the power zero equals 1","5⁰ = 1 (as long as the base is not 0)",1,"easy",false);
  addQ("q-m10t1-2-3","math10-t1-2","short_answer","Simplify: (2³)²",null,"64","Apply the power rule: (aᵐ)ⁿ = aᵐⁿ","(2³)² = 2^(3×2) = 2⁶ = 64",2,"medium",false);
  addQ("q-m10t1-2-4","math10-t1-2","multiple_choice","Simplify: x⁸ ÷ x³",["x¹¹","x⁵","x²⁴","x²"],"x⁵","When dividing same base, subtract exponents","x⁸ ÷ x³ = x^(8-3) = x⁵",2,"easy",true);
  addQ("q-m10t1-2-5","math10-t1-2","multiple_choice","What is 2⁻³?",["−8","1/8","−1/8","8"],"1/8","Negative exponent means take the reciprocal","2⁻³ = 1/2³ = 1/8",2,"medium",true);

  // Math10 T1 - Number Patterns
  addQ("q-m10t1-3-1","math10-t1-3","multiple_choice","What is the common difference in: 5, 9, 13, 17, ...?",["3","4","5","2"],"4","Subtract any term from the next term","9-5=4, 13-9=4, 17-13=4. The common difference is 4",1,"easy",false);
  addQ("q-m10t1-3-2","math10-t1-3","short_answer","Find T₅ of the sequence: 2, 5, 8, 11, ...",null,"14","Use the formula Tₙ = a + (n-1)d with a=2, d=3, n=5","a=2, d=3. T₅ = 2 + (5-1)×3 = 2+12 = 14",2,"easy",false);
  addQ("q-m10t1-3-3","math10-t1-3","multiple_choice","Find the general term of: 3, 7, 11, 15, ...",["Tₙ = 4n - 1","Tₙ = 3n","Tₙ = n + 4","Tₙ = 4n + 3"],"Tₙ = 4n - 1","Find a and d, then substitute into Tₙ = a + (n-1)d","a=3, d=4. Tₙ = 3+(n-1)4 = 3+4n-4 = 4n-1",2,"medium",true);
  addQ("q-m10t1-3-4","math10-t1-3","short_answer","Which term of the sequence 4, 7, 10, ... equals 34?",null,"11","Set Tₙ = a + (n-1)d = 34 and solve for n","a=4, d=3. 34 = 4+(n-1)3 → 30=(n-1)3 → n-1=10 → n=11",3,"hard",true);

  // Math10 T2 - Equations and Inequalities
  addQ("q-m10t2-1-1","math10-t2-1","multiple_choice","Solve: 2x + 6 = 14",["x=10","x=4","x=8","x=3"],"x=4","Isolate x by subtracting 6 then dividing by 2","2x = 14-6 = 8; x = 8/2 = 4",1,"easy",false);
  addQ("q-m10t2-1-2","math10-t2-1","short_answer","Solve: x² - 7x + 10 = 0",null,"x=2 or x=5","Try to factorise: find two numbers that multiply to 10 and add to -7","Factorise: (x-2)(x-5) = 0 → x=2 or x=5",3,"medium",false);
  addQ("q-m10t2-1-3","math10-t2-1","multiple_choice","Solve: 3x - 5 > 7",["x>4","x>2","x<4","x>6"],"x>4","Isolate x: add 5 to both sides, then divide by 3","3x > 12; x > 4",2,"easy",true);
  addQ("q-m10t2-1-4","math10-t2-1","short_answer","Use the quadratic formula to solve: x² + x - 6 = 0",null,"x=2 or x=-3","Identify a=1, b=1, c=-6, then use x=(-b±√(b²-4ac))/2a","Δ=1+24=25; x=(-1±5)/2; x=2 or x=-3",3,"medium",true);

  // Math10 T2 - Trigonometry
  addQ("q-m10t2-2-1","math10-t2-2","multiple_choice","In a right triangle, the side opposite θ = 3, hypotenuse = 5. Find sinθ.",["3/4","4/5","3/5","5/3"],"3/5","SOH: sin = opposite / hypotenuse","sin θ = opposite/hypotenuse = 3/5",2,"easy",false);
  addQ("q-m10t2-2-2","math10-t2-2","short_answer","If tan θ = 1, find θ (0° to 90°).",null,"45","Use inverse tan: θ = tan⁻¹(1)","tan 45° = 1, so θ = 45°",2,"easy",false);
  addQ("q-m10t2-2-3","math10-t2-2","multiple_choice","Which identity is correct?",["sin²θ + cos²θ = 2","sin²θ - cos²θ = 1","sin²θ + cos²θ = 1","sinθ × cosθ = 1"],"sin²θ + cos²θ = 1","This is the fundamental Pythagorean identity","sin²θ + cos²θ = 1 is derived from Pythagoras theorem applied to the unit circle",2,"easy",true);
  addQ("q-m10t2-2-4","math10-t2-2","multiple_choice","cosθ = adjacent / ___?",["opposite","hypotenuse","hypotenuse","adjacent"],"hypotenuse","CAH: cosine = Adjacent / Hypotenuse","CAH: cos = Adjacent over Hypotenuse",1,"easy",true);

  // Math10 T2 - Functions and Graphs
  addQ("q-m10t2-3-1","math10-t2-3","multiple_choice","What is the gradient of y = 3x - 7?",["7","3","-7","-3"],"3","In y = mx + c, m is the gradient","In y=3x-7, m=3 (the coefficient of x) and c=-7",1,"easy",false);
  addQ("q-m10t2-3-2","math10-t2-3","short_answer","Find the y-intercept of: y = 2x + 5",null,"5","Set x=0 to find where the line crosses the y-axis","y = 2(0) + 5 = 5. The y-intercept is at (0, 5), so it equals 5.",1,"easy",false);
  addQ("q-m10t2-3-3","math10-t2-3","multiple_choice","For y = -x² + 4, what is the maximum value?",["0","4","-4","1"],"4","Find the vertex. At x=0 (axis of symmetry): y = -(0)+4 = 4","Since a=-1 (negative), the parabola opens down. Maximum is at vertex (0,4).",2,"medium",true);
  addQ("q-m10t2-3-4","math10-t2-3","short_answer","Find the x-intercepts of y = x² - 4",null,"x=2 or x=-2","Set y=0 and solve for x","x²-4=0 → x²=4 → x=±2",2,"medium",true);

  // Math10 T3 - Analytical Geometry
  addQ("q-m10t3-1-1","math10-t3-1","short_answer","Find the midpoint of (2,4) and (6,10)",null,"(4,7)","Average the x-values and average the y-values","M = ((2+6)/2, (4+10)/2) = (8/2, 14/2) = (4, 7)",2,"easy",false);
  addQ("q-m10t3-1-2","math10-t3-1","short_answer","Find the gradient of the line through (0,0) and (3,6)",null,"2","Gradient m = (y₂-y₁)/(x₂-x₁)","m = (6-0)/(3-0) = 6/3 = 2",2,"easy",false);
  addQ("q-m10t3-1-3","math10-t3-1","multiple_choice","Two lines with gradients m₁=2 and m₂=2 are:",["Perpendicular","Parallel","Intersecting at 45°","Not related"],"Parallel","Parallel lines have equal gradients","If m₁ = m₂ = 2, the lines have the same slope and are therefore parallel.",2,"easy",true);
  addQ("q-m10t3-1-4","math10-t3-1","short_answer","Find the distance between (1,1) and (4,5)",null,"5","Use the distance formula: d = √[(x₂-x₁)² + (y₂-y₁)²]","d = √[(4-1)² + (5-1)²] = √[9+16] = √25 = 5",3,"medium",true);

  // Math10 T3 - Statistics
  addQ("q-m10t3-2-1","math10-t3-2","short_answer","Find the mean of: 6, 8, 10, 12, 14",null,"10","Add all values and divide by 5","(6+8+10+12+14)/5 = 50/5 = 10",2,"easy",false);
  addQ("q-m10t3-2-2","math10-t3-2","short_answer","Find the median of: 3, 5, 7, 9, 11",null,"7","Sort the data and find the middle value","Data is already sorted. 5 values → middle is the 3rd: 7",1,"easy",false);
  addQ("q-m10t3-2-3","math10-t3-2","short_answer","Find the range of: 2, 5, 8, 11, 20",null,"18","Range = Largest value - Smallest value","Range = 20 - 2 = 18",1,"easy",true);
  addQ("q-m10t3-2-4","math10-t3-2","multiple_choice","Which measure of central tendency is most affected by outliers?",["Mode","Median","Mean","Range"],"Mean","An outlier is an extremely high or low value","The mean uses all values in its calculation, so an extreme value (outlier) pulls it strongly in that direction. The median is resistant to outliers.",2,"medium",true);

  // Math10 T3 - Trig Graphs
  addQ("q-m10t3-3-1","math10-t3-3","multiple_choice","What is the period of y = sin(2x)?",["720°","360°","180°","90°"],"180°","Period = 360°/b where b=2","Period = 360°/2 = 180°",2,"easy",false);
  addQ("q-m10t3-3-2","math10-t3-3","multiple_choice","The amplitude of y = 3cos(x) is:",["1","0.3","3","360"],"3","Amplitude = |a| where a is the coefficient of the trig function","The coefficient of cos(x) is 3, so amplitude = |3| = 3",1,"easy",true);

  // Math10 T4 - Financial Maths
  addQ("q-m10t4-1-1","math10-t4-1","short_answer","Find the simple interest on R2000 at 10% per year for 2 years.",null,"R400","Interest = P × r × t","I = 2000 × 0.10 × 2 = R400",2,"easy",false);
  addQ("q-m10t4-1-2","math10-t4-1","multiple_choice","R1000 invested at 5% per annum simple interest for 3 years. What is A?",["R1150","R1157.63","R1050","R1200"],"R1150","A = P(1 + rt) where r is decimal and t is years","A = 1000(1 + 0.05×3) = 1000(1.15) = R1150",2,"medium",true);

  // Math10 T4 - Probability
  addQ("q-m10t4-2-1","math10-t4-2","multiple_choice","A fair die is rolled. P(even number)?",["1/6","1/3","1/2","2/3"],"1/2","Even numbers on a die: 2, 4, 6","n(even) = 3 (numbers 2,4,6). n(S) = 6. P(even) = 3/6 = 1/2",2,"easy",false);
  addQ("q-m10t4-2-2","math10-t4-2","short_answer","If P(A) = 0.3, find P(not A).",null,"0.7","P(not A) = 1 - P(A)","P(not A) = 1 - 0.3 = 0.7",1,"easy",true);

  // Math10 T4 - Geometry
  addQ("q-m10t4-3-1","math10-t4-3","short_answer","In a triangle, two angles are 55° and 75°. Find the third angle.",null,"50°","Use: sum of angles in a triangle = 180°","55° + 75° + third = 180° → third = 180° - 130° = 50°",2,"easy",false);
  addQ("q-m10t4-3-2","math10-t4-3","multiple_choice","An exterior angle of a triangle equals:",["180° minus the adjacent interior angle","The sum of the two non-adjacent interior angles","90°","360° divided by 3"],"The sum of the two non-adjacent interior angles","Exterior angle theorem","The exterior angle of a triangle equals the sum of the two remote interior angles.",2,"medium",true);

  // Physical Sciences Grade 10 - key questions
  addQ("q-s10t1-1-1","sci10-t1-1","short_answer","Calculate the molar mass of CO₂.",null,"44 g/mol","C=12, O=16. Add them for the formula","M(CO₂) = 12 + 2(16) = 12 + 32 = 44 g/mol",2,"easy",false);
  addQ("q-s10t1-1-2","sci10-t1-1","multiple_choice","Which is a pure substance?",["Salt water","Air","Iron (Fe)","Soil"],"Iron (Fe)","A pure substance has a fixed composition","Iron (Fe) is a pure element. The others are mixtures.",2,"easy",true);
  addQ("q-s10t1-2-1","sci10-t1-2","short_answer","Sodium has atomic number 11 and mass number 23. How many neutrons?",null,"12","Neutrons = Mass number - Atomic number","n = 23 - 11 = 12",2,"easy",false);
  addQ("q-s10t1-2-2","sci10-t1-2","multiple_choice","In a neutral atom, the number of protons equals the number of:",["Neutrons","Electrons","Nucleons","Isotopes"],"Electrons","A neutral atom has no overall charge, so charges must balance","For a neutral atom, protons (+) = electrons (-) to give zero net charge.",1,"easy",true);
  addQ("q-s10t1-3-1","sci10-t1-3","short_answer","Balance: Fe + O₂ → Fe₂O₃",null,"4Fe + 3O₂ → 2Fe₂O₃","Count Fe and O on each side, adjust coefficients one at a time","Try 4Fe + 3O₂ → 2Fe₂O₃. Left: Fe=4, O=6. Right: Fe=4, O=6. ✓",3,"hard",true);

  addQ("q-s10t2-1-1","sci10-t2-1","short_answer","A car travels from rest with acceleration 5 m/s² for 3 s. Find its final velocity.",null,"15 m/s","Use v = u + at with u=0","v = 0 + 5×3 = 15 m/s",2,"easy",false);
  addQ("q-s10t2-1-2","sci10-t2-1","multiple_choice","On a velocity-time graph, the area under the line represents:",["Acceleration","Speed","Displacement","Force"],"Displacement","Area under v-t graph = displacement","The area under a velocity-time graph equals the displacement of the object.",2,"medium",true);
  addQ("q-s10t2-2-1","sci10-t2-2","short_answer","Find the kinetic energy of a 4 kg object moving at 3 m/s.",null,"18 J","KE = ½mv²","KE = ½ × 4 × 3² = ½ × 4 × 9 = 18 J",2,"easy",false);
  addQ("q-s10t2-2-2","sci10-t2-2","multiple_choice","When a ball is at maximum height, it has:",["Maximum KE, zero PE","Maximum PE, zero KE","Equal KE and PE","Zero ME"],"Maximum PE, zero KE","At maximum height, velocity is zero; height is maximum","At the peak: v=0 so KE=0; h is maximum so PE=mgh is maximum.",2,"medium",true);
  addQ("q-s10t2-3-1","sci10-t2-3","short_answer","A wave has speed 300 m/s and wavelength 0.3 m. Find its frequency.",null,"1000 Hz","Use v = fλ → f = v/λ","f = v/λ = 300/0.3 = 1000 Hz",2,"easy",false);

  addQ("q-s10t3-1-1","sci10-t3-1","short_answer","Find the current through a 10Ω resistor with 5V across it.",null,"0.5 A","Ohm's Law: I = V/R","I = V/R = 5/10 = 0.5 A",2,"easy",false);
  addQ("q-s10t3-1-2","sci10-t3-1","multiple_choice","In a series circuit with R₁=3Ω and R₂=7Ω, the total resistance is:",["4Ω","10Ω","21Ω","2.1Ω"],"10Ω","In series: R_total = R₁ + R₂","R_total = 3 + 7 = 10 Ω",1,"easy",true);

  // Grade 11 Maths - key questions
  addQ("q-m11t1-1-1","math11-t1-1","short_answer","Simplify: √75",null,"5√3","Factor 75 into a perfect square × 3","√75 = √(25×3) = 5√3",2,"medium",false);
  addQ("q-m11t1-1-2","math11-t1-1","multiple_choice","Rationalise: 6/√3",["2√3","√3/6","2/√3","6√3"],"2√3","Multiply numerator and denominator by √3","6/√3 × √3/√3 = 6√3/3 = 2√3",2,"medium",true);
  addQ("q-m11t1-2-1","math11-t1-2","short_answer","Determine the nature of roots of x² - 6x + 9 = 0",null,"Equal real roots (Δ=0)","Calculate Δ = b²-4ac","Δ = 36 - 4(1)(9) = 36-36 = 0. Since Δ=0, there is one repeated (equal) real root.",2,"medium",false);
  addQ("q-m11t1-2-2","math11-t1-2","multiple_choice","Which discriminant value means TWO UNEQUAL real roots?",["Δ = 0","Δ < 0","Δ > 0","Δ = 1"],"Δ > 0","If Δ>0, the ± gives two different real values","When Δ>0, √Δ is a positive real number, giving two different solutions.",2,"medium",true);
  addQ("q-m11t2-2-1","math11-t2-2","multiple_choice","The vertical asymptote of y = 2/(x+3) is at:",["y=2","x=-3","x=3","y=0"],"x=-3","Set denominator = 0: x+3=0","x+3=0 → x=-3 is the vertical asymptote.",2,"medium",false);
  addQ("q-m11t2-3-1","math11-t2-3","short_answer","Find cos(300°) without a calculator.",null,"0.5","300° is in Q4: cos is positive. Reference angle = 360°-300° = 60°","300° is in Q4 (cos positive). Reference angle = 60°. cos(300°) = cos(60°) = 0.5.",3,"hard",true);

  // Grade 11 Sci - key questions
  addQ("q-s11t1-1-1","sci11-t1-1","short_answer","A force of 20N acts at 60° above horizontal. Find the horizontal component.",null,"10 N","Fₓ = F cos θ","Fₓ = 20 cos60° = 20 × 0.5 = 10 N",2,"medium",false);
  addQ("q-s11t1-2-1","sci11-t1-2","short_answer","A 10 kg object has net force 30N applied. Find its acceleration.",null,"3 m/s²","Newton's Second Law: F=ma → a=F/m","a = F/m = 30/10 = 3 m/s²",2,"easy",false);
  addQ("q-s11t1-3-1","sci11-t1-3","short_answer","A 5 kg object at 6 m/s collides with a stationary 5 kg object and they stick. Find final velocity.",null,"3 m/s","Conservation of momentum: m₁v₁ = (m₁+m₂)v_f","5(6) + 5(0) = (5+5)v_f → 30 = 10v_f → v_f = 3 m/s",3,"medium",true);
  addQ("q-s11t3-1-1","sci11-t3-1","short_answer","What is the force between 4×10⁻⁶C and 6×10⁻⁶C separated by 0.2m? (k=9×10⁹)",null,"5.4 N","F = kq₁q₂/r²","F = (9×10⁹)(4×10⁻⁶)(6×10⁻⁶)/(0.2²) = (9×10⁹)(24×10⁻¹²)/0.04 = 216×10⁻³/0.04 = 5.4 N",3,"hard",true);
  addQ("q-s11t4-1-1","sci11-t4-1","short_answer","What is the pH of a 0.001 mol/L HNO₃ solution (strong acid)?",null,"3","pH = -log[H⁺]. Strong acid fully dissociates.","[H⁺] = 0.001 = 10⁻³. pH = -log(10⁻³) = 3",2,"medium",false);

  // Grade 12 Maths - key questions
  addQ("q-m12t1-1-1","math12-t1-1","short_answer","Find the sum of first 10 terms: 2, 5, 8, 11, ...",null,"155","Use Sₙ = n/2[2a+(n-1)d] with a=2, d=3, n=10","S₁₀ = 10/2[2(2)+(10-1)3] = 5[4+27] = 5×31 = 155",3,"medium",false);
  addQ("q-m12t1-1-2","math12-t1-1","multiple_choice","For a geometric series, the sum to infinity ONLY exists when:",["r > 1","r = 1","0 < r < 1 or -1 < r < 0 (i.e., |r|<1)","r < 0"],"0 < r < 1 or -1 < r < 0 (i.e., |r|<1)","The series converges only when |r| < 1","The sum to infinity S∞ = a/(1-r) only exists (converges) when |r| < 1.",2,"medium",true);
  addQ("q-m12t2-3-1","math12-t2-3","short_answer","Find f'(x) if f(x) = 5x³ - 2x",null,"15x² - 2","Apply the power rule to each term","f'(x) = 5×3x² - 2×1 = 15x² - 2",2,"medium",false);
  addQ("q-m12t2-3-2","math12-t2-3","multiple_choice","At a minimum turning point, f''(x) is:",["Negative","Zero","Positive","Undefined"],"Positive","Second derivative test: f''(x)>0 at minimum, <0 at maximum","At a minimum, the curve is concave up, so f''(x) > 0.",2,"medium",true);
  addQ("q-m12t3-1-1","math12-t3-1","short_answer","Find the x-values of stationary points of f(x) = 2x³ - 3x²",null,"x=0 or x=1","Set f'(x) = 0 and solve","f'(x) = 6x² - 6x = 6x(x-1) = 0 → x=0 or x=1",3,"medium",false);

  // Grade 12 Physical Sciences - key questions
  addQ("q-s12t1-1-1","sci12-t1-1","short_answer","A 2 kg ball at 6 m/s collides with a stationary 4 kg ball. They stick. Find v_f.",null,"2 m/s","Conservation of momentum: m₁v₁=(m₁+m₂)v_f","2(6)+4(0)=(2+4)v_f → 12=6v_f → v_f=2 m/s",3,"medium",true);
  addQ("q-s12t1-2-1","sci12-t1-2","short_answer","Ball thrown upward at 20 m/s. Find time to reach max height. (g=10 m/s²)",null,"2 s","At max height v=0. Use v=u+at with upward positive","0=20+(-10)t → 10t=20 → t=2 s",2,"medium",false);
  addQ("q-s12t2-1-1","sci12-t2-1","short_answer","What is the power of a 1500N force moving an object at 4 m/s?",null,"6000 W","P = Fv","P = 1500 × 4 = 6000 W",2,"easy",false);
  addQ("q-s12t2-3-1","sci12-t2-3","short_answer","Zn/Zn²⁺ cell: E°=-0.76V. Cu/Cu²⁺: E°=+0.34V. What is E°_cell?",null,"1.10 V","E°_cell = E°_cathode - E°_anode","Zn is anode, Cu is cathode. E°_cell = 0.34 - (-0.76) = 1.10 V",3,"hard",true);
  addQ("q-s12t3-1-1","sci12-t3-1","short_answer","Transformer: N_p=100, N_s=400, V_p=120V. Find V_s.",null,"480 V","V_s/V_p = N_s/N_p","V_s = 120 × (400/100) = 120 × 4 = 480 V",2,"medium",false);
  addQ("q-s12t4-3-1","sci12-t4-3","short_answer","A radioactive sample of 200g has half-life of 5 years. How much remains after 15 years?",null,"25 g","n = t/t½ = 15/5 = 3 half-lives. N=N₀(½)ⁿ","200 → 100 → 50 → 25 g after 3 half-lives",2,"medium",true);

  for (const q of questions) {
    await db.insert(questionsTable).values({
      id: q.id,
      topicId: q.topicId,
      type: q.type,
      questionText: q.questionText,
      options: q.options,
      correctAnswer: q.correctAnswer,
      hint: q.hint,
      explanation: q.explanation,
      marks: q.marks,
      difficulty: q.difficulty,
      isExamQuestion: q.isExamQuestion,
    });
  }

  console.log(`Inserted ${questions.length} questions`);
  console.log("Seed complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
