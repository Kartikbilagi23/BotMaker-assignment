import { advantages } from "../data/adv"
import leaderboard from "../assets/images/leed.png"

const whyregister = () => {
    return (
        <div className="bg-[#222]">
        <h2 className="font-bold text-3xl text-red-400 michroma-regular">WHY REGISTER?</h2>
        <h2 className="font-bold text-3xl text-white michroma-regular">THE LEAGUE ADVANTAGES</h2>
        <div className="grid lg:grid-cols-2 gap-10">
            <div className="flex flex-col justify-around">
                {advantages.map(item => (
                    <div className="flex gap-4 mb-8">

                        <item.icon className="text-red-500 text-5xl" />

                        <div>

                            <h3 className="text-white text-2xl font-semibold">
                                {item.title}
                            </h3>

                            <p className="text-gray-400 text-sm">
                                {item.desc}
                            </p>

                        </div>

                    </div>
                ))}

            </div>

            <div>

                <img
                    src={leaderboard}
                    className="mx-auto h-[522px]"
                />

            </div>

        </div>
        </div>
    )
}

export default whyregister