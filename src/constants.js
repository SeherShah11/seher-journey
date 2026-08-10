export const defaultState = {
  weight: 70,
  goalWeight: 63,
  weightHistory: [],
  waterCups: 0,
  steps: 0,
  habits: {},
  strength: {},
  journalEntries: [],
  startDate: null,
  lastActiveDate: null,
  streak: 0,
};

export const HABITS = [
  { id: 'warm_water', label: '🌞 500–700 ml Warm Water', emoji: '🌞' },
  { id: 'protein_breakfast', label: '🥚 High-Protein Breakfast', emoji: '🥚' },
  { id: 'black_coffee', label: '☕ Black Coffee (11 AM)', emoji: '☕' },
  { id: 'green_tea', label: '🍵 Green Tea (5 PM)', emoji: '🍵' },
  { id: 'water_goal', label: '💧 2.5–3 L Water', emoji: '💧' },
  { id: 'steps_goal', label: '🚶 8k–10k Steps', emoji: '🚶' },
  { id: 'evening_walk', label: '🌆 Evening Walk', emoji: '🌆' },
  { id: 'protein_meals', label: '🥩 Protein with Every Meal', emoji: '🥩' },
  { id: 'sleep_early', label: '🌙 Sleep before 11:30 PM', emoji: '🌙' },
  { id: 'glyciphage', label: '💊 Glyciphage (as prescribed)', emoji: '💊' },
  { id: 'no_sugar', label: '🍬 No Added Sugar', emoji: '🍬' },
  { id: 'no_junk', label: '🚫 No Junk / Maida', emoji: '🚫' },
];

export const STRENGTH_EXERCISES = [
  { id: 'squats', label: 'Squats × 12' },
  { id: 'bridges', label: 'Glute Bridges × 15' },
  { id: 'pushups', label: 'Wall Push-ups × 12' },
  { id: 'birdog', label: 'Bird-dog × 10 each side' },
  { id: 'calves', label: 'Standing Calf Raises × 15' },
  { id: 'plank', label: 'Plank 20–30 sec' },
];

export const TOTAL_WATER_CUPS = 10;
export const STEPS_GOAL = 8000;

export const PCOS_TIPS = [
  { icon: '🌅', text: 'Start your day with warm water and sunlight — it helps regulate your circadian rhythm and hormones.' },
  { icon: '🥚', text: 'Always include protein in breakfast. Eggs, paneer, or moong chilla keep your blood sugar stable.' },
  { icon: '💧', text: 'Drink 2.5–3L water daily. PCOS makes you prone to bloating — water helps flush out toxins.' },
  { icon: '🚶', text: 'Brisk walking for 40-60 minutes daily is one of the BEST exercises for PCOS weight loss.' },
  { icon: '💪', text: 'Strength training 3x a week improves insulin sensitivity. Squats, bridges, and planks are great!' },
  { icon: '🌙', text: 'Sleep before 11:30 PM. Poor sleep worsens PCOS symptoms by increasing cortisol.' },
  { icon: '🍬', text: 'Cut added sugar. PCOS causes insulin resistance — sugar makes it worse. Choose fruits instead.' },
  { icon: '🥦', text: 'Fill half your plate with vegetables. Fiber helps balance hormones and keeps you full.' },
  { icon: '🧘', text: 'Manage stress. High cortisol worsens PCOS. Deep breathing, meditation, or journaling helps.' },
  { icon: '💊', text: 'Take your Glyciphage/medication as prescribed. It helps manage insulin levels.' },
  { icon: '📏', text: 'Track your measurements, not just weight. Waist size matters more for PCOS.' },
  { icon: '🌸', text: 'Be patient. PCOS weight loss is slower — but consistent small steps add up to big results!' },
];

