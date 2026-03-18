import { CheckCircle2 } from "lucide-react";
import { pricingOptions } from "../constants";

const Pricing = () => {
  return (
    <section id="courses" className="mt-32 mb-28 tracking-wide">
      <div className="text-center mb-16">
        <span className="bg-neutral-900 text-orange-500 rounded-full text-lg font-medium px-5 py-2 uppercase tracking-wide inline-block">
          Khóa học
        </span>
      </div>

      <div className="flex flex-wrap justify-center">
        {pricingOptions.map((option, index) => (
          <div key={index} className="w-full sm:w-1/2 lg:w-1/3 p-4">
            <div
              className="
              p-10 border border-neutral-700 rounded-2xl 
              hover:border-orange-600 hover:shadow-xl 
              transition-all duration-300 bg-neutral-950
            "
            >
              {/* TITLE */}
              <p className="text-3xl font-semibold mb-6 flex items-center justify-center">
                {option.title}

                {option.title === "Khóa N4 Pro" && (
                  <span
                    className="
                    bg-gradient-to-r from-orange-400 to-red-400 
                    text-transparent bg-clip-text 
                    text-lg ml-2 font-medium
                  "
                  >
                    (Khóa nổi bật)
                  </span>
                )}
              </p>

              {/* PRICE */}
              <p className="mb-4 text-center">
                <span className="text-3xl font-semibold tracking-tight">
                  {option.price}
                </span>
              </p>

              {/* FEATURES */}
              <ul className="space-y-5">
                {option.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle2 className="text-orange-500" />
                    <span className="ml-3 text-lg">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* BUTTON */}
              <a
                href="/sign-in"
                className="
                  inline-flex justify-center items-center 
                  w-full h-12 mt-14 text-lg font-medium
                  border border-orange-600 rounded-lg 
                  hover:bg-orange-700 hover:border-orange-700 
                  transition-all duration-300
                "
              >
                Đăng ký học ngay
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
