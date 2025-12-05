// ============================================
// ZEN CLASS PROGRAMME - MONGODB DATABASE DESIGN
// ============================================
// Reference: https://www.zenclass.in
// Database Name: zen_class_db

// ============================================
// 1. USERS COLLECTION
// ============================================
db.createCollection("users", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["name", "email", "phone", "batch", "mentor_id"],
            properties: {
                name: { bsonType: "string" },
                email: { bsonType: "string" },
                phone: { bsonType: "string" },
                batch: { bsonType: "string" },
                mentor_id: { bsonType: "objectId" },
                profile_pic: { bsonType: "string" },
                joined_date: { bsonType: "date" },
                status: { enum: ["active", "inactive", "graduated"] }
            }
        }
    }
});

// Sample Users Data
db.users.insertMany([
    {
        _id: ObjectId("507f1f77bcf86cd799439011"),
        name: "Rajesh Kumar",
        email: "rajesh@zenclass.in",
        phone: "+91-9876543210",
        batch: "B42WD",
        mentor_id: ObjectId("607f1f77bcf86cd799439001"),
        profile_pic: "https://i.pravatar.cc/150?img=1",
        joined_date: new Date("2020-08-01"),
        status: "active"
    },
    {
        _id: ObjectId("507f1f77bcf86cd799439012"),
        name: "Priya Sharma",
        email: "priya@zenclass.in",
        phone: "+91-9876543211",
        batch: "B42WD",
        mentor_id: ObjectId("607f1f77bcf86cd799439001"),
        profile_pic: "https://i.pravatar.cc/150?img=2",
        joined_date: new Date("2020-08-01"),
        status: "active"
    },
    {
        _id: ObjectId("507f1f77bcf86cd799439013"),
        name: "Arun Vijay",
        email: "arun@zenclass.in",
        phone: "+91-9876543212",
        batch: "B42WD",
        mentor_id: ObjectId("607f1f77bcf86cd799439002"),
        profile_pic: "https://i.pravatar.cc/150?img=3",
        joined_date: new Date("2020-08-01"),
        status: "active"
    },
    {
        _id: ObjectId("507f1f77bcf86cd799439014"),
        name: "Divya Lakshmi",
        email: "divya@zenclass.in",
        phone: "+91-9876543213",
        batch: "B42WD",
        mentor_id: ObjectId("607f1f77bcf86cd799439001"),
        profile_pic: "https://i.pravatar.cc/150?img=4",
        joined_date: new Date("2020-08-01"),
        status: "active"
    },
    {
        _id: ObjectId("507f1f77bcf86cd799439015"),
        name: "Karthik Subramanian",
        email: "karthik@zenclass.in",
        phone: "+91-9876543214",
        batch: "B42WD",
        mentor_id: ObjectId("607f1f77bcf86cd799439002"),
        profile_pic: "https://i.pravatar.cc/150?img=5",
        joined_date: new Date("2020-08-01"),
        status: "active"
    }
]);

// ============================================
// 2. MENTORS COLLECTION
// ============================================
db.createCollection("mentors", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["name", "email", "expertise"],
            properties: {
                name: { bsonType: "string" },
                email: { bsonType: "string" },
                expertise: { bsonType: "array" },
                experience_years: { bsonType: "int" },
                mentee_count: { bsonType: "int" }
            }
        }
    }
});

// Sample Mentors Data
db.mentors.insertMany([
    {
        _id: ObjectId("607f1f77bcf86cd799439001"),
        name: "Suresh Raina",
        email: "suresh.raina@zenclass.in",
        expertise: ["JavaScript", "React", "Node.js", "MongoDB"],
        experience_years: 8,
        mentee_count: 20
    },
    {
        _id: ObjectId("607f1f77bcf86cd799439002"),
        name: "Anjali Mehta",
        email: "anjali.mehta@zenclass.in",
        expertise: ["Python", "Django", "PostgreSQL", "AWS"],
        experience_years: 6,
        mentee_count: 18
    },
    {
        _id: ObjectId("607f1f77bcf86cd799439003"),
        name: "Vikram Singh",
        email: "vikram.singh@zenclass.in",
        expertise: ["Java", "Spring Boot", "Microservices", "Docker"],
        experience_years: 10,
        mentee_count: 12
    },
    {
        _id: ObjectId("607f1f77bcf86cd799439004"),
        name: "Lakshmi Narayanan",
        email: "lakshmi.n@zenclass.in",
        expertise: ["Full Stack", "MERN", "DevOps", "Kubernetes"],
        experience_years: 7,
        mentee_count: 16
    }
]);

// ============================================
// 3. TOPICS COLLECTION
// ============================================
db.createCollection("topics", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["topic_name", "topic_date", "batch"],
            properties: {
                topic_name: { bsonType: "string" },
                topic_date: { bsonType: "date" },
                batch: { bsonType: "string" },
                duration_hours: { bsonType: "int" },
                mentor_id: { bsonType: "objectId" }
            }
        }
    }
});

