import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CoffeeMenu = () => {
  const containerRef = useRef(null);

  const coffee = [
    {
      id: "01",
      name: "ESPRESSO",
      description: "Rich, intense, and full of character.",
      category: "CLASSIC",
      image:
        "https://images.pexels.com/photos/6216300/pexels-photo-6216300.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "02",
      name: "POUR OVER",
      description: "Clean, light, and brewed just for you.",
      category: "BREWED",
      image:
        "https://images.pexels.com/photos/7578172/pexels-photo-7578172.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "03",
      name: "CAPPUCCINO",
      description: "Smooth milk and balanced espresso.",
      category: "CLASSIC",
      image:
        "https://images.pexels.com/photos/10356006/pexels-photo-10356006.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "04",
      name: "COLD BREW",
      description: "Cold, smooth, and easy to drink.",
      category: "COLD",
      image:
        "https://images.pexels.com/photos/18997241/pexels-photo-18997241.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "05",
      name: "SEASONAL",
      description: "A fresh special, made for the moment.",
      category: "SEASONAL",
      image:
        "https://images.pexels.com/photos/8004562/pexels-photo-8004562.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "06",
      name: "LATTE",
      description: "Silky espresso with beautifully steamed milk.",
      category: "CLASSIC",
      image:
        "https://images.pexels.com/photos/7487382/pexels-photo-7487382.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "07",
      name: "ICED LATTE",
      description: "Cold espresso, creamy milk, and plenty of ice.",
      category: "COLD",
      image:
        "https://images.pexels.com/photos/20220698/pexels-photo-20220698.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "08",
      name: "AMERICANO",
      description: "Espresso stretched with clean, hot water.",
      category: "CLASSIC",
      image:
        "https://images.pexels.com/photos/17612441/pexels-photo-17612441.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "09",
      name: "MOCHA",
      description: "Espresso, chocolate, and velvety steamed milk.",
      category: "SPECIALTY",
      image:
        "https://images.pexels.com/photos/10858388/pexels-photo-10858388.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "10",
      name: "ICED COFFEE",
      description: "Bright, refreshing, and made for warm days.",
      category: "COLD",
      image:
        "https://images.pexels.com/photos/11256664/pexels-photo-11256664.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "11",
      name: "MATCHA",
      description: "Earthy, smooth, and naturally refreshing.",
      category: "TEA",
      image:
        "https://images.pexels.com/photos/8004562/pexels-photo-8004562.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "12",
      name: "ICED MATCHA",
      description: "Cold ceremonial matcha over crystal-clear ice.",
      category: "SEASONAL",
      image:
        "https://images.pexels.com/photos/32268862/pexels-photo-32268862.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "13",
      name: "FLAT WHITE",
      description: "Velvety microfoam over a double espresso.",
      category: "CLASSIC",
      image:
        "https://images.pexels.com/photos/11208416/pexels-photo-11208416.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "14",
      name: "CORTADO",
      description: "Equal parts espresso and warm textured milk.",
      category: "CLASSIC",
      image:
        "https://images.pexels.com/photos/34109986/pexels-photo-34109986.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "15",
      name: "ESPRESSO TONIC",
      description: "Bright espresso meets crisp sparkling tonic.",
      category: "SPECIALTY",
      image:
        "https://images.pexels.com/photos/19698381/pexels-photo-19698381.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "16",
      name: "NITRO COLD BREW",
      description: "Silky, chilled coffee with a creamy finish.",
      category: "COLD",
      image:
        "https://images.pexels.com/photos/36447680/pexels-photo-36447680.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "17",
      name: "VANILLA LATTE",
      description: "Sweet vanilla balanced with rich espresso.",
      category: "SPECIALTY",
      image:
        "https://images.pexels.com/photos/11136849/pexels-photo-11136849.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "18",
      name: "PICCOLO",
      description: "Small, concentrated, and beautifully balanced.",
      category: "CLASSIC",
      image:
        "https://images.pexels.com/photos/29653715/pexels-photo-29653715.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "19",
      name: "ICED AMERICANO",
      description: "Sharp espresso chilled over fresh ice.",
      category: "COLD",
      image:
        "https://images.pexels.com/photos/12537507/pexels-photo-12537507.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "20",
      name: "MATCHA LATTE",
      description: "Creamy milk blended with vibrant Japanese matcha.",
      category: "TEA",
      image:
        "https://images.pexels.com/photos/28893064/pexels-photo-28893064.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "21",
      name: "SIGNATURE CAPPUCCINO",
      description: "Our signature espresso with delicate microfoam.",
      category: "SIGNATURE",
      image:
        "https://images.pexels.com/photos/28881983/pexels-photo-28881983.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "22",
      name: "LATTE ART",
      description: "Silky milk, balanced espresso, and a little craft.",
      category: "SIGNATURE",
      image:
        "https://images.pexels.com/photos/32938767/pexels-photo-32938767.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "23",
      name: "CREAMY COLD BREW",
      description: "Slow brewed coffee finished with creamy foam.",
      category: "COLD",
      image:
        "https://images.pexels.com/photos/35172443/pexels-photo-35172443.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: "24",
      name: "ICED MATCHA CLOUD",
      description: "Bright matcha, cold milk, and a soft creamy top.",
      category: "SEASONAL",
      image:
        "https://images.pexels.com/photos/32972501/pexels-photo-32972501.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.utils.toArray(".coffee-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full min-h-screen bg-[#f3efe6] font-['Inter',sans-serif] flex flex-col items-center py-16 px-4 md:px-8"
    >
      <div className="w-full max-w-7xl text-center mb-12">
        <h1 className="font-['Playfair_Display',serif] text-4xl md:text-[3.5rem] text-[#9d3121] mb-3 font-medium tracking-[-0.5px]">
          Artisan Coffee Selection
        </h1>
        <p className="text-[0.9rem] text-[#6a5a51] uppercase tracking-[1px]">
          Discover our carefully curated drinks.
        </p>
      </div>

      <div className="max-w-[1600px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {coffee.map((item) => (
          <div
            key={item.id}
            className="coffee-card bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 opacity-0"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <span className="absolute top-3 left-3 bg-stone-900 text-white text-[10px] font-bold tracking-widest uppercase py-1 px-2.5 rounded">
                {item.category}
              </span>
            </div>

            <div className="p-5 flex flex-col h-[180px]">
              <h2 className="text-xl font-serif text-stone-800 mb-2 truncate">
                {item.name}
              </h2>

              <p className="text-sm text-stone-500 leading-relaxed flex-grow">
                {item.description}
              </p>

              <div className="flex justify-between items-center mt-4 pt-4 border-t border-stone-100">
                <span className="font-medium text-stone-800">$4.50</span>
                <button className="bg-[#3b0a0e] text-white py-2 px-4 rounded-full text-xs font-bold tracking-wider hover:bg-[#280609] transition-colors">
                  ADD
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoffeeMenu;