export const TOPICS = [
  {
    id: 'self_intro',
    title: '🌟 Self Introduction',
    content: `<strong>Practice this:</strong><br><br>
    "Hi, I'm Seher Shah. I'm 23 years old and I'm on a journey to become the healthiest and most confident version of myself. I love learning new things, staying active, and pushing my limits every day."<br><br>
    <strong>Tips:</strong><br>
    • Speak slowly and clearly<br>
    • Make eye contact (even with yourself in the mirror)<br>
    • Smile while you speak — it makes your voice warmer<br>
    • Record yourself and listen back<br><br>
    <strong>Confidence Affirmation:</strong> "My voice matters. Every word I speak adds value to the world."`,
  },
  {
    id: 'daily_talk',
    title: '🗣️ Daily Talk Topics',
    content: `<strong>Talk about your day:</strong><br><br>
    "Today I went for a walk and drank all my water. I feel proud of myself for staying consistent."<br><br>
    <strong>Practice talking about:</strong><br>
    • Your health journey 🌸<br>
    • What you learned today 📖<br>
    • Something you're grateful for 🙏<br>
    • A challenge you faced 💪<br>
    • Your goals and dreams ✨<br><br>
    <strong>Tip:</strong> Describe things in detail. Instead of "I ate food", say "I had a delicious protein-rich breakfast with eggs and vegetables."`,
  },
  {
    id: 'positive_affirmations',
    title: '🌼 Positive Affirmations',
    content: `<strong>Repeat these aloud every day:</strong><br><br>
    🌸 "I am worthy of love, success, and happiness."<br>
    💪 "I am stronger than my excuses."<br>
    ✨ "Every day I am becoming a better version of myself."<br>
    🌟 "I am confident, capable, and courageous."<br>
    🦋 "I am transforming inside and out."<br>
    💖 "I speak English with confidence and clarity."<br>
    🌈 "I trust the process and embrace the journey."<br><br>
    <strong>Practice:</strong> Stand in front of a mirror and say each one 3 times with full confidence!`,
  },
  {
    id: 'grammar_tips',
    title: '📚 Quick Grammar Tips',
    content: `<strong>Common mistakes to avoid:</strong><br><br>
    ❌ "I am go to office" → ✅ "I go to the office"<br>
    ❌ "She don't like" → ✅ "She doesn't like"<br>
    ❌ "I have did it" → ✅ "I have done it"<br>
    ❌ "More better" → ✅ "Better"<br>
    ❌ "I am having 2 years experience" → ✅ "I have 2 years of experience"<br><br>
    <strong>Practice:</strong> Pick 3 sentences you say often and write them correctly.<br><br>
    <strong>Tip:</strong> Read English newspapers, blogs, or books for 10 minutes daily.`,
  },
  {
    id: 'vocabulary',
    title: '📖 Vocabulary Builder',
    content: `<strong>Words to use in daily conversation:</strong><br><br>
    🌸 Instead of "happy" → say "delighted", "thrilled", "ecstatic"<br>
    💪 Instead of "tired" → say "exhausted", "fatigued", "drained"<br>
    ✨ Instead of "good" → say "excellent", "wonderful", "fantastic"<br>
    🦋 Instead of "beautiful" → say "gorgeous", "stunning", "radiant"<br>
    🌟 Instead of "try" → say "attempt", "endeavor", "strive"<br><br>
    <strong>Challenge:</strong> Use at least 3 new words in conversation today!<br><br>
    <strong>Tip:</strong> Keep a small notebook for new words you learn each day.`,
  },
  {
    id: 'interview_tips',
    title: '💼 Interview & Work Talk',
    content: `<strong>Common interview questions to practice:</strong><br><br>
    <strong>Q:</strong> "Tell me about yourself."<br>
    <strong>A:</strong> "I'm Seher Shah. I'm a dedicated professional with a passion for [your field]. I believe in continuous learning and I'm always looking for ways to grow."<br><br>
    <strong>Q:</strong> "What are your strengths?"<br>
    <strong>A:</strong> "I'm a quick learner, very consistent, and I don't give up easily. I also communicate well with my team."<br><br>
    <strong>Confidence Tip:</strong> Pause before answering. It shows you're thoughtful. Speak at a steady pace — not too fast, not too slow.`,
  },
  {
    id: 'body_language',
    title: '🧘 Body Language & Confidence',
    content: `<strong>Your body speaks before your mouth does!</strong><br><br>
    ✅ Stand tall with shoulders back<br>
    ✅ Make eye contact<br>
    ✅ Smile — it makes you approachable<br>
    ✅ Use hand gestures naturally<br>
    ✅ Nod while listening<br><br>
    <strong>The Power Pose:</strong> Before any important conversation, stand like a superhero for 2 minutes. Hands on hips, chest open, chin up. This boosts confidence!<br><br>
    <strong>Practice:</strong> Record a 1-minute video of yourself talking. Watch it without sound — what does your body say?`,
  },
];

