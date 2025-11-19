import SignUp from "../AuthButtons/SignUp";
import LearnMore from "../AuthButtons/LearnMore";
import HeroImage from "../../assets/images/hero.jfif";

function Hero() {
  return (
    <div
      className="w-full h-screen relative bg-cover bg-center bg-black"
      // style={{
      //   backgroundImage:
      //     "url(https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1920&q=80)",
      // }}
    >
      <div className="bg-[url('../../assets/images/hero.jfif')]"></div>
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      <div className="absolute inset-0 flex items-center px-16 z-10">
        <div className="max-w-2xl">
          <h1 className="text-7xl font-bold text-white mb-6 leading-tight">
            Full-stack
            <br />
            development case-
            <br />
            studies
          </h1>

          <p className="text-gray-300 text-lg mb-10">
            Lorem ipsum dolor sit amet consectetur. Consectetur vitae parturient
            pharetra et amet.
          </p>

          <div className="flex gap-4">
            <SignUp text="Sign Up to Watch" />
            <LearnMore />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
