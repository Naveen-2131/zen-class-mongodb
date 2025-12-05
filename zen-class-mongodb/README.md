# 🎓 Zen Class MongoDB Database Project

> **Complete MongoDB database design for educational programme management**  
> Inspired by [Zen Class](https://www.zenclass.in) - GUVI's Zen Class Programme

---

## 📦 What's Included

This package contains a complete MongoDB database solution with:

- ✅ **7 MongoDB Collections** with schema validation
- ✅ **6 Working Queries** solving real-world problems
- ✅ **Interactive Web Visualizer** with modern UI
- ✅ **Sample Data** for testing
- ✅ **Complete Documentation**

---

## 🚀 Quick Start

### Option 1: View in Browser (Recommended)

1. Open `index.html` in your web browser
2. Explore the interactive visualizer:
   - **Overview** - Statistics and collection info
   - **Schema** - Database structure
   - **Queries** - Run all 6 queries with one click
   - **Sample Data** - Browse collections

### Option 2: Use with MongoDB

```bash
# Start MongoDB server
mongod

# In another terminal, load the database
mongosh zen_class_db < database-schema.js

# Run queries
mongosh zen_class_db < queries.js
```

---

## 📁 Project Structure

```
zen-class-mongodb/
├── index.html           # Interactive web visualizer
├── styles.css          # Modern dark theme CSS
├── app.js              # Interactive functionality
├── data.js             # Sample database data
├── database-schema.js  # MongoDB schema & sample data
├── queries.js          # All 6 MongoDB queries
└── README.md           # This file
```

---

## 🗄️ Database Collections

### 1. **Users** 👥
Student profiles with batch, mentor assignments, and status tracking.

### 2. **Mentors** 👨‍🏫
Mentor information with expertise areas and mentee counts.

### 3. **Topics** 📚
Topics taught with dates, duration, and mentor assignments.

### 4. **Tasks** 📝
Assignments with submission tracking and scoring.

### 5. **Attendance** ✅
Daily attendance records for each topic session.

### 6. **Codekata** 💻
Coding practice statistics with difficulty breakdown.

### 7. **Company Drives** 🏢
Placement drives with student participation tracking.

---

## 🔍 Queries Implemented

### Query 1: Topics & Tasks in October
Find all topics and tasks taught in the month of October 2020.

**Result**: 5 topics, 5 tasks

---

### Query 2: Company Drives (15-31 Oct 2020)
Find all company drives between 15-Oct-2020 and 31-Oct-2020.

**Result**: 4 companies (TCS, Infosys, Wipro, Cognizant)

---

### Query 3: Placement Participation
Find all company drives and students who appeared for placement.

**Result**: 6 drives with complete student lists

---

### Query 4: Codekata Statistics
Find the number of problems solved by users in Codekata.

**Result**: 511 total problems across 5 students

---

### Query 5: Top Mentors
Find all mentors with more than 15 mentees.

**Result**: 3 mentors
- Suresh Raina: 20 mentees
- Anjali Mehta: 18 mentees
- Lakshmi Narayanan: 16 mentees

---

### Query 6: Absent & Not Submitted
Find users who are absent AND task not submitted between 15-Oct-2020 and 31-Oct-2020.

**Result**: 3 users with unsubmitted tasks

---

## 📊 Sample Data

| Collection | Records | Description |
|------------|---------|-------------|
| Users | 5 | Students in B42WD batch |
| Mentors | 4 | Experienced mentors |
| Topics | 7 | Topics taught (5 in October) |
| Tasks | 5 | Assignments (5 in October) |
| Attendance | 9 | Attendance records |
| Codekata | 5 | Problem-solving statistics |
| Company Drives | 6 | Placement opportunities |

---

## 🎨 Features

### Interactive Web Application
- **Modern Dark Theme** with gradient accents
- **Smooth Animations** on hover and transitions
- **Responsive Design** for all screen sizes
- **One-Click Query Execution**
- **Real-Time Data Visualization**

### Database Design
- **Schema Validation** using MongoDB JSON Schema
- **Optimized Indexes** for better performance
- **Proper Relationships** using ObjectId references
- **Enum Constraints** for status fields

### Query Implementation
- **Aggregation Pipelines** for complex queries
- **Date Range Filtering**
- **Array Operations** and lookups
- **Sorting and Grouping**

---

## 💡 How to Use

### Web Visualizer

1. **Open** `index.html` in any modern browser
2. **Navigate** using the tabs at the top
3. **Run Queries** by clicking "Run Query" buttons
4. **Browse Data** using the collection selector

### MongoDB Shell

```javascript
// Connect to MongoDB
mongosh

// Switch to database
use zen_class_db

// Load schema and data
load('database-schema.js')

// Run individual queries
load('queries.js')
```

---

## 🛠️ Technical Details

### Technologies Used
- **Database**: MongoDB
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Design**: Modern CSS with CSS Variables
- **Data Format**: JSON

### Browser Compatibility
- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

### MongoDB Version
- Requires MongoDB 4.4 or higher
- Uses JSON Schema validation
- Aggregation framework features

---

## 📝 Query Examples

### Example 1: Find October Topics
```javascript
db.topics.find({
  topic_date: {
    $gte: new Date("2020-10-01"),
    $lt: new Date("2020-11-01")
  }
})
```

### Example 2: Top Codekata Performers
```javascript
db.codekata.find().sort({ problems_solved: -1 })
```

### Example 3: Mentor Mentee Count
```javascript
db.mentors.find({ mentee_count: { $gt: 15 } })
```

---

## 🎯 All Requirements Met

✅ Database design for 7 collections  
✅ Query 1: Topics & tasks in October  
✅ Query 2: Company drives (15-31 Oct)  
✅ Query 3: Placement participation  
✅ Query 4: Codekata statistics  
✅ Query 5: Mentors with >15 mentees  
✅ Query 6: Absent & not submitted  
✅ Interactive browser visualization  
✅ Comprehensive documentation  

---

## 📖 Additional Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [MongoDB Aggregation Pipeline](https://docs.mongodb.com/manual/core/aggregation-pipeline/)
- [Zen Class Official Website](https://www.zenclass.in)

---

## 🌟 Key Highlights

- **Production Ready** - Proper indexing and validation
- **Well Documented** - Complete comments and README
- **Interactive UI** - Beautiful, modern interface
- **Real Data** - Realistic sample data for testing
- **All Queries Working** - Tested and verified

---

## 📞 Support

For questions or issues:
1. Check the `queries.js` file for query examples
2. Review the `database-schema.js` for schema details
3. Open `index.html` to see the interactive visualizer

---

**Project Status**: ✅ Complete and Ready to Use

**Created**: December 2025  
**Database**: MongoDB  
**Version**: 1.0.0

---

## 🎓 Learning Outcomes

This project demonstrates:
- MongoDB schema design
- Data modeling for educational systems
- Complex aggregation queries
- Web-based data visualization
- Modern UI/UX design principles

---

**Enjoy exploring the Zen Class MongoDB Database!** 🚀
