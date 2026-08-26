import Navbar from "../components/Navbar";
import Button from "../components/Button";
import FeatureCard from "../components/FeatureCard";
import Footer from "../components/Footer";
import "../styles/Home.css";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">He leads me beside still waters</span>
            <h1>A quiet place to grow closer with Christ, one day at a time.</h1>
            <p className="lede">
              Devotionals, prayer, scripture, and the honest stories of people
              who've walked through the same struggles you have — and found
              they weren't alone.
            </p>
            <div className="hero-actions">
              <Button>Create Account</Button>
              <Button variant="outline">Sign In</Button>
            </div>
          </div>

          <div className="hero-visual">
            <span className="eyebrow">Today's Verse</span>
            <blockquote>
              "He makes me lie down in green pastures; He leads me beside
              still waters. He restores my soul."
            </blockquote>
            Psalm 23:2–3, KJV
          </div>
        </section>

        {/* Today's Devotional preview */}
        <section className="devo-preview">
          <span className="eyebrow">Today's Devotional</span>
          <h2>Rest Is Not Weakness</h2>
          <p>
            A short reflection on Psalm 23 and what it means to let God lead
            you to rest, not just to your next task.
          </p>
          <Button>Continue reading →</Button>
        </section>

        {/* Quick access cards */}
        <section className="features">
          <h2>What Peaceful Streams Offers</h2>
          <div className="quick-grid">
            <FeatureCard title="Devotionals" description="Scripture, reflection, and life application every day." />
            <FeatureCard title="Prayer Journal" description="Write it down, tag it, and watch prayers get answered." />
            <FeatureCard title="Children's Corner" description="Bible stories and lessons made for little hearts." />
            <FeatureCard title="Testimonies" description="Real stories. You are not the only one." />
          </div>
        </section>

        {/* CTA band */}
        <section className="cta-band">
          <h3>Your faith journey deserves a quiet place to grow.</h3>
          <p>Create a free account and pick up where you left off, every time you return.</p>
          <Button>Begin Your Journey</Button>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;