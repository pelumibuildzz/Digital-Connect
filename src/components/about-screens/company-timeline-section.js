import { Roboto } from "next/font/google";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["300", "400", "500", "700"],
});

const CompanyTimelineSection = () => {
  const milestones = [
    {
      year: "2013",
      title: "Foundation",
      description:
        "Digital Connect was founded with a mission to bridge Nigeria's digital divide through reliable internet infrastructure.",
    },
    {
      year: "2015",
      title: "First Fiber Network",
      description:
        "Launched our first fiber optic network in Lagos, serving 1,000 customers with unprecedented speeds.",
    },
    {
      year: "2017",
      title: "National Expansion",
      description:
        "Expanded operations to 10 states, reaching 50,000 customers across urban and suburban areas.",
    },
    {
      year: "2019",
      title: "5G Infrastructure",
      description:
        "Pioneered 5G technology deployment in Nigeria, preparing for the next generation of connectivity.",
    },
    {
      year: "2021",
      title: "Rural Initiative",
      description:
        "Launched rural connectivity program, bringing high-speed internet to underserved communities.",
    },
    {
      year: "2024",
      title: "Half Million Milestone",
      description:
        "Celebrated serving over 500,000 satisfied customers across 36 states with 99.9% uptime.",
    },
  ];

  return (
    <section className={`bg-primary py-20 px-8 ${roboto.variable} font-roboto`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
            Our <span className="text-accent">Journey</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            From a small startup to Nigeria's leading ISP, discover the key
            milestones that have shaped our commitment to connecting
            communities.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-accent h-full hidden md:block"></div>

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className="flex-1 md:w-1/2">
                  <div
                    className={`bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 ${
                      index % 2 === 0
                        ? "md:text-right md:pr-8"
                        : "md:text-left md:pl-8"
                    }`}
                  >
                    <div className="text-3xl font-bold text-accent mb-2">
                      {milestone.year}
                    </div>
                    <h3 className="text-xl font-bold text-secondary mb-3">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="relative">
                  <div className="w-4 h-4 bg-accent rounded-full border-4 border-primary"></div>
                  <div className="absolute inset-0 w-4 h-4 bg-accent rounded-full animate-ping opacity-75"></div>
                </div>

                {/* Spacer for opposite side */}
                <div className="flex-1 md:w-1/2 hidden md:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyTimelineSection;
