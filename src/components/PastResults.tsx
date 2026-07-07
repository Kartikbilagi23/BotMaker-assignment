interface PastResultsProps{
  title:string,
  description:string
}

const PastResults=({
  title,
  description,
}:PastResultsProps)=>{
  return (
    <div className="rounded-lg border border-zinc-700 bg-[#222] p-4 h-full">
      <h3 className="text-white font-semibold">{title}</h3>
      <p className="text-gray-500">{description}</p>
    </div>
  )
}

export default PastResults