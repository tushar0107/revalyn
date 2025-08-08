import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { apiUrl } from '../App';

const AdminEditProduct = () => {
  const { id } = useParams(); // get product id from URL
  const navigate = useNavigate();
  const location = useLocation();

  const [product, setProduct] = useState(location.state);
  const [imagePreviews,setImagePreviews] = useState([]);

  const [loading, setLoading] = useState(false);

  // Fetch product data on mount
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await axios.get(apiUrl+`/admin/products/get/${id}`);
        setProduct(res.data.result); // adjust based on your API response
      } catch (err) {
        console.error('Failed to fetch product', err);
      } finally {
        setLoading(false);
      }
    };

    // fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const filetobase64 = (file)=>{
    return new Promise((resolve,reject)=>{
      const reader = new FileReader();
      reader.onloadend = ()=>resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  const handleImage = async(e)=>{
    const files = Array.from(e.target.files).splice(0,5);
    const base64images = await Promise.all(files.map(filetobase64));
    setImagePreviews(base64images);
  }

  const handleSubmit = async() => {
      try {
        await axios.post(apiUrl+`/admin/products/update`, product);
        alert('Product updated successfully!');
      } catch (err) {
        console.error('Update failed', err);
        alert('Failed to update product.');
      }
  };

  return (
    <div className="edit-product-page">
      <h1>Edit Product</h1>

        <form className="product-form">
          <label>Product Name:
            <input type="text" name="name" value={product.name} onChange={handleChange}required ></input>
          </label>

          <label> Description:
            <textarea name="description" value={product.description} onChange={handleChange} rows={4} required></textarea>
          </label>

          <label> Price:
            <input type="number" name="price" value={product.price} onChange={handleChange} step="0.01" required></input>
          </label>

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

          <button type="button" className='btn primary-btn form-button' onClick={handleSubmit}>Update</button>
        </form>
    </div>
  );
};

export default AdminEditProduct;
