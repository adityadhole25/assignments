const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            connectionLimit: 10,
            waitForConnections: true
        })

        async function getAllUsers() {
    try {
        const [rows] = await db.execute("SELECT * FROM Users")
        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function getuserById(id) {
    try {
        const [rows]=await db.execute("SELECT * FROM Users WHERE user_id=?", [id])
        return rows[0] || null
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}


async function  getUserByEmail(email) {
    try{
        const [rows]=await db.execute("SELECT * FROM Users WHERE email=?", [email]);
        return rows[0] || null
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}


async function createUser(name, email, password, phone,designation, role){
    try{
        const[rows]=await db.execute("INSERT INTO Users(name,email,password,phone,designation,role) VALUES(?,?,?,?,?,?)",[name,email,password,phone,designation,role]);
        return rows;
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function  updateUser(userId, name, phone, designation){
    try{
        const [result] = await db.execute("update Users set name=?, phone=?, designation=? where user_id=?", [name, phone, designation, userId]);
        return result.affectedRows > 0;
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function  updateUserStatus(userId, status){
    try{
        const [result] = await db.execute("update Users set status=? where user_id=?", [status, userId]);
        return result.affectedRows > 0;
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function  deleteUser(userId){
    try{
        const [result]= await db.execute("delete from Users where user_id=?" , [userId]);
        return result.affectedRows > 0;
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}

async function management() {
    try {
       // const users = await getAllUsers();
       // console.log(users);

/*         const user = await getuserById(3);
        if (user != null)
            console.log("User Found:", user);
        else
            console.log("User Not Found"); */

        /* const email = await getUserByEmail("sneha@gmail.com");
        if (email != null)
            console.log("User Found:", email);
        else
            console.log("User Not Found"); */


         /*  const result = await createUser(
            'Rahul Patil',
            'rahul@gmail.com',
            'rahul123',
            '9876543210',
            'Developer',
            'staff'
        );

        console.log("User Created Successfully");
        console.log(result); */

/*         const updated = await updateUser(3, 'Rahul Patil', '9876543210', 'Senior Developer');
        if (updated)
            console.log("User Updated Successfully"); */


       /*  const statusUpdated = await updateUserStatus(3, 'inactive');
        if (statusUpdated)
            console.log("User Status Updated Successfully");
        else
            console.log("Failed to update user status"); */

        const deleted = await deleteUser(3);
        if (deleted)
            console.log("User Deleted Successfully");
        else 
            console.log("Failed to delete user");


    }
    catch(err) {
        console.log("ERROR:", err);
    }
    finally {
        await db.end();
    }
}

management();