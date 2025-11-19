import CourseCard from "./CourseCard";

function ComingSoon() {
  const courses = [
    {
      image:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop",
      title: "Web development",
      duration: "2 Days",
      description:
        "What makes a front-end truly seamless and performance-optimized?",
    },
    {
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
      title: "Full-stack development",
      duration: "5 Days",
      description:
        "What makes a front-end truly seamless and performance-optimized?",
    },
  ];

  return (
    <section className="bg-black py-20 px-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-white text-5xl font-bold">Coming soon</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {courses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ComingSoon;
