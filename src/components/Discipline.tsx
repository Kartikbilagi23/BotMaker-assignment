import DisciplineCard from "./DisciplineCard";
import { disciplines } from "../data/discipline";
import blackbg from "../assets/images/blackbg.avif"
const Disciplines = () => {
  return (
    <section
    style={{backgroundImage:`url(${blackbg})`}}
    className="bg-[#111] py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-left">
        <p className="text-sm uppercase michroma-regular text-red-500">Sports</p>

        <h2 className="mb-8 text-4xl michroma-regular font-bold text-white">
          Competition Disciplines
        </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {disciplines.map((item) => (
            <DisciplineCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Disciplines