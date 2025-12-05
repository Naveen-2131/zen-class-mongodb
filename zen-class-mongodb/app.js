// Tab Navigation
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const tabName = tab.dataset.tab;

        // Update active tab
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Update active content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');

        // Load schema if schema tab is clicked
        if (tabName === 'schema') {
            loadSchema();
        }

        // Load data if data tab is clicked
        if (tabName === 'data') {
            loadCollectionData();
        }
    });
});

// Load Schema
function loadSchema() {
    const container = document.getElementById('schemaContainer');
    if (container.innerHTML) return; // Already loaded

    container.innerHTML = '';

    Object.keys(schemas).forEach(key => {
        const schema = schemas[key];
        const card = document.createElement('div');
        card.className = 'schema-card';

        card.innerHTML = `
            <h3>${schema.icon} ${schema.name}</h3>
            <div class="schema-fields">
                ${schema.fields.map(field => `
                    <div class="field-item">
                        <div class="field-name">${field.name}</div>
                        <div class="field-type">${field.type} - ${field.description}</div>
                    </div>
                `).join('')}
            </div>
        `;

        container.appendChild(card);
    });
}

// Helper function to get user name by ID
function getUserName(userId) {
    const user = database.users.find(u => u._id === userId);
    return user ? user.name : 'Unknown';
}

// Helper function to get topic name by ID
function getTopicName(topicId) {
    const topic = database.topics.find(t => t._id === topicId);
    return topic ? topic.topic_name : 'Unknown';
}

// Query Execution Functions
function runQuery(queryNumber) {
    const resultDiv = document.getElementById(`result-${queryNumber}`);
    resultDiv.classList.add('show');
    resultDiv.innerHTML = '<div class="loading">Loading results</div>';

    setTimeout(() => {
        let result = '';

        switch (queryNumber) {
            case 1:
                result = executeQuery1();
                break;
            case 2:
                result = executeQuery2();
                break;
            case 3:
                result = executeQuery3();
                break;
            case 4:
                result = executeQuery4();
                break;
            case 5:
                result = executeQuery5();
                break;
            case 6:
                result = executeQuery6();
                break;
        }

        resultDiv.innerHTML = result;
    }, 500);
}

