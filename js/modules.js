/* modules.js — one config per module. The generic engine in ui.js renders each of these
   as a full CRUD screen: list, search, filter, sort, pagination, detail, form, delete. */
const MODULES = [
  // group, key, title, columns [{f, label, kind?}], fields [{f, label, type, req?, opts?}], filters [field names], searchable [fields], noDelete?
  { group: 'People', key: 'students', title: 'Students', icon: 'ST',
    columns: [{ f: 'name' }, { f: 'rollNo', label: 'Roll no' }, { f: 'class' }, { f: 'guardian' }, { f: 'phone' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'name', label: 'Full name', type: 'text', req: true },
      { f: 'rollNo', label: 'Roll no', type: 'text', req: true },
      { f: 'class', label: 'Class', type: 'select', opts: ['Class 6', 'Class 7', 'Class 8'] },
      { f: 'section', label: 'Section', type: 'select', opts: ['A', 'B'] },
      { f: 'gender', label: 'Gender', type: 'select', opts: ['Male', 'Female'] },
      { f: 'dob', label: 'Date of birth', type: 'date' },
      { f: 'guardian', label: 'Guardian', type: 'text' },
      { f: 'phone', label: 'Phone', type: 'text' },
      { f: 'admissionDate', label: 'Admission date', type: 'date' },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'inactive'], def: 'active' }
    ],
    filters: ['class', 'status'], searchable: ['name', 'rollNo', 'guardian'] },

  { group: 'People', key: 'parents', title: 'Parents', icon: 'PA',
    columns: [{ f: 'name' }, { f: 'relation' }, { f: 'student' }, { f: 'phone' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'name', label: 'Name', type: 'text', req: true },
      { f: 'relation', label: 'Relation', type: 'select', opts: ['Father', 'Mother', 'Guardian'] },
      { f: 'student', label: 'Student', type: 'text', req: true },
      { f: 'phone', label: 'Phone', type: 'text' },
      { f: 'email', label: 'Email', type: 'email' },
      { f: 'occupation', label: 'Occupation', type: 'text' },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'inactive'], def: 'active' }
    ],
    filters: ['relation', 'status'], searchable: ['name', 'student', 'phone'] },

  { group: 'People', key: 'admissions', title: 'Admissions', icon: 'AD',
    columns: [{ f: 'applicant' }, { f: 'class' }, { f: 'guardian' }, { f: 'entryTest' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'applicant', label: 'Applicant name', type: 'text', req: true },
      { f: 'class', label: 'Class applied for', type: 'select', opts: ['Class 6', 'Class 7', 'Class 8'] },
      { f: 'guardian', label: 'Guardian', type: 'text', req: true },
      { f: 'phone', label: 'Phone', type: 'text' },
      { f: 'entryTest', label: 'Entry test', type: 'select', opts: ['Passed', 'Failed', 'Pending'] },
      { f: 'interviewDate', label: 'Interview date', type: 'date' },
      { f: 'feePaid', label: 'Processing fee (PKR)', type: 'number', min: 0 },
      { f: 'status', label: 'Status', type: 'select', opts: ['pending', 'approved', 'rejected'], def: 'pending' }
    ],
    filters: ['class', 'status'], searchable: ['applicant', 'guardian'] },

  { group: 'Academics', key: 'classes', title: 'Classes and sections', icon: 'CL',
    columns: [{ f: 'name' }, { f: 'section' }, { f: 'teacher' }, { f: 'room' }, { f: 'branch' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'name', label: 'Class name', type: 'text', req: true },
      { f: 'section', label: 'Section', type: 'select', opts: ['A', 'B'] },
      { f: 'room', label: 'Room', type: 'text' },
      { f: 'teacher', label: 'Class teacher', type: 'text' },
      { f: 'branch', label: 'Branch', type: 'select', opts: ['Main Campus, Lahore', 'Gulberg Branch'] },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'inactive'], def: 'active' }
    ],
    filters: ['branch', 'status'], searchable: ['name', 'teacher'] },

  { group: 'Academics', key: 'subjects', title: 'Subjects', icon: 'SU',
    columns: [{ f: 'name' }, { f: 'code' }, { f: 'class' }, { f: 'teacher' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'name', label: 'Subject name', type: 'text', req: true },
      { f: 'code', label: 'Code', type: 'text', req: true },
      { f: 'class', label: 'Class', type: 'select', opts: ['Class 6', 'Class 7', 'Class 8'] },
      { f: 'teacher', label: 'Teacher', type: 'text' },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'inactive'], def: 'active' }
    ],
    filters: ['class', 'status'], searchable: ['name', 'code'] },

  { group: 'Academics', key: 'teachers', title: 'Teachers', icon: 'TE',
    columns: [{ f: 'name' }, { f: 'subject' }, { f: 'phone' }, { f: 'joinDate' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'name', label: 'Full name', type: 'text', req: true },
      { f: 'email', label: 'Email', type: 'email' },
      { f: 'phone', label: 'Phone', type: 'text' },
      { f: 'subject', label: 'Subject', type: 'text' },
      { f: 'qualification', label: 'Qualification', type: 'text' },
      { f: 'joinDate', label: 'Join date', type: 'date' },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'inactive'], def: 'active' }
    ],
    filters: ['status'], searchable: ['name', 'subject'] },

  { group: 'Academics', key: 'timetable', title: 'Timetable', icon: 'TT',
    columns: [{ f: 'class' }, { f: 'day' }, { f: 'period', label: 'Period' }, { f: 'time' }, { f: 'subject' }, { f: 'teacher' }],
    fields: [
      { f: 'class', label: 'Class', type: 'select', opts: ['Class 6', 'Class 7', 'Class 8'], req: true },
      { f: 'day', label: 'Day', type: 'select', opts: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], req: true },
      { f: 'period', label: 'Period', type: 'number', min: 1, req: true },
      { f: 'time', label: 'Time', type: 'text' },
      { f: 'subject', label: 'Subject', type: 'text', req: true },
      { f: 'teacher', label: 'Teacher', type: 'text' },
      { f: 'room', label: 'Room', type: 'text' }
    ],
    filters: ['class', 'day'], searchable: ['subject', 'teacher'] },

  { group: 'Attendance', key: 'attendance', title: 'Student attendance', icon: 'SA',
    columns: [{ f: 'date' }, { f: 'class' }, { f: 'student' }, { f: 'rollNo', label: 'Roll no' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'date', label: 'Date', type: 'date', req: true },
      { f: 'class', label: 'Class', type: 'select', opts: ['Class 6', 'Class 7', 'Class 8'], req: true },
      { f: 'student', label: 'Student', type: 'text', req: true },
      { f: 'rollNo', label: 'Roll no', type: 'text' },
      { f: 'status', label: 'Status', type: 'select', opts: ['present', 'absent', 'late'], def: 'present' },
      { f: 'remarks', label: 'Remarks', type: 'textarea' }
    ],
    filters: ['class', 'status'], searchable: ['student', 'rollNo'] },

  { group: 'Attendance', key: 'staffattendance', title: 'Staff attendance', icon: 'SF',
    columns: [{ f: 'date' }, { f: 'staff' }, { f: 'designation' }, { f: 'checkIn', label: 'Check in' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'date', label: 'Date', type: 'date', req: true },
      { f: 'staff', label: 'Staff member', type: 'text', req: true },
      { f: 'designation', label: 'Designation', type: 'text' },
      { f: 'status', label: 'Status', type: 'select', opts: ['present', 'absent', 'late'], def: 'present' },
      { f: 'checkIn', label: 'Check in time', type: 'time' },
      { f: 'checkOut', label: 'Check out time', type: 'time' }
    ],
    filters: ['status'], searchable: ['staff'] },

  { group: 'Academics', key: 'homework', title: 'Homework', icon: 'HW',
    columns: [{ f: 'class' }, { f: 'subject' }, { f: 'title' }, { f: 'dueDate', label: 'Due' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'class', label: 'Class', type: 'select', opts: ['Class 6', 'Class 7', 'Class 8'], req: true },
      { f: 'subject', label: 'Subject', type: 'text', req: true },
      { f: 'teacher', label: 'Teacher', type: 'text' },
      { f: 'title', label: 'Title', type: 'text', req: true },
      { f: 'dueDate', label: 'Due date', type: 'date' },
      { f: 'details', label: 'Details', type: 'textarea' },
      { f: 'status', label: 'Status', type: 'select', opts: ['assigned', 'submitted', 'checked'], def: 'assigned' }
    ],
    filters: ['class', 'status'], searchable: ['title', 'subject'] },

  { group: 'Exams', key: 'exams', title: 'Exams', icon: 'EX',
    columns: [{ f: 'name' }, { f: 'class' }, { f: 'subject' }, { f: 'date' }, { f: 'totalMarks', label: 'Total' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'name', label: 'Exam name', type: 'text', req: true },
      { f: 'class', label: 'Class', type: 'select', opts: ['Class 6', 'Class 7', 'Class 8'] },
      { f: 'subject', label: 'Subject', type: 'text', req: true },
      { f: 'date', label: 'Date', type: 'date' },
      { f: 'totalMarks', label: 'Total marks', type: 'number', min: 1, req: true },
      { f: 'type', label: 'Type', type: 'select', opts: ['Term Exam', 'Monthly Test', 'Quiz'] },
      { f: 'status', label: 'Status', type: 'select', opts: ['scheduled', 'completed'], def: 'scheduled' }
    ],
    filters: ['class', 'type', 'status'], searchable: ['name', 'subject'] },

  { group: 'Exams', key: 'marks', title: 'Marks and result cards', icon: 'MK',
    columns: [{ f: 'exam' }, { f: 'student' }, { f: 'subject' }, { f: 'obtained' }, { f: 'total' }, { f: 'percent', label: '%', kind: 'percent' }, { f: 'grade' }],
    fields: [
      { f: 'exam', label: 'Exam', type: 'text', req: true },
      { f: 'student', label: 'Student', type: 'text', req: true },
      { f: 'rollNo', label: 'Roll no', type: 'text' },
      { f: 'class', label: 'Class', type: 'select', opts: ['Class 6', 'Class 7', 'Class 8'] },
      { f: 'subject', label: 'Subject', type: 'text', req: true },
      { f: 'obtained', label: 'Obtained marks', type: 'number', min: 0, req: true },
      { f: 'total', label: 'Total marks', type: 'number', min: 1, req: true },
      { f: 'grade', label: 'Grade', type: 'select', opts: ['A+', 'A', 'B', 'C', 'F'] }
    ],
    filters: ['exam', 'class'], searchable: ['student', 'subject'] },

  { group: 'Fees', key: 'feestructures', title: 'Fee structures', icon: 'FS',
    columns: [{ f: 'class' }, { f: 'admissionFee', label: 'Admission' }, { f: 'tuitionFee', label: 'Tuition' }, { f: 'examFee', label: 'Exam' }, { f: 'transportFee', label: 'Transport' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'class', label: 'Class', type: 'select', opts: ['Class 6', 'Class 7', 'Class 8'], req: true },
      { f: 'admissionFee', label: 'Admission fee', type: 'number', min: 0 },
      { f: 'tuitionFee', label: 'Tuition fee', type: 'number', min: 0 },
      { f: 'examFee', label: 'Exam fee', type: 'number', min: 0 },
      { f: 'transportFee', label: 'Transport fee', type: 'number', min: 0 },
      { f: 'misc', label: 'Miscellaneous', type: 'number', min: 0 },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'inactive'], def: 'active' }
    ],
    filters: ['class'], searchable: ['class'] },

  { group: 'Fees', key: 'challans', title: 'Fee challans', icon: 'CH', noDelete: true,
    columns: [{ f: 'challanNo', label: 'Challan no' }, { f: 'student' }, { f: 'class' }, { f: 'month' }, { f: 'amount' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'challanNo', label: 'Challan no', type: 'text', req: true },
      { f: 'student', label: 'Student', type: 'text', req: true },
      { f: 'class', label: 'Class', type: 'select', opts: ['Class 6', 'Class 7', 'Class 8'] },
      { f: 'month', label: 'Month', type: 'text' },
      { f: 'amount', label: 'Amount (PKR)', type: 'number', min: 0, req: true },
      { f: 'dueDate', label: 'Due date', type: 'date' },
      { f: 'status', label: 'Status', type: 'select', opts: ['unpaid', 'paid', 'cancelled'], def: 'unpaid' }
    ],
    filters: ['class', 'status'], searchable: ['challanNo', 'student'] },

  { group: 'Fees', key: 'payments', title: 'Fee payments', icon: 'FP', noDelete: true,
    columns: [{ f: 'challanNo', label: 'Challan no' }, { f: 'student' }, { f: 'amount' }, { f: 'method' }, { f: 'date' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'challanNo', label: 'Challan no', type: 'text', req: true },
      { f: 'student', label: 'Student', type: 'text', req: true },
      { f: 'amount', label: 'Amount (PKR)', type: 'number', min: 1, req: true },
      { f: 'method', label: 'Method', type: 'select', opts: ['Cash', 'Bank Transfer'] },
      { f: 'date', label: 'Date', type: 'date' },
      { f: 'receivedBy', label: 'Received by', type: 'text' },
      { f: 'status', label: 'Status', type: 'select', opts: ['paid', 'cancelled'], def: 'paid' }
    ],
    filters: ['method', 'status'], searchable: ['challanNo', 'student'] },

  { group: 'Fees', key: 'scholarships', title: 'Scholarships and discounts', icon: 'SC',
    columns: [{ f: 'student' }, { f: 'type' }, { f: 'percent', label: 'Discount %' }, { f: 'academicYear', label: 'Year' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'student', label: 'Student', type: 'text', req: true },
      { f: 'type', label: 'Type', type: 'select', opts: ['Merit Scholarship', 'Sibling Discount', 'Need-based', 'Staff Child'] },
      { f: 'percent', label: 'Discount percent', type: 'number', min: 0, max: 100, req: true },
      { f: 'reason', label: 'Reason', type: 'textarea' },
      { f: 'academicYear', label: 'Academic year', type: 'text' },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'inactive'], def: 'active' }
    ],
    filters: ['type', 'status'], searchable: ['student', 'type'] },

  { group: 'Operations', key: 'library', title: 'Library books', icon: 'LB',
    columns: [{ f: 'title' }, { f: 'author' }, { f: 'category' }, { f: 'copies' }, { f: 'available' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'title', label: 'Book title', type: 'text', req: true },
      { f: 'author', label: 'Author', type: 'text' },
      { f: 'isbn', label: 'ISBN', type: 'text' },
      { f: 'category', label: 'Category', type: 'text' },
      { f: 'copies', label: 'Total copies', type: 'number', min: 0 },
      { f: 'available', label: 'Available', type: 'number', min: 0 },
      { f: 'shelf', label: 'Shelf', type: 'text' },
      { f: 'status', label: 'Status', type: 'select', opts: ['available', 'issued'], def: 'available' }
    ],
    filters: ['category', 'status'], searchable: ['title', 'author'] },

  { group: 'Operations', key: 'transport', title: 'Transport routes', icon: 'TR',
    columns: [{ f: 'route' }, { f: 'vehicle' }, { f: 'driver' }, { f: 'capacity' }, { f: 'fare' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'route', label: 'Route name', type: 'text', req: true },
      { f: 'vehicle', label: 'Vehicle number', type: 'text' },
      { f: 'driver', label: 'Driver', type: 'text' },
      { f: 'stops', label: 'Stops', type: 'textarea' },
      { f: 'capacity', label: 'Capacity', type: 'number', min: 1 },
      { f: 'fare', label: 'Monthly fare (PKR)', type: 'number', min: 0 },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'inactive'], def: 'active' }
    ],
    filters: ['status'], searchable: ['route', 'driver'] },

  { group: 'Operations', key: 'hostel', title: 'Hostel', icon: 'HO',
    columns: [{ f: 'room' }, { f: 'block' }, { f: 'capacity' }, { f: 'occupied' }, { f: 'monthlyFee', label: 'Fee' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'room', label: 'Room number', type: 'text', req: true },
      { f: 'block', label: 'Block', type: 'select', opts: ['Boys Block', 'Girls Block'] },
      { f: 'capacity', label: 'Capacity', type: 'number', min: 1 },
      { f: 'occupied', label: 'Occupied', type: 'number', min: 0 },
      { f: 'warden', label: 'Warden', type: 'text' },
      { f: 'monthlyFee', label: 'Monthly fee (PKR)', type: 'number', min: 0 },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'inactive'], def: 'active' }
    ],
    filters: ['block', 'status'], searchable: ['room', 'warden'] },

  { group: 'Operations', key: 'certificates', title: 'Certificates', icon: 'CE',
    columns: [{ f: 'student' }, { f: 'type' }, { f: 'issueDate', label: 'Issued' }, { f: 'issuedBy', label: 'By' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'student', label: 'Student', type: 'text', req: true },
      { f: 'type', label: 'Certificate type', type: 'select', opts: ['Character Certificate', 'Bonafide Certificate', 'Leaving Certificate', 'Result Card'] },
      { f: 'issueDate', label: 'Issue date', type: 'date' },
      { f: 'issuedBy', label: 'Issued by', type: 'text' },
      { f: 'remarks', label: 'Remarks', type: 'textarea' },
      { f: 'status', label: 'Status', type: 'select', opts: ['issued', 'pending'], def: 'issued' }
    ],
    filters: ['type', 'status'], searchable: ['student', 'type'] },

  { group: 'Operations', key: 'events', title: 'Events and notices', icon: 'EV',
    columns: [{ f: 'title' }, { f: 'date' }, { f: 'place' }, { f: 'audience' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'title', label: 'Title', type: 'text', req: true },
      { f: 'date', label: 'Date', type: 'date', req: true },
      { f: 'place', label: 'Place', type: 'text' },
      { f: 'audience', label: 'Audience', type: 'select', opts: ['All students', 'Students', 'Parents', 'Teachers', 'Staff'] },
      { f: 'details', label: 'Details', type: 'textarea' },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'completed'], def: 'active' }
    ],
    filters: ['audience', 'status'], searchable: ['title', 'place'] },

  { group: 'Finance', key: 'expenses', title: 'Expenses', icon: 'XP', noDelete: true,
    columns: [{ f: 'category' }, { f: 'description' }, { f: 'amount' }, { f: 'date' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'category', label: 'Category', type: 'select', opts: ['Utilities', 'Maintenance', 'Salaries', 'Supplies', 'Transport', 'Other'], req: true },
      { f: 'description', label: 'Description', type: 'text', req: true },
      { f: 'amount', label: 'Amount (PKR)', type: 'number', min: 1, req: true },
      { f: 'date', label: 'Date', type: 'date' },
      { f: 'paidBy', label: 'Paid by', type: 'text' },
      { f: 'status', label: 'Status', type: 'select', opts: ['paid', 'pending', 'cancelled'], def: 'paid' }
    ],
    filters: ['category', 'status'], searchable: ['description', 'category'] },

  { group: 'Finance', key: 'payroll', title: 'Payroll', icon: 'PR', noDelete: true,
    columns: [{ f: 'staff' }, { f: 'designation' }, { f: 'month' }, { f: 'basic' }, { f: 'net' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'staff', label: 'Staff member', type: 'text', req: true },
      { f: 'designation', label: 'Designation', type: 'text' },
      { f: 'month', label: 'Month', type: 'text', req: true },
      { f: 'basic', label: 'Basic salary', type: 'number', min: 0, req: true },
      { f: 'allowances', label: 'Allowances', type: 'number', min: 0 },
      { f: 'deductions', label: 'Deductions', type: 'number', min: 0 },
      { f: 'net', label: 'Net pay', type: 'number', min: 0, req: true },
      { f: 'status', label: 'Status', type: 'select', opts: ['paid', 'pending', 'cancelled'], def: 'pending' }
    ],
    filters: ['status'], searchable: ['staff', 'month'] },

  { group: 'Administration', key: 'users', title: 'Users and roles', icon: 'US',
    columns: [{ f: 'name' }, { f: 'email' }, { f: 'role' }, { f: 'branch' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'name', label: 'Full name', type: 'text', req: true },
      { f: 'email', label: 'Email', type: 'email', req: true },
      { f: 'role', label: 'Role', type: 'select', opts: ['admin', 'teacher', 'student', 'parent'], req: true },
      { f: 'branch', label: 'Branch', type: 'select', opts: ['Main Campus, Lahore', 'Gulberg Branch'] },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'inactive'], def: 'active' }
    ],
    filters: ['role', 'status'], searchable: ['name', 'email'] },

  { group: 'Administration', key: 'branches', title: 'Branches', icon: 'BR',
    columns: [{ f: 'name' }, { f: 'code' }, { f: 'phone' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'name', label: 'Branch name', type: 'text', req: true },
      { f: 'code', label: 'Code', type: 'text', req: true },
      { f: 'address', label: 'Address', type: 'text' },
      { f: 'phone', label: 'Phone', type: 'text' },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'inactive'], def: 'active' }
    ],
    filters: ['status'], searchable: ['name', 'code'] },

  { group: 'Administration', key: 'settings', title: 'Settings', icon: 'SE',
    columns: [{ f: 'schoolName', label: 'School' }, { f: 'session' }, { f: 'currency' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'schoolName', label: 'School name', type: 'text', req: true },
      { f: 'session', label: 'Academic session', type: 'text' },
      { f: 'currency', label: 'Currency', type: 'select', opts: ['PKR', 'USD'] },
      { f: 'gradingScale', label: 'Grading scale', type: 'text' },
      { f: 'attendanceThreshold', label: 'Minimum attendance %', type: 'number', min: 0, max: 100 },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'inactive'], def: 'active' }
    ],
    filters: ['status'], searchable: ['schoolName'] },

  { group: 'Administration', key: 'notifications', title: 'Notifications', icon: 'NO',
    columns: [{ f: 'title' }, { f: 'audience' }, { f: 'date' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'title', label: 'Title', type: 'text', req: true },
      { f: 'message', label: 'Message', type: 'textarea', req: true },
      { f: 'audience', label: 'Audience', type: 'select', opts: ['All', 'Students', 'Parents', 'Teachers'] },
      { f: 'date', label: 'Date', type: 'date' },
      { f: 'status', label: 'Status', type: 'select', opts: ['draft', 'sent'], def: 'draft' }
    ],
    filters: ['audience', 'status'], searchable: ['title'] },

  { group: 'Administration', key: 'auditlog', title: 'Audit log', icon: 'AU', readOnly: true,
    columns: [{ f: 'date' }, { f: 'time' }, { f: 'action' }, { f: 'module' }, { f: 'recordId', label: 'Record' }, { f: 'user' }],
    fields: [], filters: ['action', 'module'], searchable: ['module', 'detail', 'user'] },

  { group: 'Administration', key: 'contacts', title: 'Contact messages', icon: 'CM',
    columns: [{ f: 'name' }, { f: 'subject' }, { f: 'date' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'name', label: 'Sender name', type: 'text', req: true },
      { f: 'email', label: 'Email', type: 'email' },
      { f: 'phone', label: 'Phone', type: 'text' },
      { f: 'subject', label: 'Subject', type: 'text', req: true },
      { f: 'message', label: 'Message', type: 'textarea', req: true },
      { f: 'date', label: 'Date', type: 'date' },
      { f: 'status', label: 'Status', type: 'select', opts: ['new', 'read', 'closed'], def: 'new' }
    ],
    filters: ['status'], searchable: ['name', 'subject'] },

  { group: 'SaaS', key: 'tenants', title: 'Tenants', icon: 'TN',
    columns: [{ f: 'school' }, { f: 'owner' }, { f: 'plan' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'school', label: 'School name', type: 'text', req: true },
      { f: 'domain', label: 'Domain', type: 'text' },
      { f: 'owner', label: 'Owner', type: 'text', req: true },
      { f: 'email', label: 'Owner email', type: 'email' },
      { f: 'plan', label: 'Plan', type: 'select', opts: ['Starter', 'Growth'] },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'suspended'], def: 'active' }
    ],
    filters: ['plan', 'status'], searchable: ['school', 'owner'] },

  { group: 'SaaS', key: 'plans', title: 'Plans', icon: 'PL',
    columns: [{ f: 'name' }, { f: 'price', label: 'Price (PKR/month)' }, { f: 'students', label: 'Students' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'name', label: 'Plan name', type: 'text', req: true },
      { f: 'price', label: 'Price (PKR per month)', type: 'number', min: 0, req: true },
      { f: 'students', label: 'Student limit', type: 'text' },
      { f: 'features', label: 'Features', type: 'textarea' },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'inactive'], def: 'active' }
    ],
    filters: ['status'], searchable: ['name'] },

  { group: 'SaaS', key: 'subscriptions', title: 'Subscriptions', icon: 'SB', noDelete: true,
    columns: [{ f: 'tenant' }, { f: 'plan' }, { f: 'startDate', label: 'Start' }, { f: 'endDate', label: 'End' }, { f: 'amount' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'tenant', label: 'Tenant school', type: 'text', req: true },
      { f: 'plan', label: 'Plan', type: 'select', opts: ['Starter', 'Growth'] },
      { f: 'startDate', label: 'Start date', type: 'date' },
      { f: 'endDate', label: 'End date', type: 'date' },
      { f: 'amount', label: 'Amount (PKR)', type: 'number', min: 0, req: true },
      { f: 'status', label: 'Status', type: 'select', opts: ['active', 'expired', 'cancelled'], def: 'active' }
    ],
    filters: ['plan', 'status'], searchable: ['tenant'] },

  { group: 'SaaS', key: 'subpayments', title: 'Subscription payments', icon: 'SP', noDelete: true,
    columns: [{ f: 'tenant' }, { f: 'invoice' }, { f: 'amount' }, { f: 'method' }, { f: 'date' }, { f: 'status', kind: 'badge' }],
    fields: [
      { f: 'tenant', label: 'Tenant school', type: 'text', req: true },
      { f: 'invoice', label: 'Invoice no', type: 'text', req: true },
      { f: 'amount', label: 'Amount (PKR)', type: 'number', min: 1, req: true },
      { f: 'method', label: 'Method', type: 'select', opts: ['Bank Transfer', 'Cash'] },
      { f: 'date', label: 'Date', type: 'date' },
      { f: 'status', label: 'Status', type: 'select', opts: ['paid', 'cancelled'], def: 'paid' }
    ],
    filters: ['method', 'status'], searchable: ['tenant', 'invoice'] }
];

function moduleByKey(key) {
  return MODULES.find(function (m) { return m.key === key; }) || null;
}