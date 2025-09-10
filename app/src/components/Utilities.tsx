'use client';
import { useEffect, useState } from "react";

export const apiurl = 'https://tutorial-1234.netlify.app/.netlify/functions/api';

interface Message{
  type:string;
  msg:string;
}

interface MessageProps{
    message: Message;
}

export const Alert:React.FC<MessageProps> = ({message})=>{
 const [messages, setMessages] = useState<Array<Message>>([
  ]);
  // { type: 'error', msg: 'Error message' },
  // { type: 'info', msg: 'info message' },
  // { type: 'success', msg: 'success message' },

  useEffect(()=>{
    let arr = [...messages];
    setTimeout(() => {
      arr.pop();
      setMessages([...arr]);
    }, 2000);
  },[messages.length]);
    return (
        <div className={`message ${message.type}`}>
            <span>{message.msg}</span>
        </div>
    )
}