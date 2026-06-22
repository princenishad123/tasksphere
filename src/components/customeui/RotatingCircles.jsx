import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const teamMembers = [
  { id: 1, img: "https://randomuser.me/api/portraits/men/1.jpg" },
  { id: 2, img: "https://randomuser.me/api/portraits/women/2.jpg" },
  { id: 3, img: "https://randomuser.me/api/portraits/men/3.jpg" },
  { id: 4, img: "https://randomuser.me/api/portraits/women/4.jpg" },
  { id: 5, img: "https://randomuser.me/api/portraits/men/5.jpg" },
];

export default function RotatingCircles() {
  const [angle, setAngle] = useState(0);
  const [resposiveRadius, setResposiveRadius] = useState(100);
  useEffect(() => {
    const interval = setInterval(() => {
      setAngle((prev) => prev + 1);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    function updateRadius() {
      if (window.innerWidth < 640) {
        setResposiveRadius(85); // Small screens
      } else if (window.innerWidth < 1024) {
        setResposiveRadius(110); // Medium screens
      } else {
        setResposiveRadius(145); // Large screens
      }
    }

    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  return (
    <div className="">
      <div className="relative w-72 h-72 max-sm:size-44 rounded-full  border border-gray-400 flex justify-center items-center animate-spin-slow">
        <div className="absolute w-44 h-44 max-sm:size-20 rounded-full border border-orange-400 animate-spin-reverse flex justify-center items-center"></div>
        {teamMembers.map((member, index) => {
          const radius = resposiveRadius;
          const offset = (360 / teamMembers.length) * index;
          const x = radius * Math.cos((angle + offset) * (Math.PI / 180));
          const y = radius * Math.sin((angle + offset) * (Math.PI / 180));
          return (
            <motion.div
              key={member.id}
              className="absolute w-12 h-12 max-sm:size-10 rounded-full border-2  overflow-hidden"
              style={{ transform: `translate(${x}px, ${y}px)` }}
            >
              <img
                src={member.img}
                alt="team"
                className="w-full h-full  object-cover"
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
