import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/LandingPage.css";

// Hero Slides
const slides = [
  {
    image: "hero-slide-1",
    heading: "Zuma Crest Academy",
    location: "Maitama, Abuja · Federal Capital Territory",
    description:
      "Your gateway to academic excellence, seamless student admissions, effective learning management, and easy access to academic records. At Zuma Crest Academy, we are committed to nurturing knowledge, building character, and inspiring future leaders.",
  },
  {
    image: "hero-slide-2",
    heading: "Excellence in Education",
    location: "Learning Today · Leading Tomorrow",
    description:
      "We inspire curiosity, creativity and academic achievement through quality education and an environment that encourages every student to reach their full potential.",
  },
  {
    image: "hero-slide-3",
    heading: "Shaping Future Leaders",
    location: "Building Knowledge · Building Character",
    description:
      "We develop confident minds, strong character and responsible citizens prepared to make a positive difference in their communities and the world.",
  },
];

function LandingPage() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Automatically change the hero image every 5 seconds
  useEffect(() => {
    const slider = setInterval(() => {
      setCurrentSlide((previousSlide) => (previousSlide + 1) % slides.length);
    }, 5000);

    return () => clearInterval(slider);
  }, []);

  const activeSlide = slides[currentSlide];

  return (
    <div className="landing-shell">
      {/* Hero Section */}
      <section
        key={activeSlide.image}
        className={`landing-hero ${activeSlide.image}`}
      >
        <div className="landing-hero-content">
          <span>{activeSlide.location}</span>

          <h1>{activeSlide.heading}</h1>

          <p>{activeSlide.description}</p>

          <div className="hero-buttons">
            <button onClick={() => navigate("/portal/login")}>
              Sign In to Portal
            </button>
            <button onClick={() => navigate("/portal/register")}>
              New Registration
            </button>
          </div>
        </div>

        {/* Slider Indicators */}
        <div className="hero-indicators">
          {slides.map((slide, index) => (
            <button
              key={slide.image}
              className={currentSlide === index ? "active" : ""}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
