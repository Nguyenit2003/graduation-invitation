import { useState } from "react";
import { motion } from "framer-motion";

interface Props {
  onSubmit: (name: string) => void;
}

export default function GuestForm({ onSubmit }: Props) {
  const [name, setName] = useState("");

  const handleSubmit = () => {
    if (!name.trim()) return;
    onSubmit(name);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#312e81] to-[#581c87] flex items-center justify-center px-4">
      {/* Glow Background */}
      <div className="absolute w-[500px] h-[500px] bg-yellow-500/20 rounded-full blur-[120px]" />
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-pink-500/20 rounded-full blur-[120px]" />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="
          relative
          z-10
          w-full
          max-w-lg
        "
      >
        <div
          className="
            bg-white/10
            backdrop-blur-2xl
            border
            border-white/20
            rounded-[32px]
            p-10
            text-center
            text-white
            shadow-[0_0_50px_rgba(255,255,255,0.15)]
          "
        >
          {/* Icon */}
          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="text-6xl mb-4"
          >
            🎓
          </motion.div>

          <p className="uppercase tracking-[8px] text-white/60 text-xs">
            Graduation Ceremony
          </p>

          <h1 className="text-4xl font-bold mt-4">Welcome Guest</h1>

          <p className="mt-4 text-white/80 leading-7">
            Vui lòng nhập tên của bạn để mở thư mời cá nhân hóa
          </p>

          {/* Input */}
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nhập họ và tên của bạn..."
            className="
              mt-8
              w-full
              p-4
              rounded-2xl
              bg-white/10
              border
              border-white/20
              outline-none
              text-white
              placeholder:text-white/50
              focus:border-yellow-400
            "
          />

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            className="
              mt-6
              w-full
              py-4
              rounded-2xl
              bg-gradient-to-r
              from-yellow-400
              to-yellow-600
              text-black
              font-bold
              text-lg
              shadow-[0_0_40px_rgba(250,204,21,0.4)]
            "
          >
            MỞ THIỆP MỜI ✨
          </motion.button>

          <p className="mt-6 text-sm text-white/50">📅 27.06.2026</p>
        </div>
      </motion.div>
    </div>
  );
}
