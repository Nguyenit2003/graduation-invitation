import { motion } from "framer-motion";
import { useState } from "react";
import bannerImg from "../assets/banner.png";

interface HeroProps {
  onStart: () => void;
  setGuestName: (name: string) => void;
}

export default function Hero({ onStart, setGuestName }: HeroProps) {
  const [name, setName] = useState("");

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      {/* Background */}
      <div
        className="absolute inset-0 bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${bannerImg})`,
          backgroundSize: "cover",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Hạt sáng */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-yellow-300"
            initial={{
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 50,
              opacity: 0,
            }}
            animate={{
              y: -100,
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 8 + Math.random() * 8,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Card */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9,
          y: 30,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: [0, -8, 0],
        }}
        transition={{
          duration: 0.8,
          y: {
            duration: 4,
            repeat: Infinity,
          },
        }}
        className="
          absolute
          top-[72%]
          md:top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          z-10
          w-[92%]
          max-w-lg
        "
      >
        <div
          className="
            relative
            overflow-hidden
            rounded-3xl
            border
            border-white/20
            bg-gradient-to-b
            from-white/20
            to-white/5
            backdrop-blur-2xl
            p-8
            text-center
            text-white
            shadow-[0_0_50px_rgba(255,255,255,0.15)]
          "
        >
          {/* Ánh sáng vàng */}
          <div
            className="
              absolute
              inset-0
              bg-gradient-to-r
              from-yellow-400/10
              via-transparent
              to-yellow-400/10
            "
          />

          <p
            className="
              relative
              text-xs
              uppercase
              tracking-[8px]
              text-white/70
            "
          >
            Graduation Invitation
          </p>

          <h2
            className="
              relative
              mt-5
              text-4xl
              md:text-5xl
              font-extrabold
              bg-gradient-to-r
              from-yellow-300
              via-yellow-100
              to-yellow-400
              bg-clip-text
              text-transparent
            "
          >
            Trương Minh Nguyên
          </h2>

          <p className="relative mt-5 text-white/85 leading-8">
            Trân trọng kính mời bạn tham dự
            <br />
            lễ tốt nghiệp của tớ
          </p>

          {/* Input tên */}
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nhập tên của bạn..."
            className="
              relative
              mt-6
              w-full
              rounded-2xl
              px-5
              py-4
              bg-white/90
              text-black
              placeholder:text-gray-500
              outline-none
              border
              border-white/50
            "
          />

          {/* Button */}
          <motion.button
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
            onClick={() => {
              if (!name.trim()) {
                alert("Vui lòng nhập tên của bạn");
                return;
              }

              setGuestName(name);
              onStart();
            }}
            className="
              relative
              mt-8
              w-full
              py-4
              rounded-2xl
              bg-gradient-to-r
              from-yellow-400
              to-yellow-600
              text-black
              font-bold
              text-lg
              shadow-[0_0_40px_rgba(250,204,21,0.5)]
              transition-all
            "
          >
            MỞ THƯ MỜI ✨
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
