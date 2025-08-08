export const apiurl = 'http://localhost:8888/.netlify/functions/api';

interface MessageProps{
    message: {msg:string;type:string}
}

export const Alert:React.FC<MessageProps> = ({message})=>{

    return (
        <div className={`message ${message.type}`}>
            <span>{message.msg}</span>
        </div>
    )
}