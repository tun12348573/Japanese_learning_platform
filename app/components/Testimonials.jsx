import { testimonials } from "../constants";
import user1 from "../assets/profile-pictures/user1.jpg";

const Testimonials = () => {
  return (
    <section id="reviews" className="mt-32 mb-20 tracking-wide">
      <div className="text-center">
        <span className="bg-neutral-900 text-orange-500 rounded-full text-lg font-medium px-4 py-2 uppercase tracking-wide">
          Đánh giá
        </span>

        <h2 className="mb-10 text-3xl sm:text-5xl lg:text-6xl mt-10 tracking-wide">
          Học viên nói gì về{" "}
          <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
            AI Sensei
          </span>
        </h2>
      </div>

      {/* CENTERED CARD GRID */}
      <div className="flex justify-center mt-16 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full px-4">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 min-h-[260px] hover:-translate-y-1 transition"
            >
              <p className="text-neutral-300 text-lg leading-relaxed">
                {item.text}
              </p>

              <div className="flex mt-8 items-center gap-4">
                <img
                  className="w-14 h-14 rounded-full object-cover border border-neutral-700"
                  src={item.image}
                  alt={item.user}
                />
                <div>
                  <h6 className="text-white text-lg font-medium tracking-wide">
                    {item.user}
                  </h6>
                  <span className="text-sm italic text-neutral-500">
                    {item.company}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
