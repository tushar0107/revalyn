import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { apiUrl, supabase } from '../App';
import { useSelector } from 'react-redux';
import { fileUpload } from '../components/fileuploader';

const filetobase64 = (file)=>{
	return new Promise((resolve,reject)=>{
		const reader = new FileReader();
		reader.onloadend = ()=>resolve(reader.result);
		reader.onerror = reject;
		reader.readAsDataURL(file);
	});
}

export const AdminCreateProduct = ()=>{
    const navigate = useNavigate();
    const location = useLocation();
    const {token} = useSelector((state)=>state.user);

    const [product, setProduct] = useState({name:'',description:'',price:'',image:null,category:[]});
	const [productFiles,setProductFiles] = useState([]);
	const [imagePreviews,setImagePreviews] = useState([]);
    const [openPop,setOpenPop] = useState(false);
    const [categoryName,setCategoryName] = useState('');
	const [categories,setCategories] = useState([]);

	const [loading, setLoading] = useState(false);
	
	const handleChange = (e) => {
		setProduct({ ...product, [e.target.name]: e.target.value });
	};

	const fetchCategories = ()=>{
		axios.post(apiUrl+'/admin/categories',{search:''},{'headers':{"Authorization":token}}).then((res)=>{
			if(res.data.status){
				setCategories(res.data.result);
			}
		}).catch((error)=>{console.log(error)});
	}

	useEffect(()=>{
		fetchCategories();
	},[]);

	const handleImage = async(e)=>{
		const files = Array.from(e.target.files).splice(0,5);
		setProductFiles(files);
		const base64images = await Promise.all(files.map(filetobase64));
		setImagePreviews(base64images);
		setProduct({...product,image:e.target.files[0]});
	}

	const handleCategory = (e)=>{
		let arr = [...product.category];
		if(!arr.includes(e.target.value)){
			setProduct({...product,category:[...product.category,e.target.value]})
		}else{
			setProduct({...product,category:arr.filter((x)=>x!=e.target.value)});
		}
	}

	const handleSubmit = async(e) => {
		e.preventDefault();
		try {
			const form = new FormData(e.target);
			let obj = {};
			form.forEach((v,k)=>{
				console.log(k,v);
				if(obj[k]){
					obj[k] = Array.from(obj[k]);
					obj[k].push(v);
				}else{
					obj[k] = v;
				}
			});
			setLoading(true);

			const fileurls = await fileUpload(productFiles);
			console.log(fileurls);
			
			if(fileurls){
				obj['images'] = fileurls;
				const response = await axios.post(apiUrl+`/admin/products/add`, obj,{'headers':{"Authorization":token},}).then((res)=>{
					console.log("response",response.data);
					if(response.data.status){
						alert('Product add successfully!');
					}
				}).catch(async(err)=>{
					console.log(error);
					await supabase.storage.from("revalyn").remove(`private/products/${filename}`);
				}).finally(()=>{});
			}
			
		} catch (err) {
			console.error('Update failed', err);
			alert('Failed to update product.');
		}finally{()=>{
			setLoading(false);
		}}
	};

	const addCategory = ()=>{
        axios.post(apiUrl+'/admin/categories/add',{name:categoryName},{'headers':{"Authorization":token,"Content-Type":"application/x-www-form-urlencoded"}}).then((res)=>{
            if(res.data.status==true){
                fetchCategories();
				setCategoryName('');
            }
        }).catch((error)=>{console.log(error)});
	}

  return (
    <div className="add-page">
      <h1>Create Product</h1>

        <form id="product-form" onSubmit={handleSubmit} encType='application/x-www-form-urlencoded'>
          <label>Product Name:
            <input type="text" name="name" value={product.name} onChange={handleChange}required ></input>
          </label>

          <label> Description:
            <textarea name="description" value={product.description} onChange={handleChange} rows={4} required></textarea>
          </label>

          <label> Price:
            <input type="number" name="price" value={product.price} onChange={handleChange} step="0.01" required></input>
          </label>

			<div className="form-category-select">
				<label>
					Category:
					<select name="category" id="category" multiple={true} className='list-dropdown'>
						{categories && categories.map((cat)=><option value={cat.id}>{cat.name}</option>)}
					</select>
				</label>
				<button type='button' className="btn primary-btn" onClick={()=>setOpenPop(true)}>Add New</button>
			</div>
        </form>
		<label>Image URL:
            <input type="file" accept='image/*' multiple max={5} name="image" onChange={handleImage} ></input>
          </label>
              {imagePreviews.length && 
            <div className="preview-images">{
              imagePreviews.map((img,ind)=>{
                return(
                  <img src={img} key={ind} className='product-image-preview' alt="" ></img>
                )
              })}
            </div>
            || <img src={product.image} className='product-image-preview' alt="" ></img>}

          <button type="submit" form='product-form' className='btn primary-btn form-button'>Create</button>

		<div className="category-popup-container"  style={{display:openPop?'block':'none'}}>
			<div className="category-popup-modal">
				<div className="content-head">
					<h2>Add Category</h2>
					<button className="btn admin-action-btn secondary-btn" onClick={()=>setOpenPop(false)}>
						<img src="/images/close.png" alt="" />
					</button>
				</div>
				<p>Category Name</p>
				<input type="text" value={categoryName} onChange={(e)=>setCategoryName(e.target.value)}></input>
				<button className="btn primary-btn" onClick={()=>{addCategory()}}>Add</button>
			</div>
		</div>
    </div>
  );
};
