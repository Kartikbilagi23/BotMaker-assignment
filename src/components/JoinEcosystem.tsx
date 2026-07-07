import EcosystemCard from "./EcosystemCard";
import { ecosystem } from "../data/ecosystem";

const JoinEcosystem = () => {
  return (
    <section className="bg-black py-20">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="mb-10 text-4xl font-bold uppercase text-white">
          Join The Ecosystem
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {ecosystem.map((item) => (
            <EcosystemCard
              key={item.id}
              title={item.title}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default JoinEcosystem;