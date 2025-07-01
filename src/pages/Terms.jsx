import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Shield, User, BookOpen } from 'lucide-react';

const Terms = () => {
  const [activeSection, setActiveSection] = useState(null);

  const sections = [
    {
      id: 'introduction',
      title: 'Introduction',
      icon: BookOpen,
      content: `Welcome to DataVista. By accessing or using our website and services, you agree to be bound by these Terms of Service ("Terms"). These Terms govern your use of DataVista's platform, including all features, content, and services offered. If you do not agree with these Terms, please do not use our services.`,
    },
    {
      id: 'user-obligations',
      title: 'User Obligations',
      icon: User,
      content: `As a user of DataVista, you agree to provide accurate information during registration, use the platform for lawful purposes, and refrain from any activity that could harm DataVista or its users. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.`,
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual Property',
      icon: Shield,
      content: `All content, trademarks, and intellectual property on DataVista, including but not limited to text, graphics, and software, are owned by or licensed to DataVista. You may not reproduce, distribute, or modify any content without prior written consent from DataVista.`,
    },
    {
      id: 'limitation-of-liability',
      title: 'Limitation of Liability',
      icon: FileText,
      content: `DataVista is provided "as is" without warranties of any kind. We are not liable for any damages arising from the use of our services, including but not limited to direct, indirect, incidental, or consequential damages. DataVista does not guarantee uninterrupted or error-free service.`,
    },
  ];

  const toggleSection = (index) => {
    setActiveSection(activeSection === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-200 text-gray-900 font-sans">
      {/* Hero Section */}
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative bg-cover bg-center h-80 flex items-center justify-center text-white"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)' }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-extrabold drop-shadow-lg">Terms of Service</h1>
          <p className="mt-4 text-xl max-w-2xl mx-auto">
            Understand the rules and guidelines for using DataVista's services.
          </p>
        </div>
      </motion.header>

      <div className="container mx-auto px-4 py-12 flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full lg:w-80 bg-white rounded-2xl shadow-xl p-6 lg:sticky lg:top-4"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Terms Navigation</h2>
          <nav className="space-y-3">
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <motion.a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={() => toggleSection(index)}
                  className={`w-full text-left p-4 rounded-lg flex items-center gap-4 text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors duration-300 ${activeSection === index ? 'bg-blue-100 text-blue-700 font-semibold' : ''}`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Icon size={24} className="text-blue-600" />
                  <span className="text-lg">{section.title}</span>
                </motion.a>
              );
            })}
          </nav>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
            className="space-y-6"
          >
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <motion.section
                  key={section.id}
                  id={section.id}
                  variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                >
                  <button
                    onClick={() => toggleSection(index)}
                    className="w-full text-left flex items-center gap-4 font-semibold text-gray-800 mb-4"
                  >
                    <Icon size={28} className="text-blue-600" />
                    <span className="text-xl">{section.title}</span>
                    <span className="ml-auto text-gray-500 text-lg">
                      {activeSection === index ? '−' : '+'}
                    </span>
                  </button>
                  {activeSection === index && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.4 }}
                      className="text-gray-600 text-base leading-relaxed"
                    >
                      {section.content}
                    </motion.p>
                  )}
                </motion.section>
              );
            })}
          </motion.div>

          {/* Additional Information */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Changes to These Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              DataVista reserves the right to modify these Terms at any time. We will notify users of significant changes via email or through our platform. Continued use of DataVista after such changes constitutes your acceptance of the updated Terms.
            </p>
          </motion.section>
        </main>
      </div>

    
    </div>
  );
};

export default Terms;