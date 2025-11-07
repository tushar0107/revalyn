
export const apiurl = process.env.NEXT_PUBLIC_APIURL;
// export const apiurl = 'https://tutorial-1234.netlify.app/.netlify/functions/api';
// export const apiurl = 'http://localhost:8888/.netlify/functions/api';

interface Message{
  type:string;
  msg:string;
  ind:number;
}

interface MessageProps{
    message: Message;
}

export const Alert:React.FC<MessageProps> = ({message})=>{

    return (
        <div className={`message ${message.type}`} style={{animationDelay:(message.ind * 2.5) +'s'}}>
            <span>{message.msg}</span>
        </div>
    )
}