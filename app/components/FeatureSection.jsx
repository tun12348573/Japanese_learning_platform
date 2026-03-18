import { features } from "../constants";

const FeatureSection = () => {
  return (
    <section
      id="services"
      className="relative mt-28 border-b border-neutral-800 min-h-[900px]"
    >
      {/* HEADER */}
      <div className="text-center">
        <span className="bg-neutral-900 text-orange-500 rounded-full text-lg font-medium px-4 py-2 uppercase tracking-wide">
          Dịch vụ
        </span>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl mt-12 mb-12 tracking-wide leading-tight font-light">
          Nâng cao tiếng Nhật cùng{" "}
          <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text font-semibold">
            AI Sensei
          </span>
        </h2>
      </div>

      {/* FEATURE LIST — FULL WIDTH */}
      <div className="w-full flex justify-center mt-20 lg:mt-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl w-full px-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 bg-neutral-900/50 rounded-2xl hover:bg-neutral-900/70 transition flex flex-col"
            >
              <div className="h-14 w-14 flex items-center justify-center rounded-full bg-neutral-900 text-orange-500 text-3xl mb-4">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-2">{feature.text}</h3>

              <p className="text-neutral-400 text-lg leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
