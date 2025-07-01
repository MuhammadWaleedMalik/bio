import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, User, Globe, ShieldCheck } from 'lucide-react';

const Privacy= () => {
  const [activeSection, setActiveSection] = useState(null);

  const sections = [
    {
      title: 'Information We Collect',
      icon: User,
      content: `DataVista collects personal information you provide, such as your name, email address, and account details, when you register or interact with our services. We also collect usage data, including browsing activity and device information, to improve our platform and personalize your experience.`,
    },
    {
      title: 'How We Use Your Information',
      icon: Globe,
      content: `We use your information to provide and enhance DataVista’s services, process transactions, and communicate with you about updates or promotions. Your data may also be used for analytics to understand user behavior and improve our platform’s functionality and content.`,
    },
    {
      title: 'Data Sharing and Disclosure',
      icon: ShieldCheck,
      content: `DataVista does not sell your personal information. We may share data with trusted third-party service providers to operate our platform, such as payment processors or analytics providers, under strict confidentiality agreements. We may also disclose data to comply with legal obligations.`,
    },
    {
      title: 'Your Privacy Rights',
      icon: Lock,
      content: `You have the right to access, update, or delete your personal information. You can manage your privacy settings through your account or contact us to exercise your rights. DataVista complies with applicable data protection laws, including GDPR and CCPA, where relevant.`,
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
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)' }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-extrabold drop-shadow-lg">Privacy Policy</h1>
          <p className="mt-4 text-xl max-w-2xl mx-auto">
            Learn how DataVista protects your personal information and respects your privacy.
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
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Privacy Overview</h2>
          <nav className="space-y-3">
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <motion.button
                  key={section.title}
                  onClick={() => toggleSection(index)}
                  className={`w-full text-left p-4 rounded-lg flex items-center gap-4 text-gray-700 hover:bg-blue-50 transition-colors duration-300 ${activeSection === index ? 'bg-blue-100 text-blue-700 font-semibold' : ''}`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Icon size={24} className="text-blue-600" />
                  <span className="text-lg">{section.title}</span>
                </motion.button>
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
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <motion.div
                  key={section.title}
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
                </motion.div>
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
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Updates to Our Privacy Policy</h2>
            <p className="text-gray-600 leading-relaxed">
              DataVista may update this Privacy Policy to reflect changes in our practices or legal requirements. We will notify users of significant updates via email or through our platform. Continued use of DataVista after such changes indicates your acceptance of the updated policy.
            </p>
          </motion.section>
        </main>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gray-900 text-white py-6"
      >
        <p className="text-center text-sm">
          Privacy Policy page last updated: {new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric"
          })} at 12:26 PM PKT
        </p>
      </motion.footer>
    </div>
  );
};

export default Privacy;