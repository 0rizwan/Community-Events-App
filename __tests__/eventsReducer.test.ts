import {eventsReducer,initialEventsState} from "@/features/events/store/eventsReducer";
import type {CommunityEvent} from "@/types/event";
const event:CommunityEvent={id:"event-1",title:"Community meetup",category:"Tech",startsAt:"2027-02-10T18:00:00.000Z",location:"Community Hall",attendeeCount:10};
describe("eventsReducer RSVP behaviour",()=>{
 it("adds and removes RSVP without double-counting",()=>{
  const restored=eventsReducer(initialEventsState,{type:"RESTORE_RSVPS",eventIds:[]});
  const loaded=eventsReducer(restored,{type:"LOAD_SUCCESS",events:[event]});
  const joined=eventsReducer(loaded,{type:"RSVP_TOGGLE",eventId:event.id});
  expect(joined.rsvpedEventIds).toEqual([event.id]);expect(joined.events[0].attendeeCount).toBe(11);
  const reloaded=eventsReducer(joined,{type:"LOAD_SUCCESS",events:[event]});expect(reloaded.events[0].attendeeCount).toBe(11);
  const left=eventsReducer(reloaded,{type:"RSVP_TOGGLE",eventId:event.id});
  expect(left.rsvpedEventIds).toEqual([]);expect(left.events[0].attendeeCount).toBe(10);
 });
});
