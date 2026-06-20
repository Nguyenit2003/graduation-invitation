import { motion } from "framer-motion";
import { useEffect } from "react";

interface Props {
  onFinish: () => void;
}

const data = [
  {
    year: "Năm 1",
    text: "Bước chân đầu tiên vào giảng đường, làm quen với môi trường đại học.",
    images: ["/year1-1.jpg", "/year1-2.jpg", "/year1-3.jpg"],
  },

  {
    year: "Năm 2",
    text: "Bắt đầu học các môn chuyên ngành và tham gia nhiều hoạt động hơn.",
    images: ["./year2-1.jpg", "/year2-2.jpg", "/year2-3.jpg"],
  },

  {
    year: "Năm 3",
    text: "Thực hiện đồ án, dự án nhóm và những trải nghiệm đáng nhớ.",
    images: ["/year3-1.jpg", "/year3-2.JPG", "/year3-3.jpg"],
  },

  {
    year: "Năm 4",
    text: "Hoàn thành khóa luận tốt nghiệp và chuẩn bị bước sang hành trình mới.",
    images: ["/year4-1.jpg", "/year4-2.jpg", "/year4-3.jpg"],
  },
];

export default function Timeline({ onFinish }: Props) {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  return (
    <div className="bg-slate-950 text-white min-h-screen py-20 px-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center mb-20"
      >
        <h1 className="text-4xl md:text-6xl font-bold">
          🎓 Hành Trình Đại Học
        </h1>

        <p className="mt-5 text-gray-300 max-w-2xl mx-auto">
          Mỗi tấm ảnh là một kỷ niệm, mỗi năm học là một dấu mốc trong hành
          trình trưởng thành của Nguyên và tất nhiên có các cậu các kỷ niệm này
          mới trở nên có ý nghĩa!
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto relative">
        {/* Timeline Line */}
        <div
          className="
            hidden md:block
            absolute
            left-1/2
            top-0
            bottom-0
            w-1
            bg-gradient-to-b
            from-yellow-400
            via-yellow-500
            to-yellow-600
            -translate-x-1/2
          "
        />

        {data.map((item, index) => (
          <div
            key={index}
            className="
              relative
              mb-24
            "
          >
            {/* Dot */}
            <div
              className="
                hidden md:flex
                absolute
                left-1/2
                top-6
                -translate-x-1/2
                w-6
                h-6
                rounded-full
                bg-yellow-400
                border-4
                border-slate-950
                z-20
              "
            />

            <motion.div
              initial={{
                opacity: 0,
                y: 100,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
              }}
              viewport={{ once: true }}
              className="
                bg-white/5
                backdrop-blur-md
                border
                border-white/10
                rounded-3xl
                p-6
                md:p-8
              "
            >
              <h2 className="text-4xl font-bold text-yellow-400">
                {item.year}
              </h2>

              <p className="mt-4 text-gray-300 leading-8">{item.text}</p>

              {/* Images */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
                {item.images.map((img, imgIndex) => (
                  <motion.img
                    key={imgIndex}
                    src={img}
                    alt=""
                    initial={{
                      opacity: 0,
                      y: 80,
                      scale: 0.95,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    transition={{
                      duration: 0.8,
                      delay: imgIndex * 0.2,
                    }}
                    viewport={{ once: true }}
                    className="
                      w-full
                      h-72
                      object-cover
                      rounded-3xl
                      shadow-2xl
                      hover:scale-105
                      transition
                    "
                  />
                ))}
              </div>
            </motion.div>
          </div>
        ))}

        {/* Graduation */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1,
          }}
          viewport={{ once: true }}
          className="
            text-center
            mt-32
          "
        >
          <div className="text-8xl mb-6">🎓</div>

          <h2 className="text-5xl font-bold">TỐT NGHIỆP</h2>

          <p className="mt-6 text-gray-300 text-lg max-w-xl mx-auto">
            Một hành trình khép lại, một chặng đường mới bắt đầu. Cảm ơn những
            người thân, gia đình và bạn bè đã đồng hành cùng Nguyên trong xuất
            chặng đường này!
          </p>

          <motion.button
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
            onClick={onFinish}
            className="
              mt-10
              px-10
              py-5
              rounded-full
              bg-gradient-to-r
              from-yellow-400
              to-yellow-600
              text-black
              font-bold
              text-lg
              shadow-[0_0_30px_rgba(250,204,21,0.4)]
            "
          >
            XEM THƯ MỜI ✨
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
