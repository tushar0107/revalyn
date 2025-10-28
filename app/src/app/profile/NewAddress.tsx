import { ChangeEvent, ChangeEventHandler, useState } from "react";



export const NewAddress = ()=>{

    const [addressData,setAddressData] = useState<any>({type:'',address:''});

    const handleChange = (e:any)=>{
        setAddressData((addressData:any)=>addressData[e.target.name] = e.target.value);
    }
    
    return(
         <>
            <div className="new-address">
                <div className="form-group">
                    <label>Address Type</label>
                    <input type="text" value={''} id="type" name="type" onChange={(e:any)=>handleChange(e)}></input>
                </div>
                <div className="form-group">
                    <label>Address</label>
                    <textarea value={''} id="address" name="address" onChange={(e:any)=>handleChange(e)}></textarea>
                </div>
            </div>
            <button className="btn" style={{marginTop: "1rem"}}>Add New Address</button>
        </>
    );
}