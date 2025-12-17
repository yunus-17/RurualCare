import random
import streamlit as st
from typing import List, Dict

# Simple-English question bank (55 items). Each item has exactly 4 options.
QUESTION_BANK: List[Dict[str, object]] = [
    {"question": "Which drink is best after waking up?", "options": ["Sweet soda", "Plain water", "Energy drink", "Coffee"], "answer": "Plain water"},
    {"question": "How long should you wash hands with soap?", "options": ["5 seconds", "10 seconds", "20 seconds", "1 minute"], "answer": "20 seconds"},
    {"question": "Which food gives good protein?", "options": ["Chips", "Eggs", "Candy", "Soft drinks"], "answer": "Eggs"},
    {"question": "Best way to clean a small cut?", "options": ["Rub soil", "Wash with clean water", "Put ash", "Leave it"], "answer": "Wash with clean water"},
    {"question": "How much sleep is good for most adults?", "options": ["3-4 hours", "5-6 hours", "7-8 hours", "10 hours"], "answer": "7-8 hours"},
    {"question": "Which is a good healthy habit?", "options": ["Skipping breakfast", "Regular exercise", "Late-night snacking", "Smoking"], "answer": "Regular exercise"},
    {"question": "Best oil for heart health?", "options": ["Used oil again", "Ghee every day", "Too much palm oil", "Limited use of mustard/groundnut oil"], "answer": "Limited use of mustard/groundnut oil"},
    {"question": "What should you use to brush teeth?", "options": ["Finger only", "Toothbrush and paste", "Salt only", "Charcoal only"], "answer": "Toothbrush and paste"},
    {"question": "What reduces mosquito bite risk at night?", "options": ["Open windows", "No bedsheet", "Use mosquito net", "Sweet smell"], "answer": "Use mosquito net"},
    {"question": "Best way to store drinking water?", "options": ["Open pot", "Covered clean container", "Dirty bucket", "Metal with rust"], "answer": "Covered clean container"},
    {"question": "Which is a whole grain?", "options": ["White rice", "Brown rice", "Sugar", "Maida"], "answer": "Brown rice"},
    {"question": "A sign of dehydration is?", "options": ["More urine", "Dry mouth", "More saliva", "No thirst"], "answer": "Dry mouth"},
    {"question": "Safe way to cook leftover rice?", "options": ["Keep outside all day", "Heat well before eating", "Eat cold after 2 days", "Leave uncovered"], "answer": "Heat well before eating"},
    {"question": "What is good for strong bones?", "options": ["Soda", "Milk/curd", "Candy", "Chips"], "answer": "Milk/curd"},
    {"question": "Best first aid for nosebleed?", "options": ["Lie flat", "Tilt head forward and pinch nose", "Tilt head back", "Put cotton deep inside"], "answer": "Tilt head forward and pinch nose"},
    {"question": "How often should you change toothbrush?", "options": ["Every month", "Every 3 months", "Every year", "Never"], "answer": "Every 3 months"},
    {"question": "What helps reduce stress?", "options": ["Deep breathing", "Overthinking", "Skipping meals", "Isolating always"], "answer": "Deep breathing"},
    {"question": "Which fat is better in small amounts?", "options": ["Trans fat", "Unsaturated fat", "Rancid fat", "Unknown oil"], "answer": "Unsaturated fat"},
    {"question": "Best way to avoid COVID-like infections?", "options": ["Crowded places", "Hand hygiene", "Touching face", "Sharing bottles"], "answer": "Hand hygiene"},
    {"question": "What foods are high in fiber?", "options": ["Fried snacks", "Fruits and vegetables", "Candy", "Ice cream"], "answer": "Fruits and vegetables"},
    {"question": "Safe way to lift heavy object?", "options": ["Back bent, legs straight", "Keep back straight, bend knees", "Twist fast", "Pull with neck"], "answer": "Keep back straight, bend knees"},
    {"question": "Good breakfast choice?", "options": ["Only tea", "Whole grains and protein", "Only sweets", "Skip it"], "answer": "Whole grains and protein"},
    {"question": "Best drink in hot weather?", "options": ["Alcohol", "ORS or water", "Strong coffee", "Very sugary juice"], "answer": "ORS or water"},
    {"question": "Which helps mental health?", "options": ["Talking to someone", "Keeping feelings inside", "No sleep", "Too much phone"], "answer": "Talking to someone"},
    {"question": "Simple step to prevent diarrhea?", "options": ["Wash hands before eating", "Eat uncovered street food", "No handwash", "Dirty nails"], "answer": "Wash hands before eating"},
    {"question": "Healthy cooking method?", "options": ["Deep frying", "Steaming", "Burning", "Reusing oil many times"], "answer": "Steaming"},
    {"question": "Good iron source?", "options": ["Leafy greens", "Soft drinks", "Candies", "White bread"], "answer": "Leafy greens"},
    {"question": "What should be in a home first-aid kit?", "options": ["Old medicines", "Clean gauze and bandage", "Dirty cloth", "Random pills"], "answer": "Clean gauze and bandage"},
    {"question": "When to see a doctor?", "options": ["Long high fever", "Mild tiredness", "Normal thirst", "Short sneeze"], "answer": "Long high fever"},
    {"question": "Best way to avoid tooth decay?", "options": ["Eat more sweets", "Brush twice daily", "No brushing", "Chew tobacco"], "answer": "Brush twice daily"},
    {"question": "Which is a healthy snack?", "options": ["Fried chips", "Fruits or nuts", "Sugary biscuits", "Cream cakes"], "answer": "Fruits or nuts"},
    {"question": "How much walking is good daily?", "options": ["500 steps", "3000 steps", "8000-10000 steps", "No walking"], "answer": "8000-10000 steps"},
    {"question": "Cleanest way to dry hands?", "options": ["Dirty cloth", "Air dry or clean towel", "Wipe on clothes", "Shake hands"], "answer": "Air dry or clean towel"},
    {"question": "What to do for mild burn?", "options": ["Apply ice directly", "Cool water for 10 minutes", "Apply butter", "Break blisters"], "answer": "Cool water for 10 minutes"},
    {"question": "Best way to reduce salt intake?", "options": ["Add more pickles", "Taste before adding salt", "Extra salt on table", "Eat instant noodles often"], "answer": "Taste before adding salt"},
    {"question": "Which is a sign of anemia?", "options": ["Pale skin", "Strong muscles", "Fast hair growth", "Red lips"], "answer": "Pale skin"},
    {"question": "What helps better digestion?", "options": ["Eat very fast", "Chew well and eat slowly", "Lie down after eating", "No fiber"], "answer": "Chew well and eat slowly"},
    {"question": "Safe water method at home?", "options": ["Boil water", "Add color", "Store open", "Use dirty filter"], "answer": "Boil water"},
    {"question": "Good habit for eyes?", "options": ["Look at phone all night", "20-20-20 rule", "No blinking", "Strong light close"], "answer": "20-20-20 rule"},
    {"question": "Best way to prevent worm infection?", "options": ["Walk barefoot everywhere", "Wash vegetables well", "No handwash", "Drink dirty water"], "answer": "Wash vegetables well"},
    {"question": "Healthy way to gain energy?", "options": ["Sugar drinks", "Balanced meals", "Only fried food", "Skip meals"], "answer": "Balanced meals"},
    {"question": "What to do for sprain?", "options": ["Walk more", "R.I.C.E (Rest, Ice, Compress, Elevate)", "Rub oil hard", "Ignore pain"], "answer": "R.I.C.E (Rest, Ice, Compress, Elevate)"},
    {"question": "Good practice during menstruation?", "options": ["No pad change", "Change pads regularly", "Use dirty cloth", "No washing"], "answer": "Change pads regularly"},
    {"question": "What reduces smoking harm?", "options": ["More cigarettes", "Chewing tobacco", "Quit smoking", "More alcohol"], "answer": "Quit smoking"},
    {"question": "Best time for heavy meal?", "options": ["Late night", "Midday", "Midnight", "Before sleep"], "answer": "Midday"},
    {"question": "What should you do before cooking?", "options": ["No handwash", "Wash hands", "Touch pets", "Touch face"], "answer": "Wash hands"},
    {"question": "Healthy way to reduce weight?", "options": ["Starve", "Balanced diet and exercise", "Only pills", "Only juice"], "answer": "Balanced diet and exercise"},
    {"question": "Best food for good gut bacteria?", "options": ["Curd/yogurt", "Soda", "Candy", "Fried snacks"], "answer": "Curd/yogurt"},
    {"question": "Which is a healthy home remedy for cough?", "options": ["Honey with warm water", "Antibiotics", "Soda", "Candy"], "answer": "Honey with warm water"},
    {"question": "How to prevent dengue?", "options": ["Store water uncovered", "Remove stagnant water", "Keep waste open", "No net"], "answer": "Remove stagnant water"},
    {"question": "What is a healthy portion plate?", "options": ["All rice", "Half veggies, quarter protein, quarter grains", "Only meat", "Only sweets"], "answer": "Half veggies, quarter protein, quarter grains"},
    {"question": "What to check on food packets?", "options": ["Color only", "Expiry date", "Celebrity photo", "Price only"], "answer": "Expiry date"},
    {"question": "What helps children grow well?", "options": ["Only snacks", "Balanced diet and play", "Only TV", "Late sleep"], "answer": "Balanced diet and play"},
    {"question": "Best practice for safe sex?", "options": ["No protection", "Use condoms", "Shared needles", "No communication"], "answer": "Use condoms"},
    {"question": "What to do during heat stroke signs?", "options": ["Stay in sun", "Move to shade and cool down", "Keep heavy clothes", "No water"], "answer": "Move to shade and cool down"},
    {"question": "Which is better salt choice?", "options": ["Non-iodized", "Iodized salt", "Rock only", "Extra salt"], "answer": "Iodized salt"},
]


