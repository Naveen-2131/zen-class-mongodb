// Sample Database Data
const database = {
    users: [
        {
            _id: "507f1f77bcf86cd799439011",
            name: "Rajesh Kumar",
            email: "rajesh@zenclass.in",
            phone: "+91-9876543210",
            batch: "B42WD",
            mentor_id: "607f1f77bcf86cd799439001",
            status: "active",
            joined_date: "2020-08-01"
        },
        {
            _id: "507f1f77bcf86cd799439012",
            name: "Priya Sharma",
            email: "priya@zenclass.in",
            phone: "+91-9876543211",
            batch: "B42WD",
            mentor_id: "607f1f77bcf86cd799439001",
            status: "active",
            joined_date: "2020-08-01"
        },
        {
            _id: "507f1f77bcf86cd799439013",
            name: "Arun Vijay",
            email: "arun@zenclass.in",
            phone: "+91-9876543212",
            batch: "B42WD",
            mentor_id: "607f1f77bcf86cd799439002",
            status: "active",
            joined_date: "2020-08-01"
        },
        {
            _id: "507f1f77bcf86cd799439014",
            name: "Divya Lakshmi",
            email: "divya@zenclass.in",
            phone: "+91-9876543213",
            batch: "B42WD",
            mentor_id: "607f1f77bcf86cd799439001",
            status: "active",
            joined_date: "2020-08-01"
        },
        {
            _id: "507f1f77bcf86cd799439015",
            name: "Karthik Subramanian",
            email: "karthik@zenclass.in",
            phone: "+91-9876543214",
            batch: "B42WD",
            mentor_id: "607f1f77bcf86cd799439002",
            status: "active",
            joined_date: "2020-08-01"
        }
    ],

    mentors: [
        {
            _id: "607f1f77bcf86cd799439001",
            name: "Suresh Raina",
            email: "suresh.raina@zenclass.in",
            expertise: ["JavaScript", "React", "Node.js", "MongoDB"],
            experience_years: 8,
            mentee_count: 20
        },
        {
            _id: "607f1f77bcf86cd799439002",
            name: "Anjali Mehta",
            email: "anjali.mehta@zenclass.in",
            expertise: ["Python", "Django", "PostgreSQL", "AWS"],
            experience_years: 6,
            mentee_count: 18
        },
        {
            _id: "607f1f77bcf86cd799439003",
            name: "Vikram Singh",
            email: "vikram.singh@zenclass.in",
            expertise: ["Java", "Spring Boot", "Microservices", "Docker"],
            experience_years: 10,
            mentee_count: 12
        },
        {
            _id: "607f1f77bcf86cd799439004",
            name: "Lakshmi Narayanan",
            email: "lakshmi.n@zenclass.in",
            expertise: ["Full Stack", "MERN", "DevOps", "Kubernetes"],
            experience_years: 7,
            mentee_count: 16
        }
    ],

    topics: [
        {
            _id: "707f1f77bcf86cd799439001",
            topic_name: "HTML & CSS Fundamentals",
            topic_date: "2020-10-05",
            batch: "B42WD",
            duration_hours: 3
        },
        {
            _id: "707f1f77bcf86cd799439002",
            topic_name: "JavaScript ES6 Features",
            topic_date: "2020-10-08",
            batch: "B42WD",
            duration_hours: 4
        },
        {
            _id: "707f1f77bcf86cd799439003",
            topic_name: "React Components & Props",
            topic_date: "2020-10-12",
            batch: "B42WD",
            duration_hours: 4
        },
        {
            _id: "707f1f77bcf86cd799439004",
            topic_name: "MongoDB CRUD Operations",
            topic_date: "2020-10-18",
            batch: "B42WD",
            duration_hours: 3
        },
        {
            _id: "707f1f77bcf86cd799439005",
            topic_name: "Node.js & Express",
            topic_date: "2020-10-22",
            batch: "B42WD",
            duration_hours: 4
        },
        {
            _id: "707f1f77bcf86cd799439006",
            topic_name: "REST API Design",
            topic_date: "2020-10-28",
            batch: "B42WD",
            duration_hours: 3
        },
        {
            _id: "707f1f77bcf86cd799439007",
            topic_name: "Python Basics",
            topic_date: "2020-09-15",
            batch: "B42WD",
            duration_hours: 3
        }
    ],

    tasks: [
        {
            _id: "807f1f77bcf86cd799439001",
            task_name: "Build a Portfolio Website",
            task_date: "2020-10-06",
            due_date: "2020-10-10",
            batch: "B42WD",
            submissions: [
                { user_id: "507f1f77bcf86cd799439011", submitted_date: "2020-10-09", status: "submitted", score: 95 },
                { user_id: "507f1f77bcf86cd799439012", submitted_date: "2020-10-10", status: "submitted", score: 88 }
            ]
        },
        {
            _id: "807f1f77bcf86cd799439002",
            task_name: "JavaScript Array Methods Exercise",
            task_date: "2020-10-09",
            due_date: "2020-10-13",
            batch: "B42WD",
            submissions: [
                { user_id: "507f1f77bcf86cd799439011", submitted_date: "2020-10-12", status: "submitted", score: 92 }
            ]
        },
        {
            _id: "807f1f77bcf86cd799439003",
            task_name: "React Todo App",
            task_date: "2020-10-13",
            due_date: "2020-10-20",
            batch: "B42WD",
            submissions: [
                { user_id: "507f1f77bcf86cd799439011", submitted_date: "2020-10-19", status: "submitted", score: 90 },
                { user_id: "507f1f77bcf86cd799439013", submitted_date: "2020-10-20", status: "submitted", score: 85 }
            ]
        },
        {
            _id: "807f1f77bcf86cd799439004",
            task_name: "MongoDB Database Design",
            task_date: "2020-10-19",
            due_date: "2020-10-25",
            batch: "B42WD",
            submissions: [
                { user_id: "507f1f77bcf86cd799439012", submitted_date: "2020-10-24", status: "submitted", score: 87 }
            ]
        },
        {
            _id: "807f1f77bcf86cd799439005",
            task_name: "Express REST API Project",
            task_date: "2020-10-23",
            due_date: "2020-10-30",
            batch: "B42WD",
            submissions: []
        }
    ],

    attendance: [
        { user_id: "507f1f77bcf86cd799439011", topic_id: "707f1f77bcf86cd799439001", date: "2020-10-05", status: "present" },
        { user_id: "507f1f77bcf86cd799439012", topic_id: "707f1f77bcf86cd799439001", date: "2020-10-05", status: "present" },
        { user_id: "507f1f77bcf86cd799439013", topic_id: "707f1f77bcf86cd799439001", date: "2020-10-05", status: "absent" },
        { user_id: "507f1f77bcf86cd799439011", topic_id: "707f1f77bcf86cd799439004", date: "2020-10-18", status: "present" },
        { user_id: "507f1f77bcf86cd799439012", topic_id: "707f1f77bcf86cd799439004", date: "2020-10-18", status: "absent" },
        { user_id: "507f1f77bcf86cd799439014", topic_id: "707f1f77bcf86cd799439004", date: "2020-10-18", status: "absent" },
        { user_id: "507f1f77bcf86cd799439011", topic_id: "707f1f77bcf86cd799439005", date: "2020-10-22", status: "present" },
        { user_id: "507f1f77bcf86cd799439013", topic_id: "707f1f77bcf86cd799439005", date: "2020-10-22", status: "absent" },
        { user_id: "507f1f77bcf86cd799439015", topic_id: "707f1f77bcf86cd799439005", date: "2020-10-22", status: "absent" }
    ],

    codekata: [
        {
            user_id: "507f1f77bcf86cd799439011",
            problems_solved: 145,
            difficulty_breakdown: { easy: 80, medium: 50, hard: 15 }
        },
        {
            user_id: "507f1f77bcf86cd799439012",
            problems_solved: 98,
            difficulty_breakdown: { easy: 60, medium: 30, hard: 8 }
        },
        {
            user_id: "507f1f77bcf86cd799439013",
            problems_solved: 67,
            difficulty_breakdown: { easy: 45, medium: 18, hard: 4 }
        },
        {
            user_id: "507f1f77bcf86cd799439014",
            problems_solved: 112,
            difficulty_breakdown: { easy: 70, medium: 35, hard: 7 }
        },
        {
            user_id: "507f1f77bcf86cd799439015",
            problems_solved: 89,
            difficulty_breakdown: { easy: 55, medium: 28, hard: 6 }
        }
    ],

    company_drives: [
        {
            _id: "907f1f77bcf86cd799439001",
            company_name: "TCS",
            drive_date: "2020-10-16",
            students_appeared: ["507f1f77bcf86cd799439011", "507f1f77bcf86cd799439012", "507f1f77bcf86cd799439013"],
            positions: ["Software Developer", "System Engineer"],
            package_range: { min: 3.5, max: 7.0, currency: "LPA" }
        },
        {
            _id: "907f1f77bcf86cd799439002",
            company_name: "Infosys",
            drive_date: "2020-10-20",
            students_appeared: ["507f1f77bcf86cd799439011", "507f1f77bcf86cd799439014", "507f1f77bcf86cd799439015"],
            positions: ["Software Engineer", "Specialist Programmer"],
            package_range: { min: 4.0, max: 9.0, currency: "LPA" }
        },
        {
            _id: "907f1f77bcf86cd799439003",
            company_name: "Wipro",
            drive_date: "2020-10-25",
            students_appeared: ["507f1f77bcf86cd799439012", "507f1f77bcf86cd799439013", "507f1f77bcf86cd799439014"],
            positions: ["Project Engineer", "Senior Software Engineer"],
            package_range: { min: 3.8, max: 8.5, currency: "LPA" }
        },
        {
            _id: "907f1f77bcf86cd799439004",
            company_name: "Cognizant",
            drive_date: "2020-10-28",
            students_appeared: ["507f1f77bcf86cd799439011", "507f1f77bcf86cd799439012", "507f1f77bcf86cd799439015"],
            positions: ["Programmer Analyst", "Associate"],
            package_range: { min: 4.5, max: 7.5, currency: "LPA" }
        },
        {
            _id: "907f1f77bcf86cd799439005",
            company_name: "Amazon",
            drive_date: "2020-11-05",
            students_appeared: ["507f1f77bcf86cd799439011", "507f1f77bcf86cd799439014"],
            positions: ["SDE-1", "Support Engineer"],
            package_range: { min: 12.0, max: 28.0, currency: "LPA" }
        },
        {
            _id: "907f1f77bcf86cd799439006",
            company_name: "Zoho",
            drive_date: "2020-10-12",
            students_appeared: ["507f1f77bcf86cd799439013", "507f1f77bcf86cd799439015"],
            positions: ["Member Technical Staff"],
            package_range: { min: 5.0, max: 10.0, currency: "LPA" }
        }
    ]
};

