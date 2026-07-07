import {events} from "../data/events";
import LiveNow from "./LiveNow";
import PastResults from "./PastResults";
import UpcomingEvent from "./UpcomingEvent";
import compbg from "../assets/images/compbg.png"

const Events = () => {
  return (
    <section>
      <div style={{backgroundImage:`url(${compbg})`}} className="bg-[#111] py-16">
        <h2 className="text-[#fff] mb-bottom text-4xl uppercase michroma-regular">Competitions & Events</h2>
        <div className="flex justify-around">
        <h2 className="text-white michroma-regular">LIVE NOW</h2>
        <h2 className="text-white michroma-regular">UPCOMING</h2>
        <h2 className="text-white michroma-regular">PAST RESULTS</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3 h-88 p-7">
        <LiveNow/>
        <div className="flex flex-col justify-between">
          {events.map((events=>(
          <UpcomingEvent key={events.id}{...events}/>
        )))}
        </div>
      <div className="space-y-10">
        <PastResults
          title="Bengaluru Regionals"
          description="Lorem ipsum"
        />
      </div>
        </div>
      </div>
    </section>
  )
}

export default Events