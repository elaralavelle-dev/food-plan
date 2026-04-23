import { useState } from "react";

const snackPool = [
  { name: "Walnuts + 1 small apple", note: "Fiber + healthy fat slows glucose spike" },
  { name: "Greek yogurt (plain) + mixed berries", note: "Protein and antioxidants, no added sugar" },
  { name: "Hard-boiled egg + everything bagel seasoning", note: "Vitamin D boost, pure protein" },
  { name: "Almonds + 2 squares 70%+ dark chocolate", note: "Dark chocolate improves insulin sensitivity" },
  { name: "Edamame (lightly salted)", note: "Plant protein, fiber-rich, filling" },
  { name: "Almond butter on celery sticks", note: "Healthy fat keeps blood sugar flat" },
  { name: "Cottage cheese + cucumber + black pepper", note: "High protein, almost zero carbs" },
  { name: "Apple slices + peanut butter", note: "Fat + fiber slows the apple's sugar" },
  { name: "Plain kefir (small glass)", note: "Probiotics linked to better HbA1c" },
  { name: "Trail mix: walnuts, pumpkin seeds, unsweetened cranberries, dark chocolate chips", note: "Batch prep for the week" },
  { name: "Avocado on 2 whole grain crackers", note: "Healthy fat, complex carb" },
  { name: "Berry smoothie: berries + spinach + Greek yogurt, no added sugar", note: "Berries are among the lowest-GI fruits" },
  { name: "Cucumber slices + cottage cheese + everything bagel seasoning", note: "Zero sugar, high satiety" },
  { name: "Pumpkin seeds + a small pear", note: "Magnesium-rich seeds support blood sugar regulation" },
  { name: "String cheese + a handful of grapes", note: "Protein + natural sugar, balanced" },
];

