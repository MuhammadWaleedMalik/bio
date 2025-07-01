import React from 'react';
import { motion } from 'framer-motion';
import { Check, Heart, Droplet, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom'; // ← for React Router
import { WEBSITE } from '@/utils/websiteInfo';

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const staggerChildren = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.3, delayChildren: 0.2 },
  },
};

const Pricing = () => {
  const navigate = useNavigate();

  const plans = [
    {
      title: 'Basic Donor Plan',
      price: '$25',
      route: '/basic',
      description: 'Start your donation journey with essential support.',
      features: [
        'Initial health screening',
        'Donation scheduling',
        'Basic donor education',
        'Email assistance',
      ],
      highlight: false,
      accent: 'bg-red-50',
      button: 'text-red-600 border-red-600 hover:bg-red-600 hover:text-white',
    },
    {
      title: 'Premium Donor Plan',
      price: '$100',
      route: '/pro',
      description: 'Comprehensive care for committed donors.',
      features: [
        'Basic Donor Plan features',
        'Personal donation coordinator',
        '24/7 support hotline',
        'Post-donation counseling',
        'Travel reimbursement',
      ],
      highlight: true,
      accent: 'bg-red-100',
      button: 'text-red-700 border-red-700 hover:bg-red-700 hover:text-white',
    },
    {
      title: 'Recipient Support Plan',
      price: '$50',
      route: '/enterprise',
      description: 'Tailored assistance for organ recipients.',
      features: [
        'Transplant waitlist management',
        'Medical coordination',
        'Insurance support',
        'Post-transplant follow-up',
        'Community support access',
      ],
      highlight: false,
      accent: 'bg-red-50',
      button: 'text-red-600 border-red-600 hover:bg-red-600 hover:text-white',
    },
  ];

  const extras = [
    {
      name: 'Health Checkups',
      cost: 'Free for Donors',
      icon: Heart,
    },
    {
      name: 'Transportation Aid',
      cost: 'Up to $50 per visit',
      icon: Droplet,
    },
    {
      name: 'Legal Consultation',
      cost: 'Free with Premium Plan',
      icon: Shield,
    },
  ];

  return (
    <div className="bg-gray-100 mt-24 py-16 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <motion.header
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ duration: 0.6 }}
        className="text-center max-w-4xl mx-auto mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">Pricing & Support Plans</h1>
        <p className="mt-4 text-lg text-gray-600">
          Discover how {WEBSITE.NAME} supports donors and recipients with flexible, life-saving services.
        </p>
      </motion.header>

      {/* Plans Section */}
      <section className="max-w-7xl mx-auto">
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {plans.map((plan, i) => (
            <motion.div
              key={plan.title}
              variants={fadeInUp}
              transition={{ delay: 0.2 * i }}
              className={`rounded-2xl p-6 shadow-lg ${plan.accent} ${plan.highlight ? 'ring-2 ring-red-500' : ''}`}
            >
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-semibold text-gray-900">{plan.title}</h2>
                {plan.highlight && (
                  <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm">Recommended</span>
                )}
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-4">{plan.price}</div>
              <p className="mb-6 text-gray-700 text-base">{plan.description}</p>
              <ul className="space-y-3 mb-6">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <Check className="text-green-500" size={18} />
                    <span className="text-gray-800 text-sm">{feat}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => navigate(plan.route)}
                className={`w-full py-3 text-sm font-medium rounded-lg border ${plan.button} transition-colors`}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Additional Services Section */}
      <section className="max-w-5xl mx-auto mt-16">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-gray-900 text-center mb-10"
        >
          Extra Support Options
        </motion.h2>
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {extras.map((extra, i) => {
            const Icon = extra.icon;
            return (
              <motion.div
                key={extra.name}
                variants={fadeInUp}
                transition={{ delay: 0.1 * i }}
                className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow"
              >
                <Icon className="text-red-600 mx-auto mb-3" size={28} />
                <h3 className="text-lg font-semibold text-gray-900">{extra.name}</h3>
                <p className="mt-2 text-gray-700 text-sm">{extra.cost}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto mt-16">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-gray-900 text-center mb-8"
        >
          Frequently Asked Questions
        </motion.h2>
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-6"
        >
          {[{
            q: 'What does the free donor plan include?',
            a: 'The free plan offers health screening, scheduling, education, and email support for new donors.',
          },
          {
            q: 'Are there costs for recipients?',
            a: 'Recipient plans are custom-priced based on needs, with support for insurance and follow-up care.',
          },
          {
            q: 'How can I upgrade my plan?',
            a: 'Contact our support team to upgrade to the Premium Donor Plan for enhanced services.',
          }].map((faq, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              transition={{ delay: 0.1 * i }}
              className="bg-white p-5 rounded-lg shadow-md"
            >
              <h4 className="font-semibold text-gray-900 text-base">{faq.q}</h4>
              <p className="mt-2 text-gray-700 text-sm">{faq.a}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default Pricing;
