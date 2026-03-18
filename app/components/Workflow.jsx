import { CheckCircle2 } from "lucide-react";
import { checklistItems } from "../constants";
import Image from "next/image";

const Workflow = () => {
  return (
    <section id="workflow" className="mt-32 pb-20">
      <div className="text-center">
        <span className="bg-neutral-900 text-orange-500 rounded-full text-lg font-medium px-4 py-2 uppercase tracking-wide">
          Quy trình
        </span>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl mt-10 mb-10 tracking-wide">
          Quy trình học tiếng Nhật với{" "}
          <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
            AI Sensei
          </span>
        </h2>
      </div>

      <div className="flex flex-wrap justify-center mt-20 max-w-6xl mx-auto px-4">
        {/* Cột trái (Ảnh) */}
        <div className="w-full lg:w-1/2 flex justify-center mb-10 lg:mb-0">
          <div className="bg-neutral-900 rounded-3xl h-[340px] w-full max-w-[480px] flex items-center justify-center">
            <Image
              src="/assets/OIP.webp"
              alt="logo"
              width={2000}
              height={2000}
              className="object-contain rounded-2xl"
            />
          </div>
        </div>

        {/* Cột phải – Checklist */}
        <div className="pt-4 w-full lg:w-1/2">
          {checklistItems.map((item, index) => (
            <div key={index} className="flex items-start mb-10">
              <div className="mx-4 bg-neutral-900 h-12 w-12 p-2 flex justify-center items-center rounded-full text-orange-500">
                <CheckCircle2 />
              </div>
              <div>
                <h5 className="text-2xl font-semibold mb-2">{item.title}</h5>
                <p className="text-neutral-500 text-lg leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