// Query 1: Topics and Tasks in October
function executeQuery1() {
    const octoberTopics = database.topics.filter(topic => {
        const date = new Date(topic.topic_date);
        return date.getMonth() === 9 && date.getFullYear() === 2020; // October is month 9
    });

    const octoberTasks = database.tasks.filter(task => {
        const date = new Date(task.task_date);
        return date.getMonth() === 9 && date.getFullYear() === 2020;
    });

    return `
        <h4>📚 Topics taught in October 2020 (${octoberTopics.length})</h4>
        <table class="result-table">
            <thead>
                <tr>
                    <th>Topic Name</th>
                    <th>Date</th>
                    <th>Duration (hrs)</th>
                    <th>Batch</th>
                </tr>
            </thead>
            <tbody>
                ${octoberTopics.map(topic => `
                    <tr>
                        <td>${topic.topic_name}</td>
                        <td>${new Date(topic.topic_date).toLocaleDateString()}</td>
                        <td>${topic.duration_hours}</td>
                        <td>${topic.batch}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
        
        <h4 style="margin-top: 2rem;">📝 Tasks assigned in October 2020 (${octoberTasks.length})</h4>
        <table class="result-table">
            <thead>
                <tr>
                    <th>Task Name</th>
                    <th>Assigned Date</th>
                    <th>Due Date</th>
                    <th>Submissions</th>
                </tr>
            </thead>
            <tbody>
                ${octoberTasks.map(task => `
                    <tr>
                        <td>${task.task_name}</td>
                        <td>${new Date(task.task_date).toLocaleDateString()}</td>
                        <td>${new Date(task.due_date).toLocaleDateString()}</td>
                        <td>${task.submissions.length}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Query 2: Company Drives between 15-31 Oct 2020
function executeQuery2() {
    const drives = database.company_drives.filter(drive => {
        const date = new Date(drive.drive_date);
        const start = new Date('2020-10-15');
        const end = new Date('2020-10-31');
        return date >= start && date <= end;
    });

    return `
        <h4>🏢 Company Drives (15-31 Oct 2020) - ${drives.length} drives</h4>
        <table class="result-table">
            <thead>
                <tr>
                    <th>Company</th>
                    <th>Date</th>
                    <th>Positions</th>
                    <th>Package Range</th>
                    <th>Students</th>
                </tr>
            </thead>
            <tbody>
                ${drives.map(drive => `
                    <tr>
                        <td><strong>${drive.company_name}</strong></td>
                        <td>${new Date(drive.drive_date).toLocaleDateString()}</td>
                        <td>${drive.positions.join(', ')}</td>
                        <td>${drive.package_range.min} - ${drive.package_range.max} ${drive.package_range.currency}</td>
                        <td>${drive.students_appeared.length}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Query 3: Company Drives and Students
function executeQuery3() {
    let html = '<h4>🏢 Company Drives with Student Details</h4>';

    database.company_drives.forEach(drive => {
        const students = drive.students_appeared.map(id => getUserName(id));

        html += `
            <div style="margin-bottom: 2rem; padding: 1.5rem; background: rgba(99, 102, 241, 0.05); border-radius: 10px; border-left: 3px solid var(--primary);">
                <h5 style="color: var(--primary); margin-bottom: 1rem;">
                    ${drive.company_name} - ${new Date(drive.drive_date).toLocaleDateString()}
                </h5>
                <p><strong>Positions:</strong> ${drive.positions.join(', ')}</p>
                <p><strong>Package:</strong> ${drive.package_range.min} - ${drive.package_range.max} ${drive.package_range.currency}</p>
                <p><strong>Students Appeared (${students.length}):</strong></p>
                <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
                    ${students.map(name => `<li>${name}</li>`).join('')}
                </ul>
            </div>
        `;
    });

    return html;
}

// Query 4: Codekata Problems Solved
function executeQuery4() {
    const sortedData = [...database.codekata].sort((a, b) => b.problems_solved - a.problems_solved);

    return `
        <h4>💻 Codekata Statistics - Problems Solved by Users</h4>
        <table class="result-table">
            <thead>
                <tr>
                    <th>Rank</th>
                    <th>Student Name</th>
                    <th>Total Problems</th>
                    <th>Easy</th>
                    <th>Medium</th>
                    <th>Hard</th>
                </tr>
            </thead>
            <tbody>
                ${sortedData.map((data, index) => `
                    <tr>
                        <td>${index + 1}</td>
                        <td><strong>${getUserName(data.user_id)}</strong></td>
                        <td><strong style="color: var(--primary);">${data.problems_solved}</strong></td>
                        <td>${data.difficulty_breakdown.easy}</td>
                        <td>${data.difficulty_breakdown.medium}</td>
                        <td>${data.difficulty_breakdown.hard}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
        <p style="margin-top: 1rem; color: var(--text-muted);">
            <strong>Total Problems Solved:</strong> ${sortedData.reduce((sum, d) => sum + d.problems_solved, 0)}
        </p>
    `;
}

// Query 5: Mentors with >15 Mentees
function executeQuery5() {
    const topMentors = database.mentors.filter(mentor => mentor.mentee_count > 15)
        .sort((a, b) => b.mentee_count - a.mentee_count);

    return `
        <h4>👨‍🏫 Mentors with more than 15 Mentees - ${topMentors.length} mentors</h4>
        <table class="result-table">
            <thead>
                <tr>
                    <th>Mentor Name</th>
                    <th>Email</th>
                    <th>Mentee Count</th>
                    <th>Experience</th>
                    <th>Expertise</th>
                </tr>
            </thead>
            <tbody>
                ${topMentors.map(mentor => `
                    <tr>
                        <td><strong>${mentor.name}</strong></td>
                        <td>${mentor.email}</td>
                        <td><strong style="color: var(--primary);">${mentor.mentee_count}</strong></td>
                        <td>${mentor.experience_years} years</td>
                        <td>${mentor.expertise.join(', ')}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

// Query 6: Absent and Task Not Submitted
function executeQuery6() {
    const startDate = new Date('2020-10-15');
    const endDate = new Date('2020-10-31');

    // Find users who were absent in the date range
    const absentUsers = new Set();
    database.attendance.forEach(record => {
        const date = new Date(record.date);
        if (date >= startDate && date <= endDate && record.status === 'absent') {
            absentUsers.add(record.user_id);
        }
    });

    // Find tasks in the date range
    const tasksInRange = database.tasks.filter(task => {
        const dueDate = new Date(task.due_date);
        return dueDate >= startDate && dueDate <= endDate;
    });

    // Find users who didn't submit tasks
    const results = [];
    absentUsers.forEach(userId => {
        const userName = getUserName(userId);
        const notSubmittedTasks = [];

        tasksInRange.forEach(task => {
            const submitted = task.submissions.some(sub => sub.user_id === userId);
            if (!submitted) {
                notSubmittedTasks.push(task.task_name);
            }
        });

        if (notSubmittedTasks.length > 0) {
            results.push({
                userId,
                userName,
                notSubmittedTasks
            });
        }
    });

    return `
        <h4>⚠️ Users Absent AND Task Not Submitted (15-31 Oct 2020)</h4>
        <p style="margin-bottom: 1rem; color: var(--text-muted);">
            Found <strong style="color: var(--danger);">${results.length}</strong> users who were absent and didn't submit tasks
        </p>
        ${results.map(result => `
            <div style="margin-bottom: 1.5rem; padding: 1.5rem; background: rgba(239, 68, 68, 0.1); border-radius: 10px; border-left: 3px solid var(--danger);">
                <h5 style="color: var(--danger); margin-bottom: 0.5rem;">${result.userName}</h5>
                <p><strong>Tasks Not Submitted (${result.notSubmittedTasks.length}):</strong></p>
                <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
                    ${result.notSubmittedTasks.map(task => `<li>${task}</li>`).join('')}
                </ul>
            </div>
        `).join('')}
    `;
}

// Load Collection Data
function loadCollectionData() {
    const select = document.getElementById('collectionSelect');
    const container = document.getElementById('dataContainer');
    const collectionName = select.value;
    const data = database[collectionName];

    container.innerHTML = '';

    data.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'data-item';

        // Enhance display for specific collections
        let displayData = { ...item };

        if (collectionName === 'users' && item.mentor_id) {
            const mentor = database.mentors.find(m => m._id === item.mentor_id);
            displayData.mentor_name = mentor ? mentor.name : 'Unknown';
        }

        if (collectionName === 'attendance') {
            displayData.user_name = getUserName(item.user_id);
            displayData.topic_name = getTopicName(item.topic_id);
        }

        if (collectionName === 'codekata') {
            displayData.user_name = getUserName(item.user_id);
        }

        if (collectionName === 'company_drives') {
            displayData.student_names = item.students_appeared.map(id => getUserName(id));
        }

        div.innerHTML = `<pre>${JSON.stringify(displayData, null, 2)}</pre>`;
        container.appendChild(div);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadCollectionData();
});
