import React from "react";

const CommentsTop = [
  {
    id: 1,
    rating: "★★★★★",
    Comment:
      "Brewinn’s beans have completely changed my mornings. The aroma is incredible and the taste is even better.",
    name: "Ananya Sharma",
    role: "Marketing Manager",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    rating: "★★★★★",
    Comment:
      "Rich flavour, smooth finish, just perfect. I’ve tried many brands, but Brewinn stands out every time.",
    name: "Rohan Mehta",
    role: "Product Designer",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    rating: "★★★★★",
    Comment:
      "The cold brew is a game changer. Bold, refreshing and not too bitter. Exactly what I needed.",
    name: "Priya Nair",
    role: "Software Engineer",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 4,
    rating: "★★★★★",
    Comment:
      "I love the variety and the consistent quality. Brewinn has become a must-have in my home.",
    name: "Sneha Iyer",
    role: "Content Creator",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 5,
    rating: "★★★★★",
    Comment:
      "Great taste, great brand, and amazing customer service. Couldn’t ask for more!",
    name: "Vikram Joshi",
    role: "UX/UI Designer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 6,
    rating: "★★★★★",
    Comment:
      "Finally, a coffee that feels both premium and real. You can taste the difference.",
    name: "Rhea Malhotra",
    role: "Freelance Writer",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 7,
    rating: "★★★★★",
    Comment:
      "The perfect balance of boldness and smoothness. Brewinn is now part of my daily routine.",
    name: "Arjun Kapoor",
    role: "Business Analyst",
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 8,
    rating: "★★★★★",
    Comment:
      "I ordered it once and immediately came back for more. The freshness is genuinely noticeable.",
    name: "Meera Kapoor",
    role: "Brand Strategist",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 9,
    rating: "★★★★★",
    Comment:
      "Smooth, aromatic and never overpowering. This is exactly how I like my morning coffee.",
    name: "Karan Malhotra",
    role: "Creative Director",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 10,
    rating: "★★★★★",
    Comment:
      "Brewinn has made my morning routine something I actually look forward to every day.",
    name: "Ishita Verma",
    role: "Marketing Specialist",
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 11,
    rating: "★★★★★",
    Comment:
      "The flavour profile is incredible. Every cup feels thoughtfully roasted and beautifully balanced.",
    name: "Aditya Rao",
    role: "Photographer",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 12,
    rating: "★★★★★",
    Comment:
      "I’ve finally found coffee that works for both slow weekends and busy workdays.",
    name: "Nisha Gupta",
    role: "HR Manager",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 13,
    rating: "★★★★★",
    Comment:
      "The packaging, aroma and flavour are all exceptional. It feels like a premium café at home.",
    name: "Rahul Bansal",
    role: "Startup Founder",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 14,
    rating: "★★★★★",
    Comment:
      "Perfectly roasted with a beautiful finish. I recommend Brewinn to everyone who loves good coffee.",
    name: "Aarohi Singh",
    role: "Interior Designer",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 15,
    rating: "★★★★★",
    Comment:
      "One of the best coffee discoveries I’ve made this year. Rich, smooth and incredibly satisfying.",
    name: "Dev Sharma",
    role: "Software Developer",
    image:
      "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80",
  },
];

