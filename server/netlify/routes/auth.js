const express = require('express');
const router = express.Router();
const {Pool} = require('pg'); 
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

// const pool = new Pool({
//   host: process.env.HOST,
//   user: process.env.DBUSER,
//   password: process.env.PASSWORD,
//   database: process.env.DATABASE,
//   port: process.env.PORT,
//   ssl: {rejectUnauthorized:false}
// });

const host = process.env.HOST;
const user = process.env.DBUSER;
const password = process.env.PASSWORD;
const database = process.env.DATABASE;
const port = process.env.PORT;

const uri = 'postgresql://'+user+':'+password+'@'+host+':'+port+'/'+database

const pool = new Pool({
	connectionString: "postgresql://postgres:sDeN0MHzCNP5zOfq@db.nidtiagdcvjsclvpthpy.supabase.co:6543/postgres",
	ssl:{
		rejectUnauthorized:false
	}
})

const salt = process.env.SALT;

router.get('/app',async(req,res)=>{
	res.status(200).json({
		"status":true,
		"message":"App is running"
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
