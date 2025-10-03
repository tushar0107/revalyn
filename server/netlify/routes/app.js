const express = require('express');
const router = express.Router();
const {Pool} = require('pg');
const dotenv = require('dotenv');
const nodemailer = require('nodemailer');

dotenv.config();

const host = process.env.HOST;
const user = process.env.DBUSER;
const password = process.env.PASSWORD;
const database = process.env.DATABASE;
const port = process.env.PORT;
const zoho_mail = process.env.ZOHO_MAIL;
const zoho_pass = process.env.ZOHO_PASS;

const uri = 'postgresql://'+user+':'+password+'@'+host+':'+port+'/'+database

const pool = new Pool({
	connectionString: uri,
	ssl:{
		rejectUnauthorized:false
	}
});

const transport = nodemailer.createTransport({
	host: "smtp.zoho.in",
	port: 465,
	secure: true,
	auth: {
		user: zoho_mail,
		pass: zoho_pass
	}
});

function orderMailText(customer_name,order_id,order_date,order_amount,){
	return `Hi ${customer_name},

	Thank you for your order with Revalyn! 🎁  
	We’re excited to let you know that we’ve received your order and it is now being processed.  

	🛒 Order Details:  
	Order ID: ${order_id}  
	Order Date: ${order_date}  
	Total Amount: ${order_amount}  

	You will receive another email once your items have been shipped.  
	You can also track your order anytime by logging into your account.  

	If you have any questions, feel free to reply to this email or contact our support team at [support@yourdomain.com].  

	Thank you for choosing REVALYN!  
	We can’t wait to deliver happiness to your doorstep. 💙  

	Warm regards,  
	Team REVALYN  `
}

function subscriptionText(){
	return `Thank you for subscribing.\n\nYou’ll now be the first to hear about our latest products, special offers, and exclusive deals straight to your inbox.\n\n
		<a href="[YourWebsiteURL]" 
		style="background:#e76f51; color:white; text-decoration:none; padding: 12px 20px; border-radius: 5px; display:inline-block;">
		Visit Our Store
		</a>\n\n
		<p>If you didn’t subscribe or think this was a mistake, please ignore this email.</p>
	
		<p style="color: #999; font-size: 12px;">You can unsubscribe anytime by clicking the link at the bottom of our emails.</p>
		<p>If you didn’t subscribe or think this was a mistake, please ignore this email.</p>
		<p style="color: #999; font-size: 12px;">You can unsubscribe anytime by clicking the link at the bottom of our emails.</p>`;
}

// /storefront-content
router.get('/storefront-content',async (req,res)=>{
	try{
		await pool.query('Begin');
		const products = await pool.query(`SELECT * from products LIMIT 6;`);
		const categories = await pool.query('SELECT id,name FROM categories;');
		res.status(200).json({
			'status':true,
			'result':{
				'products':products.rows,
				'categories':categories.rows
			}
		});
		await pool.query('END;');
	}catch(error){
		await pool.query('END;');
		console.log(error);
		res.status(500).json({
			status:false,
			message:'Unexpected server error',
		});
	}
});

router.post('/products/search', async (req, res) => {
	try{
		const filter = req.body;
		const query = `SELECT p.*, COALESCE( json_agg(json_build_object('category_id',c.id,'category_name',c.name)) 
			 	FILTER (WHERE c.id IS NOT NULL), '[]') AS categories FROM products p 
				LEFT JOIN product_categories pc ON p.id=pc.product_id 
				LEFT JOIN categories c ON c.id=pc.category_id 
				WHERE 
				${filter.text ? `(p.description ILIKE '%${filter.text}%' OR p.name ILIKE '%${filter.text}%') AND`:''} 
				${filter.price ? `p.price BETWEEN ${filter.from} AND ${filter.to} AND ` : ''} 
				1=1 GROUP BY p.id 
				${filter.sort_by_price ? `ORDER BY p.price ASC `: 'ORDER BY p.price DESC '} 
				LIMIT ${filter.limit} OFFSET ${filter.offset};`;
				console.log(query);
		
		const result = await pool.query(query);
		res.status(200).json({
			status: true,
			result: result.rows,
			count: result.rowCount,
		});
	}catch(error){
		console.log(error);
		res.status(500).json({
			status:false,
			message:'Unexpected server error',
			servermessage: error.message
		});
	}
});


