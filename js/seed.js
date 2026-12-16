/* seed.js — realistic sample data. Every number on the dashboard is computed from this. */
function seedDatabase() {
  const d = {};
  d.branches = [
    { id: 1, name: 'Main Campus, Lahore', code: 'LHR-01', address: '12 Canal Road, Lahore', phone: '042-111-222', status: 'active' },
    { id: 2, name: 'Gulberg Branch', code: 'LHR-02', address: '44 Gulberg III, Lahore', phone: '042-111-333', status: 'active' }
  ];
  d.classes = [
    { id: 1, name: 'Class 6', section: 'A', room: 'R-201', teacher: 'Ayesha Khan', branch: 'Main Campus, Lahore', status: 'active' },
    { id: 2, name: 'Class 7', section: 'B', room: 'R-105', teacher: 'Bilal Ahmed', branch: 'Main Campus, Lahore', status: 'active' },
    { id: 3, name: 'Class 8', section: 'A', room: 'R-302', teacher: 'Sana Malik', branch: 'Gulberg Branch', status: 'active' }
  ];
  d.subjects = [
    { id: 1, name: 'Mathematics', code: 'MATH', class: 'Class 6', teacher: 'Ayesha Khan', status: 'active' },
    { id: 2, name: 'English', code: 'ENG', class: 'Class 6', teacher: 'Bilal Ahmed', status: 'active' },
    { id: 3, name: 'Science', code: 'SCI', class: 'Class 7', teacher: 'Sana Malik', status: 'active' }
  ];
  d.teachers = [
    { id: 1, name: 'Ayesha Khan', email: 'ayesha.khan@cloudischool.pk', phone: '0300-1234567', subject: 'Mathematics', qualification: 'MSc Mathematics', joinDate: '2021-03-15', status: 'active' },
    { id: 2, name: 'Bilal Ahmed', email: 'bilal.ahmed@cloudischool.pk', phone: '0301-2345678', subject: 'English', qualification: 'MA English', joinDate: '2020-08-01', status: 'active' },
    { id: 3, name: 'Sana Malik', email: 'sana.malik@cloudischool.pk', phone: '0302-3456789', subject: 'Science', qualification: 'MSc Physics', joinDate: '2022-01-10', status: 'active' }
  ];
  d.parents = [
    { id: 1, name: 'Muhammad Raza', relation: 'Father', student: 'Hamza Raza', phone: '0321-1111111', email: 'raza@example.pk', occupation: 'Engineer', status: 'active' },
    { id: 2, name: 'Fatima Noor', relation: 'Mother', student: 'Zainab Ali', phone: '0322-2222222', email: 'fatima@example.pk', occupation: 'Doctor', status: 'active' }
  ];
  d.students = [
    { id: 1, name: 'Hamza Raza', rollNo: '6A-01', class: 'Class 6', section: 'A', gender: 'Male', dob: '2012-04-10', guardian: 'Muhammad Raza', phone: '0321-1111111', admissionDate: '2018-04-01', status: 'active' },
    { id: 2, name: 'Zainab Ali', rollNo: '6A-02', class: 'Class 6', section: 'A', gender: 'Female', dob: '2012-09-22', guardian: 'Fatima Noor', phone: '0322-2222222', admissionDate: '2019-04-01', status: 'active' },
    { id: 3, name: 'Ali Hassan', rollNo: '7B-05', class: 'Class 7', section: 'B', gender: 'Male', dob: '2011-06-14', guardian: 'Hassan Javed', phone: '0333-3333333', admissionDate: '2017-04-01', status: 'active' }
  ];
  d.admissions = [
    { id: 1, applicant: 'Maryam Tariq', class: 'Class 6', guardian: 'Tariq Mehmood', phone: '0345-5555555', entryTest: 'Passed', interviewDate: '2025-02-10', feePaid: 2000, status: 'pending' },
    { id: 2, applicant: 'Usman Ghani', class: 'Class 7', guardian: 'Ghani Rahman', phone: '0344-4444444', entryTest: 'Passed', interviewDate: '2025-02-12', feePaid: 2000, status: 'approved' }
  ];
  d.timetable = [
    { id: 1, class: 'Class 6', day: 'Monday', period: '1', time: '08:00 - 08:40', subject: 'Mathematics', teacher: 'Ayesha Khan', room: 'R-201' },
    { id: 2, class: 'Class 6', day: 'Monday', period: '2', time: '08:45 - 09:25', subject: 'English', teacher: 'Bilal Ahmed', room: 'R-201' },
    { id: 3, class: 'Class 7', day: 'Tuesday', period: '1', time: '08:00 - 08:40', subject: 'Science', teacher: 'Sana Malik', room: 'R-105' }
  ];
  d.attendance = [
    { id: 1, date: '2025-02-17', class: 'Class 6', student: 'Hamza Raza', rollNo: '6A-01', status: 'present', remarks: '' },
    { id: 2, date: '2025-02-17', class: 'Class 6', student: 'Zainab Ali', rollNo: '6A-02', status: 'absent', remarks: 'Sick leave' },
    { id: 3, date: '2025-02-17', class: 'Class 7', student: 'Ali Hassan', rollNo: '7B-05', status: 'present', remarks: '' },
    { id: 4, date: '2025-02-18', class: 'Class 6', student: 'Hamza Raza', rollNo: '6A-01', status: 'present', remarks: '' },
    { id: 5, date: '2025-02-18', class: 'Class 6', student: 'Zainab Ali', rollNo: '6A-02', status: 'present', remarks: '' }
  ];
  d.staffattendance = [
    { id: 1, date: '2025-02-17', staff: 'Ayesha Khan', designation: 'Teacher', status: 'present', checkIn: '07:50', checkOut: '14:10' },
    { id: 2, date: '2025-02-17', staff: 'Bilal Ahmed', designation: 'Teacher', status: 'late', checkIn: '08:20', checkOut: '14:10' }
  ];
  d.homework = [
    { id: 1, class: 'Class 6', subject: 'Mathematics', teacher: 'Ayesha Khan', title: 'Algebra worksheet 4', dueDate: '2025-02-20', details: 'Exercise 4.2, questions 1 to 10', status: 'assigned' },
    { id: 2, class: 'Class 7', subject: 'Science', teacher: 'Sana Malik', title: 'Lab report', dueDate: '2025-02-21', details: 'Write the spring experiment report', status: 'assigned' }
  ];
  d.exams = [
    { id: 1, name: 'First Term 2025', class: 'Class 6', subject: 'Mathematics', date: '2025-03-03', totalMarks: 100, type: 'Term Exam', status: 'scheduled' },
    { id: 2, name: 'First Term 2025', class: 'Class 6', subject: 'English', date: '2025-03-04', totalMarks: 100, type: 'Term Exam', status: 'scheduled' }
  ];
  d.marks = [
    { id: 1, exam: 'First Term 2025', student: 'Hamza Raza', rollNo: '6A-01', class: 'Class 6', subject: 'Mathematics', obtained: 82, total: 100, grade: 'A' },
    { id: 2, exam: 'First Term 2025', student: 'Zainab Ali', rollNo: '6A-02', class: 'Class 6', subject: 'Mathematics', obtained: 91, total: 100, grade: 'A+' },
    { id: 3, exam: 'First Term 2025', student: 'Hamza Raza', rollNo: '6A-01', class: 'Class 6', subject: 'English', obtained: 68, total: 100, grade: 'B' }
  ];
  d.feestructures = [
    { id: 1, class: 'Class 6', admissionFee: 5000, tuitionFee: 3500, examFee: 1000, transportFee: 2500, misc: 500, status: 'active' },
    { id: 2, class: 'Class 7', admissionFee: 5000, tuitionFee: 3800, examFee: 1000, transportFee: 2500, misc: 500, status: 'active' }
  ];
  d.challans = [
    { id: 1, challanNo: 'CH-1001', student: 'Hamza Raza', class: 'Class 6', month: 'February 2025', amount: 4500, status: 'paid', dueDate: '2025-02-10' },
    { id: 2, challanNo: 'CH-1002', student: 'Zainab Ali', class: 'Class 6', month: 'February 2025', amount: 4500, status: 'unpaid', dueDate: '2025-02-10' },
    { id: 3, challanNo: 'CH-1003', student: 'Ali Hassan', class: 'Class 7', month: 'February 2025', amount: 4800, status: 'unpaid', dueDate: '2025-02-10' }
  ];
  d.payments = [
    { id: 1, challanNo: 'CH-1001', student: 'Hamza Raza', amount: 4500, method: 'Bank Transfer', date: '2025-02-08', receivedBy: 'Accounts Office', status: 'paid' }
  ];
  d.scholarships = [
    { id: 1, student: 'Zainab Ali', type: 'Merit Scholarship', percent: 25, reason: 'Top position in Class 5 annual exams', academicYear: '2024-25', status: 'active' },
    { id: 2, student: 'Ali Hassan', type: 'Sibling Discount', percent: 10, reason: 'Two siblings enrolled', academicYear: '2024-25', status: 'active' }
  ];
  d.library = [
    { id: 1, title: 'Oxford Progressive English 6', author: 'E. Redish', isbn: '978-019-1234567', category: 'English', copies: 10, available: 8, shelf: 'A-1', status: 'issued' },
    { id: 2, title: 'Secondary Science 7', author: 'P. Hashmi', isbn: '978-969-7654321', category: 'Science', copies: 6, available: 6, shelf: 'B-2', status: 'available' }
  ];
  d.transport = [
    { id: 1, route: 'Route 1 — DHA', vehicle: 'LE-4521', driver: 'Kashif Ali', stops: 'DHA Phase 1 to 5', capacity: 40, fare: 2500, status: 'active' },
    { id: 2, route: 'Route 2 — Model Town', vehicle: 'LE-8830', driver: 'Nadeem Shah', stops: 'Model Town to Kalma Chowk', capacity: 35, fare: 2200, status: 'active' }
  ];
  d.hostel = [
    { id: 1, room: 'H-101', block: 'Boys Block', capacity: 4, occupied: 3, warden: 'Imran Bashir', monthlyFee: 12000, status: 'active' },
    { id: 2, room: 'H-201', block: 'Girls Block', capacity: 4, occupied: 4, warden: 'Rukhsana Bibi', monthlyFee: 12000, status: 'active' }
  ];
  d.certificates = [
    { id: 1, student: 'Hamza Raza', type: 'Character Certificate', issueDate: '2025-01-20', issuedBy: 'Principal Office', remarks: 'Good conduct', status: 'issued' },
    { id: 2, student: 'Zainab Ali', type: 'Bonafide Certificate', issueDate: '2025-02-01', issuedBy: 'Principal Office', remarks: 'For passport application', status: 'issued' }
  ];
  d.events = [
    { id: 1, title: 'Annual Sports Day', date: '2025-03-15', place: 'Main Ground', audience: 'All students', details: 'Track events and prize distribution', status: 'active' },
    { id: 2, title: 'Parent-Teacher Meeting', date: '2025-02-22', place: 'Classrooms', audience: 'Parents', details: 'First term progress discussion', status: 'active' }
  ];
  d.expenses = [
    { id: 1, category: 'Utilities', description: 'Electricity bill February', amount: 85000, date: '2025-02-05', paidBy: 'Accounts', status: 'paid' },
    { id: 2, category: 'Maintenance', description: 'Classroom whitewash', amount: 40000, date: '2025-02-11', paidBy: 'Accounts', status: 'paid' }
  ];
  d.payroll = [
    { id: 1, staff: 'Ayesha Khan', designation: 'Teacher', month: 'February 2025', basic: 65000, allowances: 8000, deductions: 2000, net: 71000, status: 'paid' },
    { id: 2, staff: 'Bilal Ahmed', designation: 'Teacher', month: 'February 2025', basic: 60000, allowances: 8000, deductions: 2000, net: 66000, status: 'pending' }
  ];
  d.users = [
    { id: 1, name: 'Principal Admin', email: 'admin@cloudischool.pk', role: 'admin', branch: 'Main Campus, Lahore', status: 'active' },
    { id: 2, name: 'Ayesha Khan', email: 'ayesha.khan@cloudischool.pk', role: 'teacher', branch: 'Main Campus, Lahore', status: 'active' }
  ];
  d.settings = [
    { id: 1, schoolName: 'CloudiSchool Public School', session: '2024-25', currency: 'PKR', gradingScale: 'A+ 90+, A 80+, B 70+, C 60+', attendanceThreshold: '90', status: 'active' }
  ];
  d.notifications = [
    { id: 1, title: 'Fee challans due', message: 'February challans are due on the 10th.', audience: 'Parents', date: '2025-02-05', status: 'sent' },
    { id: 2, title: 'Sports day rehearsal', message: 'Rehearsal on March 13, full attendance required.', audience: 'Students', date: '2025-03-01', status: 'sent' }
  ];
  d.auditlog = [
    { id: 1, action: 'create', module: 'students', recordId: 1, detail: 'Hamza Raza', user: 'admin', date: '2025-02-01', time: '09:12' },
    { id: 2, action: 'create', module: 'challans', recordId: 1, detail: 'CH-1001', user: 'admin', date: '2025-02-02', time: '10:40' }
  ];
  d.contacts = [
    { id: 1, name: 'Sadia Iqbal', email: 'sadia@example.pk', phone: '0345-9998887', subject: 'Admission query', message: 'Is Class 3 admission open for March?', date: '2025-02-14', status: 'new' }
  ];
  d.tenants = [
    { id: 1, school: 'CloudiSchool Public School', domain: 'cloudischool.example', owner: 'Principal Admin', email: 'admin@cloudischool.pk', plan: 'Growth', status: 'active' },
    { id: 2, school: 'Beacon Grammar School', domain: 'beacon.example', owner: 'Adnan Yousaf', email: 'adnan@beacon.example', plan: 'Starter', status: 'active' }
  ];
  d.plans = [
    { id: 1, name: 'Starter', price: 6000, students: 'up to 300', features: 'Students, attendance, fees, exams', status: 'active' },
    { id: 2, name: 'Growth', price: 6000, students: 'up to 1000', features: 'Everything in Starter plus payroll, hostel, transport', status: 'active' }
  ];
  d.subscriptions = [
    { id: 1, tenant: 'CloudiSchool Public School', plan: 'Growth', startDate: '2025-01-01', endDate: '2025-12-31', amount: 72000, status: 'active' },
    { id: 2, tenant: 'Beacon Grammar School', plan: 'Starter', startDate: '2025-02-01', endDate: '2026-01-31', amount: 72000, status: 'active' }
  ];
  d.subpayments = [
    { id: 1, tenant: 'CloudiSchool Public School', invoice: 'INV-2025-001', amount: 72000, method: 'Bank Transfer', date: '2025-01-05', status: 'paid' }
  ];
  return d;
}