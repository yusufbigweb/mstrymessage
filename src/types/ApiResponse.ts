import {Message} from "@/src/models/Users.model"

export interface ApiResponse {
    sucess: boolean;
    message: string;
    isAccesptingMessage?:boolean;
    messages?: Array<Message>
} 