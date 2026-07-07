interface FeatureProps {
  number: string;
  title: string;
  description: string;
}

const Feature = ({ number, title, description }: FeatureProps) => {
  return (
    <div>
      <span className="text-red-500 font-bold">{number}</span>

      <h3 className="mt-2 text-xl font-semibold text-white">
        {title}
      </h3>

      <p className="mt-2 text-gray-400 text-sm">
        {description}
      </p>
    </div>
  );
};

export default Feature;