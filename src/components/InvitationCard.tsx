import { useEffect, useState } from "react";

interface Props {
  guestName: string;
}

export default function InvitationCard({ guestName }: Props) {
  const targetDate = new Date("2026-06-27T08:00:00");

  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const diff = targetDate.getTime() - Date.now();

      if (diff <= 0) {
        setCountdown({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
        return;
      }

      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);
  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-br
        from-black
        via-[#0f0f0f]
        to-[#1a1a1a]
        py-10
        px-4
        "
    >
      <div
        className="
          max-w-4xl
          mx-auto
          bg-[#111111]
          rounded-[40px]
          shadow-[0_0_60px_rgba(212,175,55,0.25)]
          border-2
          border-[#D4AF37]
          p-8 md:p-12
        "
      >
        <div className="text-center mb-6 text-[#D4AF37] text-3xl">✦ ✦ ✦</div>
        {/* Header */}
        <div className="text-center">
          <p
            className="uppercase tracking-[8px] text-[#D4AF37]
           text-sm"
          >
            Graduation Ceremony
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-4 text-[#FFD700]">
            🎓 THƯ MỜI
          </h1>

          <div className="w-32 h-1 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] mx-auto mt-4 rounded-full" />
        </div>

        {/* Guest Name */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-lg">Trân trọng kính gửi</p>

          <h2
            className="
              mt-4
              text-6xl md:text-7xl
              drop-shadow-[0_0_20px_rgba(255,215,0,0.5)]
              font-extrabold
              bg-gradient-to-r
              from-[#FFD700]
              via-[#FFF4B0]
              to-[#D4AF37]
              bg-clip-text
              text-transparent
            "
          >
            {guestName}
          </h2>
        </div>

        {/* Message */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold mb-4 text-[#FFD700]">💌 Lời mời</h3>

          <p className="text-gray-300 leading-8 max-w-2xl mx-auto">
            Sự hiện diện của bạn là niềm vinh hạnh lớn lao đối với Nguyên trong
            ngày đánh dấu cột mốc quan trọng của cuộc đời. Trân trọng kính mời
            bạn đến tham dự buổi lễ tốt nghiệp cùng Nguyên.
          </p>
        </div>

        {/* Countdown */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold mb-6 text-[#FFD700]">
            ⏳ Đếm ngược đến ngày lễ
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-gradient-to-b from-[#1f1f1f] to-[#121212] border border-[#D4AF37] rounded-2xl p-5 shadow-lg">
              <div className="text-4xl font-bold text-[#FFD700]">
                {countdown.days}
              </div>
              <p className="mt-2 text-gray-400">Ngày</p>
            </div>

            <div className="bg-gradient-to-b from-[#1f1f1f] to-[#121212] border border-[#D4AF37] rounded-2xl p-5 shadow-lg">
              <div className="text-4xl font-bold text-[#FFD700]">
                {countdown.hours}
              </div>
              <p className="mt-2 text-gray-400">Giờ</p>
            </div>

            <div className="bg-gradient-to-b from-[#1f1f1f] to-[#121212] border border-[#D4AF37] rounded-2xl p-5 shadow-lg">
              <div className="text-4xl font-bold text-[#FFD700]">
                {countdown.minutes}
              </div>
              <p className="mt-2 text-gray-400">Phút</p>
            </div>

            <div className="bg-gradient-to-b from-[#1f1f1f] to-[#121212] border border-[#D4AF37] rounded-2xl p-5 shadow-lg">
              <div className="text-4xl font-bold text-[#FFD700]">
                {countdown.seconds}
              </div>
              <p className="mt-2 text-gray-400">Giây</p>
            </div>
          </div>
        </div>

        {/* Event Info */}
        <div className="grid md:grid-cols-3 gap-4 mt-12">
          <div className="bg-[#181818] border border-[#D4AF37]/30 p-6 rounded-2xl text-center">
            <div className="text-4xl mb-3">📅</div>
            <p className="font-semibold text-white">27/06/2026</p>
          </div>

          <div className="bg-[#181818] border border-[#D4AF37]/30 p-6 rounded-2xl text-center">
            <div className="text-4xl mb-3">🕗</div>
            <p className="font-semibold text-white">15:00</p>
          </div>

          <div className="bg-[#181818] border border-[#D4AF37]/30 p-6 rounded-2xl text-center">
            <div className="text-4xl mb-3">📍</div>
            <p className="font-semibold text-white">Đại học Thủ Dầu Một</p>
          </div>
        </div>

        {/* Google Maps */}
        <a
          href="https://maps.google.com/?q=Đại học Thủ Dầu Một"
          target="_blank"
          rel="noreferrer"
          className="
            mt-10
            block
            text-center
            bg-gradient-to-r
            from-[#D4AF37]
            to-[#FFD700]
            text-black
            hover:opacity-90
            py-4
            rounded-2xl
            font-semibold
            transition
          "
        >
          🗺️ Xem đường đi trên Google Maps
        </a>

        {/* Contact */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-center mb-6 text-[#FFD700]">
            📱 Liên hệ
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            <a
              href="tel:0909123456"
              className="
                bg-[#181818]
                border border-[#D4AF37]/30
                text-[#FFD700]
                p-5
                rounded-2xl
                text-center
                hover:bg-gray-200
                transition
              "
            >
              ☎️ 0987926931
            </a>

            <a
              href="https://www.facebook.com/minhnguyenit1603"
              target="_blank"
              rel="noreferrer"
              className="
                bg-[#181818]
                border border-[#D4AF37]/30
                text-[#FFD700]
                p-5
                rounded-2xl
                text-center
                hover:bg-blue-200
                transition
              "
            >
              💙 Facebook
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-lg font-semibold text-[#FFD700]">
            🌟 Rất hân hạnh được đón tiếp 🌟
          </p>
          <div className="text-center mt-6 text-[#D4AF37] text-3xl">✦ ✦ ✦</div>
        </div>
      </div>
    </div>
  );
}