const days = [
  { meal: { name: "Miso Salmon Bowl", description: "Seared salmon over quinoa with roasted broccoli, shredded purple cabbage, sliced avocado, sesame seeds, and soy-ginger dressing.", why: "Salmon is one of the best food sources of Vitamin D. Quinoa is high-protein and low-GI, keeping blood sugar stable.", tags: ["High Vitamin D", "Low GI"] }, snacks: [0, 1] },
  { meal: { name: "Chickpea & Spinach Curry", description: "Chickpeas simmered in a tomato-coconut milk base with spinach, garlic, ginger, turmeric, and garam masala. Served over brown rice or whole grain naan.", why: "Chickpeas have one of the lowest GI scores of any carb. Turmeric adds proven anti-inflammatory support.", tags: ["Very Low GI", "High Fiber"] }, snacks: [13, 2] },
  { meal: { name: "Chicken & Veggie Stir-Fry", description: "Sliced chicken breast with zucchini, snap peas, mushrooms, garlic, and ginger in oyster sauce. Served over cauliflower rice or brown rice.", why: "Mushrooms provide natural Vitamin D. Cauliflower rice dramatically cuts glycemic load without sacrificing volume.", tags: ["Vitamin D Boost", "Low Carb Option"] }, snacks: [4, 5] },
  { meal: { name: "Egg & Veggie Frittata", description: "4-egg frittata with spinach, cherry tomatoes, onion, feta, and sun-dried tomatoes. Served with sliced avocado and arugula salad with lemon vinaigrette.", why: "Eggs are rich in Vitamin D and choline, which supports liver health and helps normalize your ALT.", tags: ["Vitamin D", "Liver Support"] }, snacks: [6, 3] },
  { meal: { name: "Turkey & Black Bean Zucchini Boats", description: "Zucchini halved and roasted, filled with seasoned ground turkey, black beans, diced tomatoes, corn, and cumin. Topped with melted cheese and cilantro.", why: "Black beans contain resistant starch which feeds gut bacteria linked to blood sugar control. Zucchini is near-zero carb.", tags: ["Resistant Starch", "High Fiber"] }, snacks: [7, 8] },
  { meal: { name: "Grilled Salmon Tacos", description: "Corn tortillas with grilled salmon, shredded cabbage slaw, fresh mango salsa, avocado crema (avocado + lime + Greek yogurt), and cilantro.", why: "Second salmon serving doubles down on Vitamin D. Corn tortillas are significantly lower GI than flour.", tags: ["High Vitamin D", "Low GI Tortilla"] }, snacks: [9, 11] },
  { meal: { name: "Herb-Roasted Chicken + Sweet Potato + Broccolini", description: "Bone-in chicken thighs roasted with garlic and herbs, sweet potato wedges, and broccolini in olive oil. Great to batch cook for the week.", why: "Sweet potato has a much lower GI than white potato. Great batch-cook base for the week ahead.", tags: ["Batch Cook Friendly", "Balanced Macros"] }, snacks: [10, 0] },
  { meal: { name: "Shrimp & Avocado Brown Rice Bowl", description: "Sautéed garlic shrimp over brown rice with sliced avocado, shredded cabbage, edamame, and sesame-lime dressing.", why: "Shrimp is lean protein with almost zero carbs. Brown rice + edamame fiber combination slows glucose absorption significantly.", tags: ["High Protein", "Low GI"] }, snacks: [1, 4] },
  { meal: { name: "Baked Cod with Asparagus & Quinoa", description: "Lemon-herb baked cod fillet with roasted asparagus and a quinoa pilaf with fresh herbs and lemon zest.", why: "Cod is low-fat, high-protein, and paired with asparagus which contains inulin — a prebiotic fiber that supports blood sugar regulation.", tags: ["High Protein", "Anti-inflammatory"] }, snacks: [2, 12] },
  { meal: { name: "Ground Turkey Lettuce Wraps", description: "Seasoned ground turkey with water chestnuts, mushrooms, garlic, ginger, and hoisin sauce. Served in butter lettuce leaves with shredded carrots.", why: "Lettuce wraps eliminate refined carbs entirely. Mushrooms add Vitamin D and umami without spiking blood sugar.", tags: ["Low Carb Option", "Vitamin D Boost"] }, snacks: [14, 5] },
  { meal: { name: "Tuna Niçoise Salad", description: "Seared or canned tuna over mixed greens with hard-boiled eggs, cherry tomatoes, green beans, Kalamata olives, and Dijon vinaigrette.", why: "Tuna and eggs both provide Vitamin D. This is a complete meal with protein, healthy fat, and fiber — minimal blood sugar impact.", tags: ["High Vitamin D", "Very Low GI"] }, snacks: [3, 6] },
  { meal: { name: "Chicken Shawarma Bowl", description: "Spiced chicken thighs over quinoa with cucumber, cherry tomatoes, arugula, tzatziki, and a drizzle of olive oil. Topped with fresh mint.", why: "All the flavors of shawarma without refined carbs. Greek yogurt-based tzatziki adds protein and gut-friendly probiotics.", tags: ["High Protein", "Low GI"] }, snacks: [7, 13] },
  { meal: { name: "Beef & Broccoli Stir-Fry", description: "Thinly sliced flank steak with broccoli, garlic, ginger, and a savory low-sodium soy-oyster sauce. Served over cauliflower rice.", why: "Broccoli is one of the most blood-sugar-friendly vegetables — high in fiber and chromium, a mineral that enhances insulin action.", tags: ["Low Carb Option", "High Protein"] }, snacks: [9, 2] },
  { meal: { name: "Baked Salmon + Roasted Brussels Sprouts + Brown Rice", description: "Lemon dill salmon fillet baked in the oven alongside Brussels sprouts tossed in olive oil and garlic. Served with a small portion of brown rice.", why: "Third salmon appearance in the month is intentional — it's your best food-based tool for Vitamin D. Brussels sprouts are high in fiber and sulforaphane.", tags: ["High Vitamin D", "High Fiber"] }, snacks: [11, 10] },
  { meal: { name: "Greek Chicken Bowl", description: "Grilled chicken over mixed greens with cucumber, cherry tomatoes, Kalamata olives, red onion, feta, and lemon-oregano dressing.", why: "Simple, whole-food ingredients with protein and healthy fat at the center. Low GI, satisfying, and zero processed ingredients.", tags: ["Very Low GI", "Anti-inflammatory"] }, snacks: [0, 8] },
  { meal: { name: "Shrimp & Bok Choy Stir-Fry", description: "Garlicky shrimp stir-fried with bok choy, snap peas, ginger, and sesame oil. Served over brown rice or cauliflower rice.", why: "Bok choy is calcium-rich and nearly carb-free. This whole dish has a very low glycemic load.", tags: ["Low Carb Option", "High Protein"] }, snacks: [4, 1] },
  { meal: { name: "Turkey Meatballs + Zucchini Noodles", description: "Herbed turkey meatballs over spiralized zucchini noodles with a simple tomato basil sauce and shaved Parmesan.", why: "Zucchini noodles replace pasta almost entirely — same comfort, a fraction of the glycemic impact. Turkey keeps it lean for liver support.", tags: ["Low Carb Option", "Liver Support"] }, snacks: [5, 14] },
  { meal: { name: "Egg Fried Cauliflower Rice", description: "Cauliflower rice stir-fried with eggs, edamame, green onion, garlic, sesame oil, and low-sodium soy sauce. Topped with sesame seeds.", why: "An entire bowl of this has a lower carb count than a single cup of white rice. Eggs add Vitamin D and keep you full.", tags: ["Very Low GI", "Vitamin D"] }, snacks: [6, 3] },
  { meal: { name: "Black Bean Tacos", description: "Corn tortillas filled with seasoned black beans, shredded cabbage, diced tomato, avocado, and a squeeze of lime. Topped with Greek yogurt crema.", why: "Plant-based day. Black beans + corn tortillas is a complete protein combination with high fiber and low GI.", tags: ["Resistant Starch", "High Fiber"] }, snacks: [12, 7] },
  { meal: { name: "Teriyaki Salmon + Edamame + Brown Rice", description: "Salmon glazed with a low-sugar teriyaki (soy, mirin, ginger, small amount of honey) with steamed edamame and brown rice.", why: "Edamame is one of the highest-protein plant foods and has a very low GI. Salmon again for consistent Vitamin D intake.", tags: ["High Vitamin D", "High Protein"] }, snacks: [13, 9] },
  { meal: { name: "Roasted Chicken + Root Vegetables", description: "Herb-roasted chicken pieces with carrots, parsnips, and sweet potato, all tossed in olive oil, rosemary, and garlic. One-pan meal.", why: "Root vegetables roasted at high heat are still lower GI than processed carbs, especially when combined with protein and fat from the chicken.", tags: ["Batch Cook Friendly", "Balanced Macros"] }, snacks: [10, 2] },
  { meal: { name: "Tuna-Stuffed Avocado", description: "Halved avocados filled with a tuna salad made from canned tuna, Greek yogurt (instead of mayo), Dijon mustard, celery, and fresh dill. Served over arugula.", why: "Avocado provides monounsaturated fat that improves insulin sensitivity. Greek yogurt adds protein while cutting saturated fat.", tags: ["Very Low GI", "Liver Support"] }, snacks: [1, 11] },
  { meal: { name: "Chicken & Mushroom Soup", description: "Slow-simmered chicken thighs with mushrooms, carrots, celery, onion, garlic, thyme, and chicken broth. Finished with fresh parsley. Served with one slice of whole grain bread.", why: "Mushrooms add meaningful Vitamin D to the broth. Bone-in chicken creates a collagen-rich base that's also gut-supportive.", tags: ["Vitamin D Boost", "Anti-inflammatory"] }, snacks: [5, 0] },
  { meal: { name: "Beef Taco Bowl", description: "Seasoned ground beef over brown rice with black beans, shredded cabbage, avocado, diced tomato, Greek yogurt crema, and fresh cilantro.", why: "Black beans bring fiber and resistant starch. Keeping beef portions moderate (3-4 oz) keeps saturated fat in check for your ALT.", tags: ["Resistant Starch", "High Protein"] }, snacks: [14, 6] },
  { meal: { name: "Shrimp & Zucchini Whole Wheat Pasta", description: "Sautéed shrimp and spiralized zucchini tossed with whole wheat spaghetti, garlic, cherry tomatoes, olive oil, lemon zest, and fresh basil.", why: "Whole wheat pasta has significantly more fiber than regular — combined with zucchini and shrimp, the glycemic impact is well-managed.", tags: ["High Fiber", "High Protein"] }, snacks: [3, 8] },
  { meal: { name: "Baked Chicken Thighs + Roasted Cauliflower + Quinoa", description: "Paprika-herb baked chicken thighs with a whole roasted cauliflower head (or florets) and quinoa tossed with lemon and fresh herbs.", why: "Cauliflower is extremely low GI and filling. Quinoa's protein content prevents the blood sugar rise you'd get from white rice.", tags: ["Low GI", "Balanced Macros"] }, snacks: [7, 4] },
  { meal: { name: "Salmon Patties + Cucumber Salad + Sweet Potato", description: "Canned or fresh salmon formed into patties with egg, green onion, and a breadcrumb binder. Pan-seared and served with a cucumber dill salad and roasted sweet potato wedges.", why: "Canned salmon is a budget-friendly Vitamin D powerhouse. Sweet potato over white potato for lower GI.", tags: ["High Vitamin D", "Low GI"] }, snacks: [12, 9] },
  { meal: { name: "Turkey & White Bean Chili", description: "Ground turkey simmered with white beans, diced tomatoes, chicken broth, cumin, garlic, and spinach. Finished with a squeeze of lime and Greek yogurt on top.", why: "White beans are high in fiber and resistant starch. No peppers in this chili — the tomatoes and spices do all the flavor work.", tags: ["Resistant Starch", "High Fiber"] }, snacks: [1, 13] },
  { meal: { name: "Egg & Avocado Toast + Side Salad", description: "Two eggs (poached or fried) over two slices of whole grain sourdough with smashed avocado and everything bagel seasoning. Side of arugula with olive oil and lemon.", why: "A simple, satisfying meal with healthy fat, protein, and complex carbs in balance. Whole grain sourdough fermentation lowers its GI further.", tags: ["Vitamin D", "Balanced Macros"] }, snacks: [5, 10] },
  { meal: { name: "Teriyaki Chicken Rice Bowl", description: "Grilled chicken thighs with low-sugar teriyaki glaze over brown rice with steamed broccoli, shredded cabbage, sesame seeds, and pickled ginger.", why: "A satisfying, balanced bowl to close the month. Broccoli's chromium content supports insulin sensitivity — a great consistent daily vegetable.", tags: ["Low GI", "High Protein"] }, snacks: [0, 11] },
  { meal: { name: "Celebration Salmon Bowl", description: "Upgraded miso salmon over quinoa with roasted broccoli, edamame, pickled ginger, avocado, sesame seeds, and a drizzle of spicy mayo (Greek yogurt + sriracha).", why: "You made it 30 days. Your HbA1c will thank you. Same principles as Day 1 — Vitamin D, low GI, high fiber — dialed up a notch.", tags: ["High Vitamin D", "Low GI", "Anti-inflammatory"] }, snacks: [4, 3] },
];

