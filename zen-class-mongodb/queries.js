// ============================================
// ZEN CLASS PROGRAMME - MONGODB QUERIES
// ============================================
// All queries for the Zen Class Programme requirements

// ============================================
// QUERY 1: Find all the topics and tasks which are taught in the month of October
// ============================================

console.log("\n=== QUERY 1: Topics and Tasks taught in October ===\n");

// Find all topics taught in October 2020
db.topics.aggregate([
    {
        $match: {
            topic_date: {
                $gte: new Date("2020-10-01"),
                $lt: new Date("2020-11-01")
            }
        }
    },
    {
        $project: {
            _id: 1,
            topic_name: 1,
            topic_date: 1,
            batch: 1,
            duration_hours: 1
        }
    },
    {
        $sort: { topic_date: 1 }
    }
]);

// Find all tasks assigned in October 2020
db.tasks.aggregate([
    {
        $match: {
            task_date: {
                $gte: new Date("2020-10-01"),
                $lt: new Date("2020-11-01")
            }
        }
    },
    {
        $lookup: {
            from: "topics",
            localField: "topic_id",
            foreignField: "_id",
            as: "topic_info"
        }
    },
    {
        $unwind: "$topic_info"
    },
    {
        $project: {
            _id: 1,
            task_name: 1,
            task_date: 1,
            due_date: 1,
            "topic_info.topic_name": 1,
            batch: 1
        }
    },
    {
        $sort: { task_date: 1 }
    }
]);

// Combined query: Topics and Tasks in October
db.topics.aggregate([
    {
        $match: {
            topic_date: {
                $gte: new Date("2020-10-01"),
                $lt: new Date("2020-11-01")
            }
        }
    },
    {
        $lookup: {
            from: "tasks",
            localField: "_id",
            foreignField: "topic_id",
            as: "related_tasks"
        }
    },
    {
        $project: {
            topic_name: 1,
            topic_date: 1,
            batch: 1,
            duration_hours: 1,
            related_tasks: {
                $filter: {
                    input: "$related_tasks",
                    as: "task",
                    cond: {
                        $and: [
                            { $gte: ["$$task.task_date", new Date("2020-10-01")] },
                            { $lt: ["$$task.task_date", new Date("2020-11-01")] }
                        ]
                    }
                }
            }
        }
    },
    {
        $sort: { topic_date: 1 }
    }
]);


// ============================================
// QUERY 2: Find all the company drives which appeared between 15-Oct-2020 and 31-Oct-2020
// ============================================

console.log("\n=== QUERY 2: Company Drives between 15-Oct-2020 and 31-Oct-2020 ===\n");

db.company_drives.find({
    drive_date: {
        $gte: new Date("2020-10-15"),
        $lte: new Date("2020-10-31")
    }
}).sort({ drive_date: 1 });

// With detailed information
db.company_drives.aggregate([
    {
        $match: {
            drive_date: {
                $gte: new Date("2020-10-15"),
                $lte: new Date("2020-10-31")
            }
        }
    },
    {
        $project: {
            company_name: 1,
            drive_date: 1,
            positions: 1,
            package_range: 1,
            total_students: { $size: "$students_appeared" }
        }
    },
    {
        $sort: { drive_date: 1 }
    }
]);


// ============================================
// QUERY 3: Find all the company drives and students who appeared for the placement
// ============================================

console.log("\n=== QUERY 3: Company Drives and Students who appeared ===\n");

db.company_drives.aggregate([
    {
        $unwind: "$students_appeared"
    },
    {
        $lookup: {
            from: "users",
            localField: "students_appeared",
            foreignField: "_id",
            as: "student_info"
        }
    },
    {
        $unwind: "$student_info"
    },
    {
        $project: {
            company_name: 1,
            drive_date: 1,
            positions: 1,
            "student_info.name": 1,
            "student_info.email": 1,
            "student_info.batch": 1,
            package_range: 1
        }
    },
    {
        $sort: { drive_date: 1, company_name: 1 }
    }
]);

