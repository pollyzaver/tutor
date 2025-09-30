import { motion } from "framer-motion";
import { Star, TrendingUp, Heart } from "lucide-react";
import { useState } from "react";
import { FaTelegramPlane, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import Portrait from "../assets/image.png";
import "../index.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function LandingPage() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [subject, setSubject] = useState("Математика");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const TELEGRAM_BOT_TOKEN = "8311587625:AAHVbfQQacAm16yMvdhn0jwB9uZQqIQJvfk";
    const TELEGRAM_CHAT_ID = "786096084";

    const text = `📜 Новая заявка на урок!\n👤 Имя: ${name}\n📱 Контакт: ${contact}\n📚 Предмет: ${subject}`;

    try {
      await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text,
        }),
      });

      alert("✅ Заявка отправлена! Я свяжусь с вами в Telegram.");
      setName("");
      setContact("");
      setSubject("Математика");
    } catch (error) {
      alert("❌ Ошибка при отправке. Попробуйте позже.");
      console.error(error);
    }
  };

return (
    <div className="font-poppins text-[#3e3e3e] bg-[#faf7f3]">
      <section className="bg-gradient-to-r from-[#f4ebe4] to-[#fefcfb] min-h-[90vh] flex items-center justify-center px-6">
        <div className="grid md:grid-cols-2 items-center gap-12 max-w-6xl">
          {/* Текстовая часть */}
          <div className="text-center md:text-left">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold text-[#6a4c3b] mb-4 leading-tight"
            >
              Учу понятно и с заботой ☕
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg md:text-xl text-[#5a524b] mb-6 leading-relaxed"
            >
              Привет! Я <span className="text-[#6a4c3b] font-semibold">Полина</span>, мне{" "}
              <span className="text-[#6a4c3b] font-semibold">19 лет</span>.  
              Уже <span className="font-semibold text-[#6a4c3b]">5 лет</span> помогаю школьникам
              по математике и немецкому разбираться в сложных темах без стресса.  
              Учусь на <span className="bg-[#ede4dc] px-2 py-0.5 rounded-lg">технической специальности</span>  
              в РТУ МИРЭА, закончила лингвистическую гимназию с золотой медалью,  
              набрала <span className="text-[#6a4c3b] font-semibold">97 баллов</span> на ЕГЭ по математике  
              и имею сертификат <span className="bg-[#ede4dc] px-2 py-0.5 rounded-lg">DSD II (C1)</span> по немецкому языку.
            </motion.p>
            <motion.a
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              href="#contact-form"
              className="inline-block px-8 py-4 bg-[#6a4c3b] text-white rounded-xl text-lg shadow-md hover:bg-[#5c3d30] transition"
            >
              Бесплатный пробный урок
            </motion.a>
          </div>

          {/* Иллюстрация */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-full max-w-lg mx-auto"
          >
            <img
              src={Portrait}
              alt="Иллюстрация Полины"
              className="w-full h-auto rounded-2xl shadow-lg"
            />
          </motion.div>
        </div>
      </section>

            {/* WHY ME SECTION */}
      <section className="py-20 px-6 bg-[#fefaf6] text-center">
        <h2 className="text-4xl font-semibold text-[#6a4c3b] mb-10">Почему выбирают меня?</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="p-6 bg-[#ede4dc] rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-bold text-[#5c3d30] mb-3">Опыт с 14 лет</h3>
            <p className="mb-4">Накопленный за 5 лет опыт позволяет мне объяснять сложные темы максимально просто.</p>

            <img
              src="/res.png"
              alt="Сертификат DSD II (C1)"
              className="max-w-[250px] mx-auto rounded-lg shadow border border-[#d4c4ba] hover:shadow-md transition cursor-pointer"
            />
          </div>

          {/* Сертификат */}
          <div className="p-6 bg-[#ede4dc] rounded-2xl shadow hover:shadow-lg transition flex flex-col items-center">
            <h3 className="text-2xl font-bold text-[#5c3d30] mb-3">Сертификат C1</h3>
            <p className="mb-4">DSD II (C1) подтверждает мой высокий уровень немецкого и даёт мне право обучать ему эффективно.</p>
            
            <img
              src="/cert.png"
              alt="Сертификат DSD II (C1)"
              onClick={() => setIsModalOpen(true)}
              className="max-w-[250px] mx-auto rounded-lg shadow border border-[#d4c4ba] hover:shadow-md transition cursor-pointer"
            />
            <p className="mt-2 text-sm text-[#6a4c3b]">Нажмите, чтобы посмотреть сертификат</p>
          </div>

          <div className="p-6 bg-[#ede4dc] rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-bold text-[#5c3d30] mb-3">Дружелюбный подход</h3>
            <p className="mb-4">Общаюсь с учеником на равных, создаю атмосферу доверия, где не страшно задавать вопросы.</p>

            <img
              src="/pod.png"
              alt="Сертификат DSD II (C1)"
              className="max-w-[250px] mx-auto rounded-lg shadow border border-[#d4c4ba] hover:shadow-md transition cursor-pointer"
            />
          </div>

        </div>

        {/* Модальное окно с PDF */}
        {isModalOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <div
              className="bg-white rounded-lg shadow-lg max-w-4xl w-full h-[90vh] relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-2 right-2 text-gray-600 hover:text-black text-2xl z-10"
              >
                &times;
              </button>
              <iframe
                src="/dsd-certificate.pdf"
                title="Сертификат DSD II (C1)"
                className="w-full h-full border-0"
              ></iframe>
            </div>
          </div>
        )}
      </section>

      {/* SUBJECTS SECTION */}
      <section className="bg-[#f4ebe4] py-20 px-6">
        <h2 className="text-4xl font-semibold text-center text-[#6a4c3b] mb-10">Что я преподаю</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Математика */}
          <div className="p-8 bg-white shadow-lg rounded-3xl hover:shadow-xl transition border border-[#e4d8cf]">
            <div className="flex items-center mb-3">
              {/* Иконка калькулятора */}
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="#6a4c3b">
                <rect x="5" y="3" width="14" height="18" rx="2" ry="2" strokeWidth={2} />
                <line x1="9" y1="7" x2="15" y2="7" strokeWidth={2} />
                <line x1="9" y1="11" x2="9" y2="11" strokeWidth={2} />
                <line x1="13" y1="11" x2="13" y2="11" strokeWidth={2} />
                <line x1="9" y1="15" x2="9" y2="15" strokeWidth={2} />
                <line x1="13" y1="15" x2="13" y2="15" strokeWidth={2} />
              </svg>
              <h3 className="text-2xl font-bold text-[#5c3d30]">Математика</h3>
            </div>
            <p className="text-[#4a403b]">
              6–9 класс: помощь с домашними заданиями, объяснение сложных тем, подготовка к контрольным и экзаменам.
            </p>
          </div>

          {/* Немецкий */}
          <div className="p-8 bg-white shadow-lg rounded-3xl hover:shadow-xl transition border border-[#e4d8cf]">
            <div className="flex items-center mb-3">
              {/* Иконка книги */}
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="#6a4c3b">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4a2 2 0 00-2-2H5a2 2 0 00-2 2v16a2 2 0 002 2h5a2 2 0 002-2v-2m0-12h7a2 2 0 012 2v12a2 2 0 01-2 2h-7" />
              </svg>
              <h3 className="text-2xl font-bold text-[#5c3d30]">Немецкий</h3>
            </div>
            <p className="text-[#4a403b]">
              С нуля, школьная программа, разговорная практика. Готовлю к экзаменам A1–B1.
            </p>
          </div>

        </div>
      </section>

      {/* RESULTS SECTION */}
      <section className="py-20 px-6 bg-[#fefaf6] text-center">
        <h2 className="text-4xl font-semibold text-[#6a4c3b] mb-10">
          Какие результаты ждут ваших детей?
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Карточка 1 */}
          <div className="p-8 bg-[#ede4dc] rounded-2xl shadow hover:shadow-lg transition flex flex-col items-center space-y-4">
            <Star className="w-12 h-12 text-[#5c3d30]" />
            <h3 className="text-2xl font-bold text-[#5c3d30]">Уверенность в себе</h3>
            <p className="text-[#4a403b]">
              Ребёнок перестанет бояться ошибок и будет спокойно отвечать на уроках.
            </p>
          </div>

          {/* Карточка 2 */}
          <div className="p-8 bg-[#ede4dc] rounded-2xl shadow hover:shadow-lg transition flex flex-col items-center space-y-4">
            <TrendingUp className="w-12 h-12 text-[#5c3d30]" />
            <h3 className="text-2xl font-bold text-[#5c3d30]">Рост оценок</h3>
            <p className="text-[#4a403b]">
              Системные занятия быстро отражаются на дневнике — без зубрёжки.
            </p>
          </div>

          {/* Карточка 3 */}
          <div className="p-8 bg-[#ede4dc] rounded-2xl shadow hover:shadow-lg transition flex flex-col items-center space-y-4">
            <Heart className="w-12 h-12 text-[#5c3d30]" />
            <h3 className="text-2xl font-bold text-[#5c3d30]">Любовь к предмету</h3>
            <p className="text-[#4a403b]">
              Дети начинают ждать уроков, потому что они интересные и понятные.
            </p>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section className="py-20 px-6 bg-[#f4ebe4] text-center">
        <h2 className="text-4xl font-semibold mb-6 text-[#6a4c3b]">Формат и цены</h2>
        <ul className="text-lg space-y-4 text-[#4a403b]">
          <li><span className="font-semibold">Индивидуальные уроки:</span> от 900 ₽/час</li>
          <li><span className="font-semibold">Мини-группы (2–3 ученика):</span> 700 ₽/час с каждого</li>
          <li><span className="font-semibold">Онлайн:</span> Google meet + интерактивная доска Miro</li>
        </ul>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="bg-[#faf7f3] py-20 px-6">
        <h2 className="text-4xl font-semibold text-center text-[#6a4c3b] mb-10">
          Отзывы
        </h2>

        <div className="max-w-4xl mx-auto">
          <Slider
            dots={true}
            infinite={true}
            speed={600}
            slidesToShow={2}
            slidesToScroll={1}
            autoplay={true}
            autoplaySpeed={5000}
          >
            <div className="p-6 bg-white shadow-md rounded-2xl border border-[#e4d8cf]">
              <p className="italic mb-4 text-[#4a403b]">
                “Полиночка, огромное спасибо 😍 Вы наша звезда 😇 Давид алгебру сдал на 4, итоговая 4 🤩 Спасибо — это Ваша заслуга! Начал заниматься, итоговая шла с натяжкой на 3, общий балл был 2.65 или 2.75, а за такой срок — вот 4 ❤️”
              </p>
              <p className="font-semibold text-[#5c3d30]">— мама ученика 7 класса</p>
            </div>

            <div className="p-6 bg-white shadow-md rounded-2xl border border-[#e4d8cf]">
              <p className="italic mb-4 text-[#4a403b]">
                “Полина, спасибо вам большое! Немецкий наконец перестал быть страшным, сын ждёт уроков с интересом! Говорит, очень нравится, что всё интерактивно”
              </p>
              <p className="font-semibold text-[#5c3d30]">— Ирина, мама ученика 6 класса</p>
            </div>

            <div className="p-6 bg-white shadow-md rounded-2xl border border-[#e4d8cf]">
              <p className="italic mb-4 text-[#4a403b]">
                “Мне очень нравится ваш подход, она лучшая в классе теперь по математике 👍🏻 Связь с вами не хочу терять)”
              </p>
              <p className="font-semibold text-[#5c3d30]">— мама ученицы 9 класса</p>
            </div>

            <div className="p-6 bg-white shadow-md rounded-2xl border border-[#e4d8cf]">
              <p className="italic mb-4 text-[#4a403b]">
                “Очень благодарны за занятия! Математика стала понятной, оценки выросли, а главное — появился интерес к предмету.”
              </p>
              <p className="font-semibold text-[#5c3d30]">— родители ученицы 8 класса</p>
            </div>

            <div className="p-6 bg-white shadow-md rounded-2xl border border-[#e4d8cf]">
              <p className="italic mb-4 text-[#4a403b]">
                “За полгода занятий дочь перешла с тройки на твёрдую четвёрку по немецкому, обожает ваши занятия, особенно уроки с разборами любимых песен.”
              </p>
              <p className="font-semibold text-[#5c3d30]">— мама ученицы 7 класса</p>
            </div>

            <div className="p-6 bg-white shadow-md rounded-2xl border border-[#e4d8cf]">
              <p className="italic mb-4 text-[#4a403b]">
                “Блин, было очень комфортно занматься и самое главное полезно. Легко и понятно давался материал, мне не особобо хорошо даются языки, но всё было супер. Спасибо большое 💞”
              </p>
              <p className="font-semibold text-[#5c3d30]">— ученица 10 класса</p>
            </div>
          </Slider>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact-form" className="py-20 px-6 max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-semibold mb-6 text-[#6a4c3b]">Оставьте заявку</h2>
        <p className="mb-6 text-[#4a403b]">
          Заполните форму, и я свяжусь с вами в Telegram или WhatsApp
        </p>
        <form onSubmit={handleSubmit} className="bg-[#f4ebe4] shadow-lg rounded-2xl p-8 space-y-4 border border-[#e4d8cf]">
          <input
            type="text"
            placeholder="Ваше имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border border-[#d4c4ba] rounded-xl p-3 focus:ring-2 focus:ring-[#6a4c3b]"
          />
          <input
            type="text"
            placeholder="Ваш Telegram или WhatsApp"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
            className="w-full border border-[#d4c4ba] rounded-xl p-3 focus:ring-2 focus:ring-[#6a4c3b]"
          />
          <div className="w-full">
            <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                className="w-full border border-[#d4c4ba] rounded-xl p-3 bg-white text-[#4a403b] focus:ring-2 focus:ring-[#6a4c3b] appearance-none"
            >
                <option value="Математика">Математика</option>
                <option value="Немецкий">Немецкий</option>
                <option value="Оба предмета">Оба предмета</option>
            </select>
            </div>

          <button
            type="submit"
            className="w-full bg-[#6a4c3b] text-white py-3 rounded-xl text-lg hover:bg-[#5c3d30] transition"
          >
            Отправить заявку
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#ede4dc] py-10 px-6 text-center">
        <div className="flex justify-center space-x-6 text-[#6a4c3b] text-xl">
          <a href="https://t.me/polly_zaver" target="_blank" rel="noopener noreferrer" className="hover:text-[#5c3d30]">
            <FaTelegramPlane />
          </a>
          <a href="https://wa.me/89501893557" target="_blank" rel="noopener noreferrer" className="hover:text-[#5c3d30]">
            <FaWhatsapp />
          </a>
          <a href="mailto:pollyzaver777@gmail.com" className="hover:text-[#5c3d30]">
            <FaEnvelope />
          </a>
        </div>
        <p className="mt-4 text-sm text-[#6a4c3b]">© {new Date().getFullYear()} Полина — Онлайн-репетитор</p>
      </footer>
    </div>
  );
}
