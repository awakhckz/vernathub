import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const StartHere: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    currentRole: '',
    experience: '',
    goals: '',
    challenges: '',
    timeline: '',
    budget: '',
    preferredService: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Assessment submitted:', formData);
    alert('Thank you for your assessment! We\'ll contact you within 24 hours to schedule your consultation.');
  };

  const steps = [
    { number: 1, title: 'Tell Us About You', description: 'Share your background and current situation' },
    { number: 2, title: 'Define Your Goals', description: 'What do you want to achieve?' },
    { number: 3, title: 'Choose Your Path', description: 'Select the service that fits your needs' },
    { number: 4, title: 'Get Started', description: 'Schedule your consultation' }
  ];

  const services = [
    {
      id: 'career-coaching',
      title: 'Career Coaching',
      description: 'One-on-one guidance to navigate your career path',
      price: '$299/month',
      features: ['Weekly sessions', 'Goal setting', 'Action planning', 'Accountability'],
      icon: '🎯'
    },
    {
      id: 'resume-package',
      title: 'Resume & Cover Letter',
      description: 'Professional documents that stand out',
      price: '$199',
      features: ['ATS optimized', 'Professional design', 'Cover letter', '2 revisions'],
      icon: '📄'
    },
    {
      id: 'interview-prep',
      title: 'Interview Preparation',
      description: 'Ace your interviews with confidence',
      price: '$149/session',
      features: ['Mock interviews', 'Question practice', 'Strategy coaching', 'Follow-up guidance'],
      icon: '💼'
    },
    {
      id: 'networking',
      title: 'Networking & Mentorship',
      description: 'Build valuable professional connections',
      price: '$99/month',
      features: ['Event access', 'Mentor matching', 'LinkedIn optimization', 'Strategy development'],
      icon: '🤝'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 section-padding">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Start Your Career Journey
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Take the first step towards your dream career. Our comprehensive assessment will help us create a personalized plan just for you.
            </p>
          </div>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="bg-white border-b">
        <div className="container-custom py-8">
          <div className="flex flex-wrap justify-center gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 font-bold text-sm ${
                  currentStep >= step.number 
                    ? 'bg-primary-600 border-primary-600 text-white' 
                    : 'border-gray-300 text-gray-500'
                }`}>
                  {step.number}
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold text-gray-900">{step.title}</h3>
                  <p className="text-sm text-gray-500">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${
                    currentStep > step.number ? 'bg-primary-600' : 'bg-gray-300'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment Form */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Career Assessment
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="(555) 123-4567"
                        />
                      </div>
                      <div>
                        <label htmlFor="currentRole" className="block text-sm font-medium text-gray-700 mb-2">
                          Current Role/Position
                        </label>
                        <input
                          type="text"
                          id="currentRole"
                          name="currentRole"
                          value={formData.currentRole}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="e.g., Recent Graduate, Marketing Assistant"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
                        Years of Experience
                      </label>
                      <select
                        id="experience"
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="">Select experience level</option>
                        <option value="0-1">0-1 years (Recent graduate)</option>
                        <option value="1-3">1-3 years (Early career)</option>
                        <option value="3-5">3-5 years (Mid-level)</option>
                        <option value="5-10">5-10 years (Experienced)</option>
                        <option value="10+">10+ years (Senior level)</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Step 2: Goals and Challenges */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Goals & Challenges</h3>
                    <div>
                      <label htmlFor="goals" className="block text-sm font-medium text-gray-700 mb-2">
                        What are your primary career goals? *
                      </label>
                      <textarea
                        id="goals"
                        name="goals"
                        value={formData.goals}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="e.g., Land a job in tech, switch careers to marketing, get promoted to manager..."
                      ></textarea>
                    </div>
                    <div>
                      <label htmlFor="challenges" className="block text-sm font-medium text-gray-700 mb-2">
                        What challenges are you currently facing?
                      </label>
                      <textarea
                        id="challenges"
                        name="challenges"
                        value={formData.challenges}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="e.g., Lack of experience, unclear career direction, interview anxiety..."
                      ></textarea>
                    </div>
                    <div>
                      <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-2">
                        What's your timeline for achieving these goals?
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="">Select timeline</option>
                        <option value="immediate">Immediate (1-3 months)</option>
                        <option value="short-term">Short-term (3-6 months)</option>
                        <option value="medium-term">Medium-term (6-12 months)</option>
                        <option value="long-term">Long-term (1+ years)</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Step 3: Service Selection */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Choose Your Service</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {services.map((service) => (
                        <div
                          key={service.id}
                          className={`border-2 rounded-lg p-6 cursor-pointer transition-all duration-200 ${
                            formData.preferredService === service.id
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-gray-200 hover:border-primary-300'
                          }`}
                          onClick={() => setFormData({ ...formData, preferredService: service.id })}
                        >
                          <div className="text-3xl mb-3">{service.icon}</div>
                          <h4 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h4>
                          <p className="text-gray-600 mb-3">{service.description}</p>
                          <div className="text-2xl font-bold text-primary-600 mb-3">{service.price}</div>
                          <ul className="space-y-1">
                            {service.features.map((feature, index) => (
                              <li key={index} className="flex items-center text-sm text-gray-600">
                                <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div>
                      <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                        What's your budget range for career development services?
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="">Select budget range</option>
                        <option value="under-200">Under $200</option>
                        <option value="200-500">$200 - $500</option>
                        <option value="500-1000">$500 - $1,000</option>
                        <option value="1000+">$1,000+</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Step 4: Final Step */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Ready to Get Started?</h3>
                    <div className="bg-primary-50 rounded-lg p-6">
                      <h4 className="text-lg font-semibold text-primary-900 mb-3">What happens next?</h4>
                      <ul className="space-y-2 text-primary-800">
                        <li className="flex items-center">
                          <svg className="w-5 h-5 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          We'll review your assessment within 24 hours
                        </li>
                        <li className="flex items-center">
                          <svg className="w-5 h-5 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          Schedule a free 30-minute consultation call
                        </li>
                        <li className="flex items-center">
                          <svg className="w-5 h-5 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          Receive your personalized career development plan
                        </li>
                        <li className="flex items-center">
                          <svg className="w-5 h-5 text-primary-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          Begin your journey to career success!
                        </li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="btn-secondary"
                    >
                      Previous
                    </button>
                  )}
                  {currentStep < 4 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(currentStep + 1)}
                      className="btn-primary ml-auto"
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="btn-primary ml-auto"
                    >
                      Submit Assessment
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of young professionals who have already taken the first step towards their dream careers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 text-lg">
              Contact Us
            </Link>
            <Link to="/offerings" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 text-lg">
              View Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StartHere;