// Sample Topics Data
db.topics.insertMany([
    {
        _id: ObjectId("707f1f77bcf86cd799439001"),
        topic_name: "HTML & CSS Fundamentals",
        topic_date: new Date("2020-10-05"),
        batch: "B42WD",
        duration_hours: 3,
        mentor_id: ObjectId("607f1f77bcf86cd799439001")
    },
    {
        _id: ObjectId("707f1f77bcf86cd799439002"),
        topic_name: "JavaScript ES6 Features",
        topic_date: new Date("2020-10-08"),
        batch: "B42WD",
        duration_hours: 4,
        mentor_id: ObjectId("607f1f77bcf86cd799439001")
    },
    {
        _id: ObjectId("707f1f77bcf86cd799439003"),
        topic_name: "React Components & Props",
        topic_date: new Date("2020-10-12"),
        batch: "B42WD",
        duration_hours: 4,
        mentor_id: ObjectId("607f1f77bcf86cd799439001")
    },
    {
        _id: ObjectId("707f1f77bcf86cd799439004"),
        topic_name: "MongoDB CRUD Operations",
        topic_date: new Date("2020-10-18"),
        batch: "B42WD",
        duration_hours: 3,
        mentor_id: ObjectId("607f1f77bcf86cd799439002")
    },
    {
        _id: ObjectId("707f1f77bcf86cd799439005"),
        topic_name: "Node.js & Express",
        topic_date: new Date("2020-10-22"),
        batch: "B42WD",
        duration_hours: 4,
        mentor_id: ObjectId("607f1f77bcf86cd799439002")
    },
    {
        _id: ObjectId("707f1f77bcf86cd799439006"),
        topic_name: "REST API Design",
        topic_date: new Date("2020-10-28"),
        batch: "B42WD",
        duration_hours: 3,
        mentor_id: ObjectId("607f1f77bcf86cd799439001")
    },
    {
        _id: ObjectId("707f1f77bcf86cd799439007"),
        topic_name: "Python Basics",
        topic_date: new Date("2020-09-15"),
        batch: "B42WD",
        duration_hours: 3,
        mentor_id: ObjectId("607f1f77bcf86cd799439002")
    }
]);

// ============================================
// 4. TASKS COLLECTION
// ============================================
db.createCollection("tasks", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["task_name", "task_date", "topic_id", "due_date"],
            properties: {
                task_name: { bsonType: "string" },
                task_date: { bsonType: "date" },
                topic_id: { bsonType: "objectId" },
                due_date: { bsonType: "date" },
                batch: { bsonType: "string" },
                submissions: { bsonType: "array" }
            }
        }
    }
});

// Sample Tasks Data
db.tasks.insertMany([
    {
        _id: ObjectId("807f1f77bcf86cd799439001"),
        task_name: "Build a Portfolio Website",
        task_date: new Date("2020-10-06"),
        topic_id: ObjectId("707f1f77bcf86cd799439001"),
        due_date: new Date("2020-10-10"),
        batch: "B42WD",
        submissions: [
            {
                user_id: ObjectId("507f1f77bcf86cd799439011"),
                submitted_date: new Date("2020-10-09"),
                status: "submitted",
                score: 95
            },
            {
                user_id: ObjectId("507f1f77bcf86cd799439012"),
                submitted_date: new Date("2020-10-10"),
                status: "submitted",
                score: 88
            }
        ]
    },
    {
        _id: ObjectId("807f1f77bcf86cd799439002"),
        task_name: "JavaScript Array Methods Exercise",
        task_date: new Date("2020-10-09"),
        topic_id: ObjectId("707f1f77bcf86cd799439002"),
        due_date: new Date("2020-10-13"),
        batch: "B42WD",
        submissions: [
            {
                user_id: ObjectId("507f1f77bcf86cd799439011"),
                submitted_date: new Date("2020-10-12"),
                status: "submitted",
                score: 92
            }
        ]
    },
    {
        _id: ObjectId("807f1f77bcf86cd799439003"),
        task_name: "React Todo App",
        task_date: new Date("2020-10-13"),
        topic_id: ObjectId("707f1f77bcf86cd799439003"),
        due_date: new Date("2020-10-20"),
        batch: "B42WD",
        submissions: [
            {
                user_id: ObjectId("507f1f77bcf86cd799439011"),
                submitted_date: new Date("2020-10-19"),
                status: "submitted",
                score: 90
            },
            {
                user_id: ObjectId("507f1f77bcf86cd799439013"),
                submitted_date: new Date("2020-10-20"),
                status: "submitted",
                score: 85
            }
        ]
    },
    {
        _id: ObjectId("807f1f77bcf86cd799439004"),
        task_name: "MongoDB Database Design",
        task_date: new Date("2020-10-19"),
        topic_id: ObjectId("707f1f77bcf86cd799439004"),
        due_date: new Date("2020-10-25"),
        batch: "B42WD",
        submissions: [
            {
                user_id: ObjectId("507f1f77bcf86cd799439012"),
                submitted_date: new Date("2020-10-24"),
                status: "submitted",
                score: 87
            }
        ]
    },
    {
        _id: ObjectId("807f1f77bcf86cd799439005"),
        task_name: "Express REST API Project",
        task_date: new Date("2020-10-23"),
        topic_id: ObjectId("707f1f77bcf86cd799439005"),
        due_date: new Date("2020-10-30"),
        batch: "B42WD",
        submissions: []
    }
]);

