async function getAllCourses() {
    try {
        const [rows] = await db.execute("SELECT * FROM courses");
        return rows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}


async function getCourseById(courseId) {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM courses WHERE course_id=?",
            [courseId]
        );
        return rows[0] || null;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}


async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const [result] = await db.execute(
            `INSERT INTO courses
            (course_name, description, start_date, end_date, total_planned_hours)
            VALUES (?, ?, ?, ?, ?)`,
            [courseName, description, startDate, endDate, totalPlannedHours]
        );

        return result.insertId;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}


async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const [result] = await db.execute(
            `UPDATE courses
            SET course_name=?, description=?, start_date=?,
            end_date=?, total_planned_hours=?
            WHERE course_id=?`,
            [courseName, description, startDate, endDate, totalPlannedHours, courseId]
        );

        return result.affectedRows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}


async function updateCourseStatus(courseId, status) {
    try {
        const [result] = await db.execute(
            "UPDATE courses SET status=? WHERE course_id=?",
            [status, courseId]
        );

        return result.affectedRows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}


async function deleteCourse(courseId) {
    try {
        const [result] = await db.execute(
            "DELETE FROM courses WHERE course_id=?",
            [courseId]
        );

        return result.affectedRows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}


async function getCoursesByStatus(status) {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM courses WHERE status=?",
            [status]
        );

        return rows;
    }
    catch(err) {
        console.log("ERROR:", err);
    }
}



async function course() {
    try {

       
        // const courses = await getAllCourses();
        // console.log(courses);


       
        // const course = await getCourseById(1);
        // console.log(course);


       
        /*
        const result = await createCourse(
            'MERN Stack',
            'Full Stack Web Development',
            '2026-12-14',
            '2027-03-14',
            120
        );

        console.log("Course Created Successfully");
        console.log("Course ID:", result);
        */


     
        /*
        const updated = await updateCourse(
            1,
            'Advanced MERN Stack',
            'Advanced Full Stack Development',
            '2026-12-14',
            '2027-03-14',
            150
        );

        console.log("Affected Rows:", updated);
        */


      
        /*
        const statusUpdated = await updateCourseStatus(1, 'ongoing');
        console.log("Affected Rows:", statusUpdated);
        */


      
        /*
        const deleted = await deleteCourse(1);
        console.log("Affected Rows:", deleted);
        */


      
        const courses = await getCoursesByStatus('ongoing');
        console.log(courses);

    }
    catch(err) {
        console.log("ERROR:", err);
    }
    finally {
        await db.end();
    }
}

course();
