

export interface Message{
    id: number;
    type: string;
    msg: string;
}

export interface UserState{
    user: any;
    token: string;
    isAuthenticated: boolean;
    cart: Array<any>;
    loading: boolean;
    messages: Array<Message>;
}