const weeklyShoppingList = [
  {
    week: "Week 1", days: "Days 1–7",
    categories: [
      { name: "🥩 Proteins", items: ["Salmon fillets (3–4)", "Chicken thighs, bone-in (6–8)", "Ground turkey (1 lb)", "Eggs (1 dozen)"] },
      { name: "🥦 Vegetables", items: ["Broccoli (2 heads)", "Zucchini (4)", "Mushrooms (2 packs)", "Snap peas (1 bag)", "Cherry tomatoes (1 pint)", "Spinach (large bag)", "Broccolini (1 bunch)", "Cabbage, purple + green", "Arugula (1 bag)", "Cauliflower (1 head)"] },
      { name: "🍎 Fruits", items: ["Avocados (4)", "Lemons (4)", "Limes (3)", "Mango (1)", "Apples (4)", "Mixed berries (1 bag, fresh or frozen)"] },
      { name: "🌾 Grains & Carbs", items: ["Quinoa (1 bag)", "Brown rice (1 bag)", "Corn tortillas (1 pack)", "Sweet potatoes (4)", "Whole grain sourdough (1 loaf)", "Whole grain naan (1 pack)"] },
      { name: "🥛 Dairy & Refrigerated", items: ["Greek yogurt, plain full-fat (large tub)", "Feta cheese (1 block)", "Cottage cheese (1 tub)", "Kefir, plain (1 bottle)"] },
      { name: "🥫 Pantry", items: ["Chickpeas, canned (2 cans)", "Black beans, canned (2 cans)", "Coconut milk, canned (1 can)", "Diced tomatoes, canned (2 cans)", "Miso paste", "Low-sodium soy sauce", "Oyster sauce", "Sesame oil", "Olive oil", "Sun-dried tomatoes"] },
      { name: "🌿 Spices & Herbs", items: ["Turmeric", "Garam masala", "Cumin", "Garlic (fresh bulbs)", "Ginger (fresh)", "Sesame seeds", "Everything bagel seasoning", "Fresh cilantro"] },
      { name: "🍫 Snacks", items: ["Walnuts (bag)", "Almonds (bag)", "Pumpkin seeds", "Dark chocolate 70%+", "Peanut butter (natural)", "Almond butter", "Celery", "Apples", "Whole grain crackers", "Edamame (frozen)"] },
    ]
  },
  {
    week: "Week 2", days: "Days 8–14",
    categories: [
      { name: "🥩 Proteins", items: ["Shrimp (1 lb, fresh or frozen)", "Cod fillets (3–4)", "Ground turkey (1 lb)", "Canned or fresh tuna (4 portions)", "Chicken thighs (4–6)", "Flank steak (1 lb)", "Salmon fillets (2)"] },
      { name: "🥦 Vegetables", items: ["Asparagus (1 bunch)", "Brussels sprouts (1 bag)", "Green beans (1 bag)", "Broccoli (2 heads)", "Butter lettuce (1 head)", "Water chestnuts (1 can)", "Mixed greens (1 bag)", "Cucumber (3)", "Mushrooms (2 packs)", "Cauliflower (1 head)", "Carrots (bag)"] },
      { name: "🍎 Fruits", items: ["Cherry tomatoes (1 pint)", "Avocados (4)", "Lemons (4)", "Kalamata olives (1 jar)"] },
      { name: "🌾 Grains & Carbs", items: ["Brown rice (replenish if needed)", "Quinoa (replenish)", "Cauliflower rice (frozen bag)", "Corn tortillas (replenish)"] },
      { name: "🥛 Dairy & Refrigerated", items: ["Greek yogurt (replenish)", "Feta (replenish)", "Parmesan (small block)", "Eggs (1 dozen)"] },
      { name: "🥫 Pantry", items: ["Hoisin sauce", "Dijon mustard", "Kalamata olives", "Low-sodium soy sauce (replenish)", "Chicken broth (2 cartons)", "Diced tomatoes (2 cans)"] },
      { name: "🌿 Spices & Herbs", items: ["Fresh mint", "Fresh dill", "Oregano", "Fresh parsley", "Thyme"] },
      { name: "🍫 Snacks", items: ["String cheese (pack)", "Grapes (small bunch)", "Pears (2–3)", "Berries (replenish)", "Greek yogurt (replenish)", "Kefir (replenish)"] },
    ]
  },
  {
    week: "Week 3", days: "Days 15–21",
    categories: [
      { name: "🥩 Proteins", items: ["Chicken breasts (3–4)", "Shrimp (1 lb)", "Ground turkey (1 lb)", "Eggs (1 dozen)", "Salmon fillets (2)", "Chicken thighs (4–6)"] },
      { name: "🥦 Vegetables", items: ["Bok choy (2 heads)", "Zucchini (4)", "Snap peas (1 bag)", "Mushrooms (2 packs)", "Broccoli (1 head)", "Cauliflower (1 head)", "Arugula (1 bag)", "Cherry tomatoes (1 pint)", "Green onions (bunch)", "Parsnips (bag)", "Sweet potato (3–4)", "Spinach (large bag)"] },
      { name: "🍎 Fruits", items: ["Avocados (4)", "Lemons (3)", "Limes (3)", "Edamame (frozen bag)"] },
      { name: "🌾 Grains & Carbs", items: ["Brown rice (replenish)", "Quinoa (replenish)", "Corn tortillas (replenish)"] },
      { name: "🥛 Dairy & Refrigerated", items: ["Greek yogurt (replenish)", "Feta (replenish)", "Tzatziki (store-bought or make: yogurt + cucumber + dill + garlic)", "Eggs (replenish)"] },
      { name: "🥫 Pantry", items: ["Sesame oil (replenish)", "Soy sauce (replenish)", "Mirin (small bottle)", "Honey (small jar)", "Tomato basil sauce (1 jar)", "Black beans (2 cans)", "Corn (1 can)", "Canned tuna (3 cans)"] },
      { name: "🌿 Spices & Herbs", items: ["Rosemary (fresh)", "Paprika (smoked)", "Fresh basil", "Sesame seeds (replenish)"] },
      { name: "🍫 Snacks", items: ["Trail mix ingredients (replenish)", "Apple (replenish)", "Peanut butter (replenish)", "Cottage cheese (replenish)", "Dark chocolate (replenish)"] },
    ]
  },
  {
    week: "Week 4", days: "Days 22–30",
    categories: [
      { name: "🥩 Proteins", items: ["Canned tuna (3 cans)", "Chicken thighs (4–6)", "Ground beef, lean 90% (1 lb)", "Shrimp (1 lb)", "Canned salmon (3 cans) or fresh (2 fillets)", "Ground turkey (1 lb)", "Salmon fillets (2–3)", "Eggs (1 dozen)"] },
      { name: "🥦 Vegetables", items: ["Avocados (6)", "Celery (bunch)", "Mushrooms (2 packs)", "Broccoli (2 heads)", "Cauliflower (1 head)", "Zucchini (4)", "Spinach (large bag)", "Arugula (1 bag)", "Cherry tomatoes (1 pint)", "Cucumber (3)", "Cabbage (1 head)", "Cauliflower head (for roasting)"] },
      { name: "🍎 Fruits", items: ["Lemons (4)", "Limes (3)", "Avocados (replenish)", "Mixed berries (replenish)", "Apples (4)"] },
      { name: "🌾 Grains & Carbs", items: ["Whole wheat spaghetti (1 box)", "Brown rice (replenish)", "Quinoa (replenish)", "Whole grain sourdough (1 loaf)", "Sweet potatoes (3–4)", "Whole grain crackers (replenish)"] },
      { name: "🥛 Dairy & Refrigerated", items: ["Greek yogurt (large tub)", "Cottage cheese (replenish)", "Feta (replenish)", "Eggs (replenish)", "Kefir (replenish)", "String cheese"] },
      { name: "🥫 Pantry", items: ["White beans, canned (2 cans)", "Black beans, canned (2 cans)", "Diced tomatoes (3 cans)", "Chicken broth (1 carton)", "Pickled ginger (1 jar)", "Breadcrumbs, whole wheat (small bag)", "Dijon mustard (replenish)", "Low-sodium soy sauce (replenish)", "Sriracha (small bottle)"] },
      { name: "🌿 Spices & Herbs", items: ["Fresh dill", "Fresh parsley", "Lime juice", "Everything bagel seasoning (replenish)", "Cumin (replenish)", "Garlic (replenish)", "Ginger (replenish)"] },
      { name: "🍫 Snacks", items: ["Walnuts (replenish)", "Almonds (replenish)", "Pumpkin seeds (replenish)", "Dark chocolate (replenish)", "Peanut butter (replenish)", "Edamame (frozen, replenish)"] },
    ]
  }
];

