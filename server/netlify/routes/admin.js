const express = require('express');
const router = express.Router();
const {Pool} = require('pg');
const bcrypt = require('bcrypt');

const {createClient} = require('@supabase/supabase-js');


const supabase_anon_key = process.env.ANNONKEY;
const supabase_url = process.env.SUPABASEURL;
const supabase = createClient(supabase_url,supabase_anon_key);

async function storeImage(req){const file = product.image;
	const fileExt = file.name.split(".").pop();
	const slug = product.name.toLowerCase().replaceAll(" ","-");
	const filename = `${slug}.${fileExt}`;
	const filePath = `private/products/${filename}`;

	const {data,error} = await supabase.storage.from("revalyn").upload(filePath,file);
	if(error){
		alert("Image Upload failed");
		return;
	}
	const {data: publicUrlData} = supabase.storage.from("revalyn").getPublicUrl(filePath);
	if(publicUrlData.publicUrl){
		return publicUrlData.publicUrl;
	}
}


const salt = process.env.SALT;

const pool = new Pool({
  host: process.env.HOST,
  user: process.env.DBUSER,
  password: process.env.PASSWORD,
  database: process.env.DATABASE,
  port: process.env.PORT,
  ssl: {rejectUnauthorized:false}
});



router.post('/check',async(req,res)=>{
	res.status(200).json({
		"status":true,
		"message": "All Good"
	});
});

router.post('/admin/users',async(req,res)=>{
	try{
		const result = await pool.query(`SELECT id,first_name,last_name,email,address,phone,last_login,createdAt FROM users ORDER BY createdAt DESC;`);
		res.status(200).json({
			status: true,
			result: result.rows,
			count: result.rowCount
		});
	}catch(error){
		res.status(500).json({
			status: false,
			message: error.message
		});
	}
});

router.post('/admin/user/create', async(req, res) =>{
	try{
		let date = new Date();
		if(!req.body.first_name){
			res.status(200).json({
				status: false,
				message:'First Name is required',
			});
		}else if(!req.body.last_name){
			res.status(200).json({
				status: false,
				message:'Last Name is required',
			});
		}else if(!req.body.email){
			res.status(200).json({
				status: false,
				message:'Email id is required',
			});
		}else if(!req.body.phone){
			res.status(200).json({
				status: false,
				message:'Phone is required',
			});	
		}else{
			let password = bcrypt.hashSync(req.body.phone,salt);
			const result = await pool.query(`INSERT INTO users(first_name,last_name,email,address,phone,password,user_type,createdAt) VALUES(
				'${req.body.first_name}',
				'${req.body.last_name}',
				'${req.body.email}',
				'${req.body.address}',
				'${req.body.phone}',
				'${password}',
				'${req.body.user_type}',
				'${date.toISOString()}');`);
			
			res.status(200).json({
				status: true,
				message:'Registered Successfully',
			});
		}
	}catch(error){
		if(error.code=='23505'){
			res.status(200).json({
				status:false,
				message:'This phone number is already used',
				servermessage: error.message,
			});
		}else{
			res.status(500).json({
				status:false,
				message:'Unexpected server error',
				servermessage: error.message,
			});
		}
	}
});

router.post('/admin/products',async(req,res)=>{
	try{
		const filter = req.body;
		const query = `SELECT p.id, p.name, p.description, p.price, p.stock, p.image, p.slug, 
				json_agg(json_build_object('category_id',c.id,'category_name',c.name)) as categories FROM products p 
				LEFT JOIN product_categories pc ON p.id=pc.product_id
				LEFT JOIN categories c ON c.id=pc.category_id
				WHERE
				${filter.search ? `(p.description ILIKE '%${filter.search}%' OR p.name ILIKE '%${filter.search}%') AND`:''}
				${filter.price ? `p.price BETWEEN ${filter.from} AND ${filter.to} AND ` : ''}
				${filter.stock ? `p.stock < ${filter.stock} AND`: ''}
				1=1 GROUP BY p.id LIMIT ${filter.limit} OFFSET ${filter.offset};`;
		const result = await pool.query(query);
		res.status(200).json({
			status: true,
			result: result.rows,
			count: result.rowCount
		});
	}catch(error){
		res.status(500).json({
			status:false,
			message:'Unexpected server error',
			servermessage: error.message
		});
	}
});

