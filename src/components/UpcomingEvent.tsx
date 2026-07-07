interface EventCardProps{
    title:string,
    category:string,
    location:string,
    date:string,
}
const EventCard=({
  title,
  date,category,
}:EventCardProps)=>{
  return (
    <div className="rounded-lg border-zinc-700 bg-[#222] p-3">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <div className="mt-2 flex justify-between text-sm text-gray-400">
        <span>{date}</span>
        <span>{category}</span>
      </div>
      <button className="mt-4 w-full rounded bg-red-400
      py-2 font-semibold text-white transition hover:bg-red-500
      ">REGISTER</button>
    </div>
  )
}

export default EventCard