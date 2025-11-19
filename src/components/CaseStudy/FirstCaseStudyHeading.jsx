import SignUp from "../AuthButtons/SignUp";

function FirstCaseStudyHeading() {
  return (
    <div className="bg-black text-white py-16 flex flex-col items-center justify-center text-center">
      <p className="text-2xl mb-6">
        The world's first case-study driven <br />
        learning platform
      </p>
      <SignUp text="Sign Up Now" />

      <div className="mt-12 w-full max-w-4xl">
        <div className="bg-gray-800 rounded-lg overflow-hidden aspect-video flex items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=450&fit=crop"
            alt="Video placeholder"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default FirstCaseStudyHeading;