def _shuffle_options(item: Dict[str, object]) -> Dict[str, object]:
    opts = list(item["options"])  # copy
    random.shuffle(opts)
    return {
        "question": item["question"],
        "options": opts,
        "answer": item["answer"],
    }


def _pick_10_questions(avoid_set: List[int]) -> List[int]:
    total = len(QUESTION_BANK)
    indices = list(range(total))
    # Avoid repeating the exact last set; remove those first, then sample
    remaining = [i for i in indices if i not in avoid_set]
    if len(remaining) < 10:
        # Fallback: allow full pool if not enough remaining
        remaining = indices
    return random.sample(remaining, 10)


def render_awareness_quiz():
    st.markdown("## 🧠 Health Awareness Quiz")
    st.markdown("Simple questions about nutrition, hygiene, fitness, first aid, and healthy habits.")

    # Initialize session state holders
    if "quiz_active" not in st.session_state:
        st.session_state.quiz_active = False
    if "quiz_indices" not in st.session_state:
        st.session_state.quiz_indices = []
    if "last_quiz_indices" not in st.session_state:
        st.session_state.last_quiz_indices = []
    if "quiz_answers" not in st.session_state:
        st.session_state.quiz_answers = {}
    # Persist shuffled options for each question within a quiz run to avoid option order changing on rerender
    if "quiz_shuffled_options" not in st.session_state:
        st.session_state.quiz_shuffled_options = {}
    if "quiz_submitted" not in st.session_state:
        st.session_state.quiz_submitted = False

    # Button to start a new quiz set
    if st.button("Start Awareness Quiz"):
        st.session_state.quiz_indices = _pick_10_questions(st.session_state.last_quiz_indices)
        st.session_state.quiz_active = True
        st.session_state.quiz_answers = {}
        st.session_state.quiz_submitted = False
        st.session_state.quiz_shuffled_options = {}

    if not st.session_state.quiz_active:
        st.info("Click 'Start Awareness Quiz' to begin. You will get 10 random questions.")
        return

    # Render 10 questions with shuffled options
    score = 0
    for q_num, q_idx in enumerate(st.session_state.quiz_indices, start=1):
        item = QUESTION_BANK[q_idx]
        # Use persisted shuffled options for stability during the session
        if q_idx not in st.session_state.quiz_shuffled_options:
            st.session_state.quiz_shuffled_options[q_idx] = _shuffle_options(item)["options"]
        options_for_question = st.session_state.quiz_shuffled_options[q_idx]
        st.markdown(f"**Q{q_num}. {shuffled['question']}**")

        key = f"quiz_q_{q_idx}"
        selected = st.radio(
            label="Select one:",
            options=options_for_question,
            key=key,
            index=None,
            horizontal=False,
        )
        st.session_state.quiz_answers[key] = {
            "selected": selected,
            "correct": item["answer"],
        }
        st.markdown("---")

    # Submit button
    if st.button("Submit Quiz"):
        st.session_state.quiz_submitted = True
        correct_count = 0
        wrong_details = []
        for key, val in st.session_state.quiz_answers.items():
            if val["selected"] == val["correct"]:
                correct_count += 1
            else:
                wrong_details.append((key, val["correct"]))

        st.success(f"You scored {correct_count} / 10")
        if wrong_details:
            with st.expander("See correct answers"):
                for key, correct in wrong_details:
                    st.write(f"Correct answer: {correct}")

        # mark quiz finished and remember last set to avoid repeat
        st.session_state.last_quiz_indices = list(st.session_state.quiz_indices)
        st.session_state.quiz_active = False


# Allow running as standalone Streamlit page
if __name__ == "__main__":
    # To run: streamlit run quiz_module.py
    render_awareness_quiz()
