import { useState } from "react";

interface AddressProps{
    addAddress: (value:any)=>void;
}

export const NewAddress:React.FC<AddressProps> = ({addAddress})=>{

    const [addressData,setAddressData] = useState<any>({type:'',address:''});

    const handleChange = ()=>{
        addAddress(addressData);
    }
    
    return(
         <>
            <div className="new-address">
                <div className="form-group">
                    <label>Address Type</label>
                    <input type="text" value={''} id="type" name="type" onChange={(e:any)=>setAddressData({type:e.target.value,address:addressData.address})}></input>
                </div>
                <div className="form-group">
                    <label>Address</label>
                    <textarea value={''} id="address" name="address" onChange={(e:any)=>setAddressData({type:addressData.type,address:e.target.value})}></textarea>
                </div>
            </div>
            <button className="btn" style={{marginTop: "1rem"}}>Add New Address</button>
        </>
    );
}