const CommentsBottom = [
  {
    id: 16,
    rating: "★★★★★",
    Comment:
      "The aroma alone is enough to wake me up. Once you taste it, there’s no going back.",
    name: "Simran Kaur",
    role: "Fashion Designer",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 17,
    rating: "★★★★★",
    Comment:
      "Absolutely delicious coffee. The flavour is deep without being too strong or bitter.",
    name: "Yash Agarwal",
    role: "Product Manager",
    image:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 18,
    rating: "★★★★★",
    Comment:
      "Brewinn has completely upgraded my home coffee setup. Every cup tastes fresh and premium.",
    name: "Neha Arora",
    role: "Architect",
    image:
      "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 19,
    rating: "★★★★★",
    Comment:
      "The smooth finish is what keeps me coming back. It’s become my favourite afternoon coffee.",
    name: "Siddharth Jain",
    role: "Finance Analyst",
    image:
      "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 20,
    rating: "★★★★★",
    Comment:
      "You can genuinely taste the quality in every sip. Brewinn gets everything right.",
    name: "Kavya Menon",
    role: "Social Media Manager",
    image:
      "https://images.unsplash.com/photo-1548142813-c348350df52b?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 21,
    rating: "★★★★★",
    Comment:
      "A beautifully balanced coffee with just the right amount of richness. Highly recommended.",
    name: "Mohit Sethi",
    role: "Art Director",
    image:
      "https://images.unsplash.com/photo-1530268729831-4b0b9e170218?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 22,
    rating: "★★★★★",
    Comment:
      "I love how consistent every batch is. It tastes just as good every single morning.",
    name: "Tanya Kapoor",
    role: "Consultant",
    image:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 23,
    rating: "★★★★★",
    Comment:
      "This is the kind of coffee you want to slow down and enjoy. Rich, warm and comforting.",
    name: "Aman Khanna",
    role: "Photographer",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 24,
    rating: "★★★★★",
    Comment:
      "The flavour is sophisticated without trying too hard. It’s become a staple in our kitchen.",
    name: "Pooja Shah",
    role: "Business Owner",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 25,
    rating: "★★★★★",
    Comment:
      "From the first sip, I knew this was different. Smooth, fragrant and seriously good.",
    name: "Akash Verma",
    role: "Developer",
    image:
      "https://images.unsplash.com/photo-1517070208541-6ddc4d3efbcb?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 26,
    rating: "★★★★★",
    Comment:
      "I’ve tried plenty of specialty coffees, but Brewinn has quickly become one of my favourites.",
    name: "Divya Rao",
    role: "UX Researcher",
    image:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 27,
    rating: "★★★★★",
    Comment:
      "Bold enough to wake you up but smooth enough to enjoy slowly. Exactly what good coffee should be.",
    name: "Nikhil Mehta",
    role: "Operations Manager",
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 28,
    rating: "★★★★★",
    Comment:
      "The quality is outstanding and the flavour stays beautifully balanced from the first sip to the last.",
    name: "Aditi Sharma",
    role: "Visual Designer",
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 29,
    rating: "★★★★★",
    Comment:
      "My guests always ask what coffee I’m serving. Brewinn has officially become my hosting secret.",
    name: "Varun Arora",
    role: "Entrepreneur",
    image:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80",
  },
  {
    id: 30,
    rating: "★★★★★",
    Comment:
      "Exceptional coffee with an amazing aroma and a clean finish. I’ll definitely be ordering again.",
    name: "Manya Gupta",
    role: "Content Strategist",
    image:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&auto=format&fit=crop&q=80",
  },
];

const CommentCard = ({ item }) => (
  <div className="w-[300px] sm:w-[360px] md:w-[400px] shrink-0 bg-[#F4EFEA] border border-[#E4DBD0] rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-xs">
    <div>
      <div className="flex gap-1 text-[#C05228] text-sm mb-3 tracking-widest">
        {item.rating}
      </div>
      <p className="text-[#38261E] font-serif text-sm sm:text-base leading-relaxed mb-6">
        "{item.Comment}"
      </p>
    </div>
    <div className="flex items-center gap-3.5 mt-auto pt-2">
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        className="w-11 h-11 rounded-full object-cover border border-[#D8CCC0]"
      />
      <div>
        <h3 className="text-sm font-semibold text-[#2C1D17] leading-snug">
          {item.name}
        </h3>
        <p className="text-xs text-[#827165] font-sans">{item.role}</p>
      </div>
    </div>
  </div>
);

const Comment = () => {
  return (
    <section className="bg-[#F8F5F0] py-16 sm:py-24 overflow-hidden font-sans text-[#2C1D17]">
      <style>{`
        @keyframes scrollLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scrollRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-left {
          display: flex;
          width: max-content;
          animation: scrollLeft 50s linear infinite;
        }
        .animate-scroll-right {
          display: flex;
          width: max-content;
          animation: scrollRight 50s linear infinite;
        }
        .animate-scroll-left:hover,
        .animate-scroll-right:hover {
          animation-play-state: paused;
        }
      `}</style>

  
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12 sm:mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-12">
          <div className="flex-1 max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8C7A6B] block mb-3">
              CUSTOMER CommentS
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#2C1D17] tracking-tight leading-[1.1]">
              Real People. <br />
              <span className="text-[#C05228] italic">Real Coffee.</span>
            </h2>
          </div>

          <div className="flex-1 max-w-md border-t md:border-t-0 md:border-l border-[#D9CEC1] pt-6 md:pt-0 md:pl-8">
            <p className="text-sm sm:text-base text-[#65554A] leading-relaxed mb-6 font-sans">
              From morning rituals to late night conversations, our customers
              share how BREWIN fits into their daily lives and makes every cup
              feel special.
            </p>
            <a
              href="#Comments"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#C05228] hover:text-[#9E3E1A] transition-colors"
            >
              READ MORE CommentS{" "}
              <span className="text-base font-normal">→</span>
            </a>
          </div>
        </div>
      </div>

     
      <div className="relative w-full overflow-hidden mb-6">
        <div className="animate-scroll-left flex gap-6">
          {[...CommentsTop, ...CommentsTop].map((item, idx) => (
            <CommentCard key={`top-${item.id}-${idx}`} item={item} />
          ))}
        </div>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="animate-scroll-right flex gap-6">
          {[...CommentsBottom, ...CommentsBottom].map((item, idx) => (
            <CommentCard key={`bottom-${item.id}-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Comment;
