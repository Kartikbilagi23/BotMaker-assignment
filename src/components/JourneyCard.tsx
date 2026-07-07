import type { IconType } from "react-icons";

interface JourneyCardProps {
    icon: IconType;
    title: string;
    subtitle: string;
}


const JourneyCard = ({
    icon, title, subtitle,
}: JourneyCardProps) => {
    const Icon = icon;
    return (
        <div className="flex flex-col items-center">

            <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-blue-600">

                <Icon className="text-white text-2xl" />

            </div>

            <h3 className="mt-4 text-red-500 text-sm">
                {title}
            </h3>

            <p className="text-center text-xs text-white">
                {subtitle}
            </p>

        </div>
    )
}
export default JourneyCard;