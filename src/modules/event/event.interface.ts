
export type createEventType = {
    title:string;
    description:string;
    category:string;
    date:string;
    location:string;
    total_seats:number;
    price:number;
}

export type createEventInsertType = createEventType & {
    available_seats: number;
    organizer_id: number;
}