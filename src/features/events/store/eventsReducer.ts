import type { CommunityEvent, EventsLoadStatus } from "@/types/event";
export interface EventsState { events: CommunityEvent[]; rsvpedEventIds: string[]; status: EventsLoadStatus; error: string | null; storageError: string | null }
export type EventsAction =
 | {type:"LOAD_START"} | {type:"LOAD_SUCCESS";events:CommunityEvent[]} | {type:"LOAD_ERROR";message:string}
 | {type:"RSVP_TOGGLE";eventId:string} | {type:"RESTORE_RSVPS";eventIds:string[]} | {type:"STORAGE_ERROR";message:string};
export const initialEventsState: EventsState = {events:[],rsvpedEventIds:[],status:"idle",error:null,storageError:null};
export function eventsReducer(state:EventsState,action:EventsAction):EventsState {
 switch(action.type) {
  case "LOAD_START": return {...state,status:"loading",error:null};
  case "LOAD_SUCCESS": return {...state,events:action.events,status:action.events.length?"success":"empty",error:null};
  case "LOAD_ERROR": return {...state,status:"error",error:action.message};
  case "RESTORE_RSVPS": {
   const ids=[...new Set(action.eventIds)], before=new Set(state.rsvpedEventIds), after=new Set(ids);
   return {...state,rsvpedEventIds:ids,events:state.events.map(e=>{const a=before.has(e.id),b=after.has(e.id);return a===b?e:{...e,attendeeCount:Math.max(0,e.attendeeCount+(b?1:-1))};})};
  }
  case "RSVP_TOGGLE": {
   const joined=state.rsvpedEventIds.includes(action.eventId);
   return {...state,rsvpedEventIds:joined?state.rsvpedEventIds.filter(id=>id!==action.eventId):[...state.rsvpedEventIds,action.eventId],
    events:state.events.map(e=>e.id!==action.eventId?e:{...e,attendeeCount:Math.max(0,e.attendeeCount+(joined?-1:1))})};
  }
  case "STORAGE_ERROR": return {...state,storageError:action.message};
  default: return state;
 }
}
