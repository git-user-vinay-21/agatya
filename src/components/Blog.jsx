import "./Blog.css";

/* assets images import */
import heroImg from "../assets/Gemini_Generated_Image_yr03thyr03thyr03.jpg";
import Blog1 from "../assets/AyurvedaTreatment.avif";
import Blog2 from "../assets/AyurvedaDiet.avif";
import Blog3 from "../assets/mindRelax.webp";
import Blog4 from "../assets/BoostImmunity.jpg";
import Blog5 from "../assets/skinBeuty.jpg";
import Blog6 from "../assets/Tea.jpg";

function Blog() {
  return (
    <>
      {/* HERO SECTION */}
      <section
        className="blog-hero"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="hero-overlay">
          <p className="breadcrumb">HOME / BLOGS</p>
          <h1>BLOGS</h1>
        </div>
      </section>

      {/* BLOG CARDS */}
      <div className="cards">
        <section className="blog-container">
        {/* ======================= CARD - 1 ======================================         */}
        <div className="blog-card">
          <img src={Blog1} alt="Ayurveda" />
          <h3>Ayurveda Treatment in Monsoon</h3>
          <p>Embracing wellness during the rainy season.</p>
          <p className="fw-bold mb-0">
            1. Importance of Monsoon in Ayurveda According to Ayurveda, monsoon
            season (Varsha Ritu) is a sensitive period for the body. Digestive
            fire (Agni) becomes weak, and Vata dosha increases, which can cause
            health problems if not managed properly.
          </p>
          <p className="fw-bold mb-0">
            2. Common Health Issues in Monsoon During the rainy season, people
            may experience: Indigestion and poor appetite Joint pain and body
            stiffness Cold, cough, and fever Skin infections and allergies
            Water-borne diseases Ayurvedic treatments focus on prevention and
            balance.
          </p>
        </div>

        {/* ======================= CARD - 2 ======================================         */}
        <div className="blog-card">
          <img src={Blog2} alt="Diet" />
          <h3>Ayurvedic Diet Plan</h3>
          <p>A healthy diet based on doshas.</p>
          <p className="fw-bold mb-0">
            Eat fresh, seasonal, and home-cooked food that is warm and easy to
            digest, follow regular meal timings, chew properly, and avoid
            overeating and junk food to maintain strong digestion.
          </p>
          <p className="fw-bold mb-0">
            Choose foods according to your body type (Vata, Pitta, Kapha),
            include all six tastes in your meals, avoid incompatible food
            combinations, and prefer natural, balanced nutrition for overall
            health..
          </p>
          <p className="fw-bold mb-0">
            Drink warm water or herbal drinks, avoid cold and processed foods,
            eat in a calm and stress-free environment, and support your
            digestive fire for better energy and immunity. 🌿
          </p>
        </div>

        {/* ======================= CARD - 3 ======================================         */}
        <div className="blog-card">
          <img src={Blog3} alt="mind" />
          <h3>Stress Relief / Mind Relaxation Plan</h3>
          <p>Natural Ayurvedic solutions.</p>
          <p className="fw-bold mb-0">
            1️. Pranayama & Deep Breathing Practice Anulom Vilom or Bhramari for
            10–15 minutes daily. It helps calm the nervous system and reduce
            anxiety. Regular breathing improves focus and emotional balance.
          </p>
          <p className="fw-bold mb-0">
            2️. Digital Detox Before Sleep Avoid mobile phones and screens at
            least 1 hour before bedtime. Excess screen time increases mental
            stress and disturbs sleep. Digital detox helps the mind relax
            naturally.
          </p>
          <p className="fw-bold mb-0">
            3️. Calm Daily Routine Follow a light, healthy diet and sleep on time
            every day. Spend some quiet time with yourself or in nature. A
            disciplined routine brings mental peace and stability. 🌿
          </p>
        </div>

        {/* ======================= CARD - 4 ====================================== */}
        <div className="blog-card">
          <img src={Blog4} alt="Immunity Boost" />
          <h3>Immunity Boost / General Wellness Plan</h3>
          <p>Natural Ayurvedic solutions.</p>
          <p className="fw-bold mb-0">
            1.Immunity Boost Start your day with warm water to improve digestion
            and detoxification. Include amla, tulsi, and giloy regularly to
            strengthen natural immunity. Consume turmeric milk or turmeric water
            to reduce inflammation. Eat seasonal fruits and fresh vegetables for
            essential nutrients.
          </p>
          <p className="fw-bold mb-0">
            2. General Wellness Get 7–8 hours of quality sleep to support
            overall health. Practice yoga, pranayama, or light exercise to keep
            the body active. Manage stress through meditation and mindful
            breathing. Stay well-hydrated and maintain a balanced daily routine.
          </p>
        </div>

        {/* ======================= CARD - 5 ====================================== */}
        <div className="blog-card">
          <img src={Blog5} alt="Beuty" />
          <h3>Skin & Beauty Plan</h3>
          <p>Pimples, pigmentation, glow.</p>
          <p className="fw-bold mb-0">
            1️. Skin Hydration The skin looks smooth and fresh, showing good
            hydration levels. Drink enough water daily and use a hydrating
            moisturizer. 
          </p>
          <p className="fw-bold mb-0">
            2️. Natural Glow Care Soft sunlight highlights a
            healthy, natural glow. Use a Vitamin C serum and never skip
            sunscreen.  
          </p>
          <p className="fw-bold mb-0">
            3️. Clean & Minimal Makeup Clear skin allows a fresh,
            no-makeup look. Use light BB cream, lip balm, and soft blush.    
          </p>
          <p className="fw-bold mb-0">
            4️.Night Skin Repair Even tone and softness need proper night care.
            Cleanse gently and apply a nourishing night cream before sleep.
          </p>
        </div>

        {/* ======================= CARD - 6 ====================================== */}
        <div className="blog-card">
          <img src={Blog6} alt="Tea" />
          <h3>Remedies to Relieve Acidity</h3>
          <p>Natural Ayurvedic solutions.</p>
          <p className="fw-bold mb-0">
            • Cold milk / Tak piyalyane acidity kami hote ani potala thandak milte.
          </p>
          <p className="fw-bold mb-0">
            • Jeera paani digestion sudharte ani gas ani jalan kami karte.
          </p>
        </div>
      </section>
      </div>
    </>
  );
}

export default Blog;
