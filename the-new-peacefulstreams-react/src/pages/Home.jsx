import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Button from "../components/Button";
import FeatureCard from "../components/FeatureCard";

function Home() {
    return (

        <>
        <Navbar />

        <h1>
            Welcome to Peaceful Streams
        </h1>

        <FeatureCard 
          title="Bible"
          description="Spend time in God's Word."
        />

        <FeatureCard
          title="Children's Corner"
            description="Interactive Bible learning for kids."
        />

        <Button>
            Join the Mission
        </Button>

        <Footer />

        
        </>
        
    );
}

export default Home;