
import '../styles/About.css'

function About() {
  return (
    <main className="about-page">

      {/* About Hero */}
      <section className="about-hero">
        <span>GET TO KNOW US</span>
        <h1>About Zuma Crest Academy</h1>
        <p>
          Building knowledge, inspiring excellence and shaping
          responsible future leaders.
        </p>
      </section>

      {/* Who We Are */}
      <section className="about-intro">
        <div className="about-text">
          <span>WHO WE ARE</span>
          <h2>Welcome to Zuma Crest Academy</h2>

          <p>
            Zuma Crest Academy is committed to providing quality
            education in a supportive and inspiring learning
            environment. We believe every student has the potential
            to achieve greatness.
          </p>

          <p>
            Through academic excellence, discipline, creativity
            and character development, we prepare our students
            for a successful future.
          </p>
        </div>
      </section>

      {/* Vision and Mission */}
      <section className="about-mission">
        <div className="mission-card">
          <h2>Our Vision</h2>
          <p>
            To become a leading educational institution recognised
            for academic excellence, innovation and character building.
          </p>
        </div>

        <div className="mission-card">
          <h2>Our Mission</h2>
          <p>
            To provide quality education that develops knowledgeable,
            confident and responsible individuals.
          </p>
        </div>
      </section>

      {/* Educational Levels */}
      <section className="about-academics">
        <div className="section-heading">
          <span>OUR ACADEMICS</span>
          <h2>Learning for Every Stage</h2>
          <p>
            We aim to provide a strong educational foundation
            at every stage of a student's development.
          </p>
        </div>

        <div className="academic-levels">
          <div className="academic-card">
            <h3>Nursery Education</h3>
            <p>
              Building early learning foundations through creativity,
              discovery and guided activities.
            </p>
          </div>

          <div className="academic-card">
            <h3>Primary Education</h3>
            <p>
              Developing literacy, numeracy, confidence and essential
              learning skills.
            </p>
          </div>

          <div className="academic-card">
            <h3>Secondary Education</h3>
            <p>
              Preparing students for higher education through
              academic excellence and character development.
            </p>
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="about-subjects">
        <div className="section-heading">
          <span>WHAT WE LEARN</span>
          <h2>Our Subjects</h2>
          <p>
            Our proposed subject areas cover important academic
            and practical learning disciplines.
          </p>
        </div>

        <div className="subjects-grid">
          <div>Mathematics</div>
          <div>English Language</div>
          <div>Basic Science</div>
          <div>Basic Technology</div>
          <div>Social Studies</div>
          <div>Computer Studies</div>
          <div>Civic Education</div>
          <div>Agricultural Science</div>
          <div>Business Studies</div>
          <div>Literature</div>
        </div>
      </section>

      {/* Teaching Approach */}
      <section className="about-approach">
        <div className="section-heading">
          <span>HOW WE TEACH</span>
          <h2>Our Teaching Approach</h2>
        </div>

        <div className="approach-grid">
          <div className="approach-card">
            <h3>Practical Learning</h3>
            <p>
              Encouraging students to learn through activities,
              demonstrations and practical experiences.
            </p>
          </div>

          <div className="approach-card">
            <h3>Classroom Participation</h3>
            <p>
              Creating opportunities for students to ask questions,
              share ideas and participate actively.
            </p>
          </div>

          <div className="approach-card">
            <h3>Technology-Assisted Learning</h3>
            <p>
              Using technology and digital resources to support
              teaching and learning.
            </p>
          </div>

          <div className="approach-card">
            <h3>Character Development</h3>
            <p>
              Promoting discipline, responsibility, confidence
              and respect.
            </p>
          </div>
        </div>
      </section>

      {/* Assessment */}
      <section className="about-assessment">
        <div className="section-heading">
          <span>STUDENT PERFORMANCE</span>
          <h2>Assessment and Examinations</h2>
          <p>
            Students' academic progress can be monitored through
            continuous assessment and examinations.
          </p>
        </div>

        <div className="assessment-grid">
          <div className="assessment-card">
            <h3>Continuous Assessment</h3>
            <strong>40 Marks</strong>
            <p>Classwork, tests and other assessment activities.</p>
          </div>

          <div className="assessment-card">
            <h3>Examination</h3>
            <strong>60 Marks</strong>
            <p>End-of-term examination performance.</p>
          </div>

          <div className="assessment-card">
            <h3>Total Score</h3>
            <strong>100 Marks</strong>
            <p>Combined assessment and examination score.</p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="about-values">
        <div className="section-heading">
          <span>WHAT GUIDES US</span>
          <h2>Our Core Values</h2>
        </div>

        <div className="values-grid">
          <div>Excellence</div>
          <div>Integrity</div>
          <div>Discipline</div>
          <div>Creativity</div>
          <div>Respect</div>
          <div>Leadership</div>
        </div>
      </section>

    </main>
  )
}

export default About