// ============================================
// 5. ATTENDANCE COLLECTION
// ============================================
db.createCollection("attendance", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["user_id", "topic_id", "date", "status"],
            properties: {
                user_id: { bsonType: "objectId" },
                topic_id: { bsonType: "objectId" },
                date: { bsonType: "date" },
                status: { enum: ["present", "absent", "late"] }
            }
        }
    }
});

// Sample Attendance Data
db.attendance.insertMany([
    // October 5, 2020
    {
        user_id: ObjectId("507f1f77bcf86cd799439011"),
        topic_id: ObjectId("707f1f77bcf86cd799439001"),
        date: new Date("2020-10-05"),
        status: "present"
    },
    {
        user_id: ObjectId("507f1f77bcf86cd799439012"),
        topic_id: ObjectId("707f1f77bcf86cd799439001"),
        date: new Date("2020-10-05"),
        status: "present"
    },
    {
        user_id: ObjectId("507f1f77bcf86cd799439013"),
        topic_id: ObjectId("707f1f77bcf86cd799439001"),
        date: new Date("2020-10-05"),
        status: "absent"
    },
    // October 18, 2020
    {
        user_id: ObjectId("507f1f77bcf86cd799439011"),
        topic_id: ObjectId("707f1f77bcf86cd799439004"),
        date: new Date("2020-10-18"),
        status: "present"
    },
    {
        user_id: ObjectId("507f1f77bcf86cd799439012"),
        topic_id: ObjectId("707f1f77bcf86cd799439004"),
        date: new Date("2020-10-18"),
        status: "absent"
    },
    {
        user_id: ObjectId("507f1f77bcf86cd799439014"),
        topic_id: ObjectId("707f1f77bcf86cd799439004"),
        date: new Date("2020-10-18"),
        status: "absent"
    },
    // October 22, 2020
    {
        user_id: ObjectId("507f1f77bcf86cd799439011"),
        topic_id: ObjectId("707f1f77bcf86cd799439005"),
        date: new Date("2020-10-22"),
        status: "present"
    },
    {
        user_id: ObjectId("507f1f77bcf86cd799439013"),
        topic_id: ObjectId("707f1f77bcf86cd799439005"),
        date: new Date("2020-10-22"),
        status: "absent"
    },
    {
        user_id: ObjectId("507f1f77bcf86cd799439015"),
        topic_id: ObjectId("707f1f77bcf86cd799439005"),
        date: new Date("2020-10-22"),
        status: "absent"
    }
]);

// ============================================
// 6. CODEKATA COLLECTION
// ============================================
db.createCollection("codekata", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["user_id", "problems_solved"],
            properties: {
                user_id: { bsonType: "objectId" },
                problems_solved: { bsonType: "int" },
                last_solved_date: { bsonType: "date" },
                difficulty_breakdown: { bsonType: "object" }
            }
        }
    }
});

// Sample Codekata Data
db.codekata.insertMany([
    {
        user_id: ObjectId("507f1f77bcf86cd799439011"),
        problems_solved: 145,
        last_solved_date: new Date("2020-10-30"),
        difficulty_breakdown: {
            easy: 80,
            medium: 50,
            hard: 15
        }
    },
    {
        user_id: ObjectId("507f1f77bcf86cd799439012"),
        problems_solved: 98,
        last_solved_date: new Date("2020-10-28"),
        difficulty_breakdown: {
            easy: 60,
            medium: 30,
            hard: 8
        }
    },
    {
        user_id: ObjectId("507f1f77bcf86cd799439013"),
        problems_solved: 67,
        last_solved_date: new Date("2020-10-25"),
        difficulty_breakdown: {
            easy: 45,
            medium: 18,
            hard: 4
        }
    },
    {
        user_id: ObjectId("507f1f77bcf86cd799439014"),
        problems_solved: 112,
        last_solved_date: new Date("2020-10-29"),
        difficulty_breakdown: {
            easy: 70,
            medium: 35,
            hard: 7
        }
    },
    {
        user_id: ObjectId("507f1f77bcf86cd799439015"),
        problems_solved: 89,
        last_solved_date: new Date("2020-10-27"),
        difficulty_breakdown: {
            easy: 55,
            medium: 28,
            hard: 6
        }
    }
]);

