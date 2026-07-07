import JourneyCard from "../components/JourneyCard";
import { journey } from "../data/journey";
const Journey = () => {
  return (
<section className="bg-black py-23">
<h2 className="text-red-500 text-2xl">USER JOURNEY</h2>
<div className="mx-auto max-w-7xl">

<h2 className="text-center michroma-regular text-4xl font-bold text-white">
YOUR PATH TO THE LEAGUE
</h2>
<p className="text-zinc-500">Lorem ipsum dolor sit, amet consectetur adipisicing elit</p>
<div className="mt-16 grid grid-cols-2 gap-10 md:grid-cols-4">

{journey.map(item=>(
<JourneyCard
key={item.id}
{...item}
/>
))}

</div>

</div>

</section>
  )
}

export default Journey