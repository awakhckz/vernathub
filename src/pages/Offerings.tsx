import React from "react";
import { Link } from "react-router-dom";
import {
  FaBullhorn,
  FaBook,
  FaHandshake,
  FaRocket,
  FaLaptop,
  FaMobile,
  FaCloud,
  FaCogs,
  FaBrush,
  FaFileAlt,
  FaUsers,
  FaLightbulb,
  FaArrowUp,
} from "react-icons/fa";
import { IconType } from "react-icons";

interface Service {
  title: string;
  description: string;
  features: string[];
  icon: IconType; // Type-safe icon
  popular: boolean;
}

interface Offering {
  title: string;
  description: string;
  services: Service[];
  icon: IconType;
  color: string;
}

const Offerings: React.FC = () => {
  const coreOfferings: Offering[] = [
    {
      title: "Technology Solutions",
      description:
        "We deploy world-class digital solutions to accelerate growth, simplify operations, and improve efficiency.",
      icon: FaBullhorn,
      color: "blue",
      services: [
        {
          title: "Custom Web & Mobile App Development",
          description:
            "Tailored digital solutions that meet your specific business needs.",
          features: [
            "Responsive web applications",
            "Native & cross-platform mobile apps",
            "User experience optimization",
            "Performance monitoring & analytics",
            "Ongoing maintenance & support",
          ],
          icon: FaLaptop,
          popular: true,
        },
        {
          title: "E-learning & Digital Marketplace Platforms",
          description:
            "Comprehensive digital platforms for education and commerce.",
          features: [
            "Learning management systems",
            "Course creation tools",
            "Payment integration",
            "Student progress tracking",
            "Multi-language support",
          ],
          icon: FaBook,
          popular: false,
        },
        {
          title: "IT Consulting & Systems Integration",
          description:
            "Strategic technology guidance and seamless system integration.",
          features: [
            "Technology assessment",
            "System architecture design",
            "Legacy system modernization",
            "Data migration services",
            "Security implementation",
          ],
          icon: FaCogs,
          popular: false,
        },
        {
          title: "Cloud Infrastructure & Data Management",
          description:
            "Scalable cloud solutions and comprehensive data management systems.",
          features: [
            "Cloud migration services",
            "Data backup & recovery",
            "Scalable infrastructure setup",
            "Performance optimization",
            "24/7 monitoring & support",
          ],
          icon: FaCloud,
          popular: false,
        },
      ],
    },
    {
      title: "Branding & Creative Strategy",
      description:
        "We help brands find their voice, craft their identity, and tell stories that connect, resonate, and endure.",
      icon: FaBook,
      color: "purple",
      services: [
        {
          title: "Brand Identity Design",
          description:
            "Complete brand identity packages including logo, colors, and typography.",
          features: [
            "Logo design & variations",
            "Color palette development",
            "Typography selection",
            "Brand guidelines creation",
            "Marketing collateral design",
          ],
          icon: FaBrush,
          popular: true,
        },
        {
          title: "Brand Strategy & Positioning",
          description: "Strategic brand positioning and messaging frameworks.",
          features: [
            "Brand positioning strategy",
            "Target audience analysis",
            "Competitive landscape review",
            "Brand messaging framework",
            "Brand voice & tone guidelines",
          ],
          icon: FaBullhorn,
          popular: false,
        },
        {
          title: "Visual Communication & Graphic Design",
          description:
            "Professional graphic design services for all your communication needs.",
          features: [
            "Marketing materials design",
            "Social media templates",
            "Presentation design",
            "Infographic creation",
            "Print & digital assets",
          ],
          icon: FaBook,
          popular: false,
        },
      ],
    },
    {
      title: "Educational Services & Capacity Development",
      description:
        "We deliver education-focused solutions and organize events that drive human capital development and knowledge exchange.",
      icon: FaHandshake,
      color: "green",
      services: [
        {
          title: "E-learning Platform Design & Hosting",
          description:
            "Comprehensive e-learning solutions for educational institutions and organizations.",
          features: [
            "Custom LMS development",
            "Course content creation",
            "Interactive learning tools",
            "Assessment & testing systems",
            "Progress tracking & analytics",
          ],
          icon: FaBook,
          popular: true,
        },
        {
          title: "Curriculum Design & Educational Consulting",
          description:
            "Expert curriculum development and educational strategy consulting.",
          features: [
            "Curriculum development",
            "Learning outcome alignment",
            "Assessment design",
            "Teacher training programs",
            "Quality assurance frameworks",
          ],
          icon: FaLightbulb,
          popular: false,
        },
        {
          title: "Conferences, Trainings & Workshops",
          description:
            "Professional development events and capacity building programs.",
          features: [
            "Event planning & management",
            "Virtual & physical workshops",
            "Expert speaker coordination",
            "Training material development",
            "Certificate programs",
          ],
          icon: FaHandshake,
          popular: false,
        },
      ],
    },
    {
      title: "Business Development & Enterprise Growth",
      description:
        "From ideation to execution, we support entrepreneurs and businesses to build scalable, sustainable models.",
      icon: FaRocket,
      color: "orange",
      services: [
        {
          title: "Business Plan Development & Strategic Advisory",
          description:
            "Comprehensive business planning and strategic guidance services.",
          features: [
            "Business plan creation",
            "Market analysis & research",
            "Financial projections",
            "Strategic roadmap development",
            "Investment pitch preparation",
          ],
          icon: FaArrowUp,
          popular: true,
        },
        {
          title: "Startup Incubation & Acceleration Programs",
          description:
            "Comprehensive support programs for startup development and growth.",
          features: [
            "Mentorship programs",
            "Funding assistance",
            "Network connections",
            "Product development support",
            "Market entry strategies",
          ],
          icon: FaRocket,
          popular: false,
        },
        {
          title: "Market Entry & Go-to-Market Strategy",
          description:
            "Strategic guidance for entering new markets and launching products.",
          features: [
            "Market research & analysis",
            "Competitive positioning",
            "Launch strategy development",
            "Partnership identification",
            "Performance tracking",
          ],
          icon: FaMobile,
          popular: false,
        },
      ],
    },
  ];

  const targetSectors = [
    {
      title: "Government & Public Institutions",
      description:
        "Digital transformation solutions for public sector organizations.",
      icon: "🏛️",
    },
    {
      title: "NGOs & Development Agencies",
      description:
        "Technology and capacity building solutions for development organizations.",
      icon: "🤝",
    },
    {
      title: "Schools, Training Institutes & Universities",
      description:
        "Educational technology and curriculum development services.",
      icon: "🎓",
    },
    {
      title: "Startups & SMEs",
      description:
        "Comprehensive business development and technology solutions.",
      icon: "🚀",
    },
    {
      title: "Corporate Organizations",
      description:
        "Enterprise-level digital transformation and branding services.",
      icon: "🏢",
    },
    {
      title: "Faith-Based & Community Groups",
      description:
        "Community-focused solutions and capacity development programs.",
      icon: "⛪",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="section-padding relative bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero.png')" }}
      >
        <div className="absolute inset-0 bg-primary-50/80 backdrop-blur-sm"></div>
        <div className="container-custom relative">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold text-gray-900 md:text-6xl">
              Our Core Offerings
            </h1>
            <p className="mb-8 text-xl text-gray-600">
              Multi-sector innovation solutions at the intersection of
              technology, branding, education, and enterprise development.
            </p>
          </div>
        </div>
      </section>

      {/* Core Offerings Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Comprehensive Solutions Across Sectors
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-gray-600">
              We provide end-to-end solutions that combine technical expertise
              with strategic execution to drive sustainable growth.
            </p>
          </div>

          <div className="space-y-16">
            {coreOfferings.map((offering, offeringIndex) => {
              const OfferingIcon = offering.icon as React.ComponentType<
                React.SVGProps<SVGSVGElement>
              >;

              return (
                <div key={offeringIndex} className="rounded-2xl bg-gray-50 p-8">
                  <div className="mb-8 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-100">
                      <OfferingIcon className="h-8 w-8 text-primary-600" />
                    </div>
                    <h3 className="mb-4 text-2xl font-bold text-gray-900">
                      {offering.title}
                    </h3>
                    <p className="mx-auto max-w-3xl text-lg text-gray-600">
                      {offering.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {offering.services.map((service, serviceIndex) => {
                      const ServiceIcon = service.icon as React.ComponentType<
                        React.SVGProps<SVGSVGElement>
                      >;

                      return (
                        <div
                          key={serviceIndex}
                          className={`rounded-xl bg-white p-6 shadow-lg border-2 transition-all duration-300 hover:shadow-xl ${
                            service.popular
                              ? "border-primary-500 relative"
                              : "border-gray-200"
                          }`}
                        >
                          {service.popular && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 transform">
                              <span className="rounded-full bg-primary-500 px-3 py-1 text-xs font-semibold text-white">
                                Popular
                              </span>
                            </div>
                          )}
                          <div className="mb-4 flex items-center">
                            <ServiceIcon className="mr-3 h-6 w-6 text-primary-600" />
                            <h4 className="text-lg font-bold text-gray-900">
                              {service.title}
                            </h4>
                          </div>
                          <p className="mb-4 text-sm text-gray-600">
                            {service.description}
                          </p>
                          <ul className="space-y-2">
                            {service.features.map((feature, featureIndex) => (
                              <li
                                key={featureIndex}
                                className="flex items-center text-xs text-gray-600"
                              >
                                <svg
                                  className="mr-2 h-3 w-3 flex-shrink-0 text-green-500"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Target Sectors Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Who We Serve
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-gray-600">
              We serve a wide range of clients across public, private, and
              development sectors, providing tailored solutions for each unique
              need.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {targetSectors.map((sector, index) => (
              <div
                key={index}
                className="rounded-xl bg-white p-8 shadow-lg transition-shadow duration-300 hover:shadow-xl text-center"
              >
                <div className="mb-4 text-4xl">{sector.icon}</div>
                <h3 className="mb-3 text-xl font-bold text-gray-900">
                  {sector.title}
                </h3>
                <p className="text-gray-600">{sector.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Why Choose Vernat Hub?
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-gray-600">
              Our unique approach combines technical expertise with strategic
              execution to deliver measurable results.
            </p>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 p-8 text-white">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
              <div>
                <h3 className="mb-4 text-2xl font-bold">
                  Our Competitive Advantages
                </h3>
                <p className="mb-6 text-primary-100">
                  We don't offer one-size-fits-all solutions. We listen, study,
                  and customize every project to meet your specific needs.
                </p>
                <ul className="mb-6 space-y-3">
                  {[
                    "Multi-Sector Expertise: Cross-industry knowledge and problem-solving mindset",
                    "Tailored Solutions: Customized approaches for each unique challenge",
                    "End-to-End Execution: From ideation to delivery, we stay with you",
                    "People-First Approach: Building with purpose and putting impact first",
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg
                        className="mr-3 mt-1 h-5 w-5 flex-shrink-0 text-primary-200"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-primary-100">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-center">
                <div className="rounded-lg bg-white bg-opacity-20 p-6">
                  <h4 className="mb-2 text-xl font-semibold">
                    Ready to Transform?
                  </h4>
                  <p className="mb-4 text-primary-100">
                    Let's discuss your project and create a comprehensive
                    solution.
                  </p>
                  <Link
                    to="/contact"
                    className="rounded-lg bg-white px-6 py-3 font-semibold text-primary-600 transition-colors duration-200 hover:bg-gray-100"
                  >
                    Start Your Project
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gray-900 text-white">
        <div className="container-custom text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Let's Work Together
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-xl">
            At Vernat Hub, we don't just build projects - we build
            possibilities. Whether you're a startup, government agency, or
            organization, we're your innovation partner.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="rounded-lg bg-primary-600 px-8 py-4 text-lg font-semibold text-white transition-colors duration-200 hover:bg-primary-700"
            >
              Start Your Project
            </Link>
            <Link
              to="/about"
              className="rounded-lg border-2 border-white px-8 py-4 text-lg font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-gray-900"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Offerings;