export const FALLBACK_AFFIRMATIONS = [
  { text: "You are stronger than you think.", author: "Unknown" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Your only limit is your mind.", author: "Unknown" },
  { text: "She turned her can't into can and her dreams into plans.", author: "Unknown" },
  { text: "Progress, not perfection.", author: "Unknown" },
  { text: "You are capable of amazing things.", author: "Unknown" },
  { text: "Small steps lead to big changes.", author: "Unknown" },
  { text: "Be stronger than your strongest excuse.", author: "Unknown" },
  { text: "Every day is a second chance.", author: "Unknown" },
  { text: "You are worthy of all good things.", author: "Unknown" },
  { text: "The best time to start was yesterday. The next best time is now.", author: "Unknown" },
  { text: "Your vibe attracts your tribe.", author: "Unknown" },
  { text: "Don't stop when you're tired. Stop when you're done.", author: "Unknown" },
  { text: "You are a work in progress, and that's beautiful.", author: "Unknown" },
  { text: "Confidence is not 'they will like me'. Confidence is 'I'll be fine if they don't'.", author: "Unknown" },
];

export const WEB_MOTIVATION_ARTICLES = [
  {
    title: "🌅 The Power of Consistency",
    content: "Success isn't always about greatness. It's about consistency. Consistent hard work leads to success. Greatness will come. Every morning you wake up and choose your health, you're building a stronger future.",
  },
  {
    title: "🦋 Embracing Change",
    content: "Change is never easy. You might feel uncomfortable, scared, or uncertain. But remember — a butterfly doesn't emerge from its cocoon without struggle. That struggle is what makes its wings strong enough to fly. Your struggle today is building your wings.",
  },
  {
    title: "💖 Love Yourself First",
    content: "The most important relationship you'll ever have is with yourself. Treat yourself with kindness, patience, and love. You are not a project — you are a journey. Celebrate every small win, forgive every small setback, and keep moving forward.",
  },
  {
    title: "🌟 Confidence is a Practice",
    content: "Confidence isn't about being perfect. It's about being okay with not being perfect. It's about showing up, trying anyway, and knowing that your worth isn't defined by a single moment. Every time you speak up, you grow stronger.",
  },
  {
    title: "🌿 Healthy Body, Healthy Mind",
    content: "When you nourish your body with good food, water, and movement, you're also nourishing your mind. The discipline you build in your health journey spills into every area of your life — your work, your relationships, your happiness.",
  },
  {
    title: "✨ Your 8-Week Promise",
    content: "You promised yourself 60 days of consistency. Not perfection — consistency. On the days you feel motivated AND on the days you don't. That promise to yourself is sacred. Keep it. Future you is cheering you on!",
  },
];

export const CURATED_RECIPES = [
  {
    strMeal: "Grilled Chicken Salad",
    strMealThumb: "https://www.themealdb.com/images/media/meals/uuuyrr1511380046.jpg",
    strArea: "Healthy",
    idMeal: "curated_1",
    strInstructions: "1. Season chicken with salt, pepper, and herbs.\n2. Grill until golden and cooked through.\n3. Chop lettuce, tomatoes, cucumbers.\n4. Slice grilled chicken on top.\n5. Dress with olive oil and lemon juice.",
    strIngredient1: "Chicken Breast",
    strIngredient2: "Lettuce",
    strIngredient3: "Tomato",
    strIngredient4: "Cucumber",
    strIngredient5: "Olive Oil",
    strIngredient6: "Lemon",
    strMeasure1: "1 piece",
    strMeasure2: "2 cups",
    strMeasure3: "1",
    strMeasure4: "1",
    strMeasure5: "2 tbsp",
    strMeasure6: "1 tbsp",
  },
  {
    strMeal: "Paneer Butter Masala (Light)",
    strMealThumb: "https://www.themealdb.com/images/media/meals/uuuyrr1511380046.jpg",
    strArea: "Indian",
    idMeal: "curated_2",
    strInstructions: "1. Chop paneer into cubes.\n2. Sauté onions, ginger, garlic in minimal oil.\n3. Add tomato puree and spices.\n4. Add paneer and cook for 5 mins.\n5. Finish with a splash of milk instead of cream.",
    strIngredient1: "Paneer",
    strIngredient2: "Onion",
    strIngredient3: "Tomato",
    strIngredient4: "Ginger",
    strIngredient5: "Garlic",
    strIngredient6: "Milk",
    strMeasure1: "200g",
    strMeasure2: "1",
    strMeasure3: "2",
    strMeasure4: "1 inch",
    strMeasure5: "3 cloves",
    strMeasure6: "1/4 cup",
  },
  {
    strMeal: "Moong Dal Chilla",
    strMealThumb: "https://www.themealdb.com/images/media/meals/uuuyrr1511380046.jpg",
    strArea: "Indian",
    idMeal: "curated_3",
    strInstructions: "1. Soak moong dal for 2 hours.\n2. Grind into smooth batter.\n3. Add chopped onions, green chilies, and coriander.\n4. Pour on hot pan like a crepe.\n5. Cook both sides until golden.\n6. Serve with mint chutney.",
    strIngredient1: "Moong Dal",
    strIngredient2: "Onion",
    strIngredient3: "Green Chili",
    strIngredient4: "Coriander",
    strIngredient5: "Salt",
    strMeasure1: "1 cup",
    strMeasure2: "1 small",
    strMeasure3: "1",
    strMeasure4: "2 tbsp",
    strMeasure5: "To taste",
  },
  {
    strMeal: "Egg Bhurji (Healthy)",
    strMealThumb: "https://www.themealdb.com/images/media/meals/uuuyrr1511380046.jpg",
    strArea: "Indian",
    idMeal: "curated_4",
    strInstructions: "1. Whisk 2 eggs with salt and pepper.\n2. Sauté onions, tomatoes, capsicum in a pan.\n3. Pour eggs and scramble.\n4. Garnish with coriander.\n5. Serve with whole wheat toast.",
    strIngredient1: "Eggs",
    strIngredient2: "Onion",
    strIngredient3: "Tomato",
    strIngredient4: "Capsicum",
    strIngredient5: "Coriander",
    strMeasure1: "2",
    strMeasure2: "1 small",
    strMeasure3: "1",
    strMeasure4: "1/4",
    strMeasure5: "1 tbsp",
  },
  {
    strMeal: "Oats Upma",
    strMealThumb: "https://www.themealdb.com/images/media/meals/uuuyrr1511380046.jpg",
    strArea: "Indian",
    idMeal: "curated_5",
    strInstructions: "1. Dry roast oats and keep aside.\n2. Sauté mustard seeds, curry leaves, onions, veggies.\n3. Add water and bring to boil.\n4. Add oats and mix.\n5. Cook for 2-3 mins.\n6. Squeeze lemon on top.",
    strIngredient1: "Oats",
    strIngredient2: "Onion",
    strIngredient3: "Mixed Vegetables",
    strIngredient4: "Mustard Seeds",
    strIngredient5: "Curry Leaves",
    strIngredient6: "Lemon",
    strMeasure1: "1 cup",
    strMeasure2: "1",
    strMeasure3: "1/2 cup",
    strMeasure4: "1 tsp",
    strMeasure5: "Few",
    strMeasure6: "1/2",
  },
];

export const PLACEHOLDER_IMG_SMALL = 'https://via.placeholder.com/300x200/F8E8EE/D4A0C0?text=🍽️';
export const PLACEHOLDER_IMG_LARGE = 'https://via.placeholder.com/600x300/F8E8EE/D4A0C0?text=🍽️';