// Alternative: Group by company
db.company_drives.aggregate([
    {
        $lookup: {
            from: "users",
            localField: "students_appeared",
            foreignField: "_id",
            as: "students"
        }
    },
    {
        $project: {
            company_name: 1,
            drive_date: 1,
            positions: 1,
            package_range: 1,
            students: {
                $map: {
                    input: "$students",
                    as: "student",
                    in: {
                        name: "$$student.name",
                        email: "$$student.email",
                        batch: "$$student.batch"
                    }
                }
            },
            total_appeared: { $size: "$students" }
        }
    },
    {
        $sort: { drive_date: 1 }
    }
]);


// ============================================
// QUERY 4: Find the number of problems solved by the user in codekata
// ============================================

console.log("\n=== QUERY 4: Number of problems solved by users in Codekata ===\n");

// For all users
db.codekata.aggregate([
    {
        $lookup: {
            from: "users",
            localField: "user_id",
            foreignField: "_id",
            as: "user_info"
        }
    },
    {
        $unwind: "$user_info"
    },
    {
        $project: {
            "user_info.name": 1,
            "user_info.email": 1,
            problems_solved: 1,
            difficulty_breakdown: 1,
            last_solved_date: 1
        }
    },
    {
        $sort: { problems_solved: -1 }
    }
]);

// For a specific user (example: Rajesh Kumar)
db.codekata.aggregate([
    {
        $lookup: {
            from: "users",
            localField: "user_id",
            foreignField: "_id",
            as: "user_info"
        }
    },
    {
        $unwind: "$user_info"
    },
    {
        $match: {
            "user_info.name": "Rajesh Kumar"
        }
    },
    {
        $project: {
            "user_info.name": 1,
            "user_info.email": 1,
            problems_solved: 1,
            difficulty_breakdown: 1,
            last_solved_date: 1
        }
    }
]);

// Summary statistics
db.codekata.aggregate([
    {
        $group: {
            _id: null,
            total_users: { $sum: 1 },
            total_problems_solved: { $sum: "$problems_solved" },
            avg_problems_per_user: { $avg: "$problems_solved" },
            max_problems: { $max: "$problems_solved" },
            min_problems: { $min: "$problems_solved" }
        }
    }
]);


// ============================================
// QUERY 5: Find all the mentors with mentee count more than 15
// ============================================

console.log("\n=== QUERY 5: Mentors with more than 15 mentees ===\n");

db.mentors.find({
    mentee_count: { $gt: 15 }
}).sort({ mentee_count: -1 });

// With detailed information
db.mentors.aggregate([
    {
        $match: {
            mentee_count: { $gt: 15 }
        }
    },
    {
        $lookup: {
            from: "users",
            localField: "_id",
            foreignField: "mentor_id",
            as: "mentees"
        }
    },
    {
        $project: {
            name: 1,
            email: 1,
            expertise: 1,
            experience_years: 1,
            mentee_count: 1,
            actual_mentee_count: { $size: "$mentees" },
            mentee_names: {
                $map: {
                    input: "$mentees",
                    as: "mentee",
                    in: "$$mentee.name"
                }
            }
        }
    },
    {
        $sort: { mentee_count: -1 }
    }
]);


// ============================================
// QUERY 6: Find the number of users who are absent and task is not submitted 
// between 15-Oct-2020 and 31-Oct-2020
// ============================================

console.log("\n=== QUERY 6: Users absent AND task not submitted (15-Oct to 31-Oct-2020) ===\n");

