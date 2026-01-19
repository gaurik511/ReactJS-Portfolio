import { Code2, Lightbulb, Rocket, UsersIcon } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing clean, maintainable code that adheres to best practices and industry standards.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: UsersIcon,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* left column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">About Me</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building the future,
              <span className="font-serif italic font-normal text-white"> {" "} one component at a time.</span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm a Frontend Software Engineer with nearly 2 years of experience building responsive, scalable, and user-centric web applications using JavaScript (ES6+), React.js, HTML5, CSS3, and Tailwind CSS. I focus on writing clean, performant code and delivering intuitive, modern UI experiences.
              </p>
              <p>
                I've worked in Agile/Scrum teams, collaborating with designers, backend engineers, and product managers to ship end-to-end features for SaaS and enterprise applications. My strengths include REST API integration, UI debugging, performance optimization, and building reusable components.</p>
              <p>
                With exposure to Node.js, Express.js, SQL/NoSQL databases, and basic AWS, I bring a well-rounded frontend mindset. I'm a proactive learner with strong CS fundamentals, excited to grow as a frontend-focused SDE and contribute to fast-moving startup teams building impactful products.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "I aim to craft intuitive and efficient web experiences using modern frontend technologies, while constantly learning and improving to deliver reliable, scalable solutions."
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div  key={idx} 
                    className="glass p-6 rounded-2xl animate-fade-in" 
                    style={{animationDelay: `${(idx + 1) *100}ms`}}      
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon  className="w-6 h-6 text-primary"/>
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
};
