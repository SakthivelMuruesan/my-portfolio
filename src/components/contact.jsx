// C:\personal_projects\my-portfolio\src\components\contact.jsx
import React, { useState } from 'react';
import { 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaLinkedin, 
  FaGithub, 
  FaPaperPlane,
  FaCheckCircle,
  FaHome,
  FaArrowLeft
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: FaEnvelope,
      title: 'Email',
      value: 'sakthivelmurugesan3931@gmail.com',
      link: 'mailto:sakthivelmurugesan3931@gmail.com'
    },
    {
      icon: FaPhone,
      title: 'Phone',
      value: '+91 93458 31393',
      link: 'tel:+919345831393'
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Location',
      value: 'Karur, Tamil Nadu, India',
      link: 'https://maps.google.com/?q=Karur,TamilNadu,India'
    },
    {
      icon: FaLinkedin,
      title: 'LinkedIn',
      value: 'linkedin.com/in/sakthivel-murugesan-3b823a378',
      link: 'https://linkedin.com/in/sakthivel-murugesan-3b823a378'
    },
    {
      icon: FaGithub,
      title: 'GitHub',
      value: 'github.com/sakthivel-murugesan',
      link: 'https://github.com/sakthivel-murugesan'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-20">
      {/* Animated Grid Background */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,0,0.1)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)] pointer-events-none z-0"></div>

      {/* Back to Home Button */}
      <div className="fixed top-4 left-4 z-50">
        <Link
          to="/"
          className="bg-gradient-to-r from-red-500 to-yellow-500 p-3 rounded-full hover:scale-110 transition transform hover:shadow-lg hover:shadow-red-500/30 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-yellow-600 group-hover:animate-pulse"></div>
          <FaArrowLeft className="text-white relative z-10" />
        </Link>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent animate-glow">
            Get In Touch
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Ready to bring your ideas to life? Let's discuss how we can work together to create amazing web experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white bg-opacity-5 rounded-2xl p-8 border border-white border-opacity-10 backdrop-blur-sm hover:border-red-400/30 transition-all duration-300">
              <h2 className="text-2xl font-bold mb-6 text-yellow-400 flex items-center">
                <FaEnvelope className="mr-3" />
                Contact Information
              </h2>
              
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target={item.link.startsWith('http') ? '_blank' : '_self'}
                    rel={item.link.startsWith('http') ? 'noopener noreferrer' : ''}
                    className="flex items-center p-4 rounded-xl bg-white bg-opacity-5 hover:bg-opacity-10 transition-all duration-300 group hover:scale-105"
                  >
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-red-500 to-yellow-500 rounded-lg mr-4 group-hover:scale-110 transition-transform">
                      <item.icon className="text-white text-lg" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-yellow-400">{item.title}</h3>
                      <p className="text-gray-300 group-hover:text-white">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="bg-gradient-to-r from-red-500 to-yellow-600 rounded-2xl p-8 backdrop-blur-sm hover:scale-105 transition-all duration-300">
              <h3 className="text-xl font-bold mb-4 text-white">Availability</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-yellow-100">Status:</span>
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Available for Projects
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-yellow-100">Response Time:</span>
                  <span className="text-white font-semibold">Within 24 Hours</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-yellow-100">Preferred Contact:</span>
                  <span className="text-white font-semibold">Email / LinkedIn</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white bg-opacity-5 rounded-2xl p-8 border border-white border-opacity-10 backdrop-blur-sm hover:border-red-400/30 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-6 text-yellow-400 flex items-center">
              <FaPaperPlane className="mr-3" />
              Send Message
            </h2>

            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-500 bg-opacity-20 border border-green-400 rounded-lg flex items-center">
                <FaCheckCircle className="text-green-400 mr-3 text-xl" />
                <span className="text-green-300">
                  Thank you! Your message has been sent successfully. I'll get back to you soon.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all duration-300 text-white placeholder-gray-400"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all duration-300 text-white placeholder-gray-400"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all duration-300 text-white placeholder-gray-400"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all duration-300 text-white placeholder-gray-400 resize-none"
                  placeholder="Tell me about your project or inquiry..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-red-500 to-yellow-500 py-4 px-6 rounded-lg font-semibold text-white hover:scale-105 transition transform hover:shadow-lg hover:shadow-red-500/30 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-yellow-600 group-hover:animate-pulse"></div>
                <span className="relative z-10 flex items-center justify-center">
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="mr-3" />
                      Send Message
                    </>
                  )}
                </span>
              </button>
            </form>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-white bg-opacity-5 rounded-2xl p-8 border border-white border-opacity-10 backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-4 text-yellow-400">Why Work With Me?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4">
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-yellow-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FaCheckCircle className="text-white text-xl" />
                </div>
                <h4 className="font-semibold text-white mb-2">Fast Response</h4>
                <p className="text-gray-300">Quick turnaround time for all inquiries and project discussions</p>
              </div>
              <div className="p-4">
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-yellow-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FaCheckCircle className="text-white text-xl" />
                </div>
                <h4 className="font-semibold text-white mb-2">Quality Work</h4>
                <p className="text-gray-300">Clean, efficient code with attention to detail and best practices</p>
              </div>
              <div className="p-4">
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-yellow-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FaCheckCircle className="text-white text-xl" />
                </div>
                <h4 className="font-semibold text-white mb-2">Professional</h4>
                <p className="text-gray-300">Clear communication and professional project management</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
        
        @keyframes glow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  );
};

export default ContactPage;