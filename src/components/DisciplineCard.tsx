interface DisciplineCardProps {
    title: string;
    image: string;
}
const DisciplineCard = ({
    title, image
}: DisciplineCardProps) => {
    return (
            <div className="overflow-hidden rounded-lg border-zinc-500 border-2 backdrop-blur-2xl">
                <img
                    src={image}
                    className="h-40 w-full object-cover transition duration-500 hover:scale-110"
                />
                <div className=" backdrop-blur-2xl p-3"></div>
                <h3 className="text-white">{title}</h3>
            </div>
    )
}
export default DisciplineCard;