// Step 1: Find users who were absent between the dates
db.attendance.aggregate([
    {
        $match: {
            date: {
                $gte: new Date("2020-10-15"),
                $lte: new Date("2020-10-31")
            },
            status: "absent"
        }
    },
    {
        $group: {
            _id: "$user_id",
            absent_dates: { $push: "$date" },
            absent_count: { $sum: 1 }
        }
    },
    {
        $lookup: {
            from: "tasks",
            let: { userId: "$_id" },
            pipeline: [
                {
                    $match: {
                        due_date: {
                            $gte: new Date("2020-10-15"),
                            $lte: new Date("2020-10-31")
                        }
                    }
                },
                {
                    $project: {
                        task_name: 1,
                        due_date: 1,
                        submitted: {
                            $in: ["$$userId", "$submissions.user_id"]
                        }
                    }
                }
            ],
            as: "tasks_info"
        }
    },
    {
        $project: {
            absent_dates: 1,
            absent_count: 1,
            tasks_not_submitted: {
                $filter: {
                    input: "$tasks_info",
                    as: "task",
                    cond: { $eq: ["$$task.submitted", false] }
                }
            }
        }
    },
    {
        $match: {
            "tasks_not_submitted.0": { $exists: true }
        }
    },
    {
        $lookup: {
            from: "users",
            localField: "_id",
            foreignField: "_id",
            as: "user_info"
        }
    },
    {
        $unwind: "$user_info"
    },
    {
        $project: {
            "user_info.name": 1,
            "user_info.email": 1,
            "user_info.batch": 1,
            absent_count: 1,
            absent_dates: 1,
            tasks_not_submitted: {
                $map: {
                    input: "$tasks_not_submitted",
                    as: "task",
                    in: {
                        task_name: "$$task.task_name",
                        due_date: "$$task.due_date"
                    }
                }
            },
            tasks_not_submitted_count: { $size: "$tasks_not_submitted" }
        }
    }
]);

// Count only
db.attendance.aggregate([
    {
        $match: {
            date: {
                $gte: new Date("2020-10-15"),
                $lte: new Date("2020-10-31")
            },
            status: "absent"
        }
    },
    {
        $group: {
            _id: "$user_id"
        }
    },
    {
        $lookup: {
            from: "tasks",
            let: { userId: "$_id" },
            pipeline: [
                {
                    $match: {
                        due_date: {
                            $gte: new Date("2020-10-15"),
                            $lte: new Date("2020-10-31")
                        }
                    }
                },
                {
                    $project: {
                        submitted: {
                            $in: ["$$userId", "$submissions.user_id"]
                        }
                    }
                }
            ],
            as: "tasks_info"
        }
    },
    {
        $project: {
            has_unsubmitted_tasks: {
                $in: [false, "$tasks_info.submitted"]
            }
        }
    },
    {
        $match: {
            has_unsubmitted_tasks: true
        }
    },
    {
        $count: "total_users_absent_and_not_submitted"
    }
]);


// ============================================
// ADDITIONAL USEFUL QUERIES
// ============================================

// Get overall statistics
console.log("\n=== BONUS: Overall Statistics ===\n");

db.users.aggregate([
    {
        $facet: {
            total_users: [{ $count: "count" }],
            users_by_batch: [
                { $group: { _id: "$batch", count: { $sum: 1 } } }
            ],
            users_by_status: [
                { $group: { _id: "$status", count: { $sum: 1 } } }
            ]
        }
    }
]);

// Top performers in Codekata
db.codekata.aggregate([
    {
        $lookup: {
            from: "users",
            localField: "user_id",
            foreignField: "_id",
            as: "user_info"
        }
    },
    {
        $unwind: "$user_info"
    },
    {
        $project: {
            "user_info.name": 1,
            problems_solved: 1,
            "difficulty_breakdown.hard": 1
        }
    },
    {
        $sort: { problems_solved: -1 }
    },
    {
        $limit: 5
    }
]);

// Task submission rate
db.tasks.aggregate([
    {
        $project: {
            task_name: 1,
            task_date: 1,
            total_submissions: { $size: "$submissions" }
        }
    },
    {
        $sort: { task_date: -1 }
    }
]);

// Attendance rate by user
db.attendance.aggregate([
    {
        $group: {
            _id: "$user_id",
            total_classes: { $sum: 1 },
            present_count: {
                $sum: { $cond: [{ $eq: ["$status", "present"] }, 1, 0] }
            },
            absent_count: {
                $sum: { $cond: [{ $eq: ["$status", "absent"] }, 1, 0] }
            }
        }
    },
    {
        $lookup: {
            from: "users",
            localField: "_id",
            foreignField: "_id",
            as: "user_info"
        }
    },
    {
        $unwind: "$user_info"
    },
    {
        $project: {
            "user_info.name": 1,
            total_classes: 1,
            present_count: 1,
            absent_count: 1,
            attendance_percentage: {
                $multiply: [
                    { $divide: ["$present_count", "$total_classes"] },
                    100
                ]
            }
        }
    },
    {
        $sort: { attendance_percentage: -1 }
    }
]);
