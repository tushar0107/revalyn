import { supabase } from "../App";


export const fileUpload = async(file)=>{
    // const file = image;
    const fileExt = file.name.split(".").pop();
    const slug = file.name.toLowerCase().replaceAll(" ","-");
    const filename = `${slug}.${fileExt}`;
    const filePath = `private/products/${filename}`;

    const {data,error} = await supabase.storage.from("revalyn").upload(filePath,file);
    console.log("data",data);			
    if(error){
        alert("Image Upload failed");
        return;
    }

    const {data: publicUrlData} = supabase.storage.from("revalyn").getPublicUrl(filePath);
    if(data && publicUrlData){
        return publicUrlData.publicUrl;
    }else{
        return null;
    }
}