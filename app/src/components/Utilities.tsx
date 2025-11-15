
export const apiurl = process.env.NEXT_PUBLIC_APIURL;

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


export function Loading() {
  return (
        <div id="loading-container">
            <div className="spinner"></div>
        </div>
    );
}