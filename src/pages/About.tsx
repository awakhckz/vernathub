import React from "react";
import { Link } from "react-router-dom";

const About: React.FC = () => {
  const teamMembers = [
    {
      name: "John Smith",
      role: "Founder & CEO",
      bio: "With over 15 years of experience in technology and business development, Gregory founded Vernat Hub to drive Africa's digital transformation and socio-economic growth.",
      image: "/images/ceo.jpeg",
    },
    {
      name: "Dr. Amina Hassan",
      role: "Head of Education & Capacity Development",
      bio: "Leading our educational initiatives with expertise in curriculum design and institutional capacity building across Africa.",
      image: "/images/amina.jpeg",
    },
    {
      name: "Marcus Johnson",
      role: "Chief Technology Officer",
      bio: "Overseeing our technology solutions with deep expertise in digital transformation and systems integration.",
      image: "/images/gregory.jpeg",
    },
  ];

  const milestones = [
    {
      year: "2022",
      title: "Founded",
      description:
        "Vernat Hub was established with a vision to drive Africa's digital transformation and socio-economic growth.",
    },
    {
      year: "2023",
      title: "First Major Projects",
      description:
        "Successfully delivered technology solutions to government institutions and educational organizations.",
    },
    {
      year: "2024",
      title: "Multi-Sector Expansion",
      description:
        "Expanded services to include branding, educational services, and business development across Africa.",
    },
    {
      year: "2024",
      title: "Regional Leadership",
      description:
        "Became a leading innovation hub, serving clients across multiple African countries.",
    },
    {
      year: "2025",
      title: "1000+ Transformations",
      description:
        "Celebrated helping over 1000 individuals, businesses, and institutions achieve their growth objectives.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="section-padding relative bg-gradient-to-br from-primary-50/90 to-primary-100/90 bg-cover bg-center"
        style={{
          backgroundImage: `url('/images/bg.jpeg')`,
          filter: `saturation(0)`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-primary-50/70 backdrop-blur-sm"></div>

        <div className="container-custom relative">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
              <span className="mr-2 text-white">✓</span>
              About Our Company
            </div>
            <h1 className="mb-6 text-5xl font-bold text-white md:text-6xl">
              About <span className="text-primary-200">Vernat Hub</span>
            </h1>
            <p className="mb-8 text-xl leading-relaxed text-white/90">
              Discover the story behind Africa's leading multi-sector innovation
              company and meet the team driving transformative change.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold text-gray-900 md:text-4xl">
                Our Mission & Vision
              </h2>
              <p className="mb-6 text-lg text-gray-600">
                Vernat Hub is a multi-sector innovation company that provides
                transformative solutions at the intersection of technology,
                branding, education, and enterprise development. We are a
                creative force driven by excellence, relevance, and measurable
                results.
              </p>
              <p className="mb-6 text-lg text-gray-600">
                With a focus on Africa's socio-economic transformation, we
                combine technical expertise with strategic execution to solve
                real-world challenges, ignite potential, and build lasting
                impact across sectors.
              </p>
              <div className="rounded-lg bg-primary-50 p-6">
                <h3 className="mb-3 text-xl font-semibold text-primary-900">
                  Our Vision
                </h3>
                <p className="text-primary-800">
                  To be Africa's leading hub for digital innovation, enterprise
                  development, and knowledge exchange — fostering a future where
                  ideas, businesses, and impact flourish without boundaries.
                </p>
              </div>
              <div className="mt-6 rounded-lg bg-secondary-50 p-6">
                <h3 className="mb-3 text-xl font-semibold text-secondary-900">
                  Our Mission
                </h3>
                <p className="text-secondary-800">
                  To empower individuals, businesses, and communities through
                  innovative solutions that bridge gaps, unlock potential, and
                  drive sustainable growth across sectors.
                </p>
              </div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 p-8 text-white">
              <h3 className="mb-6 text-2xl font-bold">Our Values</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="mb-2 font-semibold">Innovation</h4>
                  <p className="text-primary-100">
                    We think beyond the norm and champion bold ideas that
                    transform possibilities into reality.
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold">Integrity</h4>
                  <p className="text-primary-100">
                    We uphold transparency, trust, and accountability in all our
                    interactions and solutions.
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold">Excellence</h4>
                  <p className="text-primary-100">
                    We deliver with precision, quality, and intent - ensuring
                    measurable results that drive sustainable growth.
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold">Impact</h4>
                  <p className="text-primary-100">
                    We are result-driven and people-centered, focusing on
                    solutions that create lasting positive change.
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold">Collaboration</h4>
                  <p className="text-primary-100">
                    We grow better, faster, and stronger together, building
                    partnerships that amplify our collective impact.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Meet Our Team
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-gray-600">
              Our experienced team of innovation professionals is dedicated to
              driving Africa's digital transformation and socio-economic growth.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="rounded-xl bg-white p-8 text-center shadow-lg"
              >
                {member.image.endsWith(".jpeg") ||
                member.image.endsWith(".jpg") ||
                member.image.endsWith(".png") ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="mx-auto mb-4 h-32 w-32 rounded-full object-cover"
                  />
                ) : (
                  <div className="mb-4 text-6xl">{member.image}</div>
                )}
                <h3 className="mb-2 text-xl font-bold text-gray-900">
                  {member.name}
                </h3>
                <p className="mb-4 font-semibold text-primary-600">
                  {member.role}
                </p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600">
              Key milestones in our mission to drive Africa's digital
              transformation and socio-economic growth.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 h-full w-0.5 -translate-x-px transform bg-primary-200"></div>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div
                    className={`w-1/2 ${
                      index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"
                    }`}
                  >
                    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-lg">
                      <div className="mb-2 text-2xl font-bold text-primary-600">
                        {milestone.year}
                      </div>
                      <h3 className="mb-2 text-xl font-semibold text-gray-900">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 h-4 w-4 -translate-x-1/2 transform rounded-full border-4 border-white bg-primary-600 shadow-lg"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Ready to Start Your Journey?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-xl">
            Join hundreds of individuals, businesses, and institutions who have
            transformed their operations with Vernat Hub.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            {/* <Link to="/start-here" className="rounded-lg bg-white px-8 py-3 text-lg font-semibold text-primary-600 transition-colors duration-200 hover:bg-gray-100">
                            Get Started Today
                        </Link> */}
            <Link
              to="/contact"
              className="rounded-lg border-2 border-white px-8 py-3 text-lg font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-primary-600"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
