interface EcosystemCardProps {
  title: string;
}

const EcosystemCard = ({ title }: EcosystemCardProps) => {
  return (
    <div className="rounded-lg border border-zinc-700 bg-[#1f1f1f] p-5">
      <h3 className="mb-5 text-sm font-semibold text-white uppercase">
        {title}
      </h3>

      <div className="space-y-3">
        <input
          type="text"
          placeholder="Name"
          className="w-full rounded border border-zinc-700 bg-[#2a2a2a] px-3 py-2 text-sm text-white outline-none"
        />

        <input
          type="text"
          placeholder="Location"
          className="w-full rounded border border-zinc-700 bg-[#2a2a2a] px-3 py-2 text-sm text-white outline-none"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full rounded border border-zinc-700 bg-[#2a2a2a] px-3 py-2 text-sm text-white outline-none"
        />

        <button className="w-full rounded bg-red-500 py-2 font-semibold text-white transition hover:bg-red-600">
          SIGN UP
        </button>
      </div>
    </div>
  );
};

export default EcosystemCard;