// Schema Definitions
const schemas = {
    users: {
        name: "Users Collection",
        icon: "👥",
        fields: [
            { name: "_id", type: "ObjectId", description: "Unique identifier" },
            { name: "name", type: "String", description: "Student name" },
            { name: "email", type: "String (unique)", description: "Email address" },
            { name: "phone", type: "String", description: "Phone number" },
            { name: "batch", type: "String", description: "Batch code" },
            { name: "mentor_id", type: "ObjectId (ref: mentors)", description: "Assigned mentor" },
            { name: "status", type: "String (enum)", description: "active, inactive, graduated" },
            { name: "joined_date", type: "Date", description: "Enrollment date" }
        ]
    },
    mentors: {
        name: "Mentors Collection",
        icon: "👨‍🏫",
        fields: [
            { name: "_id", type: "ObjectId", description: "Unique identifier" },
            { name: "name", type: "String", description: "Mentor name" },
            { name: "email", type: "String (unique)", description: "Email address" },
            { name: "expertise", type: "Array<String>", description: "Areas of expertise" },
            { name: "experience_years", type: "Number", description: "Years of experience" },
            { name: "mentee_count", type: "Number", description: "Number of mentees" }
        ]
    },
    topics: {
        name: "Topics Collection",
        icon: "📚",
        fields: [
            { name: "_id", type: "ObjectId", description: "Unique identifier" },
            { name: "topic_name", type: "String", description: "Topic title" },
            { name: "topic_date", type: "Date", description: "Date taught" },
            { name: "batch", type: "String", description: "Batch code" },
            { name: "duration_hours", type: "Number", description: "Duration in hours" }
        ]
    },
    tasks: {
        name: "Tasks Collection",
        icon: "📝",
        fields: [
            { name: "_id", type: "ObjectId", description: "Unique identifier" },
            { name: "task_name", type: "String", description: "Task title" },
            { name: "task_date", type: "Date", description: "Date assigned" },
            { name: "due_date", type: "Date", description: "Submission deadline" },
            { name: "batch", type: "String", description: "Batch code" },
            { name: "submissions", type: "Array<Object>", description: "Student submissions" }
        ]
    },
    attendance: {
        name: "Attendance Collection",
        icon: "✅",
        fields: [
            { name: "user_id", type: "ObjectId (ref: users)", description: "Student reference" },
            { name: "topic_id", type: "ObjectId (ref: topics)", description: "Topic reference" },
            { name: "date", type: "Date", description: "Attendance date" },
            { name: "status", type: "String (enum)", description: "present, absent, late" }
        ]
    },
    codekata: {
        name: "Codekata Collection",
        icon: "💻",
        fields: [
            { name: "user_id", type: "ObjectId (ref: users)", description: "Student reference" },
            { name: "problems_solved", type: "Number", description: "Total problems solved" },
            { name: "difficulty_breakdown", type: "Object", description: "Easy, medium, hard counts" }
        ]
    },
    company_drives: {
        name: "Company Drives Collection",
        icon: "🏢",
        fields: [
            { name: "_id", type: "ObjectId", description: "Unique identifier" },
            { name: "company_name", type: "String", description: "Company name" },
            { name: "drive_date", type: "Date", description: "Drive date" },
            { name: "students_appeared", type: "Array<ObjectId>", description: "Student references" },
            { name: "positions", type: "Array<String>", description: "Job positions" },
            { name: "package_range", type: "Object", description: "Salary range" }
        ]
    }
};