router.post('/admin/products/add', async (req, res) => {
	const {name,description,price,image,stock,category} = req.body;
	try{
		await client.query('BEGIN');
		const slug = name.toLowerCase().replaceAll(' ', '-');
		const productInsertQuery = `
			INSERT INTO products(name, description, price, stock, image, slug)
			VALUES ($1, $2, $3, $4, $5, $6) RETURNING id;`;
		const productValues = [name, description, price, stock ?? 0, image, slug];
		const productResult = await client.query(productInsertQuery, productValues);

		if (category && productResult.rows.length > 0) {
			const prod_id = productResult.rows[0].id;

			const catValues = category.map((_, i) => `($1, $${i + 2})`).join(", ");
			const catQuery = `INSERT INTO product_categories(product_id, category_id) VALUES ${catValues}`;
			await client.query(catQuery, [prod_id, ...category]);
		}

		await client.query('COMMIT');
		res.status(200).json({
			status: true,
			result: "Product added successfully",
		});
	}catch(error){
  		await client.query('ROLLBACK');
		res.status(500).json({
			status:false,
			message:'Unexpected server error',
			servermessage: error.message
		});
	}
});

router.post('/admin/products/update', async (req, res) => {
	try{
		if(req.body.image){
			var imageUrl = '';
		}
		if(req.body.name){
			var slug = req.body.name.replaceAll(' ','-');
		}
		const result = await pool.query(`UPDATE products SET 
				${req.body.name ? `name=${req.body.name},`:''}
				${req.body.name ? `slug=${slug},`:''}
				${req.body.description ? `description=${req.body.description},`:''} 
				${req.body.price ? `price=${req.body.price},`:''} 
				${req.body.stock ? `stock=${req.body.stock},`:''} 
				${req.body.image ? `image=${imageUrl},`:''} 1=1 WHERE id=${req.body.id};`);
		res.status(200).json({
			status: true,
			result: result,
		});
	}catch(error){
		res.status(500).json({
			status:false,
			message:'Unexpected server error',
			servermessage: error.message
		});
	}
});

router.post('/admin/products/delete',async (req,res)=>{
	try{
		const result = await pool.query(`DELETE FROM products WHERE id=${req.body.id};`);
		res.status(200).json({
			status: true,
			result: result.rows[0]
		});
	}catch(error){
		res.status(500).json({
			status:false,
			message: 'Unexpected server error',
			servermessage: error.message
		});
	}
});

router.post('/admin/orders',async(req,res)=>{
	try{
		const filter = req.body.filter;
		const result = await pool.query(`SELECT 
				o.id AS order_id,o.order_date,o.status,o.total_amount,o.voucher_code,o.shipping_address,
				json_agg(
					json_build_object(
					'product_id', p.id,
					'name', p.name,
					'image', p.image,
					'stock', p.stock,
					'price', p.price,
					'qty', oi.quantity)
				) AS items
				FROM orders o 
				JOIN order_items oi ON o.id = oi.order_id
				JOIN products p ON oi.product_id = p.id
				WHERE ${filter.status ? ` o.status = '${filter.status}' AND`:''} 1=1
				GROUP BY o.id, o.order_date, o.status, o.total_amount, o.voucher_code, o.shipping_address
				ORDER BY o.order_date DESC;`);
		res.status(200).json({
			status: true,
			result: result.rows
		});
	}catch(error){
		res.status(500).json({
			status:false,
			message: 'Unexpected server error',
			servermessage: error.message
		});
	}
});

router.post('/admin/categories',async(req,res)=>{
	try{
		const query = `SELECT * FROM categories WHERE 
				${req.body.search ? `name ILIKE '%${req.body.search}%' AND` : ''} 1=1 
				${req.body.limit ? ` LIMIT ${req.body.limit} ` : ''} 
				${req.body.page ? ` OFFSET ${req.body.page} ` : ''};`;
		const result = await pool.query(query);
		if(result.rows){
			res.status(200).json({
				status: true,
				result: result.rows
			});
		}
	}catch(error){
		res.status(500).json({
			status:false,
			message: 'Unexpected server error',
			servermessage: error.message
		});
	}
});

router.post('/admin/categories/add',async(req,res)=>{
	try{
		const result = await pool.query(`INSERT INTO categories(name) VALUES('${req.body.name}');`);
		if(result.rows){
			res.status(200).json({
				status: true,
				result: result.rows
			});
		}
	}catch(error){
		res.status(500).json({
			status:false,
			message: 'Unexpected server error',
			servermessage: error.message
		});
	}
});

router.post('/admin/categories/delete',async(req,res)=>{
	try{
		const result = await pool.query(`DELETE FROM categories WHERE id=${req.body.id};`);
		res.status(200).json({
			status: true,
			message: 'Deleted Successfully'
		});
	}catch(error){
		res.status(500).json({
			status:false,
			message: 'Unexpected server error',
			servermessage: error.message
		});
	}
});

router.post('/admin/categories/update',async(req,res)=>{
	try{
		const result = await pool.query(`UPDATE categories SET name='${req.body.name}' WHERE id=${req.body.id};`);
		res.status(200).json({
			status: true,
			message: 'Category Updated Successfully'
		});
	}catch(error){
		res.status(500).json({
			status:false,
			message: 'Unexpected server error',
			servermessage: error.message
		});
	}
});


module.exports = router;
