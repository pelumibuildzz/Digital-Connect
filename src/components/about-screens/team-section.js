import { Roboto } from "next/font/google";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["300", "400", "500", "700"],
});

const TeamSection = () => {
  const teamMembers = [
    {
      name: "Adaora Okafor",
      position: "Chief Executive Officer",
      bio: "Visionary leader with 15+ years in telecommunications and digital infrastructure.",
      image: "/api/placeholder/300/300",
    },
    {
      name: "Emeka Nwosu",
      position: "Chief Technology Officer",
      bio: "Tech innovator specializing in fiber optic networks and wireless infrastructure.",
      image: "/api/placeholder/300/300",
    },
    {
      name: "Fatima Abdullahi",
      position: "Head of Customer Experience",
      bio: "Customer advocate dedicated to delivering exceptional service experiences.",
      image: "/api/placeholder/300/300",
    },
    {
      name: "Chidi Okonkwo",
      position: "Head of Network Operations",
      bio: "Network expert ensuring 99.9% uptime across our national infrastructure.",
      image: "/api/placeholder/300/300",
    },
  ];

  return (
    <section className={`bg-white py-20 px-8 ${roboto.variable} font-roboto`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
            Meet Our <span className="text-accent">Leadership Team</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our diverse team of industry experts is committed to driving
            Nigeria's digital transformation through innovative technology and
            exceptional service.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-accent/30"
            >
              <div className="w-24 h-24 bg-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">
                {member.name}
              </h3>
              <p className="text-accent font-medium mb-3">{member.position}</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