// ============================================
// 7. COMPANY DRIVES COLLECTION
// ============================================
db.createCollection("company_drives", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["company_name", "drive_date", "students_appeared"],
            properties: {
                company_name: { bsonType: "string" },
                drive_date: { bsonType: "date" },
                students_appeared: { bsonType: "array" },
                positions: { bsonType: "array" },
                package_range: { bsonType: "object" }
            }
        }
    }
});

// Sample Company Drives Data
db.company_drives.insertMany([
    {
        _id: ObjectId("907f1f77bcf86cd799439001"),
        company_name: "TCS",
        drive_date: new Date("2020-10-16"),
        students_appeared: [
            ObjectId("507f1f77bcf86cd799439011"),
            ObjectId("507f1f77bcf86cd799439012"),
            ObjectId("507f1f77bcf86cd799439013")
        ],
        positions: ["Software Developer", "System Engineer"],
        package_range: {
            min: 3.5,
            max: 7.0,
            currency: "LPA"
        }
    },
    {
        _id: ObjectId("907f1f77bcf86cd799439002"),
        company_name: "Infosys",
        drive_date: new Date("2020-10-20"),
        students_appeared: [
            ObjectId("507f1f77bcf86cd799439011"),
            ObjectId("507f1f77bcf86cd799439014"),
            ObjectId("507f1f77bcf86cd799439015")
        ],
        positions: ["Software Engineer", "Specialist Programmer"],
        package_range: {
            min: 4.0,
            max: 9.0,
            currency: "LPA"
        }
    },
    {
        _id: ObjectId("907f1f77bcf86cd799439003"),
        company_name: "Wipro",
        drive_date: new Date("2020-10-25"),
        students_appeared: [
            ObjectId("507f1f77bcf86cd799439012"),
            ObjectId("507f1f77bcf86cd799439013"),
            ObjectId("507f1f77bcf86cd799439014")
        ],
        positions: ["Project Engineer", "Senior Software Engineer"],
        package_range: {
            min: 3.8,
            max: 8.5,
            currency: "LPA"
        }
    },
    {
        _id: ObjectId("907f1f77bcf86cd799439004"),
        company_name: "Cognizant",
        drive_date: new Date("2020-10-28"),
        students_appeared: [
            ObjectId("507f1f77bcf86cd799439011"),
            ObjectId("507f1f77bcf86cd799439012"),
            ObjectId("507f1f77bcf86cd799439015")
        ],
        positions: ["Programmer Analyst", "Associate"],
        package_range: {
            min: 4.5,
            max: 7.5,
            currency: "LPA"
        }
    },
    {
        _id: ObjectId("907f1f77bcf86cd799439005"),
        company_name: "Amazon",
        drive_date: new Date("2020-11-05"),
        students_appeared: [
            ObjectId("507f1f77bcf86cd799439011"),
            ObjectId("507f1f77bcf86cd799439014")
        ],
        positions: ["SDE-1", "Support Engineer"],
        package_range: {
            min: 12.0,
            max: 28.0,
            currency: "LPA"
        }
    },
    {
        _id: ObjectId("907f1f77bcf86cd799439006"),
        company_name: "Zoho",
        drive_date: new Date("2020-10-12"),
        students_appeared: [
            ObjectId("507f1f77bcf86cd799439013"),
            ObjectId("507f1f77bcf86cd799439015")
        ],
        positions: ["Member Technical Staff"],
        package_range: {
            min: 5.0,
            max: 10.0,
            currency: "LPA"
        }
    }
]);

// ============================================
// CREATE INDEXES FOR BETTER QUERY PERFORMANCE
// ============================================

// Users indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ mentor_id: 1 });
db.users.createIndex({ batch: 1 });

// Topics indexes
db.topics.createIndex({ topic_date: 1 });
db.topics.createIndex({ batch: 1 });

// Tasks indexes
db.tasks.createIndex({ task_date: 1 });
db.tasks.createIndex({ topic_id: 1 });
db.tasks.createIndex({ "submissions.user_id": 1 });

// Attendance indexes
db.attendance.createIndex({ user_id: 1, date: 1 });
db.attendance.createIndex({ date: 1 });
db.attendance.createIndex({ status: 1 });

// Codekata indexes
db.codekata.createIndex({ user_id: 1 }, { unique: true });

// Company drives indexes
db.company_drives.createIndex({ drive_date: 1 });
db.company_drives.createIndex({ students_appeared: 1 });

// Mentors indexes
db.mentors.createIndex({ email: 1 }, { unique: true });
db.mentors.createIndex({ mentee_count: 1 });
