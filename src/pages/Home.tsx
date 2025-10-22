import React from "react";
import { Link } from "react-router-dom";
import { FaBullhorn, FaBook, FaHandshake, FaRocket } from "react-icons/fa";

const Home: React.FC = () => {
  const coreValues = [
    {
      number: "01",
      title: "Innovation",
      description:
        "We think beyond the norm and champion bold ideas that transform possibilities into reality.",
    },
    {
      number: "02",
      title: "Integrity",
      description:
        "We uphold transparency, trust, and accountability in all our interactions and solutions.",
    },
    {
      number: "03",
      title: "Excellence",
      description:
        "We deliver with precision, quality, and intent - ensuring measurable results that drive sustainable growth.",
    },
    {
      number: "04",
      title: "Impact",
      description:
        "We are result-driven and people-centered, focusing on solutions that create lasting positive change.",
    },
    {
      number: "05",
      title: "Collaboration",
      description:
        "We grow better, faster, and stronger together, building partnerships that amplify our collective impact.",
    },
  ];

  const services = [
    {
      title: "Technology Solutions",
      description:
        "We deploy world-class digital solutions to accelerate growth, simplify operations, and improve efficiency across sectors.",
      icon: FaBullhorn,
    },
    {
      title: "Branding & Creative Strategy",
      description:
        "We help brands find their voice, craft their identity, and tell stories that connect, resonate, and endure.",
      icon: FaBook,
    },
    {
      title: "Educational Services",
      description:
        "We deliver education-focused solutions and organize events that drive human capital development and knowledge exchange.",
      icon: FaHandshake,
    },
    {
      title: "Business Development",
      description:
        "From ideation to execution, we support entrepreneurs and businesses to build scalable, sustainable models.",
      icon: FaRocket,
    },
  ];

  const testimonials = [
    {
      name: "Dr. Amina Hassan",
      text: "Vernat Hub transformed our institution's digital infrastructure. Their technology solutions streamlined our operations and improved student engagement significantly.",
      role: "University Vice Chancellor",
    },
    {
      name: "Marcus Johnson",
      text: "The branding strategy Vernat Hub developed for our startup was exceptional. We've seen a 300% increase in brand recognition within just six months.",
      role: "Tech Startup Founder",
    },
    {
      name: "Sarah Okafor",
      text: "Their business development program helped us scale from a local operation to a regional leader. The strategic guidance was invaluable.",
      role: "SME Owner",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex min-h-[90vh] items-center bg-gradient-to-br from-secondary-50 via-white to-primary-50 px-4 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-10">
          <img
            src="/images/hero-main.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(230,33,41,0.1),transparent_50%)]"></div>
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-secondary-50/80 via-white/90 to-primary-50/80"></div>

        {/* Content */}
        <div className="relative mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="text-left">
              <div className="mb-6 inline-flex items-center rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-600">
                <span className="mr-2 text-primary-600">✓</span>
                Ideas. Innovation. Impact.
              </div>
              <h1 className="mb-6 text-5xl font-bold leading-tight text-secondary-600 md:text-7xl">
                Ideas.
                <br />
                <span className="text-primary-600">Innovation.</span>
                <br />
                Impact.
              </h1>
              <p className="mb-6 text-2xl font-semibold text-secondary-600">
                Empowering Possibilities, Engineering Growth.
              </p>
              <p className="mb-8 text-lg leading-relaxed text-gray-600">
                Vernat Hub is a multi-sector innovation company that provides
                transformative solutions at the intersection of technology,
                branding, education, and enterprise development. We equip
                individuals, businesses, and institutions with the digital
                tools, capacity, and strategic clarity to scale in an evolving
                world.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                {/* <Link
                                    to="/start-here"
                                    className="inline-flex items-center justify-center rounded-xl bg-primary-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:bg-primary-700 hover:shadow-xl hover:-translate-y-1"
                                >
                                    Start Your Journey
                                    <span className="ml-2 text-xl">→</span>
                                </Link> */}
                <Link
                  to="/offerings"
                  className="inline-flex items-center justify-center rounded-xl border-2 border-primary-600 bg-white px-8 py-4 text-lg font-semibold text-primary-600 transition-all duration-300 hover:bg-primary-600 hover:text-white hover:-translate-y-1"
                >
                  Explore Solutions
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative mx-auto h-[500px] w-full max-w-lg">
                {/* Hero Image */}
                <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="/images/hero-main.jpg"
                    alt="Vernat Hub - Innovation and Technology Solutions"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to gradient background if image doesn't exist
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `
                                                    <div class="w-full h-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                                                        <div class="text-center text-white">
                                                            <div class="mb-4 text-6xl font-bold">V</div>
                                                            <div class="text-2xl font-semibold italic">Vernat Hub</div>
                                                        </div>
                                                    </div>
                                                `;
                      }
                    }}
                  />
                </div>

                {/* Overlay with Logo */}
                <div className="absolute bottom-6 right-6">
                  <div className="flex items-center space-x-3 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-lg">
                    <img src="/vorza.png" alt="Vernat Hub Logo" width={40} />
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute top-8 left-8">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg">
                    <div className="text-sm font-semibold text-primary-600">
                      Innovation
                    </div>
                  </div>
                </div>

                <div className="absolute top-16 right-8">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg">
                    <div className="text-sm font-semibold text-secondary-600">
                      Impact
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-gradient-to-br from-secondary-50 to-white px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-6 text-4xl font-bold text-secondary-600 md:text-5xl">
              Our Vision & Mission
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-gray-600">
              Driving Africa's digital transformation through innovative
              solutions and strategic partnerships
            </p>
          </div>
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="rounded-2xl bg-white p-8 shadow-xl">
                <h3 className="mb-4 text-2xl font-bold text-secondary-600">
                  Our Vision
                </h3>
                <p className="text-lg leading-relaxed text-gray-600">
                  To be Africa's leading hub for digital innovation, enterprise
                  development, and knowledge exchange — fostering a future where
                  ideas, businesses, and impact flourish without boundaries.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-8 shadow-xl">
                <h3 className="mb-4 text-2xl font-bold text-secondary-600">
                  Our Mission
                </h3>
                <p className="text-lg leading-relaxed text-gray-600">
                  With a focus on Africa's socio-economic transformation, Vernat
                  Hub combines technical expertise with strategic execution to
                  solve real-world challenges, ignite potential, and build
                  lasting impact across sectors.
                </p>
              </div>
              <Link
                to="/about"
                className="inline-flex items-center rounded-xl bg-primary-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:bg-primary-700 hover:shadow-xl hover:-translate-y-1"
              >
                Learn More About Us
                <span className="ml-2 text-xl">→</span>
              </Link>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-primary-500 to-primary-700 p-8 text-white shadow-2xl">
              <h3 className="mb-8 text-3xl font-bold">Our Core Values</h3>
              <div className="space-y-8">
                {coreValues.map((value, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white bg-opacity-20 text-lg font-bold shadow-lg">
                      {value.number}
                    </div>
                    <div>
                      <h4 className="mb-3 text-xl font-semibold">
                        {value.title}
                      </h4>
                      <p className="text-primary-100 leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-500 to-primary-700 px-4 py-24 text-center text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        <div className="relative mx-auto max-w-4xl">
          <div className="mb-8 inline-flex items-center rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
            <span className="mr-2 text-white">✓</span>
            Ready to Transform?
          </div>
          <h2 className="mb-6 text-4xl font-bold md:text-6xl">
            Let's Work Together
          </h2>
          <p className="mx-auto mb-10 max-w-3xl text-xl leading-relaxed">
            At Vernat Hub, we don't just build projects - we build
            possibilities. Join us in driving Africa's digital transformation.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 text-lg font-semibold text-primary-600 shadow-lg transition-all duration-300 hover:bg-gray-100 hover:shadow-xl hover:-translate-y-1"
            >
              Get Started Today
              <span className="ml-2 text-xl">→</span>
            </Link>
            <Link
              to="/offerings"
              className="inline-flex items-center justify-center rounded-xl border-2 border-white px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:bg-white hover:text-primary-600 hover:-translate-y-1"
            >
              Explore Our Solutions
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <div className="mb-4 inline-flex items-center rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-600">
              <span className="mr-2 text-primary-600">✓</span>
              Multi-Sector Solutions
            </div>
            <h2 className="mb-6 text-4xl font-bold text-secondary-600 md:text-5xl">
              Our Core Offerings
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-gray-600">
              We provide comprehensive solutions across multiple sectors,
              combining technical expertise with strategic execution to drive
              sustainable growth.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              // Cast the icon for TypeScript
              const Icon = service.icon as React.ComponentType<
                React.SVGProps<SVGSVGElement>
              >;

              return (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                  <div className="relative">
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="mb-4 text-xl font-bold text-secondary-600">
                      {service.title}
                    </h3>
                    <p className="leading-relaxed text-gray-600">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-br from-secondary-50 to-white px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <div className="mb-4 inline-flex items-center rounded-full bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-600">
              <span className="mr-2 text-primary-600">✓</span>
              Client Success Stories
            </div>
            <h2 className="mb-6 text-4xl font-bold text-secondary-600 md:text-5xl">
              Success Stories
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-gray-600">
              Hear from our clients across different sectors about their
              transformative experiences with Vernat Hub.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                <div className="relative">
                  <div className="mb-6 flex items-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 text-xl font-bold text-white shadow-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-bold text-secondary-600">
                        {testimonial.name}
                      </h4>
                      <p className="text-primary-600 font-medium">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                  <div className="mb-4 flex text-primary-600">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-xl">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-lg leading-relaxed text-gray-600 italic">
                    "{testimonial.text}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
