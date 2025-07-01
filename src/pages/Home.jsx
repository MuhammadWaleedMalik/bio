import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import AlternateCards from '../components/AlternateCards';

const Home = ({ 
  heading = "Making your smart TV smarter",
  subtext = "Data Vista makes discovering your must-watch content faster and easier than ever.",
  trendingContent = [
    { title: "Avengers", platform: "NETFLIX", image: "https://i5.walmartimages.com/seo/Avengers-Infinity-War-Movie-Poster-Print-Regular-Style-Size-24-X-36_65e23347-2ccc-4581-9700-581e0ea9c3a8.a808f8889bfa9e368659fbefc5e5dda4.jpeg", rating: "92%" },
    { title: "Alien", platform: "DISNEY+", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq-nmAi-josdg_AUhzjux6A0dMcFLxDm2TTw&s", rating: "88%" },
    { title: "Once Upon a time in Hollywood", platform: "APPLE TV", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH_8zl53lZ3uUkl0HYXPeGiWctL7V4B_y2Bg&s", rating: "95%" },
    { title: "Kalki", platform: "HBO MAX", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSni-gChnTGoKuL46756BSzWWE6Jt6a8f6IRw&s", rating: "85%" },
    { title: "Assassins", platform: "PRIME VIDEO", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu87qHuOdz_IEI8J2i5WFaqOhQvclIAwjHBA&s", rating: "78%" },
    { title: "Top Gun", platform: "Data Vista TV", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzECRU983y8tpDNUKG46T1eD9g0DSMv5iRXw&s", rating: "91%" },
    { title: "Harry Potters", platform: "NETFLIX", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEqJKl0kI7oNkNjrtxtGyj3fNiEjYtRBNpkQ&s", rating: "89%" },
    { title: "Lost City", platform: "HULU", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw-__7C4EY68RUYsu4InxtbYJAupv7-voDMA&s", rating: "84%" },
  ],

  insights = [
  { 
    rank: "#1", 
    title: "Straw Hits #1 on Netflix Charts", 
    platform: "NETFLIX", 
    details: "Straw tops charts from June 2 to June 8, 2025, gaining momentum across U.S. viewership with high audience engagement.",
    trend: "↑ 12% from last week",
    icon: "🎬"
  },
  { 
    rank: "🔥", 
    title: "Tyler Perry’s Straw Breaks Records", 
    platform: "WRAP/RO", 
    details: "Over 580K households streamed the debut episode in just five days, marking Netflix's strongest original premiere since February.",
    trend: "New record",
    icon: "📈"
  },
  { 
    rank: "👀", 
    title: "Sinners Climbs to Top Trending Slot", 
    platform: "Data Vista TV", 
    details: "Sinners attracted 441K viewers in under a week, pushing it into the top 10 charts with strong critical and audience traction.",
    trend: "Breaking out",
    icon: "🔥"
  }
] ,

  privacyHeading = "100% privacy focused",
  privacyText = "We are building a future where the consumer experience is paramount. Our technology helps you navigate the modern TV landscape, empowering you to control your data and manage privacy while connecting with content you love.",
  socialMediaPrompt = "Follow us on social media for the latest TV insights and join the conversation.",
  socialLinks = [
    { name: "Twitter", url: "#", icon: "🐦" },
    { name: "Facebook", url: "#", icon: "👍" },
    { name: "Instagram", url: "#", icon: "📷" },
    { name: "LinkedIn", url: "#", icon: "💼" }
  ]
}) => {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    let animationId;
    let isPaused = false;
    let position = 0;
    const speed = 0.5; // pixels per frame

    const animate = () => {
      if (!isPaused && slider) {
        position -= speed;
        if (position <= -slider.scrollWidth / 2) {
          position = 0;
        }
        slider.style.transform = `translateX(${position}px)`;
      }
      animationId = requestAnimationFrame(animate);
    };

    animate();

    // Pause on hover
    const handleMouseEnter = () => isPaused = true;
    const handleMouseLeave = () => isPaused = false;
    slider?.addEventListener('mouseenter', handleMouseEnter);
    slider?.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      slider?.removeEventListener('mouseenter', handleMouseEnter);
      slider?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Helper to check if image is a URL or emoji
  const isImageUrl = (img) => typeof img === "string" && img.startsWith("http");

  return (
    <div className="min-h-screen mt-24 bg-gradient-to-br from-purple-900 via-gray-800 to-gray-900 text-white">
      {/* Hero Section with Movie Slider */}
      <section className="relative z-10 pt-16 pb-32 px-4 overflow-hidden">
        {/* Movie Slider */}
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div 
            ref={sliderRef}
            className="flex absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap"
          >
            {[...trendingContent, ...trendingContent].map((content, index) => (
              <div 
                key={index} 
                className="inline-flex flex-col items-center mx-4 w-40 transform hover:scale-110 transition duration-300"
              >
                <div className="text-6xl mb-2">
                  {isImageUrl(content.image) ? (
                    <img
                      src={content.image}
                      alt={content.title}
                      className="w-32 h-44 object-cover rounded-xl shadow-lg border-2 border-purple-700 bg-gray-900"
                      style={{ background: "#222" }}
                      loading="lazy"
                    />
                  ) : (
                    content.image
                  )}
                </div>
                <div className="text-center">
                  <p className="font-bold truncate w-full">{content.title}</p>
                  <p className="text-sm text-gray-400">{content.platform}</p>
                  <div className="text-xs bg-purple-900 rounded-full px-2 py-1 mt-1 inline-block">
                    {content.rating}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-pink-400">
            {heading}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10">{subtext}</p>
          <div className="flex justify-center gap-4">
            <Link to={"/about"} className="bg-white text-purple-900 font-bold py-3 px-8 rounded-full hover:bg-purple-100 transition duration-300 shadow-lg">
              Learn More
            </Link>
            <Link to={"signup"} className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-purple-900 transition duration-300 shadow-lg">
              Get Started
            </Link>
          </div>
        </div>
      </section>

{/* Insights Section */}
<section className="py-16 bg-gray-900/50 backdrop-blur-sm relative z-20">
  <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
    {insights.map((insight, index) => (
      <div 
        key={index} 
        className="bg-gray-800/70 hover:bg-gray-800/90 p-6 rounded-xl shadow-xl border border-gray-700 transition-all duration-300 hover:scale-[1.02]"
      >
        <div className="flex items-start mb-4">
          <span className="text-3xl mr-3">{insight.icon}</span>
          <div>
            <span className="text-sm font-semibold text-purple-300">{insight.platform}</span>
            <h3 className="text-xl font-bold">
              {insight.rank && <span className="mr-2">{insight.rank}</span>}
              {insight.title}
            </h3>
          </div>
        </div>
        <p className="text-gray-300 mb-3">{insight.details}</p>
        <div className="flex justify-between items-center">
          <span className="text-xs font-medium px-2 py-1 bg-gray-700 rounded-full">
            {insight.trend}
          </span>
          <Link
            to={`/article`}
            className="text-sm text-purple-300 hover:text-purple-200"
          >
            View details →
          </Link>
        </div>
      </div>
    ))}
  </div>
</section>

      <AlternateCards/>      
      {/* Privacy Section */}
      <section className="py-20 px-4 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-gray-800/50 px-6 py-2 rounded-full mb-6 border border-gray-700">
            <span className="text-purple-300">✨ Privacy First ✨</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {privacyHeading}
          </h2>
          <p className="text-lg text-gray-300 mb-10 max-w-3xl mx-auto">
            {privacyText}
          </p>
          
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full blur opacity-75"></div>
              <div className="relative bg-gray-800 rounded-full p-1">
                <div className="flex bg-gray-900 rounded-full p-1">
                  <button className="flex-1 py-3 px-6 rounded-full font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-500">
                    <span className="flex items-center justify-center">
                      <span className="mr-2">👍</span> Opt In
                    </span>
                  </button>
                  <button className="flex-1 py-3 px-6 rounded-full font-semibold text-gray-300 hover:text-white">
                    <span className="flex items-center justify-center">
                      <span className="mr-2">👎</span> Opt Out
                    </span>
                  </button>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-400 max-w-lg">
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <div className="text-2xl mb-2">🔒</div>
                <h4 className="font-bold text-white">Data Encryption</h4>
                <p>End-to-end protection</p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <div className="text-2xl mb-2">👁️</div>
                <h4 className="font-bold text-white">No Tracking</h4>
                <p>We don't follow you</p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <div className="text-2xl mb-2">🚫</div>
                <h4 className="font-bold text-white">No Ads</h4>
                <p>Ad-free experience</p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg">
                <div className="text-2xl mb-2">🔄</div>
                <h4 className="font-bold text-white">Full Control</h4>
                <p>Change anytime</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    
    
    </div>
  );
};

export default Home;