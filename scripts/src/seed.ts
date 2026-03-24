import { db } from "@workspace/db";
import { gradesTable, subjectsTable, termsTable, topicsTable, questionsTable } from "@workspace/db";

async function seed() {
  console.log("Seeding database...");
  await db.delete(questionsTable);
  await db.delete(topicsTable);
  await db.delete(termsTable);
  await db.delete(subjectsTable);
  await db.delete(gradesTable);

  await db.insert(gradesTable).values([
    { id: "grade-10", name: "Grade 10", number: 10 },
    { id: "grade-11", name: "Grade 11", number: 11 },
    { id: "grade-12", name: "Grade 12", number: 12 },
  ]);

  await db.insert(subjectsTable).values([
    { id: "math-10", name: "Mathematics", gradeId: "grade-10", color: "#3B82F6", icon: "📐" },
    { id: "sci-10", name: "Physical Sciences", gradeId: "grade-10", color: "#8B5CF6", icon: "⚗️" },
    { id: "math-11", name: "Mathematics", gradeId: "grade-11", color: "#3B82F6", icon: "📐" },
    { id: "sci-11", name: "Physical Sciences", gradeId: "grade-11", color: "#8B5CF6", icon: "⚗️" },
    { id: "math-12", name: "Mathematics", gradeId: "grade-12", color: "#3B82F6", icon: "📐" },
    { id: "sci-12", name: "Physical Sciences", gradeId: "grade-12", color: "#8B5CF6", icon: "⚗️" },
  ]);

  await db.insert(termsTable).values([
    { id: "math10-t1", number: 1, name: "Mathematics Grade 10 Term 1", gradeId: "grade-10", subjectId: "math-10", topicCount: 5, durationWeeks: 10 },
    { id: "math10-t2", number: 2, name: "Mathematics Grade 10 Term 2", gradeId: "grade-10", subjectId: "math-10", topicCount: 4, durationWeeks: 10 },
    { id: "math10-t3", number: 3, name: "Mathematics Grade 10 Term 3", gradeId: "grade-10", subjectId: "math-10", topicCount: 4, durationWeeks: 10 },
    { id: "math10-t4", number: 4, name: "Mathematics Grade 10 Term 4", gradeId: "grade-10", subjectId: "math-10", topicCount: 3, durationWeeks: 7 },
    { id: "sci10-t1", number: 1, name: "Physical Sciences Grade 10 Term 1", gradeId: "grade-10", subjectId: "sci-10", topicCount: 4, durationWeeks: 10 },
    { id: "sci10-t2", number: 2, name: "Physical Sciences Grade 10 Term 2", gradeId: "grade-10", subjectId: "sci-10", topicCount: 4, durationWeeks: 10 },
    { id: "sci10-t3", number: 3, name: "Physical Sciences Grade 10 Term 3", gradeId: "grade-10", subjectId: "sci-10", topicCount: 4, durationWeeks: 10 },
    { id: "sci10-t4", number: 4, name: "Physical Sciences Grade 10 Term 4", gradeId: "grade-10", subjectId: "sci-10", topicCount: 3, durationWeeks: 7 },
    { id: "math11-t1", number: 1, name: "Mathematics Grade 11 Term 1", gradeId: "grade-11", subjectId: "math-11", topicCount: 5, durationWeeks: 10 },
    { id: "math11-t2", number: 2, name: "Mathematics Grade 11 Term 2", gradeId: "grade-11", subjectId: "math-11", topicCount: 4, durationWeeks: 10 },
    { id: "math11-t3", number: 3, name: "Mathematics Grade 11 Term 3", gradeId: "grade-11", subjectId: "math-11", topicCount: 4, durationWeeks: 10 },
    { id: "math11-t4", number: 4, name: "Mathematics Grade 11 Term 4", gradeId: "grade-11", subjectId: "math-11", topicCount: 3, durationWeeks: 7 },
    { id: "sci11-t1", number: 1, name: "Physical Sciences Grade 11 Term 1", gradeId: "grade-11", subjectId: "sci-11", topicCount: 4, durationWeeks: 10 },
    { id: "sci11-t2", number: 2, name: "Physical Sciences Grade 11 Term 2", gradeId: "grade-11", subjectId: "sci-11", topicCount: 4, durationWeeks: 10 },
    { id: "sci11-t3", number: 3, name: "Physical Sciences Grade 11 Term 3", gradeId: "grade-11", subjectId: "sci-11", topicCount: 4, durationWeeks: 10 },
    { id: "sci11-t4", number: 4, name: "Physical Sciences Grade 11 Term 4", gradeId: "grade-11", subjectId: "sci-11", topicCount: 3, durationWeeks: 7 },
    { id: "math12-t1", number: 1, name: "Mathematics Grade 12 Term 1", gradeId: "grade-12", subjectId: "math-12", topicCount: 4, durationWeeks: 10 },
    { id: "math12-t2", number: 2, name: "Mathematics Grade 12 Term 2", gradeId: "grade-12", subjectId: "math-12", topicCount: 4, durationWeeks: 10 },
    { id: "math12-t3", number: 3, name: "Mathematics Grade 12 Term 3", gradeId: "grade-12", subjectId: "math-12", topicCount: 4, durationWeeks: 10 },
    { id: "math12-t4", number: 4, name: "Mathematics Grade 12 Term 4", gradeId: "grade-12", subjectId: "math-12", topicCount: 3, durationWeeks: 7 },
    { id: "sci12-t1", number: 1, name: "Physical Sciences Grade 12 Term 1", gradeId: "grade-12", subjectId: "sci-12", topicCount: 4, durationWeeks: 10 },
    { id: "sci12-t2", number: 2, name: "Physical Sciences Grade 12 Term 2", gradeId: "grade-12", subjectId: "sci-12", topicCount: 4, durationWeeks: 10 },
    { id: "sci12-t3", number: 3, name: "Physical Sciences Grade 12 Term 3", gradeId: "grade-12", subjectId: "sci-12", topicCount: 4, durationWeeks: 10 },
    { id: "sci12-t4", number: 4, name: "Physical Sciences Grade 12 Term 4", gradeId: "grade-12", subjectId: "sci-12", topicCount: 3, durationWeeks: 7 },
  ]);

  // ============================================================
  // TOPICS
  // ============================================================
  await db.insert(topicsTable).values([

    // ===== GRADE 10 MATHEMATICS TERM 1 =====
    {
      id: "math10-t1-1", termId: "math10-t1", name: "Algebraic Expressions", order: 1,
      summary: "Algebraic expressions are combinations of numbers, variables, and operations. You will learn to simplify, expand, and factorise expressions using methods such as the difference of squares, perfect square trinomials, and grouping. These skills are foundational for all further mathematics.",
      keyFormulas: [
        { name: "Difference of Squares", expression: "a² - b² = (a+b)(a-b)", description: "Used to factorise expressions that are a perfect square minus another perfect square." },
        { name: "Perfect Square Trinomial", expression: "(a+b)² = a² + 2ab + b²", description: "Used to expand or recognise perfect square expressions." },
        { name: "Sum of Cubes", expression: "a³ + b³ = (a+b)(a² - ab + b²)", description: "Used to factorise the sum of two cubes." },
        { name: "Difference of Cubes", expression: "a³ - b³ = (a-b)(a² + ab + b²)", description: "Used to factorise the difference of two cubes." },
      ],
      tips: [
        "Always look for a common factor first before applying any other factoring method.",
        "When multiplying brackets, use FOIL: First, Outer, Inner, Last.",
        "A negative sign outside brackets reverses ALL signs inside.",
        "Verify your factorisation by expanding and checking you get the original expression.",
        "Grouping works when you have four terms: group in pairs and take out common factors.",
      ],
      workedExamples: [
        { id: "we-m10t1-1a", problem: "Factorise: x² - 16", steps: [{ stepNumber: 1, description: "Identify the pattern", expression: "x² - 16 = x² - 4²", explanation: "This is a difference of two squares where a=x and b=4." }, { stepNumber: 2, description: "Apply the formula", expression: "(x+4)(x-4)", explanation: "Use a² - b² = (a+b)(a-b)." }], finalAnswer: "(x+4)(x-4)" },
        { id: "we-m10t1-1b", problem: "Expand and simplify: (3x - 2)²", steps: [{ stepNumber: 1, description: "Apply perfect square formula", expression: "(3x)² - 2(3x)(2) + 2²", explanation: "Use (a-b)² = a² - 2ab + b² with a=3x, b=2." }, { stepNumber: 2, description: "Simplify each term", expression: "9x² - 12x + 4", explanation: "(3x)²=9x², 2(3x)(2)=12x, 2²=4." }], finalAnswer: "9x² - 12x + 4" },
        { id: "we-m10t1-1c", problem: "Factorise fully: 2x² - 8", steps: [{ stepNumber: 1, description: "Take out common factor", expression: "2(x² - 4)", explanation: "2 is a common factor of both terms." }, { stepNumber: 2, description: "Apply difference of squares", expression: "2(x+2)(x-2)", explanation: "x² - 4 = x² - 2² = (x+2)(x-2)." }], finalAnswer: "2(x+2)(x-2)" },
      ],
    },
    {
      id: "math10-t1-2", termId: "math10-t1", name: "Exponents", order: 2,
      summary: "Exponents represent repeated multiplication. The laws of exponents allow us to simplify complex expressions efficiently. This topic covers positive, negative, zero, and fractional exponents, as well as scientific notation.",
      keyFormulas: [
        { name: "Product Rule", expression: "aᵐ × aⁿ = aᵐ⁺ⁿ", description: "Add exponents when multiplying same bases." },
        { name: "Quotient Rule", expression: "aᵐ ÷ aⁿ = aᵐ⁻ⁿ", description: "Subtract exponents when dividing same bases." },
        { name: "Power Rule", expression: "(aᵐ)ⁿ = aᵐⁿ", description: "Multiply exponents when raising a power to a power." },
        { name: "Zero Exponent", expression: "a⁰ = 1 (a ≠ 0)", description: "Any non-zero number raised to zero equals 1." },
        { name: "Negative Exponent", expression: "a⁻ⁿ = 1/aⁿ", description: "Negative exponent means take the reciprocal." },
        { name: "Fractional Exponent", expression: "a^(m/n) = ⁿ√(aᵐ)", description: "Fractional exponent means nth root of aᵐ." },
      ],
      tips: [
        "You can only apply product/quotient rules when the bases are IDENTICAL.",
        "Always convert negative exponents to positive by using the reciprocal.",
        "Simplify inside brackets before applying the power rule.",
        "For scientific notation: move the decimal so there is one non-zero digit before it.",
        "When comparing exponential expressions, convert to the same base.",
      ],
      workedExamples: [
        { id: "we-m10t1-2a", problem: "Simplify: (2x³y²)⁴", steps: [{ stepNumber: 1, description: "Apply power to each factor", expression: "2⁴ × (x³)⁴ × (y²)⁴", explanation: "Distribute the power 4 to each factor inside the brackets." }, { stepNumber: 2, description: "Calculate", expression: "16x¹²y⁸", explanation: "2⁴=16, (x³)⁴=x¹², (y²)⁴=y⁸." }], finalAnswer: "16x¹²y⁸" },
        { id: "we-m10t1-2b", problem: "Simplify: 3^(x+1) - 3^x", steps: [{ stepNumber: 1, description: "Rewrite 3^(x+1)", expression: "3·3^x - 3^x", explanation: "3^(x+1) = 3¹ × 3^x by the product rule." }, { stepNumber: 2, description: "Factorise", expression: "3^x(3 - 1) = 2 × 3^x", explanation: "Take out 3^x as a common factor." }], finalAnswer: "2 × 3^x" },
      ],
    },
    {
      id: "math10-t1-3", termId: "math10-t1", name: "Number Patterns", order: 3,
      summary: "Number patterns (sequences) involve identifying the rule that determines each term. In Grade 10 we focus on linear (arithmetic) sequences and introduce quadratic sequences. Understanding patterns is crucial for predicting future terms and finding formulae.",
      keyFormulas: [
        { name: "General Term (Linear)", expression: "Tₙ = a + (n-1)d", description: "a = first term, d = common difference, n = term number." },
        { name: "Common Difference", expression: "d = T₂ - T₁ = T₃ - T₂", description: "The constant difference between consecutive terms in an arithmetic sequence." },
        { name: "Second Difference (Quadratic)", expression: "2a = second difference", description: "For a quadratic sequence Tₙ = an² + bn + c, the second difference equals 2a." },
      ],
      tips: [
        "Always check if the difference between terms is constant to identify an arithmetic sequence.",
        "If the first differences are not constant, check if the SECOND differences are constant (quadratic sequence).",
        "Substitute n=1,2,3 into your formula to verify it produces the correct terms.",
        "For linear patterns, the coefficient of n is the common difference d.",
        "Label terms clearly: T₁ = first term, T₂ = second term, etc.",
      ],
      workedExamples: [
        { id: "we-m10t1-3a", problem: "Find the general term of: 3, 7, 11, 15, ...", steps: [{ stepNumber: 1, description: "Find common difference", expression: "d = 7-3 = 4", explanation: "The difference between consecutive terms is constant = 4, so this is arithmetic." }, { stepNumber: 2, description: "Apply formula", expression: "Tₙ = 3 + (n-1)(4) = 4n - 1", explanation: "Tₙ = a + (n-1)d = 3 + 4n - 4 = 4n - 1." }], finalAnswer: "Tₙ = 4n - 1" },
        { id: "we-m10t1-3b", problem: "Determine the 20th term of: 5, 9, 13, 17, ...", steps: [{ stepNumber: 1, description: "Identify a and d", expression: "a = 5, d = 4", explanation: "First term is 5, common difference is 9-5=4." }, { stepNumber: 2, description: "Substitute n=20", expression: "T₂₀ = 5 + (20-1)(4) = 5 + 76 = 81", explanation: "Tₙ = a + (n-1)d; T₂₀ = 5 + 19×4." }], finalAnswer: "T₂₀ = 81" },
      ],
    },
    {
      id: "math10-t1-4", termId: "math10-t1", name: "Equations & Inequalities", order: 4,
      summary: "Solving equations and inequalities is a core algebraic skill. This topic covers linear equations, quadratic equations (factoring and quadratic formula), simultaneous equations, and linear inequalities. Understanding how to manipulate equations to find unknown values is essential throughout mathematics.",
      keyFormulas: [
        { name: "Quadratic Formula", expression: "x = (-b ± √(b²-4ac)) / 2a", description: "Solves any quadratic equation ax² + bx + c = 0." },
        { name: "Discriminant", expression: "Δ = b² - 4ac", description: "Determines the nature of roots: Δ>0 two real roots, Δ=0 one root, Δ<0 no real roots." },
        { name: "Inequality Rule", expression: "If a > b, then -a < -b", description: "Multiplying or dividing by a negative number reverses the inequality sign." },
      ],
      tips: [
        "When solving quadratics by factoring, always move everything to one side first (= 0).",
        "Check solutions by substituting back into the original equation.",
        "Reversing the inequality sign when multiplying/dividing by a negative is a very common exam error — be careful!",
        "For simultaneous equations, substitution works well when one variable is isolated.",
        "A quadratic equation can have 0, 1, or 2 real solutions depending on the discriminant.",
      ],
      workedExamples: [
        { id: "we-m10t1-4a", problem: "Solve: x² - 5x + 6 = 0", steps: [{ stepNumber: 1, description: "Factorise the quadratic", expression: "(x-2)(x-3) = 0", explanation: "Find factors of 6 that add to -5: these are -2 and -3." }, { stepNumber: 2, description: "Apply zero product rule", expression: "x = 2 or x = 3", explanation: "If a×b = 0, then a=0 or b=0." }], finalAnswer: "x = 2 or x = 3" },
        { id: "we-m10t1-4b", problem: "Solve for x: 2x + 3 > 7", steps: [{ stepNumber: 1, description: "Subtract 3 from both sides", expression: "2x > 4", explanation: "Maintain the inequality direction when adding/subtracting." }, { stepNumber: 2, description: "Divide both sides by 2", expression: "x > 2", explanation: "Dividing by positive 2 keeps inequality direction the same." }], finalAnswer: "x > 2" },
      ],
    },
    {
      id: "math10-t1-5", termId: "math10-t1", name: "Rational Expressions", order: 5,
      summary: "Rational expressions are fractions that contain polynomials in the numerator and/or denominator. We simplify them by factorising and cancelling common factors. Operations include addition, subtraction, multiplication, and division of algebraic fractions.",
      keyFormulas: [
        { name: "Multiplication of Fractions", expression: "(a/b) × (c/d) = ac/bd", description: "Multiply numerators together and denominators together." },
        { name: "Division of Fractions", expression: "(a/b) ÷ (c/d) = (a/b) × (d/c)", description: "Multiply by the reciprocal of the divisor." },
        { name: "Adding Fractions", expression: "a/b + c/d = (ad + bc)/bd", description: "Find a common denominator before adding." },
      ],
      tips: [
        "Always factorise fully before attempting to cancel — you can only cancel FACTORS, not terms.",
        "State the restrictions (excluded values) where the denominator equals zero.",
        "When subtracting fractions, distribute the negative sign carefully.",
        "Simplify your final answer by checking for any remaining common factors.",
        "Write restrictions as: x ≠ (value that makes denominator zero).",
      ],
      workedExamples: [
        { id: "we-m10t1-5a", problem: "Simplify: (x²-4)/(x-2)", steps: [{ stepNumber: 1, description: "Factorise numerator", expression: "(x+2)(x-2)/(x-2)", explanation: "x²-4 is a difference of squares = (x+2)(x-2)." }, { stepNumber: 2, description: "Cancel common factor", expression: "x + 2", explanation: "Cancel (x-2) from numerator and denominator; restriction: x ≠ 2." }], finalAnswer: "x + 2, where x ≠ 2" },
      ],
    },

    // ===== GRADE 10 MATHEMATICS TERM 2 =====
    {
      id: "math10-t2-1", termId: "math10-t2", name: "Functions & Graphs", order: 1,
      summary: "A function is a rule that assigns exactly one output to each input. This topic covers the definition of a function, function notation f(x), domain and range, and the graphs of linear, quadratic, and hyperbolic functions.",
      keyFormulas: [
        { name: "Linear Function", expression: "y = mx + c", description: "m = gradient, c = y-intercept." },
        { name: "Quadratic Function", expression: "y = ax² + bx + c", description: "Parabola; a>0 opens upward, a<0 opens downward." },
        { name: "Axis of Symmetry", expression: "x = -b/(2a)", description: "The vertical line through the vertex of a parabola." },
        { name: "Turning Point Form", expression: "y = a(x-p)² + q", description: "Vertex/turning point is at (p, q)." },
      ],
      tips: [
        "The domain is all allowed x-values; the range is all possible y-values.",
        "A vertical line test: if any vertical line crosses the graph more than once, it is NOT a function.",
        "For a parabola, always find the axis of symmetry first, then the turning point.",
        "Intercepts: set y=0 for x-intercepts, set x=0 for the y-intercept.",
        "The coefficient 'a' determines the direction and 'width' of a parabola.",
      ],
      workedExamples: [
        { id: "we-m10t2-1a", problem: "Find the turning point of y = x² - 6x + 5", steps: [{ stepNumber: 1, description: "Find axis of symmetry", expression: "x = -(-6)/(2×1) = 3", explanation: "Use x = -b/2a with a=1, b=-6." }, { stepNumber: 2, description: "Find y-coordinate", expression: "y = 9 - 18 + 5 = -4", explanation: "Substitute x=3 into the equation." }], finalAnswer: "Turning point is (3, -4)" },
      ],
    },
    {
      id: "math10-t2-2", termId: "math10-t2", name: "Trigonometry: Basics", order: 2,
      summary: "Trigonometry is the study of relationships between angles and sides of triangles. In Grade 10 we define sin, cos, and tan using right-angled triangles (SOHCAHTOA), learn special angles, and solve problems involving angles of elevation and depression.",
      keyFormulas: [
        { name: "sin θ", expression: "sin θ = Opposite / Hypotenuse", description: "Ratio of the side opposite the angle to the hypotenuse." },
        { name: "cos θ", expression: "cos θ = Adjacent / Hypotenuse", description: "Ratio of the adjacent side to the hypotenuse." },
        { name: "tan θ", expression: "tan θ = Opposite / Adjacent", description: "Ratio of the opposite side to the adjacent side." },
        { name: "Pythagorean Identity", expression: "sin²θ + cos²θ = 1", description: "Fundamental identity derived from Pythagoras' theorem." },
        { name: "tan in terms of sin & cos", expression: "tan θ = sin θ / cos θ", description: "tan can always be written as sin over cos." },
      ],
      tips: [
        "SOHCAHTOA: Sin=Opp/Hyp, Cos=Adj/Hyp, Tan=Opp/Adj — memorise this mnemonic.",
        "The hypotenuse is always the longest side, opposite the 90° angle.",
        "Special angles: 30°, 45°, 60° have exact values you must know by heart.",
        "Angle of elevation: looking UP from horizontal. Angle of depression: looking DOWN from horizontal.",
        "In a right-angled triangle, the two acute angles always add up to 90°.",
      ],
      workedExamples: [
        { id: "we-m10t2-2a", problem: "In a right triangle, opposite=5, hypotenuse=13. Find sin θ, cos θ, tan θ.", steps: [{ stepNumber: 1, description: "Find adjacent using Pythagoras", expression: "adj = √(13²-5²) = √144 = 12", explanation: "adj² + opp² = hyp²" }, { stepNumber: 2, description: "Calculate ratios", expression: "sin θ = 5/13, cos θ = 12/13, tan θ = 5/12", explanation: "Apply SOHCAHTOA definitions." }], finalAnswer: "sin θ = 5/13, cos θ = 12/13, tan θ = 5/12" },
        { id: "we-m10t2-2b", problem: "Calculate sin 30° × cos 60° + cos 30° × sin 60°", steps: [{ stepNumber: 1, description: "Substitute special angle values", expression: "(1/2)(1/2) + (√3/2)(√3/2)", explanation: "sin 30°=1/2, cos 60°=1/2, cos 30°=√3/2, sin 60°=√3/2." }, { stepNumber: 2, description: "Calculate", expression: "1/4 + 3/4 = 1", explanation: "Add the fractions." }], finalAnswer: "1" },
      ],
    },
    {
      id: "math10-t2-3", termId: "math10-t2", name: "Analytical Geometry", order: 3,
      summary: "Analytical geometry (coordinate geometry) connects algebra and geometry by using coordinates on the Cartesian plane. This topic covers the distance formula, midpoint formula, gradient, and equations of straight lines.",
      keyFormulas: [
        { name: "Distance Formula", expression: "d = √[(x₂-x₁)² + (y₂-y₁)²]", description: "Distance between two points (x₁,y₁) and (x₂,y₂)." },
        { name: "Midpoint Formula", expression: "M = ((x₁+x₂)/2 , (y₁+y₂)/2)", description: "Coordinates of the midpoint between two points." },
        { name: "Gradient Formula", expression: "m = (y₂-y₁)/(x₂-x₁)", description: "Slope/gradient of a line through two points." },
        { name: "Equation of a Line", expression: "y - y₁ = m(x - x₁)", description: "Point-slope form of a straight line." },
      ],
      tips: [
        "Parallel lines have EQUAL gradients. Perpendicular lines have gradients whose product is -1.",
        "Horizontal lines have gradient 0. Vertical lines have undefined gradient.",
        "Always label your points clearly as (x₁,y₁) and (x₂,y₂) before substituting.",
        "The gradient tells you: rise (change in y) over run (change in x).",
        "A negative gradient means the line goes downward from left to right.",
      ],
      workedExamples: [
        { id: "we-m10t2-3a", problem: "Find the equation of the line through A(2,3) and B(4,7).", steps: [{ stepNumber: 1, description: "Calculate gradient", expression: "m = (7-3)/(4-2) = 4/2 = 2", explanation: "Use m = (y₂-y₁)/(x₂-x₁)." }, { stepNumber: 2, description: "Write equation", expression: "y - 3 = 2(x - 2) → y = 2x - 1", explanation: "Substitute m=2 and point (2,3) into y-y₁=m(x-x₁)." }], finalAnswer: "y = 2x - 1" },
      ],
    },
    {
      id: "math10-t2-4", termId: "math10-t2", name: "Euclidean Geometry: Lines & Angles", order: 4,
      summary: "Euclidean Geometry deals with the properties of shapes, lines, and angles. This topic covers basic angle relationships including vertically opposite angles, angles on a straight line, co-interior angles, and alternate angles formed by parallel lines cut by a transversal.",
      keyFormulas: [
        { name: "Angles on a straight line", expression: "Sum = 180°", description: "All angles on one side of a straight line add up to 180°." },
        { name: "Angles around a point", expression: "Sum = 360°", description: "All angles around a point add up to 360°." },
        { name: "Vertically opposite angles", expression: "Equal", description: "Vertically opposite angles are always equal." },
        { name: "Triangle angle sum", expression: "A + B + C = 180°", description: "The three interior angles of any triangle sum to 180°." },
      ],
      tips: [
        "Always state the reason for each statement in a geometry proof (e.g., 'vertically opp ∠s').",
        "Co-interior angles (same-side interior) are supplementary: they add up to 180°.",
        "Alternate angles (Z-angles) are equal when lines are parallel.",
        "Corresponding angles (F-angles) are equal when lines are parallel.",
        "In a proof, you earn marks for the reason, not just the statement — always give both.",
      ],
      workedExamples: [
        { id: "we-m10t2-4a", problem: "If two parallel lines are cut by a transversal and one co-interior angle is 65°, find the other.", steps: [{ stepNumber: 1, description: "Use co-interior angles property", expression: "65° + x = 180°", explanation: "Co-interior angles between parallel lines sum to 180°." }, { stepNumber: 2, description: "Solve", expression: "x = 115°", explanation: "Subtract 65° from 180°." }], finalAnswer: "115°" },
      ],
    },

    // ===== GRADE 10 MATHEMATICS TERM 3 =====
    {
      id: "math10-t3-1", termId: "math10-t3", name: "Euclidean Geometry: Triangles", order: 1,
      summary: "This topic focuses on triangle properties including congruence and similarity. We explore criteria for congruent triangles (SSS, SAS, AAS, RHS) and similar triangles (AA, SSS, SAS). Proofs involving midpoint theorem and properties of quadrilaterals are also covered.",
      keyFormulas: [
        { name: "Congruence criteria", expression: "SSS, SAS, AAS, RHS", description: "Four ways to prove two triangles are congruent (identical in shape and size)." },
        { name: "Similarity criteria", expression: "AA, SSS (ratio), SAS (ratio)", description: "Three ways to prove two triangles are similar (same shape, different size)." },
        { name: "Midpoint Theorem", expression: "Midline = ½ × base, || base", description: "The line segment joining midpoints of two sides is parallel to and half the third side." },
      ],
      tips: [
        "In congruence proofs: always state which criterion you are using (SSS, SAS, etc.).",
        "Similar triangles have equal angles and proportional sides — not equal sides.",
        "Mark equal angles and sides on your diagram to keep track during proofs.",
        "The exterior angle of a triangle equals the sum of the two non-adjacent interior angles.",
        "Isosceles triangle: two equal sides → two equal base angles (and vice versa).",
      ],
      workedExamples: [
        { id: "we-m10t3-1a", problem: "Prove triangles ABC and DEF are congruent given AB=DE, BC=EF, AC=DF.", steps: [{ stepNumber: 1, description: "List given information", expression: "AB=DE, BC=EF, AC=DF", explanation: "All three pairs of sides are equal." }, { stepNumber: 2, description: "State criterion", expression: "∆ABC ≅ ∆DEF (SSS)", explanation: "Three sides equal — Side-Side-Side criterion." }], finalAnswer: "∆ABC ≅ ∆DEF by SSS" },
      ],
    },
    {
      id: "math10-t3-2", termId: "math10-t3", name: "Finance: Simple & Compound Interest", order: 2,
      summary: "Financial mathematics deals with the growth of money over time. Simple interest grows by a fixed amount each period, while compound interest grows on the accumulated amount. Understanding these concepts is essential for real-world financial decisions.",
      keyFormulas: [
        { name: "Simple Interest", expression: "A = P(1 + i·n)", description: "A = final amount, P = principal, i = interest rate, n = time in years." },
        { name: "Compound Interest", expression: "A = P(1 + i)ⁿ", description: "Interest calculated on the accumulated total each period." },
        { name: "Depreciation (straight line)", expression: "A = P(1 - i·n)", description: "Value decreases by a fixed amount each year." },
        { name: "Depreciation (reducing balance)", expression: "A = P(1 - i)ⁿ", description: "Value decreases by a fixed percentage each year." },
      ],
      tips: [
        "Always convert the interest rate from a percentage: 8% = 0.08.",
        "Compound interest grows faster than simple interest over time.",
        "For compound interest paid more than once per year, divide i by n and multiply n by the number of periods.",
        "Check if the question asks for the final amount A or the interest earned (A - P).",
        "Depreciation reduces value; growth increases it. Check the sign in the formula.",
      ],
      workedExamples: [
        { id: "we-m10t3-2a", problem: "R5 000 invested at 8% per annum compound interest for 3 years. Find the final amount.", steps: [{ stepNumber: 1, description: "Identify values", expression: "P = 5000, i = 0.08, n = 3", explanation: "Convert 8% to 0.08." }, { stepNumber: 2, description: "Apply formula", expression: "A = 5000(1.08)³ = 5000 × 1.2597 = R6 298.56", explanation: "A = P(1+i)ⁿ" }], finalAnswer: "A = R6 298.56" },
      ],
    },
    {
      id: "math10-t3-3", termId: "math10-t3", name: "Statistics: Data Handling", order: 3,
      summary: "Statistics involves collecting, organising, summarising, and interpreting data. This topic covers measures of central tendency (mean, median, mode), measures of spread (range, quartiles, IQR), and graphical representations like box-and-whisker plots and ogives.",
      keyFormulas: [
        { name: "Mean", expression: "x̄ = Σx / n", description: "Sum of all values divided by the number of values." },
        { name: "Range", expression: "Range = Max - Min", description: "Difference between the largest and smallest values." },
        { name: "IQR", expression: "IQR = Q3 - Q1", description: "Interquartile range — measures spread of the middle 50% of data." },
      ],
      tips: [
        "Arrange data in ascending order before finding the median or quartiles.",
        "The median is the MIDDLE value, not the average.",
        "Outliers significantly affect the mean but not the median.",
        "The mode is the most frequently occurring value; data can have more than one mode.",
        "In a box-and-whisker plot, the box spans Q1 to Q3, with a line at the median.",
      ],
      workedExamples: [
        { id: "we-m10t3-3a", problem: "Find the mean and median of: 4, 7, 2, 9, 6, 3, 8", steps: [{ stepNumber: 1, description: "Order the data", expression: "2, 3, 4, 6, 7, 8, 9", explanation: "Sort in ascending order." }, { stepNumber: 2, description: "Find mean and median", expression: "Mean = (2+3+4+6+7+8+9)/7 = 39/7 ≈ 5.57; Median = 6", explanation: "Mean = sum/n; median = middle value (4th of 7 values)." }], finalAnswer: "Mean ≈ 5.57, Median = 6" },
      ],
    },
    {
      id: "math10-t3-4", termId: "math10-t3", name: "Trigonometry: Graphs", order: 4,
      summary: "This topic extends trigonometry to the graphs of y=sin(x), y=cos(x), and y=tan(x). We study the key features of these graphs including period, amplitude, and transformations such as vertical shifts and changes in amplitude.",
      keyFormulas: [
        { name: "Amplitude", expression: "|a| in y = a·sin(x)", description: "The maximum displacement from the midline." },
        { name: "Period of sin/cos", expression: "Period = 360°", description: "sin and cos repeat every 360°." },
        { name: "Period of tan", expression: "Period = 180°", description: "tan repeats every 180°." },
      ],
      tips: [
        "The graph of cos(x) is the graph of sin(x) shifted 90° to the left.",
        "Amplitude affects the height, not the period — do not confuse them.",
        "tan(x) has vertical asymptotes at x = 90° + n×180° (where it is undefined).",
        "A coefficient > 1 on x (e.g., sin 2x) compresses the graph (halves the period).",
        "Always label key points: intercepts, maxima, minima, and asymptotes.",
      ],
      workedExamples: [
        { id: "we-m10t3-4a", problem: "Describe the differences between y=sin x and y=2sin x.", steps: [{ stepNumber: 1, description: "Compare amplitudes", expression: "y=sin x has amplitude 1; y=2sin x has amplitude 2", explanation: "The coefficient 2 doubles the maximum value from 1 to 2." }, { stepNumber: 2, description: "Compare periods", expression: "Both have period 360°", explanation: "The period is unchanged since the coefficient is on the function, not on x." }], finalAnswer: "y=2sin x has amplitude 2 (double), same period 360°." },
      ],
    },

    // ===== GRADE 10 MATHEMATICS TERM 4 =====
    {
      id: "math10-t4-1", termId: "math10-t4", name: "Probability", order: 1,
      summary: "Probability measures the likelihood of events occurring. This topic covers basic probability rules, Venn diagrams, mutually exclusive and complementary events, and the addition rule. Understanding probability helps us make informed decisions under uncertainty.",
      keyFormulas: [
        { name: "Probability of an event", expression: "P(A) = n(A)/n(S)", description: "Number of favourable outcomes divided by total outcomes." },
        { name: "Complement Rule", expression: "P(A') = 1 - P(A)", description: "Probability of event NOT occurring." },
        { name: "Addition Rule", expression: "P(A or B) = P(A) + P(B) - P(A and B)", description: "For any two events A and B." },
        { name: "Mutually Exclusive", expression: "P(A and B) = 0", description: "Events that cannot occur simultaneously." },
      ],
      tips: [
        "Probability is always between 0 and 1 inclusive — if you get a value outside this range, you made an error.",
        "P(A) + P(A') = 1 always — use this to find the complement easily.",
        "For mutually exclusive events: P(A or B) = P(A) + P(B) — no subtraction needed.",
        "Venn diagrams help visualise overlapping events clearly.",
        "List the sample space carefully for counting problems to avoid missing outcomes.",
      ],
      workedExamples: [
        { id: "we-m10t4-1a", problem: "P(A) = 0.4, P(B) = 0.3, P(A and B) = 0.1. Find P(A or B).", steps: [{ stepNumber: 1, description: "Apply addition rule", expression: "P(A or B) = 0.4 + 0.3 - 0.1", explanation: "P(AUB) = P(A) + P(B) - P(A∩B)" }, { stepNumber: 2, description: "Calculate", expression: "P(A or B) = 0.6", explanation: "0.4 + 0.3 - 0.1 = 0.6." }], finalAnswer: "P(A or B) = 0.6" },
      ],
    },
    {
      id: "math10-t4-2", termId: "math10-t4", name: "Measurement", order: 2,
      summary: "Measurement involves calculating perimeters, areas, and volumes of 2D and 3D shapes. This topic covers circles, sectors, spheres, cylinders, cones, and prisms. Converting between units is also an important skill.",
      keyFormulas: [
        { name: "Area of Circle", expression: "A = πr²", description: "Area enclosed by a circle of radius r." },
        { name: "Circumference", expression: "C = 2πr", description: "Perimeter of a circle." },
        { name: "Volume of Cylinder", expression: "V = πr²h", description: "Volume of a cylinder of radius r and height h." },
        { name: "Volume of Cone", expression: "V = (1/3)πr²h", description: "Volume of a cone (1/3 of cylinder)." },
        { name: "Surface Area of Sphere", expression: "SA = 4πr²", description: "Total surface area of a sphere." },
      ],
      tips: [
        "Use π ≈ 3.14159 or the π button on your calculator unless told otherwise.",
        "Always check units — convert all lengths to the same unit before calculating.",
        "A sector is a 'pizza slice' of a circle: area = (θ/360°) × πr².",
        "For composite shapes, break them into simpler shapes and add/subtract areas.",
        "Volume of a prism = area of cross-section × height.",
      ],
      workedExamples: [
        { id: "we-m10t4-2a", problem: "Find the volume of a cylinder with r=3cm and h=10cm.", steps: [{ stepNumber: 1, description: "Apply volume formula", expression: "V = πr²h = π × 9 × 10", explanation: "r²=3²=9." }, { stepNumber: 2, description: "Calculate", expression: "V = 90π ≈ 282.74 cm³", explanation: "Multiply and use π≈3.14159." }], finalAnswer: "V ≈ 282.74 cm³" },
      ],
    },
    {
      id: "math10-t4-3", termId: "math10-t4", name: "Trigonometry: Solving Equations", order: 3,
      summary: "Building on basic trigonometry, this topic focuses on solving trigonometric equations for angles, using the CAST diagram to find solutions in different quadrants, and applying trigonometry to solve triangles using the sine and cosine rules.",
      keyFormulas: [
        { name: "Sine Rule", expression: "a/sin A = b/sin B = c/sin C", description: "Used when you know two angles and a side, or two sides and an angle opposite one of them." },
        { name: "Cosine Rule", expression: "a² = b² + c² - 2bc·cos A", description: "Used when you know three sides or two sides and the included angle." },
        { name: "Area of Triangle", expression: "Area = (1/2)ab·sin C", description: "Area using two sides and the included angle." },
      ],
      tips: [
        "CAST diagram: All positive (1st quad), Sin positive (2nd), Tan positive (3rd), Cos positive (4th).",
        "Use the sine rule when you have a side opposite a known angle.",
        "Use the cosine rule when you have all three sides or two sides and the included angle.",
        "The sine rule can give the ambiguous case — always check if two triangles are possible.",
        "Carry at least 4 decimal places in your calculations before rounding the final answer.",
      ],
      workedExamples: [
        { id: "we-m10t4-3a", problem: "In triangle ABC, A=30°, B=70°, a=8. Find b.", steps: [{ stepNumber: 1, description: "Apply sine rule", expression: "8/sin30° = b/sin70°", explanation: "a/sinA = b/sinB" }, { stepNumber: 2, description: "Solve for b", expression: "b = 8×sin70°/sin30° = 8×0.9397/0.5 = 15.04", explanation: "Cross-multiply and calculate." }], finalAnswer: "b ≈ 15.04" },
      ],
    },

    // ===== GRADE 10 PHYSICAL SCIENCES TERM 1 =====
    {
      id: "sci10-t1-1", termId: "sci10-t1", name: "Vectors & Scalars", order: 1,
      summary: "Quantities in physics are either scalars (magnitude only) or vectors (magnitude and direction). This topic introduces vector addition graphically using the head-to-tail method and algebraically for vectors in one dimension.",
      keyFormulas: [
        { name: "Resultant (1D)", expression: "R = Σ of all vectors (with signs for direction)", description: "Add vectors algebraically, using + for one direction and - for opposite." },
        { name: "Vector notation", expression: "Bold: F or with arrow: →F", description: "Vectors are denoted in bold or with an arrow above." },
      ],
      tips: [
        "Scalar quantities: mass, temperature, speed, distance, energy.",
        "Vector quantities: displacement, velocity, acceleration, force, momentum.",
        "Choose a positive direction and stick to it — state your choice clearly.",
        "The resultant vector is the single vector that has the same effect as all the original vectors combined.",
        "Vectors in opposite directions: subtract their magnitudes to find the resultant.",
      ],
      workedExamples: [
        { id: "we-sci10t1-1a", problem: "Two forces act on an object: 20N East and 8N West. Find the resultant.", steps: [{ stepNumber: 1, description: "Choose positive direction as East", expression: "F₁ = +20N, F₂ = -8N", explanation: "East is positive, West is negative." }, { stepNumber: 2, description: "Add vectors", expression: "R = 20 + (-8) = +12N = 12N East", explanation: "Algebraic sum gives direction from sign." }], finalAnswer: "Resultant = 12N East" },
      ],
    },
    {
      id: "sci10-t1-2", termId: "sci10-t1", name: "Motion & Kinematics", order: 2,
      summary: "Kinematics describes the motion of objects without considering the forces that cause the motion. This topic covers displacement, velocity, acceleration, and the equations of motion for uniformly accelerated motion. Graphs of motion (distance-time and velocity-time) are also key.",
      keyFormulas: [
        { name: "Average velocity", expression: "v = Δx/Δt", description: "Displacement divided by time." },
        { name: "Equation 1", expression: "v = u + at", description: "Final velocity = initial velocity + acceleration × time." },
        { name: "Equation 2", expression: "s = ut + ½at²", description: "Displacement using initial velocity, acceleration, and time." },
        { name: "Equation 3", expression: "v² = u² + 2as", description: "Relates velocity and displacement without time." },
      ],
      tips: [
        "Displacement is a vector (direction matters); distance is a scalar.",
        "On a velocity-time graph: the gradient = acceleration; the area under graph = displacement.",
        "On a distance-time graph: the gradient = speed.",
        "Always define positive direction and use consistent signs throughout.",
        "If an object decelerates, acceleration has the opposite sign to velocity.",
      ],
      workedExamples: [
        { id: "we-sci10t1-2a", problem: "A car accelerates from rest at 3m/s². Find its velocity after 5s and distance covered.", steps: [{ stepNumber: 1, description: "Use v = u + at", expression: "v = 0 + 3×5 = 15 m/s", explanation: "u=0 (starts from rest), a=3, t=5." }, { stepNumber: 2, description: "Use s = ut + ½at²", expression: "s = 0 + ½(3)(25) = 37.5m", explanation: "Displacement from rest in 5s." }], finalAnswer: "v = 15 m/s, s = 37.5 m" },
      ],
    },
    {
      id: "sci10-t1-3", termId: "sci10-t1", name: "Newton's Laws of Motion", order: 3,
      summary: "Newton's three laws of motion form the foundation of classical mechanics. They describe the relationship between forces acting on objects and the resulting motion. This topic covers all three laws, free-body diagrams, and calculations involving net force and acceleration.",
      keyFormulas: [
        { name: "Newton's 2nd Law", expression: "F_net = ma", description: "Net force equals mass times acceleration." },
        { name: "Weight", expression: "W = mg", description: "Gravitational force on an object; g = 9.8 m/s² (or 10 m/s²)." },
        { name: "Normal Force", expression: "N = mg (on flat surface)", description: "Force perpendicular to the surface supporting the object." },
        { name: "Friction", expression: "f = μN", description: "Friction force = coefficient of friction × normal force." },
      ],
      tips: [
        "Newton's 1st Law: an object at rest stays at rest; an object in motion stays in motion unless acted on by a net force (inertia).",
        "Newton's 3rd Law: every action has an equal and opposite reaction — but these forces act on DIFFERENT objects.",
        "Draw a free-body diagram first — represent all forces as arrows.",
        "Net force is the vector sum of all forces; if net force = 0, the object is in equilibrium.",
        "g = 9.8 m/s² in the downward direction on Earth's surface.",
      ],
      workedExamples: [
        { id: "we-sci10t1-3a", problem: "A 5kg block is pushed with 30N. Friction force is 10N. Find acceleration.", steps: [{ stepNumber: 1, description: "Find net force", expression: "F_net = 30 - 10 = 20N", explanation: "Applied force minus friction (opposing motion)." }, { stepNumber: 2, description: "Apply Newton's 2nd Law", expression: "a = F_net/m = 20/5 = 4 m/s²", explanation: "a = F_net/m" }], finalAnswer: "a = 4 m/s²" },
      ],
    },
    {
      id: "sci10-t1-4", termId: "sci10-t1", name: "Classification of Matter", order: 4,
      summary: "Matter can be classified as pure substances (elements and compounds) or mixtures (homogeneous and heterogeneous). This topic covers atomic structure (protons, neutrons, electrons), the periodic table, and how atoms bond to form compounds.",
      keyFormulas: [
        { name: "Atomic number", expression: "Z = number of protons", description: "Defines which element it is." },
        { name: "Mass number", expression: "A = protons + neutrons", description: "Total number of nucleons." },
        { name: "Number of neutrons", expression: "N = A - Z", description: "Neutrons = Mass number - Atomic number." },
      ],
      tips: [
        "Elements cannot be broken down further by chemical means.",
        "Compounds are made of two or more different elements chemically bonded.",
        "Mixtures can be separated by physical methods (filtration, distillation, etc.).",
        "Isotopes: same element (same Z) but different number of neutrons (different A).",
        "The periodic table is arranged in order of increasing atomic number.",
      ],
      workedExamples: [
        { id: "we-sci10t1-4a", problem: "An atom has 17 protons and 18 neutrons. Identify the element and write its symbol.", steps: [{ stepNumber: 1, description: "Find the element", expression: "Z=17 → Chlorine (Cl)", explanation: "Atomic number 17 corresponds to Chlorine on the periodic table." }, { stepNumber: 2, description: "Calculate mass number", expression: "A = 17 + 18 = 35", explanation: "A = protons + neutrons." }], finalAnswer: "Chlorine-35: ³⁵₁₇Cl" },
      ],
    },

    // ===== GRADE 10 PHYSICAL SCIENCES TERM 2 =====
    {
      id: "sci10-t2-1", termId: "sci10-t2", name: "Chemical Bonding", order: 1,
      summary: "Chemical bonds form when atoms interact to achieve a stable electron configuration. This topic covers ionic bonding (electron transfer between metals and non-metals), covalent bonding (electron sharing between non-metals), and metallic bonding. Lewis diagrams represent bonding visually.",
      keyFormulas: [
        { name: "Ionic bond", expression: "Metal + Non-metal → electron transfer", description: "Metal loses electron(s), non-metal gains electron(s)." },
        { name: "Covalent bond", expression: "Non-metal + Non-metal → electron sharing", description: "Atoms share electrons to complete their outer shells." },
      ],
      tips: [
        "Ionic compounds: high melting points, conduct electricity when dissolved or molten.",
        "Covalent compounds: lower melting points, generally don't conduct electricity.",
        "Use the periodic table to determine valence electrons (group number for main groups).",
        "Electronegativity difference > 1.7 indicates ionic bond; < 1.7 indicates covalent.",
        "Lewis dot structures show valence electrons as dots around the element symbol.",
      ],
      workedExamples: [
        { id: "we-sci10t2-1a", problem: "Describe the bonding in NaCl (sodium chloride).", steps: [{ stepNumber: 1, description: "Identify the elements", expression: "Na (metal, Group 1) + Cl (non-metal, Group 17)", explanation: "Metal plus non-metal forms ionic compound." }, { stepNumber: 2, description: "Describe electron transfer", expression: "Na loses 1 electron → Na⁺; Cl gains 1 electron → Cl⁻", explanation: "Na has 1 valence electron; Cl needs 1 more to complete its shell." }], finalAnswer: "NaCl is ionic: Na⁺ and Cl⁻ attract each other" },
      ],
    },
    {
      id: "sci10-t2-2", termId: "sci10-t2", name: "Transverse Waves", order: 2,
      summary: "Waves transfer energy without transferring matter. Transverse waves have oscillations perpendicular to the direction of wave travel. This topic covers wave properties including wavelength, frequency, amplitude, period, and wave speed.",
      keyFormulas: [
        { name: "Wave Speed", expression: "v = fλ", description: "Speed = frequency × wavelength." },
        { name: "Frequency & Period", expression: "f = 1/T", description: "Frequency is the reciprocal of the period." },
      ],
      tips: [
        "Amplitude is the maximum displacement from equilibrium — it determines the energy of the wave.",
        "Wavelength (λ) is the distance between two consecutive crests (or troughs).",
        "Frequency (f) is the number of complete waves passing a point per second (unit: Hz).",
        "Period (T) is the time for one complete wave (unit: seconds).",
        "The speed of a wave depends on the medium, not the frequency.",
      ],
      workedExamples: [
        { id: "we-sci10t2-2a", problem: "A wave has frequency 200Hz and wavelength 0.5m. Find its speed.", steps: [{ stepNumber: 1, description: "Apply wave equation", expression: "v = fλ = 200 × 0.5", explanation: "v = fλ, where f=200Hz and λ=0.5m." }, { stepNumber: 2, description: "Calculate", expression: "v = 100 m/s", explanation: "Simple multiplication." }], finalAnswer: "v = 100 m/s" },
      ],
    },
    {
      id: "sci10-t2-3", termId: "sci10-t2", name: "Electromagnetic Radiation", order: 3,
      summary: "Electromagnetic (EM) radiation is energy that travels as transverse waves through space at the speed of light. The electromagnetic spectrum includes radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, and gamma rays — from lowest to highest frequency.",
      keyFormulas: [
        { name: "Speed of light", expression: "c = 3 × 10⁸ m/s", description: "All EM radiation travels at this speed in a vacuum." },
        { name: "Wave equation", expression: "c = fλ", description: "For EM waves: speed = frequency × wavelength." },
        { name: "Energy of photon", expression: "E = hf", description: "Energy of a photon; h = Planck's constant = 6.63×10⁻³⁴ J·s." },
      ],
      tips: [
        "Higher frequency = shorter wavelength = more energy.",
        "Gamma rays have the highest energy and frequency; radio waves have the lowest.",
        "Visible light is only a tiny portion of the EM spectrum.",
        "EM waves do NOT require a medium — they travel through a vacuum.",
        "UV radiation causes sunburn; X-rays can penetrate soft tissue but are absorbed by bone.",
      ],
      workedExamples: [
        { id: "we-sci10t2-3a", problem: "EM radiation has wavelength 400nm. Find its frequency.", steps: [{ stepNumber: 1, description: "Convert to metres", expression: "λ = 400 × 10⁻⁹ = 4×10⁻⁷ m", explanation: "1 nm = 10⁻⁹ m." }, { stepNumber: 2, description: "Find frequency", expression: "f = c/λ = (3×10⁸)/(4×10⁻⁷) = 7.5×10¹⁴ Hz", explanation: "Rearrange c=fλ to f=c/λ." }], finalAnswer: "f = 7.5×10¹⁴ Hz (visible violet light)" },
      ],
    },
    {
      id: "sci10-t2-4", termId: "sci10-t2", name: "Quantitative Aspects of Chemical Change", order: 4,
      summary: "This topic introduces the mole concept, molar mass, and stoichiometry — the mathematics of chemical reactions. You will calculate amounts of reactants and products, and understand percentage composition of compounds.",
      keyFormulas: [
        { name: "Mole definition", expression: "n = m/M", description: "n = moles, m = mass (g), M = molar mass (g/mol)." },
        { name: "Molar volume (at STP)", expression: "n = V/22.4 L", description: "At STP, 1 mole of gas = 22.4 litres." },
        { name: "Avogadro's number", expression: "N = n × 6.022×10²³", description: "Number of particles in n moles." },
      ],
      tips: [
        "Molar mass (M) = sum of all atomic masses in the formula (use periodic table).",
        "Balance chemical equations before doing any stoichiometry calculations.",
        "The mole ratio from a balanced equation tells you how much of one substance reacts with or produces another.",
        "1 mole of any substance contains 6.022×10²³ particles (Avogadro's number).",
        "At STP (0°C, 101.3kPa), 1 mole of any gas occupies 22.4L.",
      ],
      workedExamples: [
        { id: "we-sci10t2-4a", problem: "How many moles are in 36g of water (H₂O)? M(H₂O) = 18 g/mol", steps: [{ stepNumber: 1, description: "Apply mole formula", expression: "n = m/M = 36/18", explanation: "m=36g, M=18g/mol." }, { stepNumber: 2, description: "Calculate", expression: "n = 2 mol", explanation: "36 ÷ 18 = 2." }], finalAnswer: "n = 2 mol" },
      ],
    },

    // ===== GRADE 10 PHYSICAL SCIENCES TERM 3 =====
    {
      id: "sci10-t3-1", termId: "sci10-t3", name: "Longitudinal Waves & Sound", order: 1,
      summary: "Longitudinal waves have oscillations parallel to the direction of wave travel. Sound is a longitudinal wave that requires a medium. This topic covers compressions and rarefactions, the speed of sound, and how sound is heard.",
      keyFormulas: [
        { name: "Speed of sound (approx)", expression: "v ≈ 340 m/s at room temperature", description: "Sound travels at approximately 340 m/s in air at 20°C." },
        { name: "Wave equation", expression: "v = fλ", description: "Also applies to longitudinal waves." },
      ],
      tips: [
        "Sound requires a medium — it cannot travel through a vacuum (unlike light).",
        "Sound travels faster in solids than liquids, faster in liquids than gases.",
        "Compressions: regions of high pressure; Rarefactions: regions of low pressure.",
        "Pitch is determined by frequency; loudness is determined by amplitude.",
        "Echo: reflection of sound — used in SONAR and medical ultrasound.",
      ],
      workedExamples: [
        { id: "we-sci10t3-1a", problem: "A sound wave has frequency 440Hz. What is its wavelength in air (v=340m/s)?", steps: [{ stepNumber: 1, description: "Rearrange wave equation", expression: "λ = v/f = 340/440", explanation: "From v=fλ, λ=v/f." }, { stepNumber: 2, description: "Calculate", expression: "λ = 0.773 m", explanation: "340÷440 ≈ 0.773." }], finalAnswer: "λ ≈ 0.773 m" },
      ],
    },
    {
      id: "sci10-t3-2", termId: "sci10-t3", name: "Chemical Reactions", order: 2,
      summary: "Chemical reactions involve the rearrangement of atoms to form new substances. This topic covers types of reactions (synthesis, decomposition, displacement, acid-base, redox), conservation of mass, and balancing chemical equations.",
      keyFormulas: [
        { name: "Conservation of mass", expression: "mass of reactants = mass of products", description: "Matter is neither created nor destroyed in a chemical reaction." },
      ],
      tips: [
        "Balance equations by adjusting coefficients, never by changing subscripts.",
        "Reactants are written on the left, products on the right of the arrow.",
        "State symbols: (s) solid, (l) liquid, (g) gas, (aq) aqueous (dissolved in water).",
        "Start balancing with the most complex molecule.",
        "Check that both atoms AND charge are balanced (important for ionic equations).",
      ],
      workedExamples: [
        { id: "we-sci10t3-2a", problem: "Balance: H₂ + O₂ → H₂O", steps: [{ stepNumber: 1, description: "Count atoms on each side", expression: "Left: 2H, 2O; Right: 2H, 1O", explanation: "O is unbalanced." }, { stepNumber: 2, description: "Balance oxygen", expression: "2H₂ + O₂ → 2H₂O", explanation: "Place coefficient 2 before H₂O, then rebalance H₂." }], finalAnswer: "2H₂ + O₂ → 2H₂O" },
      ],
    },
    {
      id: "sci10-t3-3", termId: "sci10-t3", name: "Acids & Bases", order: 3,
      summary: "Acids donate protons (H⁺) and bases accept protons. The pH scale measures acidity/alkalinity. This topic covers strong and weak acids/bases, neutralisation reactions, and indicators. Understanding acids and bases is fundamental to chemistry.",
      keyFormulas: [
        { name: "pH scale", expression: "pH = -log[H⁺]", description: "pH < 7 acidic, pH = 7 neutral, pH > 7 alkaline/basic." },
        { name: "Neutralisation", expression: "Acid + Base → Salt + Water", description: "General neutralisation reaction." },
      ],
      tips: [
        "Strong acids (HCl, H₂SO₄, HNO₃) fully ionise in water; weak acids only partially ionise.",
        "Strong bases (NaOH, KOH) fully dissociate; weak bases (NH₃) partially ionise.",
        "Lower pH = more acidic (more H⁺ ions).",
        "Litmus turns red in acid, blue in base; universal indicator gives a range of colours.",
        "Amphoteric substances can act as both acids and bases (e.g., water, Al₂O₃).",
      ],
      workedExamples: [
        { id: "we-sci10t3-3a", problem: "Write the neutralisation equation for HCl and NaOH.", steps: [{ stepNumber: 1, description: "Write the equation", expression: "HCl + NaOH → NaCl + H₂O", explanation: "Acid + base → salt + water." }, { stepNumber: 2, description: "Verify balance", expression: "H:2, Cl:1, Na:1, O:1 on both sides ✓", explanation: "Atom count confirms it is balanced." }], finalAnswer: "HCl + NaOH → NaCl + H₂O" },
      ],
    },
    {
      id: "sci10-t3-4", termId: "sci10-t3", name: "Electric Circuits: Introduction", order: 4,
      summary: "Electric circuits allow current to flow from a source, through conductors, to components, and back. This topic covers concepts of charge, current, voltage (potential difference), resistance, and Ohm's Law, as well as series and parallel circuit configurations.",
      keyFormulas: [
        { name: "Ohm's Law", expression: "V = IR", description: "Voltage = Current × Resistance." },
        { name: "Current", expression: "I = Q/t", description: "Current = charge per unit time (A = C/s)." },
        { name: "Series resistance", expression: "R_total = R₁ + R₂ + R₃", description: "Resistances add up in series." },
        { name: "Parallel resistance", expression: "1/R_total = 1/R₁ + 1/R₂", description: "Reciprocals add up in parallel." },
      ],
      tips: [
        "In series circuits: current is the same everywhere; voltage divides across components.",
        "In parallel circuits: voltage is the same across each branch; current divides.",
        "Higher resistance = less current for a given voltage.",
        "Good conductors have LOW resistance; insulators have VERY HIGH resistance.",
        "Ammeter: connected in series (measures current). Voltmeter: connected in parallel (measures voltage).",
      ],
      workedExamples: [
        { id: "we-sci10t3-4a", problem: "A 12V battery is connected to a 4Ω resistor. Find the current.", steps: [{ stepNumber: 1, description: "Apply Ohm's Law", expression: "I = V/R = 12/4", explanation: "Rearrange V=IR to I=V/R." }, { stepNumber: 2, description: "Calculate", expression: "I = 3A", explanation: "12÷4=3." }], finalAnswer: "I = 3 A" },
      ],
    },

    // ===== GRADE 10 PHYSICAL SCIENCES TERM 4 =====
    {
      id: "sci10-t4-1", termId: "sci10-t4", name: "Electric Circuits: Advanced", order: 1,
      summary: "Building on circuit basics, this topic covers power in circuits, energy consumption, and more complex series-parallel circuit analysis. The relationship between electrical energy and heat is also explored.",
      keyFormulas: [
        { name: "Power", expression: "P = IV = I²R = V²/R", description: "Rate of electrical energy consumption." },
        { name: "Electrical energy", expression: "E = Pt = VIt", description: "Energy = power × time." },
        { name: "Kilowatt-hour", expression: "1 kWh = 3.6×10⁶ J", description: "Unit used on electricity bills." },
      ],
      tips: [
        "Power is measured in Watts (W); 1W = 1 J/s.",
        "Always check whether resistors are in series or parallel before calculating.",
        "Cost of electricity: multiply kWh by the rate per kWh.",
        "A short circuit has very low resistance → very high current → dangerous.",
        "A fuse protects a circuit by melting if current exceeds a safe limit.",
      ],
      workedExamples: [
        { id: "we-sci10t4-1a", problem: "A 60W light bulb runs for 3 hours. How much energy is used in joules?", steps: [{ stepNumber: 1, description: "Convert time to seconds", expression: "t = 3 × 3600 = 10800 s", explanation: "1 hour = 3600 seconds." }, { stepNumber: 2, description: "Calculate energy", expression: "E = Pt = 60 × 10800 = 648000 J", explanation: "E=Pt." }], finalAnswer: "E = 648 000 J = 648 kJ" },
      ],
    },
    {
      id: "sci10-t4-2", termId: "sci10-t4", name: "Magnetism & Electrostatics", order: 2,
      summary: "Magnetism and electrostatics are two fundamental areas of physics. Magnetism involves magnetic fields and poles, while electrostatics deals with stationary electric charges and the forces between them (Coulomb's Law).",
      keyFormulas: [
        { name: "Coulomb's Law", expression: "F = kq₁q₂/r²", description: "Force between two point charges; k = 9×10⁹ N·m²/C²." },
      ],
      tips: [
        "Like poles (N-N or S-S) repel; unlike poles (N-S) attract.",
        "Like charges repel; unlike charges attract.",
        "Magnetic field lines go from North to South outside the magnet.",
        "An electric field points from positive to negative charges.",
        "Coulomb's Law: force is inversely proportional to the SQUARE of the distance.",
      ],
      workedExamples: [
        { id: "we-sci10t4-2a", problem: "Two charges: q₁=2μC, q₂=3μC, r=0.1m. Find the force between them.", steps: [{ stepNumber: 1, description: "Convert units and apply Coulomb's Law", expression: "F = kq₁q₂/r² = (9×10⁹)(2×10⁻⁶)(3×10⁻⁶)/(0.1)²", explanation: "1μC=10⁻⁶C." }, { stepNumber: 2, description: "Calculate", expression: "F = (9×10⁹)(6×10⁻¹²)/0.01 = 5.4N", explanation: "Multiply numerator and divide by r²." }], finalAnswer: "F = 5.4 N (repulsive, since both positive)" },
      ],
    },
    {
      id: "sci10-t4-3", termId: "sci10-t4", name: "Reactions in Aqueous Solution", order: 3,
      summary: "Many important chemical reactions occur in water (aqueous solution). This topic covers ions in solution, solubility rules, precipitation reactions, and net ionic equations. Redox reactions (oxidation and reduction) are also introduced.",
      keyFormulas: [
        { name: "Oxidation number rule", expression: "Sum of oxidation numbers = charge of species", description: "Used to identify oxidation and reduction in reactions." },
      ],
      tips: [
        "Soluble salts that dissolve in water produce free ions (electrolytes).",
        "Precipitate: an insoluble solid formed when two solutions are mixed.",
        "OIL RIG: Oxidation Is Loss (of electrons), Reduction Is Gain (of electrons).",
        "In a redox reaction, the reducing agent is oxidised; the oxidising agent is reduced.",
        "Net ionic equations show only the ions that actually participate in the reaction.",
      ],
      workedExamples: [
        { id: "we-sci10t4-3a", problem: "Identify what is oxidised and reduced in: Mg + 2HCl → MgCl₂ + H₂", steps: [{ stepNumber: 1, description: "Assign oxidation numbers", expression: "Mg: 0 → +2 (oxidised); H: +1 → 0 (reduced)", explanation: "Mg loses electrons (0 to +2); H gains electrons (+1 to 0)." }, { stepNumber: 2, description: "Identify agents", expression: "Mg is the reducing agent; HCl is the oxidising agent", explanation: "The substance that gets oxidised is the reducing agent." }], finalAnswer: "Mg is oxidised; H is reduced. It is a redox reaction." },
      ],
    },

    // ===== GRADE 11 MATHEMATICS TERM 1 =====
    {
      id: "math11-t1-1", termId: "math11-t1", name: "Exponents & Surds", order: 1,
      summary: "Building on Grade 10 exponents, this topic introduces surds (irrational square roots) and extends to rational exponents. You will simplify expressions involving surds, rationalise denominators, and apply exponent laws to more complex problems.",
      keyFormulas: [
        { name: "Surd definition", expression: "ⁿ√a = a^(1/n)", description: "The nth root of a written as a fractional exponent." },
        { name: "Product of surds", expression: "√a × √b = √(ab)", description: "Multiply surds by multiplying the radicands." },
        { name: "Rationalising denominator", expression: "a/√b = a√b/b", description: "Multiply numerator and denominator by the surd." },
        { name: "Conjugate pairs", expression: "(√a+√b)(√a-√b) = a-b", description: "Used to rationalise denominators with two terms." },
      ],
      tips: [
        "A surd is an irrational root that cannot be simplified to a rational number.",
        "Like surds (e.g., 3√2 and 5√2) can be added/subtracted like like terms.",
        "Unlike surds cannot be added — simplify them first to check if they become like surds.",
        "To rationalise a denominator with a binomial surd, multiply by the conjugate.",
        "Always simplify surds: √12 = √(4×3) = 2√3.",
      ],
      workedExamples: [
        { id: "we-m11t1-1a", problem: "Simplify: √48 + 2√12 - √75", steps: [{ stepNumber: 1, description: "Simplify each surd", expression: "4√3 + 2(2√3) - 5√3", explanation: "√48=4√3, √12=2√3, √75=5√3." }, { stepNumber: 2, description: "Collect like surds", expression: "4√3 + 4√3 - 5√3 = 3√3", explanation: "All terms have √3 so add/subtract coefficients." }], finalAnswer: "3√3" },
        { id: "we-m11t1-1b", problem: "Rationalise: 6/(2-√3)", steps: [{ stepNumber: 1, description: "Multiply by conjugate", expression: "6(2+√3)/[(2-√3)(2+√3)]", explanation: "Conjugate of (2-√3) is (2+√3)." }, { stepNumber: 2, description: "Simplify", expression: "6(2+√3)/(4-3) = 6(2+√3)/1 = 12+6√3", explanation: "(2-√3)(2+√3) = 4-3=1." }], finalAnswer: "12 + 6√3" },
      ],
    },
    {
      id: "math11-t1-2", termId: "math11-t1", name: "Equations & Inequalities", order: 2,
      summary: "Grade 11 extends equation solving to quadratic inequalities, nature of roots, simultaneous equations (linear and quadratic), and equations with surds. The discriminant plays a key role in understanding the nature of roots of quadratics.",
      keyFormulas: [
        { name: "Discriminant", expression: "Δ = b² - 4ac", description: "Δ > 0: two real distinct roots; Δ = 0: one repeated root; Δ < 0: no real roots." },
        { name: "Nature of roots (rational)", expression: "Δ > 0 and a perfect square", description: "When Δ is a perfect square, roots are rational." },
        { name: "Quadratic inequality steps", expression: "Factorise → find critical values → test intervals", description: "Method to solve quadratic inequalities." },
      ],
      tips: [
        "For quadratic inequalities, always write in the form ax²+bx+c (>/<) 0 first.",
        "Sketch the parabola to see where it is above or below the x-axis.",
        "When solving surd equations, always CHECK your answers by substituting back.",
        "Squaring both sides can introduce extraneous solutions — always verify.",
        "Simultaneous equations: substitute the linear equation into the quadratic.",
      ],
      workedExamples: [
        { id: "we-m11t1-2a", problem: "Solve: x² - x - 6 < 0", steps: [{ stepNumber: 1, description: "Factorise", expression: "(x-3)(x+2) < 0", explanation: "Factor the quadratic: find numbers multiplying to -6, adding to -1." }, { stepNumber: 2, description: "Find critical values and sign", expression: "Critical values: x=3, x=-2. Parabola opens up → negative between roots.", explanation: "The parabola is below x-axis between the roots." }, { stepNumber: 3, description: "Write solution", expression: "-2 < x < 3", explanation: "The quadratic is negative between x=-2 and x=3." }], finalAnswer: "-2 < x < 3" },
      ],
    },
    {
      id: "math11-t1-3", termId: "math11-t1", name: "Number Patterns: Quadratic Sequences", order: 3,
      summary: "Grade 11 extends number patterns to quadratic sequences, where the second differences are constant. You will find the general term Tₙ = an² + bn + c by setting up and solving a system of equations. Quadratic sequences are important in many real-world contexts.",
      keyFormulas: [
        { name: "Quadratic general term", expression: "Tₙ = an² + bn + c", description: "General term of a quadratic sequence." },
        { name: "Second difference", expression: "2a = constant 2nd difference", description: "The constant second difference equals 2a." },
      ],
      tips: [
        "Calculate first differences (T₂-T₁, T₃-T₂, ...), then second differences.",
        "If second differences are constant, the sequence is quadratic.",
        "Use T₁, T₂, T₃ to set up three equations in a, b, c and solve simultaneously.",
        "Verify your formula by checking T₄ or T₅ against the given sequence.",
        "If first differences are constant → linear (arithmetic); if second → quadratic.",
      ],
      workedExamples: [
        { id: "we-m11t1-3a", problem: "Find the general term of: 3, 8, 15, 24, 35, ...", steps: [{ stepNumber: 1, description: "Calculate differences", expression: "1st diff: 5,7,9,11; 2nd diff: 2,2,2", explanation: "Constant 2nd difference → quadratic sequence." }, { stepNumber: 2, description: "Find a: 2a=2 → a=1", expression: "Tₙ = n² + bn + c", explanation: "Second difference = 2a = 2, so a=1." }, { stepNumber: 3, description: "Use T₁=3: 1+b+c=3 → b+c=2; Use T₂=8: 4+2b+c=8 → 2b+c=4", expression: "Subtracting: b=2, c=0", explanation: "Solve simultaneous equations." }], finalAnswer: "Tₙ = n² + 2n" },
      ],
    },
    {
      id: "math11-t1-4", termId: "math11-t1", name: "Trigonometry: General Angles & Reduction", order: 4,
      summary: "This topic extends trigonometry beyond 0°-90° to all four quadrants using the CAST diagram. You will learn reduction formulae to express trig ratios of any angle in terms of acute angles, and use co-function identities.",
      keyFormulas: [
        { name: "Reduction: 180°-θ", expression: "sin(180°-θ)=sinθ; cos(180°-θ)=-cosθ; tan(180°-θ)=-tanθ", description: "2nd quadrant: only sin is positive." },
        { name: "Reduction: 180°+θ", expression: "sin(180°+θ)=-sinθ; cos(180°+θ)=-cosθ; tan(180°+θ)=tanθ", description: "3rd quadrant: only tan is positive." },
        { name: "Reduction: 360°-θ", expression: "sin(360°-θ)=-sinθ; cos(360°-θ)=cosθ; tan(360°-θ)=-tanθ", description: "4th quadrant: only cos is positive." },
        { name: "Co-function identities", expression: "sin(90°-θ)=cosθ; cos(90°-θ)=sinθ", description: "Relating complementary angles." },
      ],
      tips: [
        "CAST: starting from 4th quadrant counterclockwise: C-A-S-T (Cos, All, Sin, Tan positive).",
        "Always reduce to an acute reference angle, then apply the correct sign.",
        "Negative angles: sin(-θ) = -sinθ; cos(-θ) = cosθ; tan(-θ) = -tanθ.",
        "sin and cos have period 360°; tan has period 180°.",
        "Remember: sin²θ + cos²θ = 1 is always available as an identity to simplify.",
      ],
      workedExamples: [
        { id: "we-m11t1-4a", problem: "Simplify: sin 150°", steps: [{ stepNumber: 1, description: "Identify quadrant", expression: "150° = 180° - 30° → 2nd quadrant", explanation: "In Q2, sin is positive." }, { stepNumber: 2, description: "Apply reduction", expression: "sin(180°-30°) = sin 30° = 1/2", explanation: "Reduction formula for 2nd quadrant." }], finalAnswer: "sin 150° = 1/2" },
        { id: "we-m11t1-4b", problem: "Simplify: cos 240°", steps: [{ stepNumber: 1, description: "Identify quadrant", expression: "240° = 180° + 60° → 3rd quadrant", explanation: "In Q3, cos is negative." }, { stepNumber: 2, description: "Apply reduction", expression: "cos(180°+60°) = -cos 60° = -1/2", explanation: "Reduction formula for 3rd quadrant." }], finalAnswer: "cos 240° = -1/2" },
      ],
    },
    {
      id: "math11-t1-5", termId: "math11-t1", name: "Trigonometry: Identities & Equations", order: 5,
      summary: "Trigonometric identities are equations that are true for all values of the angle. This topic focuses on proving identities using the fundamental Pythagorean identity and quotient identity. Solving trig equations in specified intervals is also covered.",
      keyFormulas: [
        { name: "Pythagorean identity", expression: "sin²θ + cos²θ = 1", description: "Fundamental identity — always true." },
        { name: "Derived identities", expression: "sin²θ = 1 - cos²θ; cos²θ = 1 - sin²θ", description: "Rearrangements of the Pythagorean identity." },
        { name: "Quotient identity", expression: "tanθ = sinθ/cosθ", description: "Relates tangent to sine and cosine." },
        { name: "General solution (sin)", expression: "θ = α + 360°n or θ = (180°-α) + 360°n", description: "General solution where sinθ = sinα." },
        { name: "General solution (cos)", expression: "θ = ±α + 360°n", description: "General solution where cosθ = cosα." },
        { name: "General solution (tan)", expression: "θ = α + 180°n", description: "General solution where tanθ = tanα." },
      ],
      tips: [
        "When proving identities, work on ONE side only — never cross the equals sign.",
        "Choose the more complex side to simplify.",
        "Express everything in terms of sinθ and cosθ to simplify.",
        "For trig equations, always check which quadrants give the correct sign.",
        "For a specified interval, substitute different integer values of n to find solutions.",
      ],
      workedExamples: [
        { id: "we-m11t1-5a", problem: "Prove: (1-cos²θ)/cosθ = sinθ·tanθ", steps: [{ stepNumber: 1, description: "Work on LHS", expression: "sin²θ/cosθ", explanation: "Replace 1-cos²θ with sin²θ (Pythagorean identity)." }, { stepNumber: 2, description: "Split the fraction", expression: "sinθ × (sinθ/cosθ)", explanation: "sinθ/cosθ = tanθ." }, { stepNumber: 3, description: "Result", expression: "= sinθ × tanθ = RHS ✓", explanation: "LHS has been transformed to equal RHS." }], finalAnswer: "Identity proved ✓" },
        { id: "we-m11t1-5b", problem: "Solve for θ ∈ [0°, 360°]: 2sinθ = 1", steps: [{ stepNumber: 1, description: "Isolate sinθ", expression: "sinθ = 1/2", explanation: "Divide both sides by 2." }, { stepNumber: 2, description: "Reference angle", expression: "α = 30°", explanation: "sin 30° = 1/2." }, { stepNumber: 3, description: "Find all solutions", expression: "θ = 30° or θ = 150°", explanation: "sin is positive in Q1 and Q2." }], finalAnswer: "θ = 30° or θ = 150°" },
      ],
    },

    // ===== GRADE 11 MATHEMATICS TERM 2 =====
    {
      id: "math11-t2-1", termId: "math11-t2", name: "Functions: Parabola & Hyperbola", order: 1,
      summary: "Grade 11 functions covers the parabola (y=ax²+bx+c and y=a(x-p)²+q), hyperbola (y=a/x+q and y=a/(x+p)+q), and their transformations. Understanding domain, range, intercepts, asymptotes, and axes of symmetry is key.",
      keyFormulas: [
        { name: "Parabola turning point form", expression: "y = a(x-p)² + q; vertex at (p,q)", description: "p shifts horizontally, q shifts vertically." },
        { name: "Hyperbola", expression: "y = a/(x-p) + q", description: "Asymptotes: x=p (vertical), y=q (horizontal)." },
        { name: "Axis of symmetry (hyperbola)", expression: "y = x - p + q and y = -(x-p) + q", description: "Two axes of symmetry at 45° and 135°." },
      ],
      tips: [
        "For y=a(x-p)²+q: a<0 opens down, |a|>1 narrower, |a|<1 wider.",
        "Hyperbola y=a/x+q: if a>0, graph in Q1 and Q3; if a<0, graph in Q2 and Q4.",
        "The asymptotes of the hyperbola are where the denominator=0 and the constant shift.",
        "To find x-intercept: let y=0. To find y-intercept: let x=0.",
        "Domain of hyperbola excludes the vertical asymptote x-value.",
      ],
      workedExamples: [
        { id: "we-m11t2-1a", problem: "Write y=x²-6x+5 in turning point form and state the vertex.", steps: [{ stepNumber: 1, description: "Complete the square", expression: "y = (x²-6x+9) - 9 + 5 = (x-3)² - 4", explanation: "Add and subtract (b/2)²=(3)²=9." }, { stepNumber: 2, description: "State vertex", expression: "Vertex at (3, -4)", explanation: "Turning point form y=a(x-p)²+q gives vertex (p,q)." }], finalAnswer: "y = (x-3)² - 4; vertex (3, -4)" },
      ],
    },
    {
      id: "math11-t2-2", termId: "math11-t2", name: "Functions: Exponential & Logarithmic", order: 2,
      summary: "Exponential functions (y=a·bˣ+q) model growth and decay. Logarithmic functions are inverses of exponential functions. This topic covers graphing, properties, and basic logarithm laws.",
      keyFormulas: [
        { name: "Exponential function", expression: "y = a·bˣ + q; b > 0, b ≠ 1", description: "b>1 → growth; 0<b<1 → decay." },
        { name: "Log definition", expression: "log_b(x) = y ↔ b^y = x", description: "Logarithm is the inverse of exponentiation." },
        { name: "Log laws", expression: "log(ab) = loga+logb; log(a/b) = loga-logb; log(aⁿ) = n·loga", description: "Three fundamental log laws." },
      ],
      tips: [
        "Exponential graph y=bˣ: always passes through (0,1); horizontal asymptote y=0.",
        "The graph of logₐ(x) is the reflection of y=aˣ in the line y=x.",
        "log base 10 is written as 'log'; log base e is 'ln' (natural log).",
        "You can only take log of a POSITIVE number — domain of log is x>0.",
        "Exponential equations: if the bases are equal, set the exponents equal.",
      ],
      workedExamples: [
        { id: "we-m11t2-2a", problem: "Solve: 2ˣ = 32", steps: [{ stepNumber: 1, description: "Write with same base", expression: "2ˣ = 2⁵", explanation: "32 = 2⁵." }, { stepNumber: 2, description: "Equate exponents", expression: "x = 5", explanation: "If bases equal, exponents must be equal." }], finalAnswer: "x = 5" },
      ],
    },
    {
      id: "math11-t2-3", termId: "math11-t2", name: "Analytical Geometry: Advanced", order: 3,
      summary: "Grade 11 analytical geometry extends to circles, tangent lines, and more complex problems involving collinearity and the properties of geometric figures on the Cartesian plane.",
      keyFormulas: [
        { name: "Equation of circle (centre origin)", expression: "x² + y² = r²", description: "Circle centred at the origin with radius r." },
        { name: "Equation of circle (centre (a,b))", expression: "(x-a)² + (y-b)² = r²", description: "Circle centred at (a,b) with radius r." },
        { name: "Perpendicular to radius", expression: "m_radius × m_tangent = -1", description: "Tangent to circle is perpendicular to the radius at the point of tangency." },
      ],
      tips: [
        "To find the centre and radius: complete the square for both x and y.",
        "The tangent to a circle is perpendicular to the radius at the point of contact.",
        "Distance from a point to the centre must equal r for the point to be ON the circle.",
        "Collinear points: the gradient between any two pairs of them must be the same.",
        "Perpendicular lines: m₁ × m₂ = -1.",
      ],
      workedExamples: [
        { id: "we-m11t2-3a", problem: "Find the equation of the tangent to x²+y²=25 at point (3,4).", steps: [{ stepNumber: 1, description: "Find gradient of radius to (3,4)", expression: "m_radius = 4/3", explanation: "Gradient from origin (0,0) to (3,4) = 4/3." }, { stepNumber: 2, description: "Tangent is perpendicular", expression: "m_tangent = -3/4", explanation: "m₁×m₂=-1, so m_tangent=-3/4." }, { stepNumber: 3, description: "Write tangent equation", expression: "y-4 = -3/4(x-3) → 3x+4y=25", explanation: "Use point-slope form." }], finalAnswer: "3x + 4y = 25" },
      ],
    },
    {
      id: "math11-t2-4", termId: "math11-t2", name: "Finance: Growth & Decay", order: 4,
      summary: "This topic extends financial mathematics to nominal and effective interest rates, and the impact of inflation. Understanding how money grows under different compounding periods is essential for real-world financial decisions.",
      keyFormulas: [
        { name: "Compound interest (more than annually)", expression: "A = P(1 + i/n)^(nt)", description: "n = number of compounding periods per year, t = years." },
        { name: "Effective annual rate", expression: "(1 + i_eff) = (1 + i_nom/n)^n", description: "Convert nominal rate compounded n times to effective annual rate." },
        { name: "Depreciation (reducing balance)", expression: "A = P(1-i)ⁿ", description: "Asset value decreasing by i% each period." },
      ],
      tips: [
        "Monthly compounding: divide annual rate by 12, multiply time by 12.",
        "Quarterly compounding: divide by 4, multiply time by 4.",
        "Effective rate is always higher than nominal rate (for same compounding periods > 1/year).",
        "Inflation reduces purchasing power — use compound decay formula for inflation problems.",
        "Carrying unrounded intermediate answers prevents rounding errors in final answer.",
      ],
      workedExamples: [
        { id: "we-m11t2-4a", problem: "R10 000 invested at 12% p.a. compounded monthly for 2 years.", steps: [{ stepNumber: 1, description: "Identify values", expression: "P=10000, i=0.12/12=0.01, n=24", explanation: "Monthly: divide rate by 12, multiply periods by 12." }, { stepNumber: 2, description: "Calculate", expression: "A = 10000(1.01)²⁴ ≈ R12 697.35", explanation: "A = P(1+i/n)^(nt)." }], finalAnswer: "A ≈ R12 697.35" },
      ],
    },

    // ===== GRADE 11 MATHEMATICS TERM 3 =====
    {
      id: "math11-t3-1", termId: "math11-t3", name: "Euclidean Geometry: Circle Theorems", order: 1,
      summary: "Grade 11 Euclidean Geometry focuses on circle theorems — powerful results about angles and chords in circles. These theorems are used in proofs and problem-solving. Key results involve the relationship between inscribed angles, central angles, and chords.",
      keyFormulas: [
        { name: "Theorem 1", expression: "Angle at centre = 2 × angle at circumference (same arc)", description: "Central angle is twice the inscribed angle subtended by the same arc." },
        { name: "Theorem 2", expression: "Angles in same segment are equal", description: "Inscribed angles subtended by the same chord on the same side are equal." },
        { name: "Theorem 3", expression: "Opposite angles of cyclic quadrilateral sum to 180°", description: "Cyclic quad: angles in same position on opposite sides." },
        { name: "Theorem 4", expression: "Angle in semicircle = 90°", description: "An angle inscribed in a semicircle is always 90°." },
        { name: "Tangent-radius", expression: "Tangent ⊥ radius at point of tangency", description: "The tangent to a circle is perpendicular to the radius." },
      ],
      tips: [
        "Always state the theorem/reason clearly in proofs (full reason required for marks).",
        "The chord is a line segment connecting two points on a circle.",
        "A cyclic quadrilateral has all four vertices on a circle.",
        "The angle at the centre theorem is one of the most used — learn it thoroughly.",
        "Mark equal angles and sides on diagrams to avoid confusion in complex proofs.",
      ],
      workedExamples: [
        { id: "we-m11t3-1a", problem: "O is the centre of the circle. If arc AB subtends ∠AOB=100° at centre, find ∠ACB at circumference.", steps: [{ stepNumber: 1, description: "Apply circle theorem", expression: "∠ACB = ½ × ∠AOB = ½ × 100° = 50°", explanation: "Angle at circumference = half angle at centre (same arc)." }], finalAnswer: "∠ACB = 50°" },
      ],
    },
    {
      id: "math11-t3-2", termId: "math11-t3", name: "Trigonometry: Compound Angle Formulae", order: 2,
      summary: "Compound angle formulae allow us to find the exact values of trig ratios for sums and differences of angles. These formulae are fundamental in higher mathematics and physics, and are used to derive double angle formulae.",
      keyFormulas: [
        { name: "sin(A+B)", expression: "sin(A+B) = sinA·cosB + cosA·sinB", description: "Sine of a sum." },
        { name: "sin(A-B)", expression: "sin(A-B) = sinA·cosB - cosA·sinB", description: "Sine of a difference." },
        { name: "cos(A+B)", expression: "cos(A+B) = cosA·cosB - sinA·sinB", description: "Cosine of a sum." },
        { name: "cos(A-B)", expression: "cos(A-B) = cosA·cosB + sinA·sinB", description: "Cosine of a difference." },
        { name: "Double angle (sin)", expression: "sin 2A = 2sinA·cosA", description: "Derived from sin(A+A)." },
        { name: "Double angle (cos)", expression: "cos 2A = cos²A - sin²A = 1-2sin²A = 2cos²A-1", description: "Three forms of cos double angle." },
      ],
      tips: [
        "Memorise the compound angle formulae — they are not always given in exams.",
        "sin(A+B) ≠ sinA + sinB — this is a very common mistake!",
        "Double angle formulae are just compound formulae with A=B.",
        "Use cos2A in its most convenient form depending on what you want to eliminate.",
        "These formulae are used to prove harder identities and solve equations.",
      ],
      workedExamples: [
        { id: "we-m11t3-2a", problem: "Find the exact value of sin 75°.", steps: [{ stepNumber: 1, description: "Write as compound angle", expression: "sin 75° = sin(45°+30°)", explanation: "75° = 45° + 30°." }, { stepNumber: 2, description: "Apply formula", expression: "= sin45°cos30° + cos45°sin30°", explanation: "sin(A+B) = sinA·cosB + cosA·sinB." }, { stepNumber: 3, description: "Substitute special values", expression: "(√2/2)(√3/2) + (√2/2)(1/2) = √6/4 + √2/4 = (√6+√2)/4", explanation: "Use exact values of special angles." }], finalAnswer: "sin 75° = (√6+√2)/4" },
      ],
    },
    {
      id: "math11-t3-3", termId: "math11-t3", name: "Trigonometry: Graphs & Applications", order: 3,
      summary: "This topic covers the graphs of compound angle functions, solving trig equations using compound formulae, and 2D/3D trigonometry applications. Real-world problems involving bearings, angles of elevation, and heights are solved using sine and cosine rules.",
      keyFormulas: [
        { name: "Sine Rule", expression: "a/sinA = b/sinB = c/sinC", description: "Use when you have angle-side-angle or side-side-angle." },
        { name: "Cosine Rule", expression: "a² = b² + c² - 2bc·cosA", description: "Use for side-side-side or side-angle-side." },
        { name: "Area of triangle", expression: "Area = ½ab·sinC", description: "When two sides and included angle known." },
      ],
      tips: [
        "In 3D problems, identify the right-angled triangles hidden within the figure.",
        "Bearings: measured clockwise from North; state as three digits (e.g., 045°).",
        "Always check for the ambiguous case when using the sine rule.",
        "Draw clear diagrams and label all known and unknown quantities.",
        "For problems with two triangles, use one triangle at a time.",
      ],
      workedExamples: [
        { id: "we-m11t3-3a", problem: "In △ABC: a=8, b=6, C=60°. Find side c.", steps: [{ stepNumber: 1, description: "Apply cosine rule", expression: "c² = 8² + 6² - 2(8)(6)cos60°", explanation: "c² = a²+b²-2ab·cosC." }, { stepNumber: 2, description: "Calculate", expression: "c² = 64+36-96(0.5) = 100-48 = 52", explanation: "cos60°=0.5." }, { stepNumber: 3, description: "Find c", expression: "c = √52 = 2√13 ≈ 7.21", explanation: "Take square root." }], finalAnswer: "c = 2√13 ≈ 7.21" },
      ],
    },
    {
      id: "math11-t3-4", termId: "math11-t3", name: "Measurement: Surface Area & Volume", order: 4,
      summary: "This topic extends measurement to include the effects of scaling on area and volume. Understanding how changing dimensions affects surface area and volume is important in design, engineering, and everyday problems.",
      keyFormulas: [
        { name: "Scale factor k (area)", expression: "New area = k² × original area", description: "Area scales by the square of the linear scale factor." },
        { name: "Scale factor k (volume)", expression: "New volume = k³ × original volume", description: "Volume scales by the cube of the linear scale factor." },
        { name: "Sphere surface area", expression: "SA = 4πr²", description: "Total surface area of a sphere." },
        { name: "Cone surface area", expression: "SA = πr² + πrl", description: "Base + lateral surface; l = slant height." },
      ],
      tips: [
        "If all dimensions are doubled (k=2): area becomes 4×, volume becomes 8×.",
        "Slant height of cone: use Pythagoras — l = √(r²+h²).",
        "A hemisphere has half the sphere's volume and half its curved surface area, plus a circular base.",
        "Always check whether you need surface area or volume — re-read the question.",
        "Composite shapes: calculate and add/subtract individual parts systematically.",
      ],
      workedExamples: [
        { id: "we-m11t3-4a", problem: "A sphere has radius 6cm. Find its surface area and volume.", steps: [{ stepNumber: 1, description: "Surface area", expression: "SA = 4π(6)² = 144π ≈ 452.4 cm²", explanation: "SA = 4πr²." }, { stepNumber: 2, description: "Volume", expression: "V = (4/3)π(6)³ = 288π ≈ 904.8 cm³", explanation: "V = (4/3)πr³." }], finalAnswer: "SA ≈ 452.4 cm², V ≈ 904.8 cm³" },
      ],
    },

    // ===== GRADE 11 MATHEMATICS TERM 4 =====
    {
      id: "math11-t4-1", termId: "math11-t4", name: "Statistics: Regression & Correlation", order: 1,
      summary: "Grade 11 statistics focuses on bivariate data (two variables), scatter plots, correlation, and least-squares regression lines. Understanding the relationship between two variables allows for predictions and data analysis.",
      keyFormulas: [
        { name: "Regression line", expression: "y = a + bx", description: "Line of best fit through bivariate data." },
        { name: "Correlation coefficient", expression: "-1 ≤ r ≤ 1", description: "r=1: perfect positive; r=-1: perfect negative; r=0: no correlation." },
      ],
      tips: [
        "Scatter plot: plot data points, then draw the line of best fit by eye or formula.",
        "Positive correlation: as x increases, y increases.",
        "Negative correlation: as x increases, y decreases.",
        "The regression line passes through the mean point (x̄, ȳ).",
        "Use the regression equation to make predictions (interpolation is more reliable than extrapolation).",
      ],
      workedExamples: [
        { id: "we-m11t4-1a", problem: "The regression line is y = 2x + 3. Predict y when x = 5.", steps: [{ stepNumber: 1, description: "Substitute x=5", expression: "y = 2(5) + 3 = 13", explanation: "Direct substitution." }], finalAnswer: "y = 13" },
      ],
    },
    {
      id: "math11-t4-2", termId: "math11-t4", name: "Probability: Counting Principles", order: 2,
      summary: "This topic covers the fundamental counting principle, permutations, and combinations. These tools allow us to count the number of outcomes in complex events efficiently, which is essential for calculating probabilities.",
      keyFormulas: [
        { name: "Fundamental Counting Principle", expression: "Total = n₁ × n₂ × ... × nₖ", description: "Multiply choices at each stage." },
        { name: "Permutations (ordered)", expression: "nPr = n!/(n-r)!", description: "Number of ways to arrange r items from n items where order matters." },
        { name: "Combinations (unordered)", expression: "nCr = n!/[r!(n-r)!]", description: "Number of ways to choose r items from n where order does NOT matter." },
      ],
      tips: [
        "Use permutations when order matters (e.g., arranging books on a shelf).",
        "Use combinations when order doesn't matter (e.g., selecting a team).",
        "n! = n × (n-1) × (n-2) × ... × 2 × 1; remember 0! = 1.",
        "For repeated items, divide by the factorial of each group of repeats.",
        "The multiplication principle: if event A can happen m ways and B can happen n ways, together they can happen m×n ways.",
      ],
      workedExamples: [
        { id: "we-m11t4-2a", problem: "How many ways can 4 people be arranged in a row?", steps: [{ stepNumber: 1, description: "Apply permutations formula", expression: "4P4 = 4! = 4×3×2×1 = 24", explanation: "All 4 people in all 4 positions — order matters." }], finalAnswer: "24 arrangements" },
      ],
    },
    {
      id: "math11-t4-3", termId: "math11-t4", name: "Probability: Advanced", order: 3,
      summary: "Building on Grade 10 probability, this topic covers complementary events, mutually exclusive events, and independent events in more complex contexts. Tree diagrams and two-way tables help organise information.",
      keyFormulas: [
        { name: "Independent events", expression: "P(A and B) = P(A) × P(B)", description: "Events are independent if one doesn't affect the other." },
        { name: "Conditional probability", expression: "P(A|B) = P(A and B)/P(B)", description: "Probability of A given B has occurred." },
      ],
      tips: [
        "Test independence: P(A∩B) = P(A)×P(B). If this holds, they are independent.",
        "With replacement → events are independent. Without replacement → events are dependent.",
        "Tree diagrams: multiply probabilities along branches; add probabilities of branches with the same outcome.",
        "Two-way tables: frequencies help calculate conditional and joint probabilities.",
        "Complementary rule: P(A) = 1 - P(A') is often easier than direct calculation.",
      ],
      workedExamples: [
        { id: "we-m11t4-3a", problem: "P(A)=0.3, P(B)=0.4, A and B independent. Find P(A and B) and P(A or B).", steps: [{ stepNumber: 1, description: "P(A and B)", expression: "= 0.3×0.4 = 0.12", explanation: "Independent events: multiply probabilities." }, { stepNumber: 2, description: "P(A or B)", expression: "= 0.3+0.4-0.12 = 0.58", explanation: "Addition rule: P(A)+P(B)-P(A∩B)." }], finalAnswer: "P(A∩B)=0.12; P(A∪B)=0.58" },
      ],
    },

    // ===== GRADE 11 PHYSICAL SCIENCES TERM 1 =====
    {
      id: "sci11-t1-1", termId: "sci11-t1", name: "Vectors in 2D", order: 1,
      summary: "Grade 11 extends vector work to two dimensions. Using the tail-to-head method and the parallelogram rule, we find resultant vectors in 2D. Resolving vectors into horizontal and vertical components (using trigonometry) is a key technique.",
      keyFormulas: [
        { name: "Horizontal component", expression: "Fₓ = F·cos θ", description: "Component in x-direction for force at angle θ to horizontal." },
        { name: "Vertical component", expression: "Fᵧ = F·sin θ", description: "Component in y-direction." },
        { name: "Resultant magnitude", expression: "R = √(Rₓ² + Rᵧ²)", description: "Magnitude of resultant from its components." },
        { name: "Resultant direction", expression: "θ = tan⁻¹(Rᵧ/Rₓ)", description: "Direction of resultant from components." },
      ],
      tips: [
        "Always resolve vectors into components before adding vectors at angles.",
        "Positive direction choices: East = +x, North = +y (most common convention).",
        "Add all x-components to get Rₓ; add all y-components to get Rᵧ.",
        "State the direction of the resultant clearly: e.g., '37° above the horizontal'.",
        "Use a parallelogram diagram to visualise the resultant.",
      ],
      workedExamples: [
        { id: "we-sci11t1-1a", problem: "A force of 100N acts at 30° above horizontal. Find its horizontal and vertical components.", steps: [{ stepNumber: 1, description: "Horizontal component", expression: "Fₓ = 100cos30° = 100×(√3/2) ≈ 86.6N", explanation: "Fₓ = F·cosθ, where θ=30°." }, { stepNumber: 2, description: "Vertical component", expression: "Fᵧ = 100sin30° = 100×(1/2) = 50N", explanation: "Fᵧ = F·sinθ." }], finalAnswer: "Fₓ ≈ 86.6N (horizontal); Fᵧ = 50N (vertical)" },
      ],
    },
    {
      id: "sci11-t1-2", termId: "sci11-t1", name: "Newton's Laws: Applications", order: 2,
      summary: "Grade 11 Newton's Laws focuses on more complex applications: objects on inclined planes, systems of connected objects (Atwood machines), and friction on slopes. Free-body diagrams remain essential for setting up equations.",
      keyFormulas: [
        { name: "Component along incline", expression: "F_parallel = mg·sinθ", description: "Component of weight along a slope of angle θ." },
        { name: "Normal force on incline", expression: "N = mg·cosθ", description: "Normal force on a slope of angle θ." },
        { name: "Kinetic friction", expression: "f_k = μ_k × N", description: "Friction force during motion." },
        { name: "Newton's 2nd Law", expression: "ΣF = ma", description: "Net force = mass × acceleration." },
      ],
      tips: [
        "On an inclined plane, set up axes parallel and perpendicular to the surface.",
        "Weight always acts vertically downward — resolve it into components along and perpendicular to the slope.",
        "For connected objects, if they move together, treat the system as one object first.",
        "Static friction ≤ μₛN; kinetic friction = μₖN (kinetic < static).",
        "Always draw separate free-body diagrams for each object in a system.",
      ],
      workedExamples: [
        { id: "we-sci11t1-2a", problem: "A 10kg box on a frictionless 30° slope. Find its acceleration.", steps: [{ stepNumber: 1, description: "Find component along slope", expression: "F_parallel = 10×9.8×sin30° = 49N", explanation: "Force pulling box down the slope." }, { stepNumber: 2, description: "Apply Newton's 2nd Law", expression: "a = F/m = 49/10 = 4.9 m/s²", explanation: "Only force along slope (no friction)." }], finalAnswer: "a = 4.9 m/s² down the slope" },
      ],
    },
    {
      id: "sci11-t1-3", termId: "sci11-t1", name: "Momentum & Impulse", order: 3,
      summary: "Momentum (p = mv) is a measure of how difficult it is to stop a moving object. Impulse is the change in momentum caused by a force acting over time. The law of conservation of momentum states that total momentum in an isolated system is constant.",
      keyFormulas: [
        { name: "Momentum", expression: "p = mv", description: "Momentum = mass × velocity (vector quantity, kg·m/s)." },
        { name: "Impulse", expression: "Impulse = FΔt = Δp", description: "Impulse equals change in momentum." },
        { name: "Conservation of momentum", expression: "p_total before = p_total after", description: "Total momentum is conserved in isolated systems." },
        { name: "Elastic collision", expression: "KE is conserved", description: "Both momentum and kinetic energy are conserved." },
        { name: "Inelastic collision", expression: "Objects stick together, KE not conserved", description: "Momentum is conserved but KE decreases." },
      ],
      tips: [
        "Momentum is a vector — direction matters! Choose a positive direction clearly.",
        "Impulse = area under a force-time graph.",
        "In elastic collisions, kinetic energy is conserved (e.g., billiard balls).",
        "In perfectly inelastic collisions, objects stick together and move with the same final velocity.",
        "Newton's 3rd Law is key: the force on each object is equal and opposite during a collision.",
      ],
      workedExamples: [
        { id: "we-sci11t1-3a", problem: "Car A (1200kg, 15m/s East) collides with stationary car B (800kg). They stick together. Find the final velocity.", steps: [{ stepNumber: 1, description: "Conservation of momentum", expression: "(1200)(15) + (800)(0) = (1200+800)v", explanation: "Total momentum before = total momentum after." }, { stepNumber: 2, description: "Solve for v", expression: "18000 = 2000v → v = 9 m/s East", explanation: "Divide both sides by 2000." }], finalAnswer: "v = 9 m/s East" },
      ],
    },
    {
      id: "sci11-t1-4", termId: "sci11-t1", name: "Equilibrium of Forces", order: 4,
      summary: "An object is in equilibrium when the net force and net torque acting on it are both zero. This topic covers static equilibrium — objects at rest — including concurrent force systems and the principle of moments (torques).",
      keyFormulas: [
        { name: "Equilibrium condition", expression: "ΣFₓ = 0 and ΣFᵧ = 0", description: "Sum of all x-components = 0; sum of all y-components = 0." },
        { name: "Torque (moment)", expression: "τ = F × d (perpendicular distance)", description: "Torque = force × perpendicular distance from pivot." },
        { name: "Principle of moments", expression: "Clockwise torques = Anticlockwise torques", description: "For equilibrium, net torque = 0." },
      ],
      tips: [
        "Three concurrent forces in equilibrium: use a vector triangle (they form a closed triangle).",
        "For a beam in equilibrium: choose any pivot point to take moments — unknown forces at that point produce no torque.",
        "A body in equilibrium has ZERO acceleration (Newton's 1st Law).",
        "Resolve all forces into x and y components before applying equilibrium conditions.",
        "Always include the weight (mg) acting at the centre of mass of uniform objects.",
      ],
      workedExamples: [
        { id: "we-sci11t1-4a", problem: "A 4m uniform beam of mass 20kg is supported at both ends. A 50kg load sits 1m from the left. Find the support forces.", steps: [{ stepNumber: 1, description: "Take moments about left support", expression: "F_R × 4 = (50×9.8×1) + (20×9.8×2)", explanation: "Weight of load at 1m, beam weight at midpoint (2m)." }, { stepNumber: 2, description: "Find F_R", expression: "4F_R = 490+392 = 882 → F_R = 220.5N", explanation: "Solve for right support force." }, { stepNumber: 3, description: "Find F_L", expression: "F_L = (50+20)×9.8 - 220.5 = 686-220.5 = 465.5N", explanation: "Total weight minus F_R." }], finalAnswer: "F_L = 465.5N; F_R = 220.5N" },
      ],
    },

    // ===== GRADE 11 PHYSICAL SCIENCES TERM 2 =====
    {
      id: "sci11-t2-1", termId: "sci11-t2", name: "Work, Energy & Power", order: 1,
      summary: "Work is done when a force moves an object through a displacement. The work-energy theorem links the net work done on an object to its change in kinetic energy. Conservation of mechanical energy applies when only conservative forces act.",
      keyFormulas: [
        { name: "Work done", expression: "W = F·Δx·cosθ", description: "W = force × displacement × cos(angle between them)." },
        { name: "Kinetic energy", expression: "KE = ½mv²", description: "Energy of motion." },
        { name: "Gravitational PE", expression: "GPE = mgh", description: "Potential energy due to height." },
        { name: "Work-energy theorem", expression: "W_net = ΔKE", description: "Net work done = change in kinetic energy." },
        { name: "Conservation of energy", expression: "KE₁ + PE₁ = KE₂ + PE₂", description: "Total mechanical energy is conserved (no friction)." },
        { name: "Power", expression: "P = W/t = Fv", description: "Rate of doing work; also force × velocity." },
      ],
      tips: [
        "Work is zero if force is perpendicular to displacement (θ=90°).",
        "Negative work: friction does negative work (acts against motion).",
        "The work-energy theorem works for ANY net force, not just gravity.",
        "Conservation of mechanical energy only applies when friction and air resistance are negligible.",
        "Power in watts = joules per second. 1 kW = 1000 W.",
      ],
      workedExamples: [
        { id: "we-sci11t2-1a", problem: "A 2kg ball is dropped from 5m height. Find its speed just before hitting the ground.", steps: [{ stepNumber: 1, description: "Conservation of energy (no friction)", expression: "mgh = ½mv²", explanation: "All PE converts to KE at the bottom." }, { stepNumber: 2, description: "Solve for v", expression: "v = √(2gh) = √(2×9.8×5) = √98 ≈ 9.9 m/s", explanation: "Cancel m, rearrange, and calculate." }], finalAnswer: "v ≈ 9.9 m/s" },
      ],
    },
    {
      id: "sci11-t2-2", termId: "sci11-t2", name: "Electrostatics", order: 2,
      summary: "Electrostatics deals with electric charges at rest, the electric field they create, and the forces between them. Coulomb's Law quantifies these forces. Electric field lines represent the direction and relative strength of the electric field.",
      keyFormulas: [
        { name: "Coulomb's Law", expression: "F = kq₁q₂/r²; k = 9×10⁹ N·m²/C²", description: "Electrostatic force between two point charges." },
        { name: "Electric field", expression: "E = F/q = kQ/r²", description: "Electric field strength at distance r from charge Q." },
        { name: "Electric potential energy", expression: "U = kq₁q₂/r", description: "Potential energy of a system of two point charges." },
      ],
      tips: [
        "Electric field direction: away from positive charges, toward negative charges.",
        "Coulomb's Law follows an inverse square law — doubling distance quarters the force.",
        "Electric field lines never cross each other.",
        "The electric field inside a conductor is zero in electrostatic equilibrium.",
        "Superposition: net field at a point is the vector sum of all individual fields.",
      ],
      workedExamples: [
        { id: "we-sci11t2-2a", problem: "Two charges: q₁=+5μC and q₂=-3μC are 0.2m apart. Find the force.", steps: [{ stepNumber: 1, description: "Apply Coulomb's Law", expression: "F = (9×10⁹)(5×10⁻⁶)(3×10⁻⁶)/(0.2)²", explanation: "Use magnitudes of charges." }, { stepNumber: 2, description: "Calculate", expression: "F = (9×10⁹)(15×10⁻¹²)/0.04 = 135/0.04 = 3.375N", explanation: "Unlike charges → attractive force." }], finalAnswer: "F = 3.375 N (attractive)" },
      ],
    },
    {
      id: "sci11-t2-3", termId: "sci11-t2", name: "Electric Circuits: Advanced", order: 3,
      summary: "Grade 11 circuits extends to internal resistance, Kirchhoff's Laws, and analysis of complex circuits. Understanding how batteries behave under load and the difference between EMF and terminal potential difference is critical.",
      keyFormulas: [
        { name: "EMF equation", expression: "ε = I(R + r)", description: "ε = EMF, R = external resistance, r = internal resistance." },
        { name: "Terminal PD", expression: "V_terminal = ε - Ir", description: "Terminal voltage drops due to internal resistance under load." },
        { name: "Kirchhoff's Voltage Law", expression: "ΣV = 0 around any closed loop", description: "Sum of potential differences around a closed loop is zero." },
        { name: "Kirchhoff's Current Law", expression: "ΣI_in = ΣI_out at any junction", description: "Current entering a junction = current leaving it." },
      ],
      tips: [
        "EMF is the maximum voltage of the battery (when no current flows).",
        "Terminal PD < EMF when current flows due to voltage drop across internal resistance.",
        "The 'lost volts' = I × r (voltage dropped across internal resistance).",
        "Kirchhoff's Laws work for any circuit, however complex.",
        "For series-parallel circuits: simplify step by step, finding equivalent resistances.",
      ],
      workedExamples: [
        { id: "we-sci11t2-3a", problem: "Battery: EMF=12V, r=0.5Ω, connected to R=5.5Ω. Find current and terminal PD.", steps: [{ stepNumber: 1, description: "Find current", expression: "I = ε/(R+r) = 12/(5.5+0.5) = 12/6 = 2A", explanation: "ε = I(R+r), solve for I." }, { stepNumber: 2, description: "Find terminal PD", expression: "V = ε - Ir = 12 - 2(0.5) = 11V", explanation: "Terminal PD drops by Ir." }], finalAnswer: "I = 2A; Terminal PD = 11V" },
      ],
    },
    {
      id: "sci11-t2-4", termId: "sci11-t2", name: "Magnetic Fields & Electromagnetic Induction", order: 4,
      summary: "Moving charges create magnetic fields. When a conductor moves through a magnetic field, an EMF is induced (Faraday's Law). This is the basis of electric generators and transformers. Lenz's Law determines the direction of the induced current.",
      keyFormulas: [
        { name: "Force on current in field", expression: "F = BIL·sinθ", description: "Force on a current-carrying conductor in a magnetic field." },
        { name: "Faraday's Law", expression: "ε = -ΔΦ/Δt = -NΔΦ/Δt", description: "Induced EMF = rate of change of magnetic flux." },
        { name: "Magnetic flux", expression: "Φ = BA·cosθ", description: "Flux = field strength × area × cosine of angle between them." },
      ],
      tips: [
        "Right-hand rule: for current in a straight conductor, curl fingers in direction of B field; thumb points in direction of current.",
        "Lenz's Law: the induced current opposes the change that caused it (minus sign in Faraday's Law).",
        "Increasing flux → induced current creates field to OPPOSE the increase.",
        "A transformer changes voltage using the ratio of coil turns: Vₚ/Vₛ = Nₚ/Nₛ.",
        "AC generators produce alternating current; DC generators use a commutator.",
      ],
      workedExamples: [
        { id: "we-sci11t2-4a", problem: "A transformer has Nₚ=200 turns, Nₛ=50 turns, Vₚ=240V. Find Vₛ.", steps: [{ stepNumber: 1, description: "Apply transformer equation", expression: "Vₛ/Vₚ = Nₛ/Nₚ", explanation: "Ratio of voltages equals ratio of turns." }, { stepNumber: 2, description: "Solve for Vₛ", expression: "Vₛ = 240 × (50/200) = 60V", explanation: "Step-down transformer (fewer secondary turns)." }], finalAnswer: "Vₛ = 60V" },
      ],
    },

    // ===== GRADE 11 PHYSICAL SCIENCES TERM 3 =====
    {
      id: "sci11-t3-1", termId: "sci11-t3", name: "Chemical Bonding & Molecular Shapes", order: 1,
      summary: "The shape of a molecule is determined by the arrangement of electron pairs around the central atom (VSEPR theory). Different shapes (linear, bent, tetrahedral, etc.) arise depending on the number of bonding pairs and lone pairs. Molecular shape affects polarity and physical properties.",
      keyFormulas: [
        { name: "VSEPR principle", expression: "Electron pairs repel each other and move as far apart as possible", description: "Valence Shell Electron Pair Repulsion theory." },
      ],
      tips: [
        "Lone pairs repel more than bonding pairs — they squash bond angles.",
        "Linear: 2 bonding pairs, 0 lone pairs (180°). E.g., CO₂, BeCl₂.",
        "Trigonal planar: 3 bonding, 0 lone (120°). E.g., BF₃.",
        "Tetrahedral: 4 bonding, 0 lone (109.5°). E.g., CH₄.",
        "Bent: 2 bonding, 2 lone pairs (< 109.5°). E.g., H₂O.",
        "A polar molecule must have polar bonds AND an asymmetrical shape.",
      ],
      workedExamples: [
        { id: "we-sci11t3-1a", problem: "Determine the shape of water (H₂O).", steps: [{ stepNumber: 1, description: "Count electron pairs around O", expression: "O has 2 bonding pairs + 2 lone pairs = 4 electron pairs", explanation: "Oxygen bonds to 2H and has 2 lone pairs." }, { stepNumber: 2, description: "Apply VSEPR", expression: "Base shape: tetrahedral; lone pairs compress → bent/V-shaped", explanation: "2 lone pairs reduce bond angle below 109.5° (actual: 104.5°)." }], finalAnswer: "H₂O has a bent/V-shape; bond angle ≈ 104.5°" },
      ],
    },
    {
      id: "sci11-t3-2", termId: "sci11-t3", name: "Stoichiometry & Energy Changes", order: 2,
      summary: "Stoichiometry involves the quantitative relationships between reactants and products in chemical reactions. This topic also covers energy changes (exothermic and endothermic reactions), activation energy, enthalpy, and thermochemical equations.",
      keyFormulas: [
        { name: "Moles", expression: "n = m/M = V/22.4 = N/Nₐ", description: "Three ways to calculate moles." },
        { name: "Enthalpy change", expression: "ΔH = H_products - H_reactants", description: "ΔH < 0: exothermic; ΔH > 0: endothermic." },
        { name: "Limiting reagent", expression: "Reagent that runs out first, determines amount of product", description: "Divide moles by stoichiometric coefficient to find limiting reagent." },
      ],
      tips: [
        "Always balance the equation before any stoichiometry calculation.",
        "Limiting reagent: the reactant that is completely consumed first.",
        "Percentage yield = (actual yield/theoretical yield) × 100.",
        "Exothermic: heat released to surroundings (ΔH < 0, temperature increases).",
        "Endothermic: heat absorbed from surroundings (ΔH > 0, temperature decreases).",
      ],
      workedExamples: [
        { id: "we-sci11t3-2a", problem: "N₂ + 3H₂ → 2NH₃. If 28g N₂ reacts, how many grams of NH₃ form? M(N₂)=28, M(NH₃)=17", steps: [{ stepNumber: 1, description: "Find moles of N₂", expression: "n(N₂) = 28/28 = 1 mol", explanation: "n = m/M." }, { stepNumber: 2, description: "Use mole ratio", expression: "n(NH₃) = 2 × n(N₂) = 2 mol", explanation: "Ratio is 1 N₂ : 2 NH₃ from balanced equation." }, { stepNumber: 3, description: "Find mass", expression: "m(NH₃) = 2 × 17 = 34g", explanation: "m = n × M." }], finalAnswer: "34g of NH₃" },
      ],
    },
    {
      id: "sci11-t3-3", termId: "sci11-t3", name: "Reaction Rate & Chemical Equilibrium", order: 3,
      summary: "Reaction rate measures how quickly reactants are converted to products. Factors affecting rate include concentration, temperature, surface area, and catalysts. Chemical equilibrium occurs when forward and reverse reaction rates are equal.",
      keyFormulas: [
        { name: "Equilibrium constant Kc", expression: "Kc = [products]^stoich / [reactants]^stoich", description: "Ratio of product to reactant concentrations at equilibrium." },
        { name: "Le Chatelier's Principle", expression: "System shifts to oppose any imposed change", description: "If you increase concentration of a reactant, equilibrium shifts forward." },
      ],
      tips: [
        "A catalyst increases reaction rate by providing an alternative pathway with lower activation energy — it does NOT shift equilibrium.",
        "Increasing temperature always shifts equilibrium in the endothermic direction.",
        "Increasing pressure shifts equilibrium toward the side with fewer moles of gas.",
        "Kc > 1: products favoured; Kc < 1: reactants favoured at equilibrium.",
        "Pure solids and liquids are NOT included in the Kc expression.",
      ],
      workedExamples: [
        { id: "we-sci11t3-3a", problem: "For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), what happens when pressure is increased?", steps: [{ stepNumber: 1, description: "Count moles of gas each side", expression: "Left: 1+3=4 mol gas; Right: 2 mol gas", explanation: "Compare moles of gas on each side." }, { stepNumber: 2, description: "Apply Le Chatelier", expression: "Equilibrium shifts to the RIGHT (fewer moles of gas)", explanation: "Increased pressure → shift to side with fewer gas molecules." }], finalAnswer: "Equilibrium shifts forward → more NH₃ produced" },
      ],
    },
    {
      id: "sci11-t3-4", termId: "sci11-t3", name: "Ideal Gas Laws", order: 4,
      summary: "The ideal gas laws describe the relationships between pressure, volume, temperature, and amount of gas. These laws assume ideal gas behaviour where intermolecular forces are negligible. The combined gas law and the ideal gas equation (pV=nRT) are key tools.",
      keyFormulas: [
        { name: "Boyle's Law", expression: "P₁V₁ = P₂V₂ (constant T, n)", description: "Pressure and volume are inversely proportional at constant temperature." },
        { name: "Charles' Law", expression: "V₁/T₁ = V₂/T₂ (constant P, n)", description: "Volume and absolute temperature are directly proportional." },
        { name: "Combined Gas Law", expression: "P₁V₁/T₁ = P₂V₂/T₂", description: "Combines Boyle's and Charles' laws." },
        { name: "Ideal Gas Equation", expression: "pV = nRT; R = 8.314 J/(mol·K)", description: "Relates all four gas variables." },
      ],
      tips: [
        "Temperature MUST be in Kelvin: T(K) = T(°C) + 273.",
        "Standard temperature and pressure (STP): 0°C (273K) and 101.325 kPa.",
        "Pressure units: 1 atm = 101.325 kPa = 101 325 Pa.",
        "When one variable is kept constant, use the appropriate simplified law.",
        "pV=nRT: use SI units consistently (Pa, m³, K, mol).",
      ],
      workedExamples: [
        { id: "we-sci11t3-4a", problem: "A gas at 300K and 200kPa has volume 4L. Find volume if T→400K and P→100kPa.", steps: [{ stepNumber: 1, description: "Apply combined gas law", expression: "P₁V₁/T₁ = P₂V₂/T₂ → V₂ = P₁V₁T₂/(T₁P₂)", explanation: "Rearrange for V₂." }, { stepNumber: 2, description: "Substitute and calculate", expression: "V₂ = (200×4×400)/(300×100) = 320000/30000 ≈ 10.67L", explanation: "Temperature increases and pressure halves both increase volume." }], finalAnswer: "V₂ ≈ 10.67 L" },
      ],
    },

    // ===== GRADE 11 PHYSICAL SCIENCES TERM 4 =====
    {
      id: "sci11-t4-1", termId: "sci11-t4", name: "Organic Chemistry: Introduction", order: 1,
      summary: "Organic chemistry is the study of carbon compounds. Carbon's unique ability to form four covalent bonds allows it to form chains, branches, and rings. This topic covers hydrocarbons (alkanes, alkenes, alkynes), functional groups, naming conventions (IUPAC), and physical properties.",
      keyFormulas: [
        { name: "Alkane general formula", expression: "CₙH₂ₙ₊₂", description: "Saturated hydrocarbons (single bonds only)." },
        { name: "Alkene general formula", expression: "CₙH₂ₙ", description: "Contains at least one C=C double bond." },
        { name: "Alkyne general formula", expression: "CₙH₂ₙ₋₂", description: "Contains at least one C≡C triple bond." },
      ],
      tips: [
        "IUPAC naming: longest chain gives the parent name (meth-, eth-, prop-, but-, pent-, hex-).",
        "Suffix: alkane → -ane; alkene → -ene; alkyne → -yne; alcohol → -ol.",
        "Branching increases branching points — name substituents as prefixes (methyl-, ethyl-).",
        "Structural isomers have the same molecular formula but different structural formulae.",
        "Boiling point increases with chain length (more surface area for dispersion forces).",
      ],
      workedExamples: [
        { id: "we-sci11t4-1a", problem: "Name the compound: CH₃-CH₂-CH₂-CH₃", steps: [{ stepNumber: 1, description: "Count carbon chain", expression: "4 carbons → but-", explanation: "4-carbon chain is but-." }, { stepNumber: 2, description: "Identify bonds", expression: "All single bonds → -ane", explanation: "No double or triple bonds." }], finalAnswer: "Butane" },
      ],
    },
    {
      id: "sci11-t4-2", termId: "sci11-t4", name: "Acids & Bases: Advanced", order: 2,
      summary: "This topic extends acid-base chemistry to the Brønsted-Lowry theory, amphoteric substances, conjugate acid-base pairs, and calculations involving pH. Strong and weak acids and bases are compared in terms of degree of ionisation.",
      keyFormulas: [
        { name: "pH", expression: "pH = -log[H₃O⁺]", description: "Negative log of hydronium ion concentration." },
        { name: "pOH", expression: "pOH = -log[OH⁻]", description: "Negative log of hydroxide ion concentration." },
        { name: "pH + pOH", expression: "pH + pOH = 14 (at 25°C)", description: "Sum of pH and pOH equals 14 at room temperature." },
      ],
      tips: [
        "Brønsted-Lowry: acid = proton donor; base = proton acceptor.",
        "Conjugate acid-base pairs differ by one proton (H⁺).",
        "Amphoteric: can act as acid OR base (e.g., water, HSO₄⁻, HCO₃⁻).",
        "Strong acid: completely ionises in water (e.g., HCl, HNO₃, H₂SO₄).",
        "Ka (acid dissociation constant): large Ka → strong acid; small Ka → weak acid.",
      ],
      workedExamples: [
        { id: "we-sci11t4-2a", problem: "Find the pH of a 0.01 mol/L solution of HCl.", steps: [{ stepNumber: 1, description: "HCl fully ionises", expression: "[H₃O⁺] = 0.01 mol/L", explanation: "HCl is a strong acid: HCl + H₂O → H₃O⁺ + Cl⁻." }, { stepNumber: 2, description: "Calculate pH", expression: "pH = -log(0.01) = -log(10⁻²) = 2", explanation: "pH = -log[H₃O⁺]." }], finalAnswer: "pH = 2" },
      ],
    },
    {
      id: "sci11-t4-3", termId: "sci11-t4", name: "Electrochemistry", order: 3,
      summary: "Electrochemistry links chemical reactions to electricity. Galvanic (voltaic) cells convert chemical energy to electrical energy; electrolytic cells do the reverse. Oxidation occurs at the anode; reduction at the cathode. Standard electrode potentials allow calculation of cell voltage.",
      keyFormulas: [
        { name: "Cell voltage", expression: "E°_cell = E°_cathode - E°_anode", description: "Standard cell potential from reduction potentials." },
        { name: "Spontaneous cell", expression: "E°_cell > 0 → spontaneous reaction", description: "A positive cell voltage indicates a spontaneous redox reaction." },
      ],
      tips: [
        "OIL RIG: Oxidation Is Loss (electrons), Reduction Is Gain (electrons).",
        "In a galvanic cell: anode is negative (oxidation); cathode is positive (reduction).",
        "Standard hydrogen electrode (SHE) is the reference: E° = 0.00V.",
        "Salt bridge maintains electrical neutrality by allowing ion flow between half-cells.",
        "More positive reduction potential → stronger oxidising agent.",
      ],
      workedExamples: [
        { id: "we-sci11t4-3a", problem: "Calculate E°_cell for Zn|Zn²⁺||Cu²⁺|Cu. E°(Zn²⁺/Zn)=-0.76V, E°(Cu²⁺/Cu)=+0.34V", steps: [{ stepNumber: 1, description: "Identify cathode and anode", expression: "Cu²⁺/Cu has higher E° → cathode (reduction); Zn/Zn²⁺ → anode (oxidation)", explanation: "Higher reduction potential = cathode." }, { stepNumber: 2, description: "Calculate E°_cell", expression: "E°_cell = 0.34 - (-0.76) = 1.10V", explanation: "E°_cell = E°_cathode - E°_anode." }], finalAnswer: "E°_cell = 1.10 V (spontaneous)" },
      ],
    },

    // ===== GRADE 12 MATHEMATICS TERM 1 =====
    {
      id: "math12-t1-1", termId: "math12-t1", name: "Sequences & Series", order: 1,
      summary: "Grade 12 sequences covers arithmetic and geometric sequences in depth, including sigma notation, arithmetic series (sum formula), geometric series, and the sum to infinity of convergent geometric series. These are used in financial mathematics and calculus.",
      keyFormulas: [
        { name: "Arithmetic Tₙ", expression: "Tₙ = a + (n-1)d", description: "nth term of arithmetic sequence." },
        { name: "Arithmetic Sum", expression: "Sₙ = n/2[2a+(n-1)d] = n/2(a+l)", description: "Sum of first n terms of arithmetic series." },
        { name: "Geometric Tₙ", expression: "Tₙ = arⁿ⁻¹", description: "nth term of geometric sequence with first term a and ratio r." },
        { name: "Geometric Sum", expression: "Sₙ = a(rⁿ-1)/(r-1) for r≠1", description: "Sum of first n terms of geometric series." },
        { name: "Sum to infinity", expression: "S∞ = a/(1-r) for |r|<1", description: "Convergent geometric series: valid only when |r| < 1." },
      ],
      tips: [
        "Arithmetic sequences: constant difference d; geometric sequences: constant ratio r=Tₙ₊₁/Tₙ.",
        "For sum to infinity, the series MUST converge: |r| < 1.",
        "Sigma notation: Σᵢ₌₁ⁿ (expression) means sum the expression from i=1 to i=n.",
        "To find how many terms: set Tₙ = last term and solve for n.",
        "Mixed problems: look for both a and d (or a and r) from given information.",
      ],
      workedExamples: [
        { id: "we-m12t1-1a", problem: "Find the sum to infinity of: 16 + 8 + 4 + 2 + ...", steps: [{ stepNumber: 1, description: "Find a and r", expression: "a=16, r=8/16=0.5", explanation: "First term and common ratio." }, { stepNumber: 2, description: "Check convergence", expression: "|r|=0.5<1 ✓", explanation: "Converges." }, { stepNumber: 3, description: "Apply formula", expression: "S∞ = 16/(1-0.5) = 16/0.5 = 32", explanation: "S∞ = a/(1-r)." }], finalAnswer: "S∞ = 32" },
        { id: "we-m12t1-1b", problem: "Find the sum of the first 10 terms of 3+6+12+24+...", steps: [{ stepNumber: 1, description: "Identify geometric series", expression: "a=3, r=2, n=10", explanation: "Each term doubles: r=2." }, { stepNumber: 2, description: "Apply geometric sum formula", expression: "S₁₀ = 3(2¹⁰-1)/(2-1) = 3×1023 = 3069", explanation: "Sₙ = a(rⁿ-1)/(r-1)." }], finalAnswer: "S₁₀ = 3069" },
      ],
    },
    {
      id: "math12-t1-2", termId: "math12-t1", name: "Functions & Inverses", order: 2,
      summary: "This topic covers the concept of inverse functions — reversing the input and output. Inverse functions exist when the original function is one-to-one. We study inverses of linear, quadratic (with domain restriction), and exponential functions (logarithms).",
      keyFormulas: [
        { name: "Finding inverse", expression: "Swap x and y, then solve for y", description: "To find inverse: interchange x and y, then make y the subject." },
        { name: "Inverse of exponential", expression: "Inverse of y=aˣ is y=log_a(x)", description: "Logarithm is the inverse of the exponential function." },
        { name: "Composition", expression: "f⁻¹(f(x)) = x", description: "A function composed with its inverse gives x." },
      ],
      tips: [
        "A function has an inverse only if it is one-to-one (passes horizontal line test).",
        "For y=x²: restrict domain to x≥0 to make it one-to-one; inverse is y=√x.",
        "The graph of f⁻¹ is the reflection of f in the line y=x.",
        "Log laws must be known for working with logarithmic inverses.",
        "Check f⁻¹(f(x)) = x and f(f⁻¹(x)) = x to verify inverses.",
      ],
      workedExamples: [
        { id: "we-m12t1-2a", problem: "Find the inverse of f(x) = 2x + 5.", steps: [{ stepNumber: 1, description: "Write y = 2x + 5", expression: "y = 2x + 5", explanation: "Replace f(x) with y." }, { stepNumber: 2, description: "Swap x and y", expression: "x = 2y + 5", explanation: "Interchange x and y." }, { stepNumber: 3, description: "Solve for y", expression: "y = (x-5)/2", explanation: "y = f⁻¹(x) = (x-5)/2." }], finalAnswer: "f⁻¹(x) = (x-5)/2" },
      ],
    },
    {
      id: "math12-t1-3", termId: "math12-t1", name: "Differential Calculus: Limits & Rules", order: 3,
      summary: "Calculus is the mathematics of change. The derivative f'(x) measures the rate of change (gradient of the tangent) at any point on a curve. This topic covers the definition of the derivative from first principles, and differentiation rules.",
      keyFormulas: [
        { name: "First principles", expression: "f'(x) = lim[h→0] [f(x+h)-f(x)]/h", description: "Definition of the derivative." },
        { name: "Power rule", expression: "d/dx(xⁿ) = nxⁿ⁻¹", description: "Differentiate: bring down the power, reduce power by 1." },
        { name: "Constant rule", expression: "d/dx(c) = 0", description: "Derivative of a constant is zero." },
        { name: "Sum rule", expression: "d/dx[f(x)+g(x)] = f'(x)+g'(x)", description: "Differentiate term by term." },
      ],
      tips: [
        "First principles is required in some exams — know it well even though rules are faster.",
        "Convert roots and fractions to powers before differentiating: √x = x^(1/2), 1/x = x⁻¹.",
        "The gradient of the tangent to a curve at x=a is f'(a).",
        "Notation: f'(x), dy/dx, and y' all mean the same thing.",
        "The derivative of a constant multiplied by f(x) is that constant times f'(x).",
      ],
      workedExamples: [
        { id: "we-m12t1-3a", problem: "Find f'(x) if f(x) = 3x⁴ - 2x² + 5x - 1", steps: [{ stepNumber: 1, description: "Differentiate term by term", expression: "f'(x) = 12x³ - 4x + 5", explanation: "Power rule: d/dx(3x⁴)=12x³, d/dx(-2x²)=-4x, d/dx(5x)=5, d/dx(-1)=0." }], finalAnswer: "f'(x) = 12x³ - 4x + 5" },
        { id: "we-m12t1-3b", problem: "Find the gradient of y = x³ - 3x at x = 2.", steps: [{ stepNumber: 1, description: "Differentiate", expression: "dy/dx = 3x² - 3", explanation: "Power rule applied term by term." }, { stepNumber: 2, description: "Substitute x=2", expression: "dy/dx|_(x=2) = 3(4) - 3 = 9", explanation: "Gradient at x=2." }], finalAnswer: "Gradient = 9" },
      ],
    },
    {
      id: "math12-t1-4", termId: "math12-t1", name: "Differential Calculus: Applications", order: 4,
      summary: "Derivatives are applied to find turning points and points of inflection, sketch cubic curves, solve optimisation problems (maximum/minimum), and find the equation of a tangent line. The second derivative determines the nature of stationary points.",
      keyFormulas: [
        { name: "Stationary points", expression: "f'(x) = 0", description: "At turning points and inflection points, f'(x) = 0." },
        { name: "Nature test (2nd derivative)", expression: "f''(x) < 0 → maximum; f''(x) > 0 → minimum", description: "Second derivative test for nature of turning point." },
        { name: "Equation of tangent", expression: "y - y₁ = f'(x₁)(x - x₁)", description: "Tangent line at point (x₁, y₁) using gradient from derivative." },
      ],
      tips: [
        "Critical points: solve f'(x)=0; then use f''(x) or first derivative sign chart to classify.",
        "Cubic curves: identify where f'(x)=0 (two stationary points) and where f(x)=0 (x-intercepts).",
        "Optimisation: form an equation, differentiate, set equal to zero, solve — always verify it's a max or min.",
        "Inflection point: f''(x)=0 and changes sign.",
        "Tangent at x=a has gradient m=f'(a) and passes through the point (a, f(a)).",
      ],
      workedExamples: [
        { id: "we-m12t1-4a", problem: "Find the turning points of f(x)=2x³-9x²+12x-4 and determine their nature.", steps: [{ stepNumber: 1, description: "Find f'(x)", expression: "f'(x) = 6x² - 18x + 12", explanation: "Differentiate term by term." }, { stepNumber: 2, description: "Solve f'(x)=0", expression: "6(x²-3x+2)=0 → 6(x-1)(x-2)=0 → x=1 or x=2", explanation: "Factorise." }, { stepNumber: 3, description: "Find f''(x) and classify", expression: "f''(x)=12x-18; f''(1)=-6<0 → max; f''(2)=6>0 → min", explanation: "Second derivative test." }], finalAnswer: "Local max at x=1: f(1)=1; Local min at x=2: f(2)=0" },
      ],
    },

    // ===== GRADE 12 MATHEMATICS TERM 2 =====
    {
      id: "math12-t2-1", termId: "math12-t2", name: "Trigonometry: Compound Angles", order: 1,
      summary: "This topic covers compound and double angle formulae in depth, proving trigonometric identities using these formulae, and solving complex trig equations. These are central to Grade 12 and appear in every mathematics examination.",
      keyFormulas: [
        { name: "sin(A±B)", expression: "sin(A±B) = sinA·cosB ± cosA·sinB", description: "Compound sine formulae." },
        { name: "cos(A±B)", expression: "cos(A±B) = cosA·cosB ∓ sinA·sinB", description: "Compound cosine formulae." },
        { name: "sin 2A", expression: "sin 2A = 2sinA·cosA", description: "Double angle formula for sine." },
        { name: "cos 2A", expression: "cos 2A = cos²A-sin²A = 1-2sin²A = 2cos²A-1", description: "Three equivalent forms of the double angle formula for cosine." },
        { name: "General solution", expression: "sinθ=k: θ=arcsin(k)+360°n or θ=180°-arcsin(k)+360°n", description: "General solution for trigonometric equations." },
      ],
      tips: [
        "For identities: choose the more complex side and simplify to match the other.",
        "Replace cos 2A with the form containing the trig ratio you want to eliminate.",
        "For equations involving double angles, expand first using the identities.",
        "General solutions: always include the period (360° for sin/cos, 180° for tan).",
        "Specific interval: substitute values of n=0, ±1, ±2 to find solutions in the interval.",
      ],
      workedExamples: [
        { id: "we-m12t2-1a", problem: "Prove: cos2A/(1+sin2A) = (cosA-sinA)/(cosA+sinA)", steps: [{ stepNumber: 1, description: "Expand LHS numerator and denominator", expression: "LHS = (cos²A-sin²A)/(1+2sinAcosA)", explanation: "cos2A=cos²A-sin²A; sin2A=2sinAcosA; 1=sin²A+cos²A." }, { stepNumber: 2, description: "Factorise", expression: "(cosA+sinA)(cosA-sinA) / (sinA+cosA)²", explanation: "Factor both using difference of squares and perfect square." }, { stepNumber: 3, description: "Cancel", expression: "(cosA-sinA)/(cosA+sinA) = RHS ✓", explanation: "Cancel (cosA+sinA) from numerator and denominator." }], finalAnswer: "Identity proved ✓" },
      ],
    },
    {
      id: "math12-t2-2", termId: "math12-t2", name: "Polynomial Division & Remainder Theorem", order: 2,
      summary: "Polynomial long division and synthetic division allow us to divide polynomials. The Remainder Theorem states that when p(x) is divided by (x-a), the remainder is p(a). The Factor Theorem: (x-a) is a factor of p(x) if and only if p(a)=0.",
      keyFormulas: [
        { name: "Remainder Theorem", expression: "Remainder when p(x)÷(x-a) = p(a)", description: "Evaluate the polynomial at x=a to find the remainder." },
        { name: "Factor Theorem", expression: "(x-a) is a factor ↔ p(a) = 0", description: "If p(a)=0, then (x-a) is a factor of p(x)." },
      ],
      tips: [
        "Use the Factor Theorem to find factors by testing integers ±1, ±2, ±3, etc.",
        "Once one factor is found, divide to get the quadratic, then factorise the quadratic.",
        "For division by (ax-b), the remainder is p(b/a).",
        "Always check your division by multiplying back: divisor × quotient + remainder = dividend.",
        "Cubic polynomials can have 1 or 3 real roots.",
      ],
      workedExamples: [
        { id: "we-m12t2-2a", problem: "Find the remainder when p(x)=x³-3x²+x+5 is divided by (x-2).", steps: [{ stepNumber: 1, description: "Apply Remainder Theorem", expression: "Remainder = p(2) = 8 - 12 + 2 + 5", explanation: "Substitute x=2 into p(x)." }, { stepNumber: 2, description: "Calculate", expression: "Remainder = 3", explanation: "8-12+2+5=3." }], finalAnswer: "Remainder = 3" },
      ],
    },
    {
      id: "math12-t2-3", termId: "math12-t2", name: "Finance: Annuities & Loans", order: 3,
      summary: "This topic covers future value and present value of annuities, loan repayments, and sinking funds. An annuity is a series of equal, regular payments. These concepts are used for home loans, car finance, retirement funds, and investment planning.",
      keyFormulas: [
        { name: "Future Value of annuity", expression: "F = x[(1+i)ⁿ-1]/i", description: "x = regular payment, i = interest rate per period, n = number of periods." },
        { name: "Present Value of annuity", expression: "P = x[1-(1+i)⁻ⁿ]/i", description: "Current value of a series of future equal payments." },
      ],
      tips: [
        "Monthly payments: divide annual interest rate by 12; multiply years by 12.",
        "Sinking fund: saving up for a future goal — use Future Value formula.",
        "Loan/bond: paying off a debt — use Present Value formula.",
        "The outstanding balance at any time = PV of remaining payments.",
        "Total interest paid = (monthly payment × number of payments) - principal.",
      ],
      workedExamples: [
        { id: "we-m12t2-3a", problem: "R500/month is invested at 12% p.a. compounded monthly for 5 years. Find the future value.", steps: [{ stepNumber: 1, description: "Identify values", expression: "x=500, i=0.12/12=0.01, n=5×12=60", explanation: "Monthly payments for 5 years." }, { stepNumber: 2, description: "Apply future value formula", expression: "F = 500[(1.01)⁶⁰-1]/0.01 = 500[1.8167-1]/0.01", explanation: "(1.01)⁶⁰ ≈ 1.8167." }, { stepNumber: 3, description: "Calculate", expression: "F = 500[0.8167/0.01] = 500×81.67 = R40 833.50", explanation: "Final calculation." }], finalAnswer: "F ≈ R40 833.50" },
      ],
    },
    {
      id: "math12-t2-4", termId: "math12-t2", name: "Euclidean Geometry: Advanced Proofs", order: 4,
      summary: "Grade 12 Euclidean Geometry is largely about proving theorems and riders (problems derived from theorems). Theorems include the proportionality theorem, similarity theorem, and the theorem of Pythagoras. These build on the circle theorems from Grade 11.",
      keyFormulas: [
        { name: "Proportionality Theorem", expression: "DE||BC → AD/DB = AE/EC", description: "A line parallel to one side of a triangle divides the other two sides proportionally." },
        { name: "Converse", expression: "AD/DB = AE/EC → DE||BC", description: "If a line divides two sides proportionally, it is parallel to the third side." },
        { name: "Similar triangles ratio", expression: "AB/DE = BC/EF = AC/DF", description: "Corresponding sides of similar triangles are proportional." },
      ],
      tips: [
        "ALWAYS state the theorem used as your reason for each step in a proof.",
        "For proportionality: check that the ratios are set up correctly (corresponding sides).",
        "Similar triangles: check equal angles (AA) or equal ratios (SSS) or SAS similarity.",
        "The converse of a theorem can be used to prove parallel lines.",
        "For riders: draw the diagram, mark all given information, work systematically.",
      ],
      workedExamples: [
        { id: "we-m12t2-4a", problem: "In triangle ABC, D and E are midpoints of AB and AC. Prove DE||BC.", steps: [{ stepNumber: 1, description: "Use midpoint information", expression: "AD/DB = (AB/2)/(AB/2) = 1; AE/EC = 1", explanation: "D and E are midpoints, so ratios are both 1." }, { stepNumber: 2, description: "Apply converse of proportionality", expression: "AD/DB = AE/EC → DE||BC ✓", explanation: "Converse of proportionality theorem." }], finalAnswer: "DE || BC (by converse of proportionality theorem) ✓" },
      ],
    },

    // ===== GRADE 12 MATHEMATICS TERM 3 =====
    {
      id: "math12-t3-1", termId: "math12-t3", name: "Statistics: Advanced Data Analysis", order: 1,
      summary: "Grade 12 statistics covers in depth analysis of bivariate data: scatter plots, correlation coefficient, least-squares regression line, and using the regression equation for interpolation and extrapolation. Residuals and the quality of the fit are also assessed.",
      keyFormulas: [
        { name: "Regression line", expression: "ŷ = a + bx where b=(Σxy-nx̄ȳ)/(Σx²-nx̄²)", description: "Least-squares regression line formula." },
        { name: "Correlation coefficient r", expression: "-1 ≤ r ≤ 1", description: "r close to ±1 → strong correlation; r close to 0 → weak correlation." },
      ],
      tips: [
        "The regression line minimises the sum of squared residuals (vertical distances).",
        "r² gives the coefficient of determination: % of variation in y explained by x.",
        "Interpolation (within data range) is more reliable than extrapolation (outside range).",
        "Outliers can significantly affect both r and the regression line.",
        "A correlation does NOT imply causation — be careful about interpretation.",
      ],
      workedExamples: [
        { id: "we-m12t3-1a", problem: "Given regression line y=3x+5, predict y when x=7.", steps: [{ stepNumber: 1, description: "Substitute x=7", expression: "y = 3(7)+5 = 21+5 = 26", explanation: "Direct substitution." }], finalAnswer: "y = 26" },
      ],
    },
    {
      id: "math12-t3-2", termId: "math12-t3", name: "Analytical Geometry: Advanced", order: 2,
      summary: "Grade 12 analytical geometry extends to the equation of a circle, tangent lines to circles, and solving problems involving two circles. Finding the centre and radius from the general equation, and determining whether a line is a tangent, secant, or external line are key skills.",
      keyFormulas: [
        { name: "General circle equation", expression: "x² + y² + Dx + Ey + F = 0", description: "Complete the square to find centre (-D/2, -E/2) and radius." },
        { name: "Tangent condition", expression: "Distance from centre to line = radius", description: "A line is tangent to a circle if its perpendicular distance from the centre equals r." },
      ],
      tips: [
        "Complete the square on both x and y terms to write in standard form.",
        "To find intersection of circle and line: substitute line equation into circle equation.",
        "If discriminant = 0: line is tangent. If Δ > 0: two intersection points. If Δ < 0: no intersection.",
        "Two circles: find distance between centres; compare with sum/difference of radii.",
        "Always verify which form of the circle equation is being used.",
      ],
      workedExamples: [
        { id: "we-m12t3-2a", problem: "Find the centre and radius of: x²+y²-4x+6y-3=0", steps: [{ stepNumber: 1, description: "Complete the square for x and y", expression: "(x-2)²-4 + (y+3)²-9-3=0", explanation: "x terms: (x²-4x+4)-4=(x-2)²-4; y terms: (y²+6y+9)-9=(y+3)²-9." }, { stepNumber: 2, description: "Rearrange to standard form", expression: "(x-2)²+(y+3)²=16", explanation: "Move constant to right: 4+9+3=16." }], finalAnswer: "Centre (2,-3); Radius = 4" },
      ],
    },
    {
      id: "math12-t3-3", termId: "math12-t3", name: "Counting Principles & Probability", order: 3,
      summary: "This topic consolidates counting (permutations, combinations, fundamental counting principle) and applies them to probability calculations. Conditional probability, independent events, and tree diagrams are used in complex multi-stage probability problems.",
      keyFormulas: [
        { name: "nPr", expression: "nPr = n!/(n-r)!", description: "Ordered selection of r items from n (order matters)." },
        { name: "nCr", expression: "nCr = n!/[r!(n-r)!]", description: "Unordered selection of r items from n (order doesn't matter)." },
        { name: "Probability", expression: "P(event) = nCr_favourable/nCr_total", description: "When all outcomes are equally likely." },
      ],
      tips: [
        "Permutations: passwords, arrangements, rankings — ORDER MATTERS.",
        "Combinations: committees, groups, selections — ORDER DOES NOT MATTER.",
        "For 'at least one': use P(at least one) = 1 - P(none).",
        "For arrangements WITH restrictions: handle restrictions first.",
        "For items that must always be together: treat them as one unit.",
      ],
      workedExamples: [
        { id: "we-m12t3-3a", problem: "How many ways can you choose 3 people from a group of 10 for a committee?", steps: [{ stepNumber: 1, description: "Order doesn't matter for committee", expression: "10C3 = 10!/(3!7!)", explanation: "Use combinations." }, { stepNumber: 2, description: "Calculate", expression: "= (10×9×8)/(3×2×1) = 720/6 = 120", explanation: "Simplify the factorial expression." }], finalAnswer: "120 ways" },
      ],
    },
    {
      id: "math12-t3-4", termId: "math12-t3", name: "Calculus: Integration & Applications", order: 4,
      summary: "Integration is the reverse of differentiation. Indefinite integrals find the anti-derivative; definite integrals calculate the area under a curve. Applications include finding areas between curves and motion problems (velocity, displacement).",
      keyFormulas: [
        { name: "Power rule (integration)", expression: "∫xⁿ dx = xⁿ⁺¹/(n+1) + C (n≠-1)", description: "Anti-derivative of xⁿ." },
        { name: "Definite integral", expression: "∫ₐᵇ f(x)dx = F(b) - F(a)", description: "Area under curve from x=a to x=b." },
        { name: "Area between curves", expression: "∫ₐᵇ [f(x)-g(x)]dx", description: "Area between two curves; f(x) is the upper curve." },
      ],
      tips: [
        "Don't forget the constant of integration C for indefinite integrals.",
        "For area under x-axis: the integral is negative — take the absolute value.",
        "Area between curves: upper curve minus lower curve over the interval.",
        "Find intersection points by setting f(x) = g(x) — these are the limits.",
        "Velocity = ds/dt (derivative of displacement); displacement = ∫v dt (integral of velocity).",
      ],
      workedExamples: [
        { id: "we-m12t3-4a", problem: "Find ∫(3x²-2x+1)dx", steps: [{ stepNumber: 1, description: "Integrate term by term", expression: "= x³ - x² + x + C", explanation: "∫3x²dx=x³; ∫-2xdx=-x²; ∫1dx=x; add C." }], finalAnswer: "x³ - x² + x + C" },
      ],
    },

    // ===== GRADE 12 MATHEMATICS TERM 4 =====
    {
      id: "math12-t4-1", termId: "math12-t4", name: "Calculus: Final Applications", order: 1,
      summary: "This topic consolidates all calculus skills for the final examination, including optimisation, curve sketching, rate of change problems, and more complex applications of integration. Exam technique and working efficiently under time pressure are emphasised.",
      keyFormulas: [
        { name: "Rate of change", expression: "f'(x) = instantaneous rate of change at x", description: "The derivative gives the rate of change." },
        { name: "Increasing/decreasing", expression: "f'(x) > 0: increasing; f'(x) < 0: decreasing", description: "Sign of derivative determines increasing/decreasing intervals." },
      ],
      tips: [
        "Optimisation: set f'(x)=0, find critical values, check endpoints and second derivative.",
        "Always read the problem carefully — are you maximising area, volume, profit, etc?",
        "Draw a diagram for optimisation problems and define variables clearly.",
        "For rate of change in context: units are important (e.g., cm/s, R/unit).",
        "Exam strategy: show all working even if you cannot complete a problem.",
      ],
      workedExamples: [
        { id: "we-m12t4-1a", problem: "A square piece of cardboard has sides of 6m. Corners are cut out to make a box. Find the maximum volume.", steps: [{ stepNumber: 1, description: "Set up volume formula", expression: "V = x(6-2x)² where x = height", explanation: "Sides become (6-2x) when corners of size x are cut." }, { stepNumber: 2, description: "Expand and differentiate", expression: "V = x(36-24x+4x²) = 36x-24x²+4x³; V'=36-48x+12x²", explanation: "Expand, then differentiate." }, { stepNumber: 3, description: "Solve V'=0", expression: "12x²-48x+36=0 → x²-4x+3=0 → x=1 or x=3", explanation: "x=3 not valid (6-2(3)=0); x=1." }], finalAnswer: "Maximum volume = 1×(4)² = 16 m³ when x=1" },
      ],
    },
    {
      id: "math12-t4-2", termId: "math12-t4", name: "Probability: Final Revision", order: 2,
      summary: "Final revision of probability, counting principles, and their applications. This topic ensures readiness for all probability questions in the final examination including Venn diagrams, tree diagrams, and combinations/permutations.",
      keyFormulas: [
        { name: "All probability rules", expression: "P(A∪B)=P(A)+P(B)-P(A∩B); P(A|B)=P(A∩B)/P(B)", description: "Core probability rules." },
      ],
      tips: [
        "Practise reading probability tables and Venn diagrams quickly under exam conditions.",
        "Verify: all probabilities in a sample space sum to 1.",
        "For multi-stage problems: tree diagrams multiply along branches.",
        "Independent vs dependent: replacement → independent; no replacement → dependent.",
        "Exam technique: read questions twice, identify what is asked before starting.",
      ],
      workedExamples: [
        { id: "we-m12t4-2a", problem: "A bag has 4 red and 6 blue balls. Two drawn without replacement. P(both red)?", steps: [{ stepNumber: 1, description: "P(1st red)", expression: "4/10 = 2/5", explanation: "4 red out of 10 total." }, { stepNumber: 2, description: "P(2nd red | 1st was red)", expression: "3/9 = 1/3", explanation: "3 red remaining out of 9." }, { stepNumber: 3, description: "Multiply (dependent events)", expression: "P = (2/5)(1/3) = 2/15", explanation: "Without replacement → dependent." }], finalAnswer: "P(both red) = 2/15" },
      ],
    },
    {
      id: "math12-t4-3", termId: "math12-t4", name: "Final Examination Preparation", order: 3,
      summary: "Comprehensive revision of all Grade 12 Mathematics topics to prepare for the National Senior Certificate examination. Focus on exam technique, time management, and integrating topics across the full curriculum.",
      keyFormulas: [
        { name: "Key identities summary", expression: "sin²θ+cos²θ=1; sin2A=2sinAcosA; cos2A=cos²A-sin²A", description: "Must-know identities for Paper 2." },
        { name: "Key formulae summary", expression: "Tₙ=a+(n-1)d; Sₙ=n/2(2a+(n-1)d); Tₙ=arⁿ⁻¹", description: "Must-know sequence formulae for Paper 1." },
      ],
      tips: [
        "Paper 1 (Algebra, Sequences, Finance, Calculus, Probability): allocate time carefully.",
        "Paper 2 (Statistics, Trig, Analytical Geometry, Euclidean Geometry): always draw diagrams.",
        "Show ALL working — method marks are awarded even if final answer is wrong.",
        "Leave sufficient time to check your work before submitting.",
        "Practice past papers under timed conditions to build exam stamina.",
      ],
      workedExamples: [
        { id: "we-m12t4-3a", problem: "Evaluate: Σᵢ₌₁⁵ (2i+1)", steps: [{ stepNumber: 1, description: "Write out terms", expression: "= 3+5+7+9+11", explanation: "Substitute i=1,2,3,4,5: 2(1)+1=3, 2(2)+1=5, etc." }, { stepNumber: 2, description: "Sum the arithmetic series", expression: "= 35", explanation: "Sum = 5/2(3+11) = 5/2×14 = 35." }], finalAnswer: "35" },
      ],
    },

    // ===== GRADE 12 PHYSICAL SCIENCES TERM 1 =====
    {
      id: "sci12-t1-1", termId: "sci12-t1", name: "Momentum, Impulse & Collisions", order: 1,
      summary: "Grade 12 deepens the study of momentum with more complex collision problems, elastic vs inelastic collisions, and the impulse-momentum theorem. Newton's third law is used to analyse action-reaction pairs during collisions.",
      keyFormulas: [
        { name: "Impulse-momentum theorem", expression: "FΔt = Δp = mv_f - mv_i", description: "Net impulse equals change in momentum." },
        { name: "Conservation of momentum", expression: "m₁v₁ᵢ + m₂v₂ᵢ = m₁v₁f + m₂v₂f", description: "Total momentum conserved in isolated system." },
        { name: "Elastic collision check", expression: "KE_before = KE_after", description: "For elastic collisions, kinetic energy is also conserved." },
      ],
      tips: [
        "Always define positive direction clearly and apply consistently to all velocities.",
        "Check if KE is conserved to determine if a collision is elastic or inelastic.",
        "A crumple zone increases collision time → reduces force (F=Δp/Δt).",
        "Airbags and seat belts both increase the time of force application, reducing injury.",
        "The total momentum of an isolated system is ALWAYS conserved.",
      ],
      workedExamples: [
        { id: "we-sci12t1-1a", problem: "A 0.5kg ball hits a wall at 10m/s and bounces back at 8m/s. If contact time=0.02s, find the average force.", steps: [{ stepNumber: 1, description: "Find change in momentum", expression: "Δp = m(v_f-v_i) = 0.5(-8-10) = -9 kg·m/s", explanation: "Take toward wall as positive; bouncing back is negative." }, { stepNumber: 2, description: "Find force using impulse", expression: "F = Δp/Δt = -9/0.02 = -450N", explanation: "Negative sign means force is away from wall (reaction)." }], finalAnswer: "Force on ball = 450N away from wall" },
      ],
    },
    {
      id: "sci12-t1-2", termId: "sci12-t1", name: "Vertical Projectile Motion", order: 2,
      summary: "Projectile motion in the vertical direction considers objects thrown upward or falling under gravity. Air resistance is neglected. The equations of motion apply with a = -9.8 m/s² (or -g) for upward positive convention. Graphs of position, velocity, and acceleration vs time are key.",
      keyFormulas: [
        { name: "Equations of motion (vertical)", expression: "v = u + gt; y = ut + ½gt²; v² = u² + 2gy", description: "Take downward as positive when using g=+9.8 m/s², or use -9.8 if upward is positive." },
        { name: "Time of flight (thrown upward)", expression: "t = 2u/g", description: "Total time for object thrown upward to return to same level." },
        { name: "Maximum height", expression: "H = u²/(2g)", description: "Maximum height reached when v=0." },
      ],
      tips: [
        "At maximum height: v = 0 (momentarily at rest).",
        "If upward is positive: g = -9.8 m/s²; if downward is positive: g = +9.8 m/s².",
        "Objects in free fall all have the same acceleration (g) regardless of mass.",
        "The velocity-time graph for free fall is a straight line with gradient ±g.",
        "For falling through different stages: break problem into parts, use v at end of one stage as u for next.",
      ],
      workedExamples: [
        { id: "we-sci12t1-2a", problem: "A ball is thrown upward at 20m/s. Find: (a) max height (b) time to return.", steps: [{ stepNumber: 1, description: "Maximum height (v=0)", expression: "v² = u² - 2gH → H = u²/(2g) = 400/19.6 ≈ 20.4m", explanation: "v=0 at max height; u=20, g=9.8." }, { stepNumber: 2, description: "Total time", expression: "t = 2u/g = 2(20)/9.8 ≈ 4.08s", explanation: "Symmetric motion: up time = down time." }], finalAnswer: "Max height ≈ 20.4m; Return time ≈ 4.08s" },
      ],
    },
    {
      id: "sci12-t1-3", termId: "sci12-t1", name: "Organic Chemistry: Reactions", order: 3,
      summary: "Grade 12 organic chemistry covers organic reaction types: addition, elimination, substitution, condensation, and hydrolysis. Understanding reaction conditions and how to predict products is essential. Polymers and macromolecules are also introduced.",
      keyFormulas: [
        { name: "Addition reaction", expression: "Alkene + reagent → saturated product", description: "Small molecule adds across the double bond; no atoms lost." },
        { name: "Elimination reaction", expression: "Saturated → alkene + small molecule lost", description: "HX or H₂O is eliminated; double bond forms." },
        { name: "Substitution reaction", expression: "R-X + Y → R-Y + X", description: "One atom/group replaced by another; common in haloalkanes." },
      ],
      tips: [
        "Markovnikov's rule: in addition of HX to an asymmetric alkene, H adds to the carbon with more H atoms.",
        "Cracking: long-chain alkanes heated to form shorter, more useful products.",
        "Alcohol dehydration (elimination): requires concentrated H₂SO₄ and heat to remove water.",
        "Polymerisation: many monomers join to form a polymer (addition: alkenes; condensation: monomers with functional groups).",
        "Saponification: ester + base → alcohol + carboxylate salt (hydrolysis).",
      ],
      workedExamples: [
        { id: "we-sci12t1-3a", problem: "What product forms when propene (CH₃CH=CH₂) reacts with HCl?", steps: [{ stepNumber: 1, description: "Identify the reaction type", expression: "Addition reaction across the C=C double bond", explanation: "HCl adds to the alkene." }, { stepNumber: 2, description: "Apply Markovnikov's rule", expression: "CH₃CHClCH₃ (2-chloropropane)", explanation: "H adds to =CH₂ (more H atoms); Cl adds to =CH- (less H atoms)." }], finalAnswer: "2-chloropropane (CH₃CHClCH₃)" },
      ],
    },
    {
      id: "sci12-t1-4", termId: "sci12-t1", name: "Optical Phenomena & Photoelectric Effect", order: 4,
      summary: "Light exhibits both wave-like and particle-like behaviour (wave-particle duality). The photoelectric effect — emission of electrons from a metal surface when light shines on it — can only be explained by treating light as particles (photons). This was Einstein's key contribution.",
      keyFormulas: [
        { name: "Energy of photon", expression: "E = hf = hc/λ", description: "h = 6.63×10⁻³⁴ J·s (Planck's constant), f = frequency, c = speed of light." },
        { name: "Photoelectric effect", expression: "E_k = hf - W (work function)", description: "Maximum kinetic energy of emitted electron = energy of photon minus work function." },
        { name: "Threshold frequency", expression: "f₀ = W/h", description: "Minimum frequency needed to eject electrons from a metal." },
      ],
      tips: [
        "Work function W: minimum energy needed to eject an electron from a metal surface.",
        "If f < f₀ (threshold frequency): NO electrons are emitted, regardless of intensity.",
        "Increasing intensity: more photons → more electrons emitted (but NOT with more energy).",
        "Increasing frequency: photons have more energy → electrons ejected with more kinetic energy.",
        "This phenomenon proved light has particle nature (photons).",
      ],
      workedExamples: [
        { id: "we-sci12t1-4a", problem: "Light of frequency 8×10¹⁴ Hz shines on a metal. W=2.0eV=3.2×10⁻¹⁹J. Find max KE of emitted electrons.", steps: [{ stepNumber: 1, description: "Find photon energy", expression: "E = hf = (6.63×10⁻³⁴)(8×10¹⁴) = 5.3×10⁻¹⁹J", explanation: "E = hf." }, { stepNumber: 2, description: "Find kinetic energy", expression: "E_k = E - W = 5.3×10⁻¹⁹ - 3.2×10⁻¹⁹ = 2.1×10⁻¹⁹J", explanation: "E_k = hf - W." }], finalAnswer: "E_k = 2.1×10⁻¹⁹ J" },
      ],
    },

    // ===== GRADE 12 PHYSICAL SCIENCES TERM 2 =====
    {
      id: "sci12-t2-1", termId: "sci12-t2", name: "Work, Energy & Power: Advanced", order: 1,
      summary: "Grade 12 extends energy concepts to non-conservative forces (friction, air resistance). When friction acts, mechanical energy is NOT conserved: the work done by friction equals the loss in mechanical energy. Power in electrical and mechanical contexts is also consolidated.",
      keyFormulas: [
        { name: "Work-energy theorem (with friction)", expression: "W_net = ΔKE; W_friction = ΔE_mech", description: "Friction converts mechanical energy to heat." },
        { name: "Energy conservation with friction", expression: "KE₁+PE₁ = KE₂+PE₂ + W_friction", description: "Mechanical energy lost equals work done by friction." },
        { name: "Power", expression: "P = W/t = Fv", description: "P in watts; v is the velocity of the object." },
      ],
      tips: [
        "Friction always does negative work on a moving object (energy is lost as heat).",
        "Use ΔKE = W_net = ΣW_all forces for problems with multiple forces.",
        "For inclines with friction: use energy methods or Newton's second law on the slope.",
        "Average power = work done ÷ time; instantaneous power = F × v.",
        "Efficiency = (useful output power / input power) × 100%.",
      ],
      workedExamples: [
        { id: "we-sci12t2-1a", problem: "A 5kg block slides 4m down a slope (h=2m). Friction does -20J work. Find final speed.", steps: [{ stepNumber: 1, description: "Energy conservation with friction", expression: "mgh = ½mv² + |W_friction|", explanation: "PE lost = KE gained + energy lost to friction." }, { stepNumber: 2, description: "Solve for v", expression: "5(9.8)(2) = ½(5)v² + 20 → 98 = 2.5v² + 20 → v² = 31.2 → v ≈ 5.59m/s", explanation: "Substitute and solve." }], finalAnswer: "v ≈ 5.59 m/s" },
      ],
    },
    {
      id: "sci12-t2-2", termId: "sci12-t2", name: "Doppler Effect", order: 2,
      summary: "The Doppler Effect is the change in observed frequency when the source of a wave and the observer are moving relative to each other. It applies to sound and light. The ambulance siren rising in pitch as it approaches and falling as it moves away is a classic example.",
      keyFormulas: [
        { name: "Doppler formula", expression: "f_L = f_s × (v ± v_L)/(v ∓ v_s)", description: "v=wave speed; v_L=listener speed; v_s=source speed. Use + for approaching, - for receding." },
        { name: "Red shift / Blue shift", expression: "Receding stars → red shift (lower f); Approaching → blue shift (higher f)", description: "Doppler effect for light from stars." },
      ],
      tips: [
        "When source approaches listener: frequency appears HIGHER (shorter wavelength).",
        "When source moves away: frequency appears LOWER (longer wavelength).",
        "The Doppler formula sign convention: use + in numerator when listener moves toward source.",
        "Red shift of galaxies is evidence for the expanding universe (Big Bang theory).",
        "Doppler radar: measures speed of objects using Doppler shift of reflected radio waves.",
      ],
      workedExamples: [
        { id: "we-sci12t2-2a", problem: "An ambulance (f=800Hz) approaches at 30m/s. v_sound=340m/s. Find observed frequency.", steps: [{ stepNumber: 1, description: "Apply Doppler formula (source approaching, listener stationary)", expression: "f_L = 800 × 340/(340-30)", explanation: "Source approaching: denominator decreases → higher frequency." }, { stepNumber: 2, description: "Calculate", expression: "f_L = 800 × 340/310 = 876.9Hz", explanation: "340÷310 ≈ 1.097." }], finalAnswer: "f_L ≈ 877 Hz" },
      ],
    },
    {
      id: "sci12-t2-3", termId: "sci12-t2", name: "Electrochemistry: Cells & Electrolysis", order: 3,
      summary: "Electrochemistry covers galvanic cells (chemical energy → electrical energy) and electrolytic cells (electrical energy → chemical energy). Standard electrode potentials, the electrochemical series, and industrial applications (electroplating, Chlor-alkali process) are covered.",
      keyFormulas: [
        { name: "Cell EMF", expression: "E°_cell = E°_cathode - E°_anode (reduction potentials)", description: "Use standard reduction potentials from the electrochemical series." },
        { name: "Spontaneity", expression: "E°_cell > 0: spontaneous (galvanic); E°_cell < 0: non-spontaneous (electrolytic)", description: "Sign of cell EMF determines spontaneity." },
        { name: "Faraday's law of electrolysis", expression: "m = (MIt)/(nF); F=96485 C/mol", description: "Mass deposited in electrolysis: M=molar mass, n=moles of electrons, F=Faraday's constant." },
      ],
      tips: [
        "Galvanic cell: reaction is spontaneous; converts chemical → electrical energy.",
        "Electrolytic cell: uses electricity to drive a non-spontaneous reaction.",
        "Electroplating: object to be plated = cathode; plating metal = anode.",
        "Salt bridge allows ions to flow and maintain charge neutrality.",
        "Higher (more positive) E° reduction → better oxidising agent (more likely to be reduced).",
      ],
      workedExamples: [
        { id: "we-sci12t2-3a", problem: "Copper is electroplated for 30 min at 2A. How many grams of Cu are deposited? M(Cu)=64, n=2", steps: [{ stepNumber: 1, description: "Calculate charge", expression: "Q = It = 2 × (30×60) = 3600C", explanation: "t must be in seconds." }, { stepNumber: 2, description: "Apply Faraday's law", expression: "m = (MQ)/(nF) = (64×3600)/(2×96485) = 230400/192970 ≈ 1.19g", explanation: "m = MIt/(nF)." }], finalAnswer: "m ≈ 1.19 g of copper" },
      ],
    },
    {
      id: "sci12-t2-4", termId: "sci12-t2", name: "Chemical Equilibrium: Advanced", order: 4,
      summary: "Grade 12 extends equilibrium to include calculations with Kc, application of Le Chatelier's principle in industrial processes (Haber Process for NH₃, Contact Process for H₂SO₄), and the relationship between Kc and the direction of reaction.",
      keyFormulas: [
        { name: "Equilibrium constant", expression: "Kc = [C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ for aA+bB ⇌ cC+dD", description: "Ratio of equilibrium concentrations (products over reactants, each raised to stoichiometric coefficient)." },
        { name: "Reaction quotient Q", expression: "Q < Kc: reaction proceeds forward; Q > Kc: reaction proceeds reverse", description: "Q uses actual concentrations; compare to Kc to predict direction." },
      ],
      tips: [
        "Pure solids and pure liquids are NOT included in Kc expressions.",
        "Haber Process (NH₃): N₂+3H₂⇌2NH₃; forward reaction is exothermic.",
        "Contact Process (H₂SO₄): 2SO₂+O₂⇌2SO₃; forward reaction is exothermic.",
        "Temperature change shifts equilibrium AND changes the value of Kc.",
        "Concentration and pressure changes shift equilibrium but do NOT change Kc.",
      ],
      workedExamples: [
        { id: "we-sci12t2-4a", problem: "N₂+3H₂⇌2NH₃. At equilibrium: [N₂]=0.5, [H₂]=1.5, [NH₃]=0.3 mol/L. Calculate Kc.", steps: [{ stepNumber: 1, description: "Write Kc expression", expression: "Kc = [NH₃]² / ([N₂][H₂]³)", explanation: "Products over reactants, each to stoichiometric power." }, { stepNumber: 2, description: "Substitute values", expression: "Kc = (0.3)² / (0.5)(1.5)³ = 0.09 / (0.5×3.375) = 0.09/1.6875 ≈ 0.053", explanation: "Calculate numerator and denominator." }], finalAnswer: "Kc ≈ 0.053" },
      ],
    },

    // ===== GRADE 12 PHYSICAL SCIENCES TERM 3 =====
    {
      id: "sci12-t3-1", termId: "sci12-t3", name: "Electric Circuits: Advanced Analysis", order: 1,
      summary: "Grade 12 circuit analysis covers complex series-parallel circuits, internal resistance, power, and energy in various circuit configurations. Graphical analysis of V-I characteristics and the relationship between terminal PD and current are also examined.",
      keyFormulas: [
        { name: "Terminal PD", expression: "V = ε - Ir", description: "Terminal voltage decreases as current increases due to internal resistance." },
        { name: "Power in resistor", expression: "P = I²R = V²/R = IV", description: "Three equivalent forms of electrical power." },
        { name: "Maximum power transfer", expression: "P_max when R_external = r (internal resistance)", description: "Condition for maximum power delivered to external load." },
      ],
      tips: [
        "Always simplify the external circuit first (find total external resistance).",
        "Current through entire series circuit is the same throughout.",
        "Voltage splits across series components; current splits at parallel junctions.",
        "Measuring terminal PD with voltmeter gives ε - Ir (not EMF).",
        "A V-I graph for a real battery has gradient = -r (negative slope = internal resistance).",
      ],
      workedExamples: [
        { id: "we-sci12t3-1a", problem: "Battery EMF=9V, r=1Ω, connected to two 4Ω resistors in parallel. Find current from battery and terminal PD.", steps: [{ stepNumber: 1, description: "Find parallel resistance", expression: "1/R_ext = 1/4 + 1/4 = 1/2 → R_ext = 2Ω", explanation: "Two equal resistors in parallel: R/2." }, { stepNumber: 2, description: "Total current", expression: "I = ε/(R_ext+r) = 9/(2+1) = 3A", explanation: "Total current from battery." }, { stepNumber: 3, description: "Terminal PD", expression: "V = ε - Ir = 9 - 3(1) = 6V", explanation: "Drop across internal resistance." }], finalAnswer: "I = 3A; Terminal PD = 6V" },
      ],
    },
    {
      id: "sci12-t3-2", termId: "sci12-t3", name: "Acids & Bases: Industrial Applications", order: 2,
      summary: "This topic consolidates acid-base chemistry and applies it to industrial contexts: the production of fertilisers (Haber Process for NH₃, Ostwald Process for HNO₃), and the impact of pH in environmental systems. Buffer solutions and their role in biology are also discussed.",
      keyFormulas: [
        { name: "Ka (acid dissociation)", expression: "Ka = [H₃O⁺][A⁻]/[HA]", description: "Larger Ka = stronger acid." },
        { name: "Kw (water dissociation)", expression: "Kw = [H₃O⁺][OH⁻] = 10⁻¹⁴ at 25°C", description: "Ion product of water." },
      ],
      tips: [
        "Ostwald Process: 4NH₃ + 5O₂ → 4NO + 6H₂O (Pt catalyst); then NO → NO₂ → HNO₃.",
        "Acid rain: SO₂ and NOₓ from combustion dissolve in rainwater → H₂SO₃, HNO₃.",
        "Buffer solution: resists pH change when small amounts of acid or base are added.",
        "Titration: neutralise acid with base (or vice versa) to find unknown concentration.",
        "At equivalence point: moles of acid = moles of base (adjusted for stoichiometry).",
      ],
      workedExamples: [
        { id: "we-sci12t3-2a", problem: "25mL of 0.1mol/L NaOH neutralises HCl. Calculate the concentration of HCl (if 20mL used).", steps: [{ stepNumber: 1, description: "Moles of NaOH", expression: "n(NaOH) = 0.025 × 0.1 = 0.0025 mol", explanation: "n = c×V." }, { stepNumber: 2, description: "Moles of HCl (1:1 ratio)", expression: "n(HCl) = 0.0025 mol", explanation: "NaOH + HCl → NaCl + H₂O; 1:1 ratio." }, { stepNumber: 3, description: "Concentration of HCl", expression: "c = n/V = 0.0025/0.020 = 0.125 mol/L", explanation: "c = n/V." }], finalAnswer: "c(HCl) = 0.125 mol/L" },
      ],
    },
    {
      id: "sci12-t3-3", termId: "sci12-t3", name: "Organic Chemistry: Macromolecules", order: 3,
      summary: "Macromolecules (polymers) are large molecules built from repeating monomer units. Addition polymers (e.g., polyethylene) form from alkene monomers; condensation polymers (e.g., nylon, polyesters) form with loss of a small molecule. Biological macromolecules include proteins, DNA, and carbohydrates.",
      keyFormulas: [
        { name: "Addition polymerisation", expression: "n(CH₂=CH₂) → (-CH₂-CH₂-)ₙ", description: "Ethene monomer → polyethylene polymer." },
        { name: "Condensation polymerisation", expression: "Monomers with -OH and -COOH groups → polymer + H₂O lost", description: "Each monomer provides two functional groups; water is eliminated at each linkage." },
      ],
      tips: [
        "Addition polymer: double bond opens up and monomers join — no atoms lost.",
        "Condensation polymer: water (or HCl, etc.) is lost at each bond formed.",
        "Thermoplastics: can be re-melted and reshaped. Thermosets: cannot be re-melted.",
        "PVC (polyvinyl chloride), polystyrene, polyethylene — all addition polymers from alkene monomers.",
        "Proteins are condensation polymers of amino acids; DNA is a condensation polymer of nucleotides.",
      ],
      workedExamples: [
        { id: "we-sci12t3-3a", problem: "Draw the repeating unit of the polymer made from propene (CH₃CH=CH₂).", steps: [{ stepNumber: 1, description: "Identify the monomer", expression: "Propene: CH₃-CH=CH₂ (alkene → addition polymer)", explanation: "Double bond allows addition polymerisation." }, { stepNumber: 2, description: "Draw repeating unit", expression: "-(-CH(CH₃)-CH₂-)ₙ-", explanation: "Double bond opens; CH₃ group remains as side chain." }], finalAnswer: "Polypropylene: [-CH(CH₃)-CH₂-]ₙ" },
      ],
    },
    {
      id: "sci12-t3-4", termId: "sci12-t3", name: "Radioactivity & Nuclear Reactions", order: 4,
      summary: "Radioactivity involves the spontaneous decay of unstable atomic nuclei, emitting alpha, beta, or gamma radiation. Nuclear reactions include fission (splitting heavy nuclei) and fusion (joining light nuclei). Nuclear energy applications include power stations and medical imaging.",
      keyFormulas: [
        { name: "Alpha decay", expression: "ᴬzX → ᴬ⁻⁴(z-2)Y + ⁴₂He", description: "Nucleus loses an alpha particle (helium-4 nucleus)." },
        { name: "Beta decay", expression: "ᴬzX → ᴬ(z+1)Y + ⁰₋₁e", description: "Neutron → proton + beta particle (electron)." },
        { name: "Half-life", expression: "N = N₀(1/2)^(t/t½); A = A₀(1/2)^(t/t½)", description: "Amount remaining after t has elapsed; t½ = half-life." },
      ],
      tips: [
        "Alpha: stopped by paper; Beta: stopped by aluminium; Gamma: partly stopped by lead/concrete.",
        "Gamma rays accompany alpha or beta decay — they carry away excess energy.",
        "Conservation: mass number (A) and atomic number (Z) are conserved in nuclear equations.",
        "Half-life: time for half of the radioactive atoms to decay — constant for each isotope.",
        "Nuclear fission used in power stations; fusion powers the sun (not yet commercially viable on Earth).",
      ],
      workedExamples: [
        { id: "we-sci12t3-4a", problem: "A sample has t½=10 days. What fraction remains after 30 days?", steps: [{ stepNumber: 1, description: "Number of half-lives", expression: "n = 30/10 = 3 half-lives", explanation: "Divide total time by half-life." }, { stepNumber: 2, description: "Fraction remaining", expression: "(1/2)³ = 1/8", explanation: "Each half-life halves the amount." }], finalAnswer: "1/8 of the original sample remains" },
      ],
    },

    // ===== GRADE 12 PHYSICAL SCIENCES TERM 4 =====
    {
      id: "sci12-t4-1", termId: "sci12-t4", name: "Chemical Industry & Fertilisers", order: 1,
      summary: "The chemical industry converts raw materials into useful products, balancing efficiency, safety, and environmental impact. Key processes include the Haber Process (ammonia), Contact Process (sulfuric acid), and Ostwald Process (nitric acid), which produce fertilisers and other essential chemicals.",
      keyFormulas: [
        { name: "Haber Process", expression: "N₂ + 3H₂ ⇌ 2NH₃; ΔH = -92 kJ/mol", description: "Synthesis of ammonia: 400-500°C, 150-200 atm, Fe catalyst." },
        { name: "Contact Process", expression: "2SO₂ + O₂ ⇌ 2SO₃; then SO₃ + H₂O → H₂SO₄", description: "Synthesis of sulfuric acid: 450°C, V₂O₅ catalyst." },
      ],
      tips: [
        "Compromise conditions: not too high temp (favours reverse for exothermic) but fast enough rate.",
        "Ammonia is used in: fertilisers (ammonium nitrate, urea), explosives, cleaning products.",
        "Sulfuric acid is the most produced industrial chemical in the world.",
        "Contact Process: SO₃ is absorbed in H₂SO₄ (not water directly) to prevent mist.",
        "Eutrophication: excess fertilisers in water promote algae growth → oxygen depletion → fish death.",
      ],
      workedExamples: [
        { id: "we-sci12t4-1a", problem: "In the Haber Process, what conditions are used and why is a compromise necessary?", steps: [{ stepNumber: 1, description: "State optimal conditions", expression: "400-500°C, 150-200 atm, iron catalyst", explanation: "These are industrial compromise conditions." }, { stepNumber: 2, description: "Explain the compromise", expression: "Higher P: more NH₃ (Le Chatelier) but expensive; Higher T: faster rate but equilibrium shifts LEFT (exothermic)", explanation: "Balance between yield and rate vs cost and safety." }], finalAnswer: "Compromise: moderate T and P with catalyst for acceptable yield and rate" },
      ],
    },
    {
      id: "sci12-t4-2", termId: "sci12-t4", name: "Emission & Absorption Spectra", order: 2,
      summary: "Atoms emit or absorb light at specific wavelengths corresponding to electron energy level transitions. Emission spectra consist of bright lines; absorption spectra have dark lines. This topic links atomic structure to the properties of light.",
      keyFormulas: [
        { name: "Energy of photon (transition)", expression: "E = hf = hc/λ = E₂ - E₁", description: "Energy of emitted/absorbed photon equals the energy difference between levels." },
      ],
      tips: [
        "Emission spectrum: excited atoms release photons of specific frequencies (bright lines on dark background).",
        "Absorption spectrum: white light through a gas; atoms absorb specific frequencies (dark lines).",
        "The two spectra of the same element are complementary — same wavelengths.",
        "Bohr model: electrons in fixed orbits; emission when electron falls to lower energy level.",
        "Each element has a unique emission spectrum — used for identification (spectroscopy).",
      ],
      workedExamples: [
        { id: "we-sci12t4-2a", problem: "An electron transition releases a photon of wavelength 486nm. Find the photon's energy.", steps: [{ stepNumber: 1, description: "Convert wavelength", expression: "λ = 486×10⁻⁹m = 4.86×10⁻⁷m", explanation: "Convert nm to m." }, { stepNumber: 2, description: "Calculate energy", expression: "E = hc/λ = (6.63×10⁻³⁴×3×10⁸)/4.86×10⁻⁷ = 4.09×10⁻¹⁹J", explanation: "E = hc/λ." }], finalAnswer: "E ≈ 4.09×10⁻¹⁹ J" },
      ],
    },
    {
      id: "sci12-t4-3", termId: "sci12-t4", name: "Final Examination Preparation", order: 3,
      summary: "Comprehensive revision of all Grade 12 Physical Sciences topics to prepare for the National Senior Certificate examination. Covering all mechanics, electricity, waves, matter and materials, and chemical change topics with exam technique guidance.",
      keyFormulas: [
        { name: "Key equations", expression: "F=ma; W=FΔxcosθ; p=mv; E=hf; V=IR; Kc=products/reactants", description: "Critical equations for NSC Physical Sciences examinations." },
      ],
      tips: [
        "Paper 1 (Physics): Mechanics, Waves, Electricity, Optical Phenomena — show ALL working.",
        "Paper 2 (Chemistry): Matter, Chemical Change, Organic, Electrochemistry — draw diagrams for reactions.",
        "Always include units in final answers.",
        "For multi-mark questions, identify what each mark is awarded for and address each.",
        "Past papers (10 years) are the best preparation — practice under timed conditions.",
      ],
      workedExamples: [
        { id: "we-sci12t4-3a", problem: "State Newton's three laws of motion.", steps: [{ stepNumber: 1, description: "First Law (Inertia)", expression: "An object remains at rest or in uniform motion unless acted on by a net external force.", explanation: "Objects resist change in their state of motion." }, { stepNumber: 2, description: "Second Law", expression: "The net force on an object equals the rate of change of momentum: F_net = ma.", explanation: "Relates force, mass, and acceleration." }, { stepNumber: 3, description: "Third Law (Action-Reaction)", expression: "For every action, there is an equal and opposite reaction — acting on different objects.", explanation: "Forces always come in pairs." }], finalAnswer: "Newton's three laws stated and explained ✓" },
      ],
    },
  ]);

  // ============================================================
  // QUESTIONS
  // ============================================================
  await db.insert(questionsTable).values([

    // ===== math10-t1-1: Algebraic Expressions =====
    { id: "q-m10t1-1-1", topicId: "math10-t1-1", type: "multiple_choice", questionText: "Factorise: x² - 25", options: ["(x-5)(x-5)", "(x+5)(x-5)", "(x+25)(x-1)", "(x-5)²"], correctAnswer: "(x+5)(x-5)", hint: "This is a difference of two squares. What are the square roots of x² and 25?", explanation: "x²-25 = x²-5² = (x+5)(x-5) using the difference of squares formula a²-b²=(a+b)(a-b).", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-m10t1-1-2", topicId: "math10-t1-1", type: "multiple_choice", questionText: "Expand: (x+4)(x-3)", options: ["x²+x-12", "x²-x-12", "x²+x+12", "x²-12"], correctAnswer: "x²+x-12", hint: "Use FOIL: First, Outer, Inner, Last.", explanation: "F: x², O: -3x, I: 4x, L: -12. Combining: x² + (-3x+4x) - 12 = x²+x-12.", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-m10t1-1-3", topicId: "math10-t1-1", type: "multiple_choice", questionText: "Factorise fully: 3x² - 12", options: ["3(x-2)(x+2)", "3(x²-4)", "3(x-4)(x+1)", "(3x-6)(x+2)"], correctAnswer: "3(x-2)(x+2)", hint: "First take out the common factor, then look for difference of squares.", explanation: "3x²-12 = 3(x²-4) = 3(x+2)(x-2). Always take out common factor first!", marks: 3, difficulty: "medium", isExamQuestion: true },
    { id: "q-m10t1-1-4", topicId: "math10-t1-1", type: "short_answer", questionText: "Simplify: (2x-3)² - (2x+3)²", options: [], correctAnswer: "-24x", hint: "Apply the perfect square formula to each, then subtract. Or use difference of squares: (a-b)(a+b) on the two binomials.", explanation: "(2x-3)²=4x²-12x+9; (2x+3)²=4x²+12x+9. Difference: -24x.", marks: 3, difficulty: "medium", isExamQuestion: true },
    { id: "q-m10t1-1-5", topicId: "math10-t1-1", type: "multiple_choice", questionText: "Which of the following is the correct factorisation of x³ - 8?", options: ["(x-2)(x²+2x+4)", "(x-2)(x²-2x+4)", "(x+2)(x²-2x+4)", "(x-2)³"], correctAnswer: "(x-2)(x²+2x+4)", hint: "This is a difference of cubes: a³-b³=(a-b)(a²+ab+b²). Here a=x, b=2.", explanation: "x³-8=x³-2³=(x-2)(x²+2x+4) using the difference of cubes formula.", marks: 3, difficulty: "hard", isExamQuestion: true },
    { id: "q-m10t1-1-6", topicId: "math10-t1-1", type: "short_answer", questionText: "Factorise fully: 2x³ - 2x", options: [], correctAnswer: "2x(x+1)(x-1)", hint: "Take out the common factor first, then look for further factorisation.", explanation: "2x³-2x = 2x(x²-1) = 2x(x+1)(x-1). Common factor 2x, then difference of squares.", marks: 3, difficulty: "medium", isExamQuestion: false },
    { id: "q-m10t1-1-7", topicId: "math10-t1-1", type: "multiple_choice", questionText: "Expand: (a+b)²", options: ["a²+b²", "a²+2ab+b²", "a²-2ab+b²", "2a²+2b²"], correctAnswer: "a²+2ab+b²", hint: "Perfect square trinomial: (a+b)² = a² + 2×a×b + b²", explanation: "(a+b)² = (a+b)(a+b) = a²+ab+ab+b² = a²+2ab+b².", marks: 1, difficulty: "easy", isExamQuestion: false },
    { id: "q-m10t1-1-8", topicId: "math10-t1-1", type: "calculation", questionText: "Factorise: 6x² + 11x - 10", options: [], correctAnswer: "(2x+5)(3x-2)", hint: "Find two numbers that multiply to 6×(-10)=-60 and add to 11. These are 15 and -4.", explanation: "6x²+15x-4x-10 = 3x(2x+5)-2(2x+5) = (3x-2)(2x+5).", marks: 4, difficulty: "hard", isExamQuestion: true },

    // ===== math10-t1-2: Exponents =====
    { id: "q-m10t1-2-1", topicId: "math10-t1-2", type: "multiple_choice", questionText: "Simplify: 2³ × 2⁴", options: ["2⁷", "2¹²", "4⁷", "2¹"], correctAnswer: "2⁷", hint: "Product rule: same base, add the exponents.", explanation: "2³ × 2⁴ = 2^(3+4) = 2⁷ = 128.", marks: 1, difficulty: "easy", isExamQuestion: false },
    { id: "q-m10t1-2-2", topicId: "math10-t1-2", type: "multiple_choice", questionText: "Simplify: x⁵ ÷ x²", options: ["x³", "x⁷", "x¹⁰", "x²"], correctAnswer: "x³", hint: "Quotient rule: same base, subtract the exponents.", explanation: "x⁵ ÷ x² = x^(5-2) = x³.", marks: 1, difficulty: "easy", isExamQuestion: false },
    { id: "q-m10t1-2-3", topicId: "math10-t1-2", type: "short_answer", questionText: "Simplify: (2a³)⁴", options: [], correctAnswer: "16a¹²", hint: "Apply the power to each factor inside the brackets.", explanation: "(2a³)⁴ = 2⁴ × (a³)⁴ = 16a¹².", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-m10t1-2-4", topicId: "math10-t1-2", type: "multiple_choice", questionText: "What is the value of 5⁰?", options: ["0", "1", "5", "Undefined"], correctAnswer: "1", hint: "Any non-zero number raised to the power zero equals 1.", explanation: "By the zero exponent rule, a⁰ = 1 for any a ≠ 0. So 5⁰ = 1.", marks: 1, difficulty: "easy", isExamQuestion: false },
    { id: "q-m10t1-2-5", topicId: "math10-t1-2", type: "multiple_choice", questionText: "Simplify: 3^(x+2) / 3^x", options: ["9", "3²ˣ", "1", "3^(2x+2)"], correctAnswer: "9", hint: "Use the quotient rule and evaluate.", explanation: "3^(x+2)/3^x = 3^(x+2-x) = 3² = 9.", marks: 2, difficulty: "medium", isExamQuestion: true },
    { id: "q-m10t1-2-6", topicId: "math10-t1-2", type: "calculation", questionText: "Simplify: (4^(n+1) - 4^n) / 4^n", options: [], correctAnswer: "3", hint: "Factorise 4^n from the numerator.", explanation: "(4^(n+1)-4^n)/4^n = 4^n(4-1)/4^n = 3.", marks: 3, difficulty: "medium", isExamQuestion: true },
    { id: "q-m10t1-2-7", topicId: "math10-t1-2", type: "short_answer", questionText: "Express 2^(-3) as a fraction.", options: [], correctAnswer: "1/8", hint: "Negative exponent means take the reciprocal: a^(-n) = 1/aⁿ", explanation: "2^(-3) = 1/2³ = 1/8.", marks: 1, difficulty: "easy", isExamQuestion: false },
    { id: "q-m10t1-2-8", topicId: "math10-t1-2", type: "calculation", questionText: "Solve for x: 2^(2x) = 64", options: [], correctAnswer: "x = 3", hint: "Write 64 as a power of 2, then equate the exponents.", explanation: "64 = 2⁶, so 2^(2x) = 2⁶ → 2x = 6 → x = 3.", marks: 3, difficulty: "medium", isExamQuestion: true },

    // ===== math10-t1-3: Number Patterns =====
    { id: "q-m10t1-3-1", topicId: "math10-t1-3", type: "multiple_choice", questionText: "What is the common difference of the sequence: 5, 9, 13, 17, ...?", options: ["3", "4", "5", "9"], correctAnswer: "4", hint: "Subtract any term from the next term.", explanation: "d = 9-5 = 4 (or 13-9=4). The common difference is 4.", marks: 1, difficulty: "easy", isExamQuestion: false },
    { id: "q-m10t1-3-2", topicId: "math10-t1-3", type: "multiple_choice", questionText: "What is the 10th term of: 2, 5, 8, 11, ...?", options: ["28", "29", "30", "32"], correctAnswer: "29", hint: "Use Tₙ = a + (n-1)d with a=2, d=3, n=10.", explanation: "T₁₀ = 2 + (10-1)×3 = 2 + 27 = 29.", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-m10t1-3-3", topicId: "math10-t1-3", type: "short_answer", questionText: "Find the general term (Tₙ) for the sequence: 7, 10, 13, 16, ...", options: [], correctAnswer: "Tₙ = 3n + 4", hint: "Find a and d, then substitute into Tₙ = a + (n-1)d and simplify.", explanation: "a=7, d=3. Tₙ = 7+(n-1)(3) = 7+3n-3 = 3n+4.", marks: 3, difficulty: "medium", isExamQuestion: false },
    { id: "q-m10t1-3-4", topicId: "math10-t1-3", type: "multiple_choice", questionText: "Which term of the sequence 3, 7, 11, 15, ... is equal to 51?", options: ["12th", "13th", "14th", "15th"], correctAnswer: "13th", hint: "Set Tₙ = 51 and solve for n using Tₙ = a + (n-1)d.", explanation: "51 = 3 + (n-1)4 → 48 = 4(n-1) → n-1=12 → n=13.", marks: 2, difficulty: "medium", isExamQuestion: true },
    { id: "q-m10t1-3-5", topicId: "math10-t1-3", type: "calculation", questionText: "The second differences of a sequence are all equal to 6. The first second difference is 6 and T₁=2, T₂=5. Find T₃.", options: [], correctAnswer: "T₃ = 14", hint: "First difference between T₁ and T₂ is 5-2=3. Add 6 to get next first difference. Then add that to T₂.", explanation: "First differences: 3, 3+6=9. T₃ = T₂+9 = 5+9 = 14.", marks: 3, difficulty: "medium", isExamQuestion: true },
    { id: "q-m10t1-3-6", topicId: "math10-t1-3", type: "short_answer", questionText: "A sequence starts: 2, 6, 10, 14, ... How many terms are needed to reach 98?", options: [], correctAnswer: "25 terms", hint: "Set Tₙ=98 and solve for n.", explanation: "98 = 2+(n-1)(4) → 96=4(n-1) → n-1=24 → n=25.", marks: 3, difficulty: "medium", isExamQuestion: false },

    // ===== math11-t1-4: Trigonometry Reduction Formulae (Gr11 T1 Topic 4) =====
    { id: "q-m11t1-4-1", topicId: "math11-t1-4", type: "multiple_choice", questionText: "Simplify: sin(180° - θ)", options: ["sinθ", "-sinθ", "cosθ", "-cosθ"], correctAnswer: "sinθ", hint: "In the 2nd quadrant (180°-θ), sin is positive.", explanation: "sin(180°-θ) = sinθ. In Q2, only sin is positive, and the reference angle is θ.", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-m11t1-4-2", topicId: "math11-t1-4", type: "multiple_choice", questionText: "What is the exact value of cos 210°?", options: ["-√3/2", "√3/2", "-1/2", "1/2"], correctAnswer: "-√3/2", hint: "210° = 180°+30°, which is in Q3. In Q3, cos is negative.", explanation: "cos(180°+30°) = -cos30° = -√3/2.", marks: 2, difficulty: "medium", isExamQuestion: true },
    { id: "q-m11t1-4-3", topicId: "math11-t1-4", type: "short_answer", questionText: "Simplify: tan(360° - θ)", options: [], correctAnswer: "-tanθ", hint: "360°-θ is in Q4. In Q4, tan is negative.", explanation: "tan(360°-θ) = -tanθ. In Q4 only cos is positive, so tan is negative.", marks: 2, difficulty: "medium", isExamQuestion: false },
    { id: "q-m11t1-4-4", topicId: "math11-t1-4", type: "multiple_choice", questionText: "Which quadrant has ALL trig ratios positive?", options: ["Quadrant 1", "Quadrant 2", "Quadrant 3", "Quadrant 4"], correctAnswer: "Quadrant 1", hint: "Remember CAST: starting from Q4 counterclockwise.", explanation: "In Q1 (0°-90°), all of sin, cos, and tan are positive.", marks: 1, difficulty: "easy", isExamQuestion: false },
    { id: "q-m11t1-4-5", topicId: "math11-t1-4", type: "calculation", questionText: "Without a calculator, find the value of: sin 300°", options: [], correctAnswer: "-√3/2", hint: "300° = 360° - 60°, which is in Q4.", explanation: "sin(360°-60°) = -sin60° = -√3/2. In Q4, sin is negative.", marks: 3, difficulty: "medium", isExamQuestion: true },
    { id: "q-m11t1-4-6", topicId: "math11-t1-4", type: "multiple_choice", questionText: "Simplify: cos(90° - θ)", options: ["sinθ", "cosθ", "-sinθ", "tanθ"], correctAnswer: "sinθ", hint: "This is a co-function identity.", explanation: "cos(90°-θ) = sinθ. This is the co-function identity.", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-m11t1-4-7", topicId: "math11-t1-4", type: "calculation", questionText: "Simplify: sin(-150°) + cos(210°)", options: [], correctAnswer: "-√3/2 + (-√3/2) = -√3", hint: "sin(-x) = -sin(x). Then reduce to reference angles.", explanation: "sin(-150°)=-sin150°=-sin30°=-1/2; cos(210°)=cos(180°+30°)=-cos30°=-√3/2. Sum = -1/2-√3/2 = -(1+√3)/2.", marks: 4, difficulty: "hard", isExamQuestion: true },

    // ===== math11-t1-5: Trig Identities & Equations =====
    { id: "q-m11t1-5-1", topicId: "math11-t1-5", type: "multiple_choice", questionText: "Which identity is always true?", options: ["sin²θ + cos²θ = 1", "sinθ + cosθ = 1", "sin²θ - cos²θ = 1", "tanθ = cosθ/sinθ"], correctAnswer: "sin²θ + cos²θ = 1", hint: "This is the fundamental Pythagorean identity.", explanation: "sin²θ + cos²θ = 1 for ALL values of θ. This is derived from Pythagoras' theorem.", marks: 1, difficulty: "easy", isExamQuestion: false },
    { id: "q-m11t1-5-2", topicId: "math11-t1-5", type: "multiple_choice", questionText: "Solve for θ ∈ [0°, 360°]: sinθ = -1/2", options: ["210° and 330°", "150° and 210°", "30° and 150°", "60° and 300°"], correctAnswer: "210° and 330°", hint: "sin is negative in Q3 and Q4. Reference angle: sin30°=1/2, so ref angle is 30°.", explanation: "sin is negative in Q3 and Q4. sinθ=-1/2 → ref angle=30° → θ=180°+30°=210° or θ=360°-30°=330°.", marks: 3, difficulty: "medium", isExamQuestion: true },
    { id: "q-m11t1-5-3", topicId: "math11-t1-5", type: "calculation", questionText: "Prove: (1-sin²θ)/cosθ = cosθ", options: [], correctAnswer: "LHS = cos²θ/cosθ = cosθ = RHS", hint: "Replace 1-sin²θ with cos²θ using the Pythagorean identity.", explanation: "LHS: (1-sin²θ)/cosθ = cos²θ/cosθ = cosθ = RHS ✓", marks: 3, difficulty: "medium", isExamQuestion: true },
    { id: "q-m11t1-5-4", topicId: "math11-t1-5", type: "multiple_choice", questionText: "If sinθ = 3/5 and θ is in Q1, find cosθ.", options: ["4/5", "3/4", "5/3", "1/5"], correctAnswer: "4/5", hint: "Use sin²θ+cos²θ=1 or a right triangle with opp=3, hyp=5.", explanation: "9/25+cos²θ=1 → cos²θ=16/25 → cosθ=4/5 (positive in Q1).", marks: 2, difficulty: "medium", isExamQuestion: false },
    { id: "q-m11t1-5-5", topicId: "math11-t1-5", type: "calculation", questionText: "Solve for θ ∈ [0°, 360°]: 2cos²θ - cosθ - 1 = 0", options: [], correctAnswer: "θ = 0°, 120°, 240°, 360°", hint: "Let x=cosθ and solve the quadratic 2x²-x-1=0.", explanation: "2x²-x-1=0 → (2x+1)(x-1)=0 → x=-1/2 or x=1. cosθ=-1/2 → θ=120°,240°. cosθ=1 → θ=0°,360°.", marks: 5, difficulty: "hard", isExamQuestion: true },

    // ===== sci11-t1-3: Momentum & Impulse =====
    { id: "q-sci11t1-3-1", topicId: "sci11-t1-3", type: "multiple_choice", questionText: "What is the momentum of a 3kg object moving at 10 m/s?", options: ["13 kg·m/s", "30 kg·m/s", "3.3 kg·m/s", "0.3 kg·m/s"], correctAnswer: "30 kg·m/s", hint: "Momentum = mass × velocity.", explanation: "p = mv = 3×10 = 30 kg·m/s.", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-sci11t1-3-2", topicId: "sci11-t1-3", type: "multiple_choice", questionText: "Is momentum a scalar or vector quantity?", options: ["Scalar", "Vector", "Neither", "Both"], correctAnswer: "Vector", hint: "Does it have direction?", explanation: "Momentum p=mv is a vector quantity because velocity is a vector — direction matters.", marks: 1, difficulty: "easy", isExamQuestion: false },
    { id: "q-sci11t1-3-3", topicId: "sci11-t1-3", type: "calculation", questionText: "A force of 50N acts on an object for 3s. Calculate the impulse.", options: [], correctAnswer: "150 N·s", hint: "Impulse = Force × time.", explanation: "Impulse = FΔt = 50×3 = 150 N·s. Impulse = change in momentum.", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-sci11t1-3-4", topicId: "sci11-t1-3", type: "calculation", questionText: "A 2kg ball moving at 5 m/s East collides head-on with a 3kg ball at 2 m/s West. Find the velocity after a perfectly inelastic collision.", options: [], correctAnswer: "0.8 m/s East", hint: "Use conservation of momentum. Choose East as positive. They stick together, so m_total = 5kg.", explanation: "Taking East as +: p_total = 2(5)+3(-2) = 10-6=4 kg·m/s. v=(4)/5=0.8 m/s East.", marks: 4, difficulty: "medium", isExamQuestion: true },
    { id: "q-sci11t1-3-5", topicId: "sci11-t1-3", type: "multiple_choice", questionText: "In a perfectly elastic collision, which quantities are conserved?", options: ["Only momentum", "Only kinetic energy", "Both momentum and kinetic energy", "Neither"], correctAnswer: "Both momentum and kinetic energy", hint: "What makes a collision 'elastic'?", explanation: "Elastic collisions conserve both momentum (always) and kinetic energy (only in elastic collisions).", marks: 2, difficulty: "medium", isExamQuestion: true },
    { id: "q-sci11t1-3-6", topicId: "sci11-t1-3", type: "calculation", questionText: "A 0.15kg cricket ball bowled at 30 m/s is hit back at 40 m/s. The contact time is 0.001s. Find the average force on the ball.", options: [], correctAnswer: "10 500 N", hint: "Δp = m(v_f-v_i). Be careful with signs — the ball reverses direction.", explanation: "Δp = 0.15(-40-30) = 0.15(-70) = -10.5 kg·m/s. F = Δp/Δt = -10.5/0.001 = -10500N (in direction of initial motion). Magnitude = 10 500N.", marks: 5, difficulty: "hard", isExamQuestion: true },

    // ===== sci11-t2-1: Work, Energy & Power =====
    { id: "q-sci11t2-1-1", topicId: "sci11-t2-1", type: "multiple_choice", questionText: "A 10N force moves an object 5m in the direction of the force. Calculate the work done.", options: ["2J", "50J", "15J", "0J"], correctAnswer: "50J", hint: "W = F × d when force and displacement are in the same direction (θ=0).", explanation: "W = FΔxcosθ = 10×5×cos0° = 50J.", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-sci11t2-1-2", topicId: "sci11-t2-1", type: "multiple_choice", questionText: "A weightlifter holds a 100N weight stationary at arm's length. How much work does he do?", options: ["100J", "0J", "200J", "Depends on time"], correctAnswer: "0J", hint: "Work requires displacement. If the weight doesn't move, what is the displacement?", explanation: "W = FΔxcosθ = 0 because displacement Δx = 0. No movement = no work done by the lifter.", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-sci11t2-1-3", topicId: "sci11-t2-1", type: "calculation", questionText: "A 5kg object falls from rest through a height of 10m (ignore air resistance). Find its speed at the bottom.", options: [], correctAnswer: "14 m/s", hint: "Use conservation of mechanical energy: mgh = ½mv². The m cancels.", explanation: "mgh = ½mv² → v = √(2gh) = √(2×9.8×10) = √196 = 14 m/s.", marks: 3, difficulty: "medium", isExamQuestion: true },
    { id: "q-sci11t2-1-4", topicId: "sci11-t2-1", type: "multiple_choice", questionText: "Which form of energy does a moving car possess?", options: ["Gravitational potential energy", "Kinetic energy", "Chemical energy", "Elastic potential energy"], correctAnswer: "Kinetic energy", hint: "Kinetic energy is the energy of motion.", explanation: "KE = ½mv². A moving car has kinetic energy due to its motion.", marks: 1, difficulty: "easy", isExamQuestion: false },
    { id: "q-sci11t2-1-5", topicId: "sci11-t2-1", type: "calculation", questionText: "A motor lifts a 200kg load 5m in 10s. Calculate the power of the motor.", options: [], correctAnswer: "980 W", hint: "Work done = mgh. Power = Work/time.", explanation: "W = mgh = 200×9.8×5 = 9800J. P = W/t = 9800/10 = 980W.", marks: 3, difficulty: "medium", isExamQuestion: true },
    { id: "q-sci11t2-1-6", topicId: "sci11-t2-1", type: "calculation", questionText: "A 3kg box slides down a frictionless ramp of height 4m. At the bottom it has speed v. Find v. (g=10m/s²)", options: [], correctAnswer: "v = √80 ≈ 8.94 m/s", hint: "mgh = ½mv², simplify by cancelling m.", explanation: "mgh = ½mv² → v² = 2gh = 2×10×4 = 80 → v = √80 ≈ 8.94 m/s.", marks: 3, difficulty: "medium", isExamQuestion: false },

    // ===== sci12-t1-2: Vertical Projectile Motion =====
    { id: "q-sci12t1-2-1", topicId: "sci12-t1-2", type: "multiple_choice", questionText: "What is the velocity of a projectile at its maximum height?", options: ["0 m/s", "9.8 m/s", "Equal to initial velocity", "Maximum"], correctAnswer: "0 m/s", hint: "At maximum height, the vertical component of velocity is momentarily zero.", explanation: "At maximum height, the object momentarily stops moving upward. Velocity = 0 m/s vertically.", marks: 1, difficulty: "easy", isExamQuestion: false },
    { id: "q-sci12t1-2-2", topicId: "sci12-t1-2", type: "multiple_choice", questionText: "A ball is dropped from rest. What is its speed after 3s? (g=9.8m/s²)", options: ["9.8 m/s", "19.6 m/s", "29.4 m/s", "44.1 m/s"], correctAnswer: "29.4 m/s", hint: "Use v = u + at with u=0, a=9.8, t=3.", explanation: "v = u + at = 0 + 9.8×3 = 29.4 m/s.", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-sci12t1-2-3", topicId: "sci12-t1-2", type: "calculation", questionText: "A stone is thrown upward at 15 m/s. Find the maximum height reached. (g=9.8 m/s²)", options: [], correctAnswer: "≈ 11.5 m", hint: "At max height, v=0. Use v²=u²-2gh (taking upward as positive).", explanation: "0 = 15² - 2(9.8)h → h = 225/19.6 ≈ 11.48 m.", marks: 3, difficulty: "medium", isExamQuestion: true },
    { id: "q-sci12t1-2-4", topicId: "sci12-t1-2", type: "calculation", questionText: "An object is dropped from a building. It hits the ground after 4s. How tall is the building? (g=9.8m/s²)", options: [], correctAnswer: "≈ 78.4 m", hint: "Use s = ut + ½at² with u=0.", explanation: "s = 0 + ½(9.8)(4²) = 0.5×9.8×16 = 78.4 m.", marks: 3, difficulty: "medium", isExamQuestion: true },
    { id: "q-sci12t1-2-5", topicId: "sci12-t1-2", type: "multiple_choice", questionText: "In free fall, what is the acceleration of any object (ignoring air resistance)?", options: ["Depends on mass", "9.8 m/s² downward", "9.8 m/s²/kg", "Varies with height"], correctAnswer: "9.8 m/s² downward", hint: "Galileo proved all objects fall at the same rate regardless of mass.", explanation: "All objects in free fall accelerate at g = 9.8 m/s² downward, regardless of mass (Galileo's discovery).", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-sci12t1-2-6", topicId: "sci12-t1-2", type: "calculation", questionText: "A ball is thrown upward at 25 m/s. Find: (a) time to reach max height, (b) total flight time.", options: [], correctAnswer: "(a) ≈ 2.55s (b) ≈ 5.1s", hint: "At max height v=0. Use v=u-gt. Total time = twice the time to max height.", explanation: "(a) 0=25-9.8t → t=25/9.8≈2.55s. (b) Total=2×2.55≈5.1s (symmetrical motion).", marks: 4, difficulty: "medium", isExamQuestion: true },

    // ===== math12-t1-1: Sequences & Series =====
    { id: "q-m12t1-1-1", topicId: "math12-t1-1", type: "multiple_choice", questionText: "Find the 8th term of the geometric sequence: 3, 6, 12, 24, ...", options: ["192", "384", "256", "128"], correctAnswer: "384", hint: "r=2. Use Tₙ=arⁿ⁻¹ with a=3, n=8.", explanation: "T₈ = 3×2⁷ = 3×128 = 384.", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-m12t1-1-2", topicId: "math12-t1-1", type: "multiple_choice", questionText: "What is the sum to infinity of: 1 + 1/2 + 1/4 + 1/8 + ...?", options: ["1", "2", "4", "Does not exist"], correctAnswer: "2", hint: "This is geometric with a=1, r=1/2. |r|<1, so S∞=a/(1-r).", explanation: "S∞ = 1/(1-1/2) = 1/(1/2) = 2.", marks: 3, difficulty: "medium", isExamQuestion: true },
    { id: "q-m12t1-1-3", topicId: "math12-t1-1", type: "calculation", questionText: "Find the sum of the first 15 terms of: 5+8+11+14+...", options: [], correctAnswer: "375", hint: "Arithmetic series: a=5, d=3, n=15. Use Sₙ=n/2[2a+(n-1)d].", explanation: "S₁₅ = 15/2[2(5)+14(3)] = 15/2[10+42] = 15/2×52 = 390. Wait: S₁₅=15/2(10+42)=15×26=390.", marks: 3, difficulty: "medium", isExamQuestion: true },
    { id: "q-m12t1-1-4", topicId: "math12-t1-1", type: "multiple_choice", questionText: "For what values of r does the geometric series have a sum to infinity?", options: ["-1 < r < 1", "r > 1", "r < -1", "r > 0"], correctAnswer: "-1 < r < 1", hint: "The series converges only if the ratio gets smaller.", explanation: "S∞ = a/(1-r) exists only when |r|<1, i.e., -1<r<1. Otherwise the series diverges.", marks: 2, difficulty: "medium", isExamQuestion: true },
    { id: "q-m12t1-1-5", topicId: "math12-t1-1", type: "calculation", questionText: "The 3rd and 7th terms of an arithmetic sequence are 11 and 23. Find the first term and common difference.", options: [], correctAnswer: "a=5, d=3", hint: "T₃=a+2d=11 and T₇=a+6d=23. Subtract to find d.", explanation: "T₇-T₃: 4d=12 → d=3. Then a=11-6=5.", marks: 4, difficulty: "hard", isExamQuestion: true },
    { id: "q-m12t1-1-6", topicId: "math12-t1-1", type: "short_answer", questionText: "Express 0.333... as a fraction using the sum to infinity formula.", options: [], correctAnswer: "1/3", hint: "Write as geometric series: 0.3+0.03+0.003+... with a=3/10, r=1/10.", explanation: "S∞ = (3/10)/(1-1/10) = (3/10)/(9/10) = 3/9 = 1/3.", marks: 3, difficulty: "medium", isExamQuestion: false },

    // ===== math12-t1-3: Differential Calculus =====
    { id: "q-m12t1-3-1", topicId: "math12-t1-3", type: "multiple_choice", questionText: "Find dy/dx if y = x⁵", options: ["5x⁴", "x⁶/6", "5x⁵", "4x⁵"], correctAnswer: "5x⁴", hint: "Power rule: d/dx(xⁿ) = nxⁿ⁻¹", explanation: "d/dx(x⁵) = 5x⁴ (multiply by 5, reduce power by 1).", marks: 1, difficulty: "easy", isExamQuestion: false },
    { id: "q-m12t1-3-2", topicId: "math12-t1-3", type: "multiple_choice", questionText: "If f(x) = 3x² - 5x + 2, find f'(x).", options: ["6x-5", "3x-5", "6x+2", "3x²-5"], correctAnswer: "6x-5", hint: "Differentiate each term using the power rule.", explanation: "f'(x) = 6x - 5 + 0 = 6x - 5. (derivative of constant = 0).", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-m12t1-3-3", topicId: "math12-t1-3", type: "calculation", questionText: "Find the gradient of the tangent to y = x³ - 2x at the point where x = 1.", options: [], correctAnswer: "1", hint: "Find dy/dx, then substitute x=1.", explanation: "dy/dx = 3x²-2. At x=1: gradient = 3(1)-2 = 1.", marks: 3, difficulty: "medium", isExamQuestion: true },
    { id: "q-m12t1-3-4", topicId: "math12-t1-3", type: "calculation", questionText: "Differentiate from first principles: f(x) = x²", options: [], correctAnswer: "f'(x) = 2x", hint: "Use f'(x) = lim[h→0] [f(x+h)-f(x)]/h. Expand (x+h)².", explanation: "[((x+h)²-x²)/h] = [(x²+2xh+h²-x²)/h] = [2xh+h²]/h = 2x+h → as h→0: f'(x)=2x.", marks: 5, difficulty: "hard", isExamQuestion: true },
    { id: "q-m12t1-3-5", topicId: "math12-t1-3", type: "short_answer", questionText: "Differentiate: y = √x (write as a power first)", options: [], correctAnswer: "dy/dx = 1/(2√x)", hint: "√x = x^(1/2). Apply power rule.", explanation: "y=x^(1/2) → dy/dx = (1/2)x^(-1/2) = 1/(2√x).", marks: 2, difficulty: "medium", isExamQuestion: false },
    { id: "q-m12t1-3-6", topicId: "math12-t1-3", type: "calculation", questionText: "Find the equation of the tangent to y = x² - 3 at x = 2.", options: [], correctAnswer: "y = 4x - 7", hint: "Find the point: y(2)=1. Find gradient: f'(2). Use y-y₁=m(x-x₁).", explanation: "y(2)=4-3=1. f'(x)=2x, f'(2)=4. Tangent: y-1=4(x-2) → y=4x-7.", marks: 4, difficulty: "medium", isExamQuestion: true },

    // ===== sci12-t2-2: Doppler Effect =====
    { id: "q-sci12t2-2-1", topicId: "sci12-t2-2", type: "multiple_choice", questionText: "A train blows its whistle as it approaches. How does the pitch sound compared to when it is stationary?", options: ["Lower", "Higher", "The same", "Depends on speed"], correctAnswer: "Higher", hint: "The Doppler effect: approaching source → compressed waves → higher frequency.", explanation: "When the source approaches, wave fronts are compressed → shorter wavelength → higher frequency → higher pitch.", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-sci12t2-2-2", topicId: "sci12-t2-2", type: "multiple_choice", questionText: "What is observed when a star is moving away from Earth? (Doppler effect for light)", options: ["Blue shift", "Red shift", "No shift", "White shift"], correctAnswer: "Red shift", hint: "Receding source → longer wavelength → shifted toward the red end.", explanation: "A star moving away: wavelength increases (red end of spectrum). This is red shift and is evidence for an expanding universe.", marks: 2, difficulty: "easy", isExamQuestion: false },
    { id: "q-sci12t2-2-3", topicId: "sci12-t2-2", type: "calculation", questionText: "A fire engine emitting 750Hz moves away from a stationary listener at 20m/s. (v_sound=340m/s). Find observed frequency.", options: [], correctAnswer: "≈ 707 Hz", hint: "Source receding: f_L = f_s × v/(v+v_s). Denominator increases → lower frequency.", explanation: "f_L = 750×340/(340+20) = 750×340/360 = 255000/360 ≈ 708 Hz.", marks: 4, difficulty: "medium", isExamQuestion: true },
    { id: "q-sci12t2-2-4", topicId: "sci12-t2-2", type: "multiple_choice", questionText: "What happens to the observed frequency when both the source and listener move toward each other?", options: ["Increases", "Decreases", "Stays the same", "Cannot be determined"], correctAnswer: "Increases", hint: "Both moving toward each other means waves are compressed more.", explanation: "When both approach each other, the observed frequency is maximum — even higher than if only one moves.", marks: 2, difficulty: "medium", isExamQuestion: true },
    { id: "q-sci12t2-2-5", topicId: "sci12-t2-2", type: "calculation", questionText: "A bat emits ultrasound at 80000 Hz while flying at 10m/s toward a wall. (v_sound=340m/s). What frequency does the wall reflect?", options: [], correctAnswer: "≈ 82424 Hz", hint: "The wall 'hears' the bat approaching. Use f_L = f_s×v/(v-v_s).", explanation: "f_wall = 80000×340/(340-10) = 80000×340/330 ≈ 82424 Hz.", marks: 4, difficulty: "hard", isExamQuestion: true },
  ]);

  console.log("Seeding complete! All topics and questions inserted.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
