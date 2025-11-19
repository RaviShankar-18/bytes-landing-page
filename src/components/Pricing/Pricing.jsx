import CurveLine from "./CurveLine";
import PricingCard from "./PricingCard";

function Pricing() {
  const features = [
    "Access to the full case study library",
    "Regularly added new content",
    "AI-powered VS Code extension",
    "Live bootcamps and workshops",
    "Developer community access",
    "Early access to new features",
  ];

  return (
    <div className="bg-black min-h-screen flex items-center justify-center px-8 py-20">
      <div className="max-w-6xl w-full">
        <div className="flex justify-center mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-5xl w-full">
            <div>
              <h2 className="text-white text-5xl font-bold leading-tight">
                What's in every Bytes membership?
              </h2>
            </div>

            <div>
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="text-gray-300 text-base">
                    - {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center">
          {/* <CurveLine /> */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl w-full">
            <PricingCard
              plan="MONTHLY"
              price="$20/month"
              buttonText="Get Plan"
              isHighlighted={false}
            />
            <PricingCard
              plan="YEARLY"
              price="$200/year"
              buttonText="Get Plan"
              isHighlighted={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
