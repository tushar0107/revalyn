const express = require('express');
const router = express.Router();
const {Pool} = require('pg'); 
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const nodemailer = require('nodemailer');

dotenv.config();


const host = process.env.HOST;
const user = process.env.DBUSER;
const password = process.env.PASSWORD;
const database = process.env.DATABASE;
const port = process.env.PORT;
const salt = process.env.SALT;
const zoho_mail = process.env.ZOHO_MAIL;
const zoho_pass = process.env.ZOHO_PASS;

const uri = 'postgresql://'+user+':'+password+'@'+host+':'+port+'/'+database

const pool = new Pool({
	connectionString: uri,
	ssl:{
		rejectUnauthorized:false
	}
})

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

router.get('/app',async(req,res)=>{
	let info = await transport.sendMail({
      from: `${zoho_mail}`,
      to: 'tushardasare1701@gmail.com',
      subject: 'This is a Test Subject',
      text: orderMailText('Tushar Dasare','ZX-57657',new Date().toString(),4567),
    });
	res.status(200).json({
		"status":true,
		"message":"App is running",
		"mail": info
	});
});


router.post('/admin/login', async(req, res) => {
	try{
		if(!req.body.phone){
			res.status(200).json({
				status: false,
				message:'Phone is required',
			});	
		}else if(!req.body.password){
			res.status(200).json({
				status: false,
				message:'Password is required',
			});	
		}else{
			const result = await pool.query(`SELECT * FROM users WHERE phone='${req.body.phone}';`);
			if(result.rowCount){
				const {id,first_name,last_name,email,address,password,phone,user_type} = result.rows[0];
				if(bcrypt.compareSync(req.body.password,password)){
					const token = jwt.sign({
						id:id,first_name:first_name,last_name:last_name,email:email,address:address,password:password,phone:phone,user_type:user_type,
					}, salt, { expiresIn: '1h' });
					res.status(200).json({
						status: true,
						result: {id:id,token:token,user_type:user_type},
						message: 'Logged In successfully'
					});		
				}else{
					res.status(200).json({
						status: false,
						message: 'Password is incorrect'
					});
				}
			}else{
				res.status(404).json({
					status: false,
					message: 'User Not found'
				});
			}
		}
	}catch(error){
		res.status(500).json({
			status:false,
			message:'Unexpected server error',
			servermessage: error.message
		});
	}
});

router.post('/user/login', async(req, res) => {
	try{
		if(!req.body.phone){
			res.status(200).json({
				status: false,
				message:'Phone is required',
			});	
		}else if(!req.body.password){
			res.status(200).json({
				status: false,
				message:'Password is required',
			});	
		}else{
			const result = await pool.query(`SELECT * FROM users WHERE phone='${req.body.phone}';`);
			if(result.rowCount){
				const {id,first_name,last_name,email,address,password,phone,user_type} = result.rows[0];
				if(bcrypt.compareSync(req.body.password,password)){
					const token = jwt.sign({
						id:id,first_name:first_name,last_name:last_name,email:email,address:address,phone:phone,user_type:user_type,
					}, salt, { expiresIn: '1h' });
					res.status(200).json({
						status: true,
						result: {id:id,first_name:first_name,last_name:last_name,email:email,address:address,phone:phone,user_type:user_type,token:token},
						message: 'Logged In successfully'
					});		
				}else{
					res.status(200).json({
						status: false,
						message: 'Password is incorrect'
					});
				}
			}else{
				res.status(404).json({
					status: false,
					message: 'User Not found'
				});
			}
		}
	}catch(error){
		res.status(500).json({
			status:false,
			message:'Unexpected server error',
			servermessage: error.message
		});
	}
});

router.post('/user/register', async(req, res) =>{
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
		}else if(!req.body.password){
			res.status(200).json({
				status: false,
				message:'Password is required',
			});	
		}else{
			let password = bcrypt.hashSync(req.body.password,salt);
			const result = await pool.query(`INSERT INTO users(first_name,last_name,email,address,phone,password,user_type,createdAt) VALUES(
				'${req.body.first_name}',
				'${req.body.last_name}',
				'${req.body.email}',
				'${req.body.address}',
				'${req.body.phone}',
				'${password}',
				'customer',
				'${date.toISOString()}') RETURNING *;`);
			const token = jwt.sign({...req.body},salt, { expiresIn: '1h' });
			res.status(200).json({
				status: true,
				result:{...result.rows[0],token:token},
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

router.get('/products/get/:id',async (req,res)=>{
	try{
		const result = await pool.query(`SELECT p.*,
			 COALESCE( json_agg(json_build_object('category_id',c.id,'category_name',c.name))
			 FILTER (WHERE c.id IS NOT NULL), '[]') AS categories 
			 FROM products p
			 LEFT JOIN product_categories pc ON p.id=pc.product_id
			 LEFT JOIN categories c ON c.id=pc.category_id
			 WHERE p.id=${req.params.id} GROUP BY p.id;`);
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

module.exports = router;
