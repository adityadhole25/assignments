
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



async function getAllModules() {
    try {
        const [rows] = await db.execute("SELECT * FROM modules")
        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}



async function getModuleById(moduleId) {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM modules WHERE module_id=?",
            [moduleId]
        )
        return rows[0] || null
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}



async function getModulesByCourse(courseId) {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM modules WHERE course_id=?",
            [courseId]
        )
        return rows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}



async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const [result] = await db.execute(
            "INSERT INTO modules(course_id, module_name, description, planned_hours) VALUES(?,?,?,?)",
            [courseId, moduleName, description, plannedHours]
        )
        return result.insertId
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}



async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const [result] = await db.execute(
            "UPDATE modules SET module_name=?, description=?, planned_hours=? WHERE module_id=?",
            [moduleName, description, plannedHours, moduleId]
        )
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}



async function updateModuleStatus(moduleId, status) {
    try {
        const [result] = await db.execute(
            "UPDATE modules SET status=? WHERE module_id=?",
            [status, moduleId]
        )
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}



async function deleteModule(moduleId) {
    try {
        const [result] = await db.execute(
            "DELETE FROM modules WHERE module_id=?",
            [moduleId]
        )
        return result.affectedRows
    }
    catch(err) {
        console.log("ERROR:", err)
    }
}



async function modules() {
    try {


        // const modules = await getAllModules()
        // console.log(modules);


        /*
        const module = await getModuleById(1)
        if (module != null)
            console.log("Module Found:", module)
        else
            console.log("Module Not Found")
        */


        /*
        const modules = await getModulesByCourse(1)
        console.log(modules)
        */


        /*
        const result = await createModule(
            1,
            'ReactJS',
            'Introduction to ReactJS',
            20
        )

        console.log("Module Created Successfully")
        console.log("Module ID:", result)
        */


        /*
        const updated = await updateModule(
            1,
            'Advanced ReactJS',
            'Advanced React Concepts',
            30
        )

        if (updated)
            console.log("Module Updated Successfully")
        else
            console.log("Failed to update module")
        */


        /*
        const statusUpdated = await updateModuleStatus(1, 'ongoing')

        if (statusUpdated)
            console.log("Module Status Updated Successfully")
        else
            console.log("Failed to update module status")
        */


        /*
        const deleted = await deleteModule(1)

        if (deleted)
            console.log("Module Deleted Successfully")
        else
            console.log("Failed to delete module")
        */

    }
    catch(err) {
        console.log("ERROR:", err)
    }
    finally {
        await db.end()
    }
}

modules()