const themes = [
  "Omega-3 Reset","Fiber Power","Lean & Green","Gut & Liver Support","Smart Carbs",
  "Enjoy Cooking","Reset & Prep","Bowl Day","Clean Protein","Low Carb Win",
  "Vitamin D Boost","Mediterranean","Stir-Fry Night","Omega-3 Reset","Greek Vibes",
  "Shrimp Night","Comfort Healthy","Egg Power","Plant Day","Teriyaki Night",
  "One Pan","Keep It Simple","Slow & Savory","Taco Tuesday","Pasta Night",
  "Roast Night","Budget Friendly","Chili Night","Simple & Satisfying","30 Days Strong"
];

const tagColors = {
  "High Vitamin D": "#e8a87c", "Low GI": "#7ab87a", "Anti-inflammatory": "#a78fc0",
  "Very Low GI": "#5aaa5a", "High Fiber": "#6db36d", "Low Carb Option": "#82c4a0",
  "Vitamin D Boost": "#e09a6a", "High Protein": "#6b9fd4", "Vitamin D": "#e09a6a",
  "Liver Support": "#c4956a", "Resistant Starch": "#8fbc8f", "Low Saturated Fat": "#7ec8a0",
  "Low GI Tortilla": "#7ab87a", "Batch Cook Friendly": "#a0b8d4", "Balanced Macros": "#88c0a8",
};

