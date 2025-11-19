import FirstCaseStudyHeading from "../components/CaseStudy/FirstCaseStudyHeading";
import ComingSoon from "../components/ComingSoon/ComingSoon";
import FAQ from "../components/FAQ/FAQ";
import Features from "../components/Features/Features";
import Footer from "../components/Footer/Footer";
import Header from "../components/Header/Header";
import Hero from "../components/Hero/Hero";
import Pricing from "../components/Pricing/Pricing";
import Subscribe from "../components/Subscribe/Subscribe";
import Testimonials from "../components/Testimonials/Testimonials";

function Bytes() {
  return (
    <>
      <header>
        <Header></Header>
      </header>
      <main>
        <Hero />
        <Features />
        <Pricing />
        <FirstCaseStudyHeading />
        <ComingSoon />
        <Testimonials />
        <FAQ />
        <Subscribe />
        <Footer />
      </main>
    </>
  );
}

export default Bytes;
