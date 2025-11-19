import LearnMore from "../AuthButtons/LearnMore";
import FeatureCard from "../Cards/FeatureCard";
import StepCard from "../Cards/StepCard";
import {
  BookOpen,
  Target,
  Smile,
  Settings,
  UserPlus,
  Hand,
  TrendingUp,
} from "lucide-react";

function Features() {
  return (
    <div className="bg-black min-h-screen py-20 px-16">
      <div className="max-w-7xl mx-auto">
        {/* Grid Layout - 70% Left / 30% Right */}
        <div className="grid grid-cols-1 lg:grid-cols-[70%_30%] gap-16 mb-20">
          {/* LEFT Section */}
          <div className="bg-gray-900 rounded-3xl p-10 shadow-xl border border-gray-800">
            <h2 className="text-white text-5xl font-bold mb-6">
              What case-study is?
            </h2>

            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Suscipit cursus ante
              aliquam tortor mi neque curabitur. Morbi sit habitant leo eu eu
              pellentesque erat enim. Sit velit ac velit mus egestas.
              Condimentum pulvinar mauris commodo lacus urna pellentesque.
            </p>

            <LearnMore text="Learn More" />

            {/* Feature Cards */}
            <div className="grid grid-cols-2 gap-4 mt-12">
              <FeatureCard icon={BookOpen} title="10,000+ case studies" />
              <FeatureCard icon={Target} title="100+ Genres & Categories" />
              <FeatureCard icon={Smile} title="1M+ Active Viewers" />
              <FeatureCard icon={Settings} title="Smart Discovery Engine" />
            </div>
          </div>

          {/* RIGHT Section */}
          <div className="bg-gray-900 rounded-3xl p-10 shadow-xl border border-gray-800">
            <h2 className="text-white text-5xl font-bold mb-6">
              How it works?
            </h2>

            <p className="text-gray-400 text-lg mb-8">
              Follow these 3 simple steps.
            </p>

            <div className="space-y-6">
              <StepCard
                icon={UserPlus}
                title="Sign up"
                description="Create your learning profile."
              />
              <StepCard
                icon={Hand}
                title="Choose topic"
                description="Pick from curated learning series."
              />
              <StepCard
                icon={TrendingUp}
                title="Watch and grow"
                description="Watch videos and learn the topic."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Features;
