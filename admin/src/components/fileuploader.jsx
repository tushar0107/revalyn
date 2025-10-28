import { supabase } from "../App";


export const fileUpload = async(files, product_name)=>{
    // const file = image;
    let allFiles = [];

    for(let i=0;i<files.length;i++){
        const fileExt = files[i].name.split(".").pop();
        const slug = product_name.toLowerCase().replaceAll(" ","-");
        const filename = `${slug}.${fileExt}`;
        const filePath = `private/products/${filename}`;
        
        const {data,error} = await supabase.storage.from("revalyn").upload(filePath,files[i]);
        if(error){
            alert("Image Upload failed");
            return;
        }
        
        const {data: publicUrlData} = supabase.storage.from("revalyn").getPublicUrl(filePath);
        if(data && publicUrlData){
            allFiles.push(publicUrlData);
        }else{
        }
    }
    return allFiles;
}