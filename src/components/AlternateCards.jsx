



import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Animation variants for Framer Motion
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3, delayChildren: 0.2 },
  },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

// AlternateCards Component
const AlternateCards = () => {
  const movies = [
    {
      title: 'The Shawshank Redemption',
      description:
        'Follow the incredible story of Andy Dufresne, a banker sentenced to life in prison for a crime he didn’t commit. In the bleak world of Shawshank, he finds friendship, hope, and a way to reclaim his life. A timeless tale of resilience, redemption, and the power of the human spirit.',
      image: 'https://rukminim2.flixcart.com/image/850/1000/k77xx8w0/poster/c/g/t/medium-the-shawshank-redemption-movie-poster-for-room-with-gloss-original-imafphnwmxjkvfjf.jpeg?q=20&crop=false',
      path: '/article',
    },
    {
      title: 'Inception',
      description:
        'Dive into the mind-bending world of dreams with Dom Cobb, a skilled thief who specializes in extraction — stealing secrets from deep within the subconscious. But his toughest mission yet is not to steal, but to plant an idea. An action-packed sci-fi thriller that challenges reality.',
          image: 'https://dcassetcdn.com/design_img/16298/35582/35582_406182_16298_image.jpg',
      path: '/article',
    },

    {
      title: 'Interstellar',
      description:
        'As Earth faces environmental collapse, a group of explorers ventures beyond our galaxy to save humanity. Interstellar is a breathtaking journey through space, time, and emotion, exploring the bond between a father and daughter across light-years and dimensions.',
      image: 'https://anniehaydesign.weebly.com/uploads/9/5/4/6/95469676/landscape-poster-3_orig.jpg',
      path: '/article',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12"
        variants={fadeIn}
      >
        Featured Movies
      </motion.h2>
      <div className="space-y-12">
        {movies.map((movie, index) => (
          <motion.div
            key={index}
            className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div
              className="w-full md:w-1/2 relative overflow-hidden border-4 border-gray-300 rounded-[50px_10px_10px_50px] [clip-path:polygon(10%_0%,90%_0%,100%_50%,90%_100%,10%_100%,0%_50%)]"
              variants={index % 2 === 0 ? slideInLeft : slideInRight}
            >
        <div className="w-full h-auto aspect-video">
          <img
            src={movie.image}
            alt={movie.title}
            className="w-full h-full object-contain rounded-xl"
            onError={(e) => (e.currentTarget.src = '/assets/fallback-image.jpg')}
          />
        </div>
    </motion.div>
            <motion.div
              className="w-full md:w-1/2"
              variants={index % 2 === 0 ? slideInRight : slideInLeft}
            >
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">{movie.title}</h3>
              <p className="text-gray-600 mb-4">{movie.description}</p>
              <Link
                to={movie.path}
                className="text-blue-600 hover:text-blue-800 font-semibold"
              >
                Learn More
              </Link>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AlternateCards;
