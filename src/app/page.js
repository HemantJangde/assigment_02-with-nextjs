import Image from "next/image";
import BoilerReplacementSection from "./boilerReplacementSection/page";
import Header from "./header/page";
import HeroSection from "./heroSection/page";
import Services from "./services/page";
import ExperiencedEngineersSection from "./experiencedEngineersSection/page";
import ThreeSteps from "./threeStepsSection/page";
import BrandCarousel from "./brandCarousel/page";
import BoilerServicing from "./boilerServicing/page";
import SurveyorSection from "./surveyorSection/page";
import VideoSection from "./videoSection/page";
import ReviewsSection from "./reviewsSection/page";
import Footer from "./footer/page";

export default function Home() {
  return (
   <>
   <Header/>
   <HeroSection/>
   <Services/>
   <BoilerReplacementSection/>
   <ExperiencedEngineersSection/>
   <ThreeSteps/>
   <BrandCarousel/>
   <BoilerServicing/>
   <SurveyorSection/>
   <VideoSection/>
   <ReviewsSection/>
   <Footer/>

   </>
 
  );
}
