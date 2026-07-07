import type { IconType } from "react-icons"
interface CategoryCardProps {
  id:number,
  icon: IconType,
  title: string,
  desc: string
}
const CategoryCard=({
  title, desc, icon,
}: CategoryCardProps) => {
  const Icon = icon;
  return (
    <div className="rounded-lg border border-zinc-700 bg-[#222] p-6 transition hover:border-yellow-500">
      <Icon className="text-4xl text-yellow-400" />
      <h3 className="mt-5 font-bold text-white">{title}</h3>
      <p className="mt-3 text-sm text-gray-400">{desc}</p>
      <span className="mt-5 inline-block text-sm font-semibold text-red-500">
        LEARN MORE →
      </span>
    </div>
  )
}

export default CategoryCard