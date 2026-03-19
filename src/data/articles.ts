export interface Article {
  slug: string;
  title: string;
  category: string;
  categoryColor: string;
  author: string;
  authorTitle: string;
  readTime: string;
  publishedDate: string;
  img: string;
  excerpt: string;
  content: { heading?: string; body: string }[];
  tags: string[];
}

export const ARTICLES: Article[] = [
  {
    slug: "10-essential-health-tips-immune-system",
    title: "10 Essential Health Tips for a Stronger Immune System",
    category: "Wellness",
    categoryColor: "#16a34a",
    author: "Dr. Priya Nair",
    authorTitle: "General Physician, Apollo Hospitals",
    readTime: "5 min read",
    publishedDate: "March 12, 2026",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    excerpt: "Your immune system is your body's natural defense. Here are science-backed tips to keep it at its best year-round.",
    tags: ["immunity", "wellness", "nutrition", "lifestyle"],
    content: [
      {
        body: "Your immune system is one of the most complex and vital systems in your body. It protects you from bacteria, viruses, and other harmful pathogens. While genetics play a role, your daily habits have a significant impact on how well your immune system functions.",
      },
      {
        heading: "1. Eat a Balanced, Colorful Diet",
        body: "Fruits and vegetables rich in antioxidants — like spinach, berries, citrus, and bell peppers — provide the vitamins C, E, and beta-carotene that support immune cell function. Aim for at least 5 portions of fruits and vegetables daily.",
      },
      {
        heading: "2. Get 7–9 Hours of Quality Sleep",
        body: "During sleep, your body produces cytokines — proteins that help fight infection and inflammation. Chronic sleep deprivation significantly lowers your immune response. Set a consistent sleep schedule and avoid screens before bed.",
      },
      {
        heading: "3. Exercise Regularly (But Don't Overdo It)",
        body: "Moderate exercise — a 30-minute brisk walk, yoga, or cycling — boosts circulation and helps immune cells travel through your body more efficiently. However, intense over-training can suppress immunity, so balance is key.",
      },
      {
        heading: "4. Manage Stress Actively",
        body: "Chronic stress raises cortisol levels, which suppresses the immune system over time. Deep breathing, meditation, journaling, or even 10 minutes of sunlight daily can reduce stress hormones meaningfully.",
      },
      {
        heading: "5. Stay Hydrated",
        body: "Water helps your kidneys flush toxins, and your mucous membranes stay moist — your first line of defense against pathogens. Aim for 8–10 glasses of water daily. Herbal teas and coconut water count too.",
      },
      {
        heading: "6. Don't Skip Vitamin D",
        body: "Vitamin D deficiency is extremely common in India, especially among people who spend most of the day indoors. 15–20 minutes of morning sunlight or a supplement of 1000–2000 IU daily can make a measurable difference in immunity.",
      },
      {
        heading: "7. Add Probiotics to Your Diet",
        body: "70% of your immune system lives in your gut. Fermented foods like curd, buttermilk, idli, and dosa naturally provide beneficial bacteria that strengthen the gut-immune connection.",
      },
      {
        heading: "8. Limit Alcohol and Avoid Smoking",
        body: "Alcohol impairs the production of immune cells and disrupts gut flora. Smoking damages the respiratory tract's ability to clear pathogens. Reducing or eliminating these habits improves immunity within weeks.",
      },
      {
        heading: "9. Keep Up With Vaccinations",
        body: "Vaccines prime your immune system to recognize and fight specific pathogens quickly. Stay up to date with annual flu shots, COVID boosters, and other recommended adult vaccines.",
      },
      {
        heading: "10. Maintain a Healthy Weight",
        body: "Obesity is associated with chronic low-grade inflammation, which impairs immune function. Regular physical activity and a balanced diet help maintain a weight that supports — rather than stresses — your immune system.",
      },
      {
        heading: "When Should You See a Doctor?",
        body: "If you find yourself falling sick frequently (more than 4–5 times a year), taking longer than usual to recover, or experiencing unusual fatigue, it may be worth speaking to a General Physician for a complete health evaluation.",
      },
    ],
  },
  {
    slug: "understanding-heart-health-prevention-care",
    title: "Understanding Heart Health: Prevention and Care",
    category: "Cardiology",
    categoryColor: "#dc2626",
    author: "Dr. Arjun Mehta",
    authorTitle: "Senior Cardiologist, Fortis Heart Institute",
    readTime: "7 min read",
    publishedDate: "March 8, 2026",
    img: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=800&q=80",
    excerpt: "Heart disease is the leading cause of death in India. Learn what you can do today to protect your heart for decades to come.",
    tags: ["heart", "cardiology", "prevention", "lifestyle"],
    content: [
      {
        body: "Cardiovascular disease accounts for nearly 28% of all deaths in India. The good news is that up to 80% of premature heart attacks and strokes are preventable through lifestyle changes and timely medical care.",
      },
      {
        heading: "Know Your Numbers",
        body: "The foundation of heart health begins with awareness. Know your blood pressure (ideal: below 120/80 mmHg), LDL cholesterol (ideal: below 100 mg/dL), fasting blood sugar (ideal: below 100 mg/dL), and BMI. Get these checked at least once a year after age 30.",
      },
      {
        heading: "The Role of Diet in Heart Health",
        body: "A heart-friendly diet is rich in whole grains, legumes, fruits, vegetables, and healthy fats like those in nuts and fish. Reduce sodium, refined sugar, fried foods, and processed meats. The traditional Indian diet — dal, sabzi, roti — is actually excellent for the heart when prepared with minimal oil.",
      },
      {
        heading: "Exercise: The Best Medicine",
        body: "30 minutes of moderate aerobic activity most days of the week reduces the risk of heart disease by up to 35%. Walking, swimming, cycling, or dancing all count. If you're sedentary, even starting with 10-minute walks three times a day is beneficial.",
      },
      {
        heading: "Smoking and the Heart",
        body: "Smoking is one of the most powerful risk factors for heart disease. It damages blood vessels, raises blood pressure, and reduces the oxygen in your blood. Within 1 year of quitting, heart attack risk drops by 50%. It is never too late to stop.",
      },
      {
        heading: "Stress and the Heart",
        body: "Chronic psychological stress raises adrenaline and cortisol, increasing heart rate and blood pressure over time. Unmanaged stress is a real and significant cardiovascular risk factor. Regular relaxation — yoga, breathing exercises, social connection — protects the heart.",
      },
      {
        heading: "Warning Signs You Should Never Ignore",
        body: "Seek immediate medical attention for: chest pain or tightness, pain radiating to the arm, jaw, or back, sudden shortness of breath, unexplained sweating, or feeling faint. These can be signs of a heart attack — every minute counts. Call 112 immediately.",
      },
      {
        heading: "Heart Health in Young Adults",
        body: "India is seeing a worrying rise in heart attacks among people in their 30s and 40s — driven by sedentary jobs, high-stress lifestyles, poor diet, and undetected risk factors. A baseline cardiac check-up is recommended for everyone over 30, or earlier if there's a family history.",
      },
    ],
  },
  {
    slug: "mental-wellness-managing-stress-modern-life",
    title: "Mental Wellness: Managing Stress in Modern Life",
    category: "Mental Health",
    categoryColor: "#7c3aed",
    author: "Dr. Ananya Krishnan",
    authorTitle: "Consultant Psychiatrist, NIMHANS",
    readTime: "6 min read",
    publishedDate: "March 5, 2026",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    excerpt: "Stress is unavoidable — but it doesn't have to control your life. Here's how to build real, lasting mental resilience.",
    tags: ["mental health", "stress", "anxiety", "wellness"],
    content: [
      {
        body: "According to a 2025 survey, over 74% of Indians report experiencing stress that significantly impacts their daily life. Yet mental health remains one of the most underdiscussed aspects of overall wellbeing. The truth is: managing stress is a skill — and like any skill, it can be learned.",
      },
      {
        heading: "Understanding Your Stress Response",
        body: "When you encounter a stressor — a deadline, a conflict, uncertainty — your brain triggers the 'fight or flight' response, releasing adrenaline and cortisol. In short bursts, this is useful. When it becomes chronic, it damages sleep, immunity, digestion, and mental health.",
      },
      {
        heading: "Identify Your Stressors",
        body: "Start by noticing what triggers your stress. Is it workload, relationships, finances, health anxiety, or social media? Keeping a simple stress diary for one week — noting when you felt stressed and why — can reveal patterns that you can then address more specifically.",
      },
      {
        heading: "The Power of Breathing",
        body: "Slow, deep breathing directly activates the parasympathetic nervous system — your body's natural calm state. Try the 4-7-8 technique: inhale for 4 counts, hold for 7, exhale for 8. Even three rounds can measurably reduce anxiety within minutes.",
      },
      {
        heading: "Physical Activity as a Mood Regulator",
        body: "Exercise releases endorphins — natural mood elevators — and reduces cortisol. You don't need a gym. A 20-minute walk in a park, particularly in morning light, significantly reduces anxiety symptoms. Yoga and pranayama are especially effective for the mind-body connection.",
      },
      {
        heading: "Digital Detox and Screen Boundaries",
        body: "The average Indian spends 7+ hours a day on screens. Social media, in particular, is linked to increased anxiety, FOMO, and poor self-image. Setting specific 'no-phone' windows — especially the first hour of morning and last hour before bed — creates space for mental recovery.",
      },
      {
        heading: "The Importance of Social Connection",
        body: "Loneliness is as harmful to health as smoking 15 cigarettes a day, according to research. Regular, meaningful connection with friends, family, or community groups is one of the most protective factors against depression and anxiety.",
      },
      {
        heading: "When to Seek Professional Help",
        body: "If stress is affecting your sleep, appetite, relationships, or ability to function for more than two weeks, please see a doctor. Mental health conditions like anxiety and depression are medical conditions — not character flaws — and are highly treatable. Consulting a psychiatrist or psychologist is a sign of strength, not weakness.",
      },
      {
        heading: "Reducing Stigma Starts With You",
        body: "India is slowly but meaningfully shifting its attitude toward mental health. Talking openly about stress and emotional struggles — with trusted friends, family, or a professional — normalizes seeking help. You deserve care for your mind just as much as your body.",
      },
    ],
  },
  {
    slug: "diabetes-management-diet-lifestyle-guide",
    title: "Living Well With Diabetes: Diet & Lifestyle Guide",
    category: "Endocrinology",
    categoryColor: "#a855f7",
    author: "Dr. Suresh Patel",
    authorTitle: "Endocrinologist, DiabeCare Clinic",
    readTime: "8 min read",
    publishedDate: "February 28, 2026",
    img: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80",
    excerpt: "India has over 100 million people with diabetes. This practical guide covers what to eat, how to move, and how to thrive.",
    tags: ["diabetes", "blood sugar", "endocrinology", "diet"],
    content: [
      {
        body: "India is the diabetes capital of the world, with over 101 million adults living with the condition. But a diabetes diagnosis is not a life sentence — with the right approach, most people can live full, healthy, active lives.",
      },
      {
        heading: "Understanding Blood Sugar",
        body: "Blood glucose rises after eating and is regulated by insulin, a hormone made by the pancreas. In Type 2 diabetes (the most common form), cells become resistant to insulin, causing blood sugar to stay elevated. Over time, this damages blood vessels and nerves throughout the body.",
      },
      {
        heading: "The Glycaemic Index: Your Eating Guide",
        body: "Foods with a low glycaemic index (GI) release sugar slowly, preventing spikes. Favour: brown rice over white, whole wheat roti, dal, sabzi, and fresh fruit. Avoid: white bread, maida, sugary drinks, sweets, and packaged snacks.",
      },
      {
        heading: "Portion Control Matters",
        body: "Even healthy foods can raise blood sugar if eaten in large quantities. Use the 'plate method': fill half your plate with non-starchy vegetables, a quarter with protein (dal, paneer, egg, fish), and a quarter with complex carbs (brown rice, jowar roti).",
      },
      {
        heading: "Exercise Lowers Blood Sugar Directly",
        body: "Muscle contractions during exercise allow cells to absorb glucose without needing insulin. Even a 15–20 minute walk after meals can lower post-meal blood sugar by 20–30%. Aim for 150 minutes of moderate exercise per week.",
      },
      {
        heading: "Monitor Regularly",
        body: "Self-monitoring of blood glucose gives you direct feedback on how your diet, activity, stress, and medication are working. Your doctor will advise on how often to check. The HbA1c test (done every 3 months) gives a picture of your average control over time.",
      },
      {
        heading: "Managing Stress and Sleep",
        body: "Both stress and poor sleep raise blood sugar. Cortisol (the stress hormone) directly promotes insulin resistance. Prioritize 7–8 hours of sleep and use relaxation techniques to manage stress as part of your diabetes care plan.",
      },
    ],
  },
  {
    slug: "back-pain-causes-relief-when-to-see-doctor",
    title: "Back Pain: Causes, Home Remedies & When to See a Doctor",
    category: "Orthopedics",
    categoryColor: "#3b82f6",
    author: "Dr. Rahul Sharma",
    authorTitle: "Orthopedic Surgeon, Max Healthcare",
    readTime: "6 min read",
    publishedDate: "February 22, 2026",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
    excerpt: "Back pain affects 80% of people at some point. Most cases resolve — but knowing the warning signs can be life-saving.",
    tags: ["back pain", "orthopedics", "posture", "spine"],
    content: [
      {
        body: "Back pain is the single leading cause of disability worldwide, and in India, it's reaching epidemic proportions with remote work and sedentary lifestyles. The good news is that 90% of back pain cases resolve on their own within 4–6 weeks with appropriate care.",
      },
      {
        heading: "Most Common Causes",
        body: "Muscle strain from sudden movement or lifting, poor posture during long sitting hours, herniated or bulging discs, and degenerative changes with age are the most frequent causes. Less commonly, back pain can signal kidney problems, infections, or rarely, tumours.",
      },
      {
        heading: "What Helps at Home",
        body: "Apply heat or ice (whichever relieves you more) for the first 48–72 hours. Stay as active as you comfortably can — bed rest beyond 1–2 days actually slows recovery. OTC pain relievers like ibuprofen can help with inflammation.",
      },
      {
        heading: "Posture and Ergonomics",
        body: "If you work at a desk, your screen should be at eye level, your chair should support the lower back, and your feet should be flat on the floor. Take a 2–3 minute break from sitting every 45 minutes. A standing desk or lumbar cushion can make a significant difference.",
      },
      {
        heading: "Exercise That Helps",
        body: "Core strengthening — planks, bridges, gentle yoga — builds the muscle support around your spine and is the best long-term prevention. Swimming is excellent as it strengthens the back with minimal joint stress. Walking daily is also highly beneficial.",
      },
      {
        heading: "Red Flag Warning Signs — See a Doctor Immediately",
        body: "Seek urgent care for: back pain following trauma or a fall, pain that radiates down one or both legs (sciatica), numbness or weakness in the legs, loss of bladder or bowel control, or unexplained weight loss alongside back pain. These can indicate serious conditions requiring prompt treatment.",
      },
    ],
  },
  {
    slug: "skin-care-routine-dermatologist-approved",
    title: "A Dermatologist-Approved Skincare Routine for Indian Skin",
    category: "Dermatology",
    categoryColor: "#f59e0b",
    author: "Dr. Priya Mehta",
    authorTitle: "Dermatologist, Skin & Beyond Clinic",
    readTime: "5 min read",
    publishedDate: "February 15, 2026",
    img: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80",
    excerpt: "Indian skin has unique needs. Here's a simple, effective daily routine tailored for our climate and skin tones.",
    tags: ["skin", "dermatology", "skincare", "routine"],
    content: [
      {
        body: "Indian skin tones range from fair to deep brown, with unique concerns including hyperpigmentation, sun damage, oily skin, and acne — all heightened by our warm, humid climate. Here's a practical routine built for real Indian skin.",
      },
      {
        heading: "Morning Routine",
        body: "Start with a gentle, pH-balanced face wash (avoid soap, which is too alkaline). Follow with a light moisturizer suitable for your skin type — even oily skin needs hydration. The most important step: SPF 30–50 sunscreen, every single day. Sun damage is the biggest driver of premature aging and pigmentation in India.",
      },
      {
        heading: "Evening Routine",
        body: "Cleanse again to remove SPF, pollution, and excess oil. Apply a Vitamin C serum (in the evening to avoid sun-sensitivity) to brighten and reduce pigmentation. Follow with a slightly richer moisturizer if your skin is dry.",
      },
      {
        heading: "Dealing With Hyperpigmentation",
        body: "Uneven skin tone and dark spots are among the most common concerns for Indian skin. Consistent SPF use prevents new spots. Niacinamide, Vitamin C, and azelaic acid are safe, effective ingredients for fading existing marks. Avoid bleaching creams with steroids — they cause long-term damage.",
      },
      {
        heading: "Acne in Adults",
        body: "Adult acne (especially hormonal acne around the jaw and chin) is increasingly common. If your breakouts don't respond to over-the-counter salicylic acid products within 6–8 weeks, see a dermatologist. Prescription options — retinoids, antibiotics, or hormonal therapy — are highly effective and safe when guided by a doctor.",
      },
      {
        heading: "What to Avoid",
        body: "Home remedies like lemon juice, toothpaste, or raw garlic on the face can cause burns, irritation, and scarring. Stick to evidence-based ingredients. Less is often more — a basic 3-step routine done consistently beats a 10-step routine done erratically.",
      },
    ],
  },
];