router.get('/cart/get/:user',async (req,res)=>{
	try{
		const result = await pool.query(`SELECT c.id as cart_id, p.id, p.name, (p.price*c.quantity) as price, p.image, c.quantity FROM products p JOIN cart c ON p.id = c.product_id WHERE c.user_id=${req.params.user};`);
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

router.post('/cart/add',async (req,res)=>{
	try{
		const query = `INSERT INTO cart(product_id, user_id, quantity) VALUES(${req.body.product_id},${req.body.user_id},${req.body.quantity})
		ON CONFLICT (product_id,user_id) DO UPDATE SET quantity = cart.quantity + EXCLUDED.quantity;`;
		const result = await pool.query(query);
		res.status(200).json({
			status: true,
			result: result,
			message: 'Product added to cart'
		});
	}catch(error){
		res.status(500).json({
			status:false,
			message: '324 Unexpected server error',
			error:error,
			servermessage: error
		});
	}
});

router.post('/cart/update',async (req,res)=>{
	try{
		if(req.body.quantity == 0){
			const result = await pool.query(`DELETE FROM cart WHERE id=${req.body.cart_id};`);
			res.status(200).json({
				status: true,
				result: result
			});
		}else{
			const result = await pool.query(`UPDATE cart SET quantity=${req.body.quantity} WHERE id=${req.body.cart_id};`);
			res.status(200).json({
				status: true,
				result: result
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

router.post('/cart/delete/:id',async (req,res)=>{
	try{
		const result = await pool.query(`DELETE FROM cart WHERE id=${req.body.id};`);
		res.status(200).json({
			status: true,
			result: result,
			message: "Product has been removed from cart"
		});
	}catch(error){
		res.status(500).json({
			status:false,
			message: 'Unexpected server error',
			servermessage: error.message
		});
	}
});


router.post('/admin/products/add', async (req, res) => {
	const {name,description,price,images,stock,category} = req.body;
	try{
		await pool.query('BEGIN');
		const slug = name.toLowerCase().replaceAll(' ', '-');
		const productInsertQuery = `
			INSERT INTO products(name, description, price, stock, image, image2, image3, image4, image5, slug)
			VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING id;`;
		const productValues = [name, description, price, stock ?? 0, ...images, slug];
		const productResult = await pool.query(productInsertQuery, productValues);

		if (category && productResult.rows.length > 0) {
			const prod_id = productResult.rows[0].id;

			const catValues = category.map((_, i) => `($1, $${i + 2})`).join(", ");
			const catQuery = `INSERT INTO product_categories(product_id, category_id) VALUES ${catValues}`;
			await pool.query(catQuery, [prod_id, ...category]);
		}

		await pool.query('COMMIT');
		res.status(200).json({
			status: true,
			result: "Product added successfully",
		});
	}catch(error){
  		await pool.query('ROLLBACK');
		res.status(500).json({
			status:false,
			message:'Unexpected server error',
			servermessage: error.message
		});
	}
});

router.get('/categories',async(req,res)=>{
	try{
		const result = await pool.query(`SELECT id,name FROM categories;`);
		res.status(200).json({
			status: true,
			result: result.rows
		});
	}catch(error){
		res.status(500).json({
			status:false,
			message:'Unexpected server error',
			servermessage: error.message
		});
	}
});

router.post('/wishlist/get/:user',async (req,res)=>{
	try{
		const result = await pool.query(`SELECT p.id, p.name, p.price, p.image FROM products p JOIN wishlist w ON p.id = w.product_id WHERE w.user_id=${req.params.user};`);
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

router.post('/wishlist/add',async (req,res)=>{
	try{
		const result = await pool.query(`INSERT INTO wishlist(product_id,user_id) VALUES(${req.body.product_id},${req.body.user_id});`);
		res.status(200).json({
			status: true,
			result: result,
			message: "Product aded to Wishlist"
		});
	}catch(error){
		if(error.code=='23505'){
			res.status(200).json({
				status: false,
				message: 'Already present in the wishlist',
				servermessage: error.message
			});
		}else{
			res.status(500).json({
				status:false,
				message: 'Unexpected server error',
				servermessage: error.message
			});
		}
	}
});

router.post('/wishlist/remove',async (req,res)=>{
	try{
		const result = await pool.query(`DELETE FROM wishlist WHERE product_id=${req.body.product_id} AND user_id=${req.body.user_id};`);
		res.status(200).json({
			status: true,
			result: result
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

router.post('/orders/get',async (req,res)=>{
	try{
		const result = await pool.query(`SELECT o.order_date, o.actual_amount, o.total_amount, o.voucher_code, o.status, o.shipping_address, COUNT(oi) as no_of_items FROM orders o JOIN order_items oi ON oi.order_id = o.id WHERE o.user_id=${req.body.user_id} GROUP BY o.status, o.id, o.order_date, o.actual_amount, o.total_amount, o.voucher_code, o.status, o.shipping_address ORDER BY o.order_date;`);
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

router.post('/orders/create',async(req,res)=>{
	const client = await pool.connect();
	try{
		const {user_id,products,voucher_code,shipping_address,disount_percent} = req.body;
		let actual_amount = 0;
		for(let i=0;i<products.length;i++){
			actual_amount = actual_amount + products[i].price;
		}
		let discounted_amount = actual_amount-(actual_amount*(disount_percent/100));
		let query = `BEGIN; INSERT INTO orders(user_id, actual_amount, total_amount, voucher_code, shipping_address) VALUES(
									${user_id},
									${actual_amount},
									${discounted_amount},
									'${voucher_code}',
									'${shipping_address}') RETURNING *;`;
		const order = await client.query(query);
		
		if(order[1].rowCount){
			const order_id = order[1].rows[0].id;
			let query = [];
			for(let i=0;i<products.length;i++) {
				query.push(`(${order_id}, ${products[i].quantity}, ${products[i].price}, ${products[i].id})`);
			}
			let query2 = `INSERT INTO order_items(order_id, quantity, amount, product_id) VALUES ${query.join(', ')};`;
			
			const user = await client.query(`SELECT name FROM users WHERE id=${user_id};`);
			
			const result = await client.query(query2);
			
			await client.query('COMMIT;');

			//  send confirmation mail to the user
			let info = await transport.sendMail({
				from: `${zoho_mail}`,
				to: user.rows[0].email,
				subject: 'Your order has been confirmed',
				text: orderMailText(user.rows[0].name,order_id,new Date().toString(),discounted_amount),
			});
			res.status(200).json({
				status: true,
				result: result.rows,
				message: 'Order created successfully'
			});
		}else{
			res.status(200).json({
				status: false,
				message: 'Failed to create order'
			});
		}
		
	}catch(error){
		await client.query('ROLLBACK;');
		console.log(error);
		res.status(500).json({
			status:false,
			message: 'Unexpected server error',
			servermessage: error
		});
	} finally {
		client.release();
	}
});


router.post('/order-details/get',async (req,res)=>{
	try{
		const result = await pool.query(`SELECT o.id AS order_id, o.order_date,  o.actual_amount,  o.total_amount,  o.voucher_code,  o.status,  o.shipping_address,
											COUNT(oi.*) AS no_of_items,
											JSON_AGG(
												JSON_BUILD_OBJECT(
												'id', p.id,
												'name', p.name,
												'image', p.image,
												'description', p.description,
												'quantity', oi.quantity,
												'price', p.price
												)
											) AS items
											FROM orders o
											JOIN order_items oi ON oi.order_id = o.id
											JOIN products p ON p.id = oi.product_id
											WHERE o.user_id = ${req.body.user_id}
											GROUP BY 
											o.id, o.order_date, o.actual_amount, o.total_amount, 
											o.voucher_code, o.status, o.shipping_address
											ORDER BY o.order_date;`);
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

router.post('/subscribe',async (req,res)=>{
	try{
		let info = await transport.sendMail({
			from: `${zoho_mail}`,
			to: req.body.email,
			subject: 'You have Subscribed to our latest collections.',
			text: subscriptionText(),
		});

		if(info.response == '250 Message received'){
			res.status(200).json({
				'status':true,
				'message': "You have successfully subscribed to our latest updates."
			});
		}


	}catch(err){
		console.log(err);
		res.status(500).json({
			'status':false,
			'message':err.message
		});
	}
});


module.exports = router;
