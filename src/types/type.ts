
export type Role = "attendee" | "organizer";

export const USER_ROLE = {
    attendee: "attendee",
    organizer: "organizer"
} as const


export type ErrorDetails = {
    field: string;
    message: string;
};