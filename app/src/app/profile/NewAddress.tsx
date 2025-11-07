

interface AddressProps{
    onAddress: [
        newAddress: {
            type: string;
            address: string;
        },
        setNewAddress: (value:any)=>void,
        setAddressPop: (value:boolean)=>void
    ];
}

export const NewAddress:React.FC<AddressProps> = ({onAddress})=>{
    const [newAddress,setNewAddress,setAddressPop] = onAddress;


    const handleChange = (e:any)=>{
        setNewAddress({...newAddress,[e.target.name]:e.target.value});
    }
    
    return(
         <div className="popup-container">
            <div className="new-address popup-card">
                <div className="card-head">
                    <h4 className="">Add or Modify Address</h4>
                    <button className="close-btn" onClick={()=>setAddressPop(false)}>
                        <svg width="24" height="24" viewBox="0 0 24 24" role="img" aria-label="Close" xmlns="http://www.w3.org/2000/svg" focusable="false">
                            <title>Close</title>
                            <path d="M6 6 L18 18 M6 18 L18 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                        </svg>
                    </button>
                </div>
                <div className="card-body">
                    <div className="form-group">
                        <label>Address Type</label>
                        <input type="text" value={newAddress?.type || ''} id="type" name="type" onChange={handleChange}></input>
                    </div>
                    <div className="form-group">
                        <label>Address</label>
                        <textarea value={newAddress?.address || ''} id="address" name="address" onChange={handleChange}></textarea>
                    </div>
                </div>
                <button className="btn" style={{marginTop: "1rem"}} onClick={()=>setAddressPop(false)}>Add New Address</button>
            </div>
        </div>
    );
}