import EventCard from "@/components/EventCard"
import { ExploreBtn } from "@/components/ExploreBtn"
import Events from "@/lib/constants"

const page = () => {
  return (
   <section>
    <h1 className="text-center">The Hub For Every Dev <br /> Event you can't Miss</h1>
    <p className="text-center mt-5">Hackathons , Meetups , and conferences , All In One Place</p>
    <ExploreBtn/>
    <div className="mt-20 space-y-7">
      <h3>Featured Events</h3>
      <ul className="events">
         {Events &&  Events.map((event)=>
        <li key={event.title}> 
       
        <EventCard {...event}/>
        </li>
        )}
      </ul>
    </div>
   </section>
  )
}

export default page