export default function MealPlan30() {
  const [tab, setTab] = useState("plan");
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedWeek, setSelectedWeek] = useState(0);
  const [expandedCategory, setExpandedCategory] = useState(null);

  const d = days[selectedDay];
  const snack1 = snackPool[d.snacks[0]];
  const snack2 = snackPool[d.snacks[1]];
  const theme = themes[selectedDay];
  const weekNum = Math.floor(selectedDay / 7);

  return (
    <div style={{ minHeight: "100vh", background: "#faf7f2", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .serif { font-family: 'Playfair Display', serif; }
        .btn { cursor: pointer; border: none; transition: all 0.2s; }
        .btn:hover { opacity: 0.85; }
        .day-pill { cursor: pointer; transition: all 0.15s; border: none; }
        .day-pill:hover { transform: scale(1.05); }
        .category-row { cursor: pointer; transition: background 0.15s; }
        .category-row:hover { background: rgba(139,90,60,0.04) !important; }
        ::-webkit-scrollbar { height: 4px; } 
        ::-webkit-scrollbar-track { background: #f0ebe4; }
        ::-webkit-scrollbar-thumb { background: #c4845a; border-radius: 2px; }
      `}</style>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #8b5a3c, #c4845a, #e8a87c)", padding: "36px 24px 32px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "inline-block", background: "rgba(255,255,255,0.2)", borderRadius: 20, padding: "5px 14px", marginBottom: 12 }}>
            <span style={{ color: "rgba(255,255,255,0.95)", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", fontWeight: 500 }}>Personalized for Your Labs</span>
          </div>
          <h1 className="serif" style={{ fontSize: "clamp(26px,5vw,38px)", color: "#fff", marginBottom: 8, fontWeight: 700 }}>30-Day Meal Plan</h1>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 15 }}>Lower HbA1c · Boost Vitamin D · Support liver health · No peppers, lentils, or hummus</p>
          <div style={{ display: "flex", gap: 10, marginTop: 20, flexWrap: "wrap" }}>
            {["Low glycemic index","High fiber","Vitamin D–rich","Low added sugar"].map(p => (
              <div key={p} style={{ background: "rgba(255,255,255,0.15)", borderRadius: 8, padding: "5px 13px", color: "#fff", fontSize: 12 }}>{p}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div style={{ background: "#fff", borderBottom: "1px solid #ece8e1", padding: "0 24px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", gap: 0 }}>
          {[["plan","📅 Meal Plan"],["shop","🛒 Shopping List"]].map(([key, label]) => (
            <button key={key} className="btn" onClick={() => setTab(key)} style={{
              padding: "16px 24px", background: "transparent", fontSize: 14, fontWeight: tab === key ? 600 : 400,
              color: tab === key ? "#8b5a3c" : "#999", borderBottom: tab === key ? "3px solid #8b5a3c" : "3px solid transparent",
              fontFamily: "'DM Sans', sans-serif"
            }}>{label}</button>
          ))}
        </div>
      </div>

      {tab === "plan" && (
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "24px 16px 60px" }}>

          {/* Week selector */}
          <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
            {["Week 1","Week 2","Week 3","Week 4","+ Days 29–30"].map((w, wi) => (
              <button key={wi} className="btn" onClick={() => { setSelectedWeek(wi); setSelectedDay(wi < 4 ? wi * 7 : 28); }}
                style={{ padding: "7px 16px", borderRadius: 20, fontSize: 13, fontWeight: 500,
                  background: weekNum === wi || (wi === 4 && selectedDay >= 28) ? "#8b5a3c" : "#f0ebe4",
                  color: weekNum === wi || (wi === 4 && selectedDay >= 28) ? "#fff" : "#8b5a3c",
                  border: "none" }}>
                {w}
              </button>
            ))}
          </div>

          {/* Day pills */}
          <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 12, marginBottom: 20 }}>
            {days.map((_, i) => {
              const wk = Math.floor(i / 7);
              const show = selectedDay >= 28 ? i >= 28 : wk === Math.floor(selectedDay / 7);
              if (!show) return null;
              return (
                <button key={i} className="day-pill" onClick={() => setSelectedDay(i)}
                  style={{ minWidth: 52, padding: "10px 6px", borderRadius: 12, fontSize: 13, fontWeight: 600,
                    background: selectedDay === i ? "#8b5a3c" : "#fff",
                    color: selectedDay === i ? "#fff" : "#8b5a3c",
                    border: `2px solid ${selectedDay === i ? "#8b5a3c" : "#e8ddd4"}` }}>
                  Day {i + 1}
                </button>
              );
            })}
          </div>

          {/* Day label */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
            <h2 className="serif" style={{ fontSize: 30, color: "#2d1f16", fontWeight: 700 }}>Day {selectedDay + 1}</h2>
            <span style={{ background: "#f5ede4", color: "#8b5a3c", padding: "4px 14px", borderRadius: 20, fontSize: 13, fontWeight: 500 }}>{theme}</span>
            <span style={{ background: "#eef4ee", color: "#4a7c4a", padding: "4px 14px", borderRadius: 20, fontSize: 12, fontWeight: 500 }}>Week {Math.floor(selectedDay / 7) + 1}</span>
          </div>

          {/* Meal card */}
          <div style={{ background: "#fff", borderRadius: 20, border: "1px solid #ece8e1", overflow: "hidden", marginBottom: 16, boxShadow: "0 4px 24px rgba(139,90,60,0.08)" }}>
            <div style={{ background: "linear-gradient(135deg, #8b5a3c, #c4845a)", padding: "18px 24px" }}>
              <div style={{ fontSize: 11, letterSpacing: 2, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", marginBottom: 4 }}>Main Meal</div>
              <h3 className="serif" style={{ color: "#fff", fontSize: 22, fontWeight: 700 }}>{d.meal.name}</h3>
            </div>
            <div style={{ padding: 24 }}>
              <p style={{ color: "#4a3728", fontSize: 15, lineHeight: 1.7, marginBottom: 18 }}>{d.meal.description}</p>
              <div style={{ background: "#faf4ef", borderRadius: 12, padding: 16, borderLeft: "3px solid #c4845a", marginBottom: 18 }}>
                <div style={{ fontSize: 11, letterSpacing: 1.5, color: "#8b5a3c", textTransform: "uppercase", fontWeight: 600, marginBottom: 6 }}>Why this works for your labs</div>
                <p style={{ color: "#5a3d2b", fontSize: 14, lineHeight: 1.6 }}>{d.meal.why}</p>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {d.meal.tags.map(tag => (
                  <span key={tag} style={{ background: (tagColors[tag] || "#aaa") + "22", color: tagColors[tag] || "#666", border: `1px solid ${(tagColors[tag] || "#aaa")}44`, padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 500 }}>{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Snacks */}
          <div style={{ background: "#fff", borderRadius: 20, border: "1px solid #ece8e1", overflow: "hidden", marginBottom: 20, boxShadow: "0 4px 24px rgba(139,90,60,0.06)" }}>
            <div style={{ padding: "18px 24px 14px", borderBottom: "1px solid #f0ebe4" }}>
              <div style={{ fontSize: 11, letterSpacing: 2, color: "#8b5a3c", textTransform: "uppercase", fontWeight: 600 }}>Snacks</div>
            </div>
            {[snack1, snack2].map((snack, i) => (
              <div key={i} style={{ padding: "16px 24px", borderBottom: i === 0 ? "1px solid #f0ebe4" : "none", display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#f5ede4", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontSize: 13 }}>{i === 0 ? "🌿" : "✦"}</span>
                </div>
                <div>
                  <div style={{ color: "#2d1f16", fontSize: 15, fontWeight: 500, marginBottom: 3 }}>{snack.name}</div>
                  <div style={{ color: "#8b7a6e", fontSize: 13, fontStyle: "italic" }}>{snack.note}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Daily tips */}
          <div style={{ background: "#f0f7f0", borderRadius: 16, padding: "18px 22px", border: "1px solid #c8e0c8" }}>
            <div style={{ fontSize: 11, letterSpacing: 2, color: "#4a7c4a", textTransform: "uppercase", fontWeight: 600, marginBottom: 12 }}>Daily Rules to Lower HbA1c</div>
            {["Drink water before eating — reduces post-meal glucose spikes","Eat in this order: veggies → protein → carbs","A 10-min walk after eating is one of the most effective tools there is","Avoid fruit juice — eat whole fruit only","Take Vitamin D supplement daily with your fattiest meal"].map((tip, i) => (
              <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: i < 4 ? 8 : 0 }}>
                <span style={{ color: "#4a7c4a", flexShrink: 0, marginTop: 2 }}>→</span>
                <span style={{ color: "#2d4a2d", fontSize: 14, lineHeight: 1.5 }}>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "shop" && (
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "24px 16px 60px" }}>
          <p style={{ color: "#8b7a6e", fontSize: 14, marginBottom: 20, lineHeight: 1.6 }}>
            Organized by week so you can shop fresh. Pantry staples from Week 1 carry through — only replenish what runs out. Tap a category to expand.
          </p>

          {/* Week tabs */}
          <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
            {weeklyShoppingList.map((w, wi) => (
              <button key={wi} className="btn" onClick={() => setSelectedWeek(wi)}
                style={{ padding: "8px 18px", borderRadius: 20, fontSize: 13, fontWeight: 500,
                  background: selectedWeek === wi ? "#8b5a3c" : "#f0ebe4",
                  color: selectedWeek === wi ? "#fff" : "#8b5a3c", border: "none" }}>
                {w.week} <span style={{ opacity: 0.7, fontSize: 11 }}>{w.days}</span>
              </button>
            ))}
          </div>

          {weeklyShoppingList[selectedWeek].categories.map((cat, ci) => (
            <div key={ci} style={{ background: "#fff", borderRadius: 16, border: "1px solid #ece8e1", marginBottom: 10, overflow: "hidden" }}>
              <div className="category-row" onClick={() => setExpandedCategory(expandedCategory === ci ? null : ci)}
                style={{ padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#2d1f16" }}>{cat.name}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ background: "#f5ede4", color: "#8b5a3c", fontSize: 12, padding: "2px 10px", borderRadius: 10, fontWeight: 500 }}>{cat.items.length} items</span>
                  <span style={{ color: "#8b5a3c", fontSize: 18, fontWeight: 300 }}>{expandedCategory === ci ? "−" : "+"}</span>
                </div>
              </div>
              {expandedCategory === ci && (
                <div style={{ padding: "0 20px 16px", borderTop: "1px solid #f0ebe4" }}>
                  {cat.items.map((item, ii) => (
                    <div key={ii} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: ii < cat.items.length - 1 ? "1px solid #faf4ef" : "none" }}>
                      <div style={{ width: 20, height: 20, borderRadius: 4, border: "2px solid #c4845a", flexShrink: 0 }} />
                      <span style={{ fontSize: 14, color: "#3d2a1f" }}>{item}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div style={{ background: "#fff8f0", borderRadius: 14, padding: "16px 20px", marginTop: 20, border: "1px solid #f0d8c0" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#8b5a3c", letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>💡 Shopping Tips</div>
            {["Buy salmon in bulk and freeze portions — much cheaper","Frozen edamame and berries are just as nutritious as fresh","Dried chickpeas cooked in batch are cheaper than canned","Cauliflower rice is available frozen — saves a lot of prep time","Brown rice and quinoa in large bags from Costco/bulk stores save money"].map((tip, i) => (
              <div key={i} style={{ fontSize: 13, color: "#5a3d2b", lineHeight: 1.6, marginBottom: i < 4 ? 4 : 0 }}>• {tip}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
