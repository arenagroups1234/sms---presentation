/**
 * Client-Side Mock Database (localStorage-backed)
 * Powers the entire SMS application without any backend server.
 */

const DB_KEY = "sms_presentation_mock_db_v1";

const TODAY = new Date().toISOString().split("T")[0];

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split("T")[0];
}

function daysFromNow(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().split("T")[0];
}

export function createSeedData() {
  const nowIso = new Date().toISOString();

  return {
    plans: [
      {
        id: "plan-1",
        name: "Basic",
        price: 4999,
        billingCycle: "Monthly",
        teacherLimit: "25",
        studentLimit: "500",
        classLimit: "20",
        storageLimit: "50 GB",
        isActive: true,
        features: [
          "Student & Teacher Directory",
          "Daily Attendance Tracking",
          "Fee Ledger & Receipts",
          "Parent Notice Board"
        ],
        createdAt: nowIso
      },
      {
        id: "plan-2",
        name: "Standard",
        price: 9999,
        billingCycle: "Monthly",
        teacherLimit: "75",
        studentLimit: "1500",
        classLimit: "50",
        storageLimit: "100 GB",
        isActive: true,
        features: [
          "All Basic Features",
          "Exam Timetables & Report Cards",
          "Library & Inventory Management",
          "Live GPS Bus Tracking"
        ],
        createdAt: nowIso
      },
      {
        id: "plan-3",
        name: "Premium",
        price: 19999,
        billingCycle: "Yearly",
        teacherLimit: "Unlimited",
        studentLimit: "Unlimited",
        classLimit: "Unlimited",
        storageLimit: "500 GB",
        isActive: true,
        features: [
          "All Standard Features",
          "Multi-Campus Hostel ERP",
          "Biometric Gate Integration",
          "24/7 Priority Support"
        ],
        createdAt: nowIso
      }
    ],

    schools: [
      {
        id: "school-1",
        schoolId: "SCH-1001",
        name: "Sunrise Academy",
        email: "admin@sunrise.edu",
        phone: "9876543210",
        address: "12 Vidya Nagar, Sodala",
        city: "Jaipur",
        state: "Rajasthan",
        zipCode: "302006",
        principalName: "Dr. Rajesh Verma",
        ownerName: "Rajesh Verma",
        totalTeachers: 42,
        totalStudents: 860,
        planName: "Premium",
        subscriptionStatus: "Paid",
        subscriptionAmount: 19999,
        startDate: "2026-01-15",
        endDate: "2027-01-15",
        storageUsage: 24 * 1024 * 1024 * 1024,
        storageLimit: "500 GB",
        isActive: true,
        createdAt: "2026-01-15T10:00:00.000Z"
      },
      {
        id: "school-2",
        schoolId: "SCH-1002",
        name: "Green Valley Public School",
        email: "admin@greenvalley.edu",
        phone: "9876543211",
        address: "45 Sector 14, Indiranagar",
        city: "Lucknow",
        state: "Uttar Pradesh",
        zipCode: "226016",
        principalName: "Meenakshi Iyer",
        ownerName: "Sandeep Tiwari",
        totalTeachers: 28,
        totalStudents: 540,
        planName: "Standard",
        subscriptionStatus: "Paid",
        subscriptionAmount: 9999,
        startDate: "2026-03-10",
        endDate: "2027-03-10",
        storageUsage: 18 * 1024 * 1024 * 1024,
        storageLimit: "100 GB",
        isActive: true,
        createdAt: "2026-03-10T10:00:00.000Z"
      },
      {
        id: "school-3",
        schoolId: "SCH-1003",
        name: "Oakridge International",
        email: "admin@oakridge.edu",
        phone: "9876543212",
        address: "88 MG Road, Camp Area",
        city: "Pune",
        state: "Maharashtra",
        zipCode: "411001",
        principalName: "Prof. Arvind Deshmukh",
        ownerName: "Nikhil Joshi",
        totalTeachers: 19,
        totalStudents: 320,
        planName: "Basic",
        subscriptionStatus: "Pending",
        subscriptionAmount: 4999,
        startDate: "2026-05-01",
        endDate: "2026-12-30",
        storageUsage: 8 * 1024 * 1024 * 1024,
        storageLimit: "50 GB",
        isActive: true,
        createdAt: "2026-05-01T10:00:00.000Z"
      }
    ],

    users: [
      {
        id: "user-super-1",
        name: "Vikramaditya Singh",
        email: "superadmin@edusphere.in",
        phone: "9999900001",
        role: "super_admin",
        schoolId: "",
        gender: "Male",
        city: "Jaipur",
        state: "Rajasthan",
        isActive: true,
        createdAt: "2026-01-01T08:00:00.000Z",
        updatedAt: nowIso
      },
      {
        id: "user-admin-1",
        name: "Dr. Rajesh Verma",
        email: "admin@sunrise.edu",
        phone: "9876543210",
        role: "admin",
        schoolId: "school-1",
        gender: "Male",
        city: "Jaipur",
        state: "Rajasthan",
        isActive: true,
        createdAt: "2026-01-15T09:00:00.000Z",
        updatedAt: nowIso
      },
      {
        id: "user-admin-2",
        name: "Meenakshi Iyer",
        email: "admin@greenvalley.edu",
        phone: "9876543211",
        role: "admin",
        schoolId: "school-2",
        gender: "Female",
        city: "Lucknow",
        state: "Uttar Pradesh",
        isActive: true,
        createdAt: "2026-03-10T09:00:00.000Z",
        updatedAt: nowIso
      },
      {
        id: "user-teacher-1",
        name: "Priya Sharma",
        email: "priya@sunrise.edu",
        phone: "9811122233",
        role: "teacher",
        schoolId: "school-1",
        gender: "Female",
        classes: "10th A, 9th A",
        subjects: "Physics, Science",
        subject: "Physics",
        qualification: "M.Sc, B.Ed",
        education: "M.Sc Physics, B.Ed",
        department: "Science",
        address: "14 Bapu Nagar, Jaipur",
        city: "Jaipur",
        state: "Rajasthan",
        zipCode: "302015",
        isActive: true,
        createdAt: "2026-02-01T09:00:00.000Z",
        updatedAt: nowIso
      },
      {
        id: "user-teacher-2",
        name: "Amit Kumar",
        email: "amit@sunrise.edu",
        phone: "9811122234",
        role: "teacher",
        schoolId: "school-1",
        gender: "Male",
        classes: "10th B, 9th B",
        subjects: "Mathematics",
        subject: "Mathematics",
        qualification: "M.Sc, B.Ed",
        education: "M.Sc Mathematics",
        department: "Mathematics",
        address: "29 Malviya Nagar, Jaipur",
        city: "Jaipur",
        state: "Rajasthan",
        zipCode: "302017",
        isActive: true,
        createdAt: "2026-02-05T09:00:00.000Z",
        updatedAt: nowIso
      },
      {
        id: "user-teacher-3",
        name: "Neha Kapoor",
        email: "neha@sunrise.edu",
        phone: "9811122235",
        role: "teacher",
        schoolId: "school-1",
        gender: "Female",
        classes: "8th A, 10th A",
        subjects: "English",
        subject: "English",
        qualification: "M.A, B.Ed",
        education: "M.A English Literature",
        department: "Languages",
        address: "71 Vaishali Nagar, Jaipur",
        city: "Jaipur",
        state: "Rajasthan",
        zipCode: "302021",
        isActive: true,
        createdAt: "2026-02-10T09:00:00.000Z",
        updatedAt: nowIso
      },
      {
        id: "user-student-1",
        name: "Aarav Sharma",
        email: "aarav@sunrise.edu",
        phone: "9822233301",
        role: "student",
        schoolId: "school-1",
        className: "10th A",
        class: "10th A",
        section: "A",
        rollNo: "101",
        rollNumber: "101",
        dob: "2011-05-14",
        gender: "Male",
        bloodGroup: "O+",
        fatherName: "Suresh Sharma",
        motherName: "Kavita Sharma",
        parentEmail: "suresh.sharma@gmail.com",
        address: "42 Shyam Nagar, Sodala",
        city: "Jaipur",
        state: "Rajasthan",
        zipCode: "302019",
        latitude: "26.8982",
        longitude: "75.7695",
        admissionNo: "ADM-1001",
        busId: "bus-1",
        isActive: true,
        createdAt: "2026-02-15T09:00:00.000Z",
        updatedAt: nowIso
      },
      {
        id: "user-student-2",
        name: "Diya Patel",
        email: "diya@sunrise.edu",
        phone: "9822233302",
        role: "student",
        schoolId: "school-1",
        className: "10th A",
        class: "10th A",
        section: "A",
        rollNo: "102",
        rollNumber: "102",
        dob: "2011-08-22",
        gender: "Female",
        bloodGroup: "A+",
        fatherName: "Ketan Patel",
        motherName: "Meena Patel",
        parentEmail: "ketan.patel@gmail.com",
        address: "18 Civil Lines, Jaipur",
        city: "Jaipur",
        state: "Rajasthan",
        zipCode: "302006",
        latitude: "26.9065",
        longitude: "75.7810",
        admissionNo: "ADM-1002",
        busId: "bus-1",
        isActive: true,
        createdAt: "2026-02-16T09:00:00.000Z",
        updatedAt: nowIso
      },
      {
        id: "user-student-3",
        name: "Rohan Gupta",
        email: "rohan@sunrise.edu",
        phone: "9822233303",
        role: "student",
        schoolId: "school-1",
        className: "9th A",
        class: "9th A",
        section: "A",
        rollNo: "201",
        rollNumber: "201",
        dob: "2012-11-09",
        gender: "Male",
        bloodGroup: "B+",
        fatherName: "Sanjay Gupta",
        motherName: "Rita Gupta",
        parentEmail: "sanjay.gupta@gmail.com",
        address: "77 Mansarovar, Jaipur",
        city: "Jaipur",
        state: "Rajasthan",
        zipCode: "302020",
        latitude: "26.8685",
        longitude: "75.7621",
        admissionNo: "ADM-1003",
        busId: "bus-2",
        isActive: true,
        createdAt: "2026-02-18T09:00:00.000Z",
        updatedAt: nowIso
      },
      {
        id: "user-student-4",
        name: "Ananya Verma",
        email: "ananya@sunrise.edu",
        phone: "9822233304",
        role: "student",
        schoolId: "school-1",
        className: "10th B",
        class: "10th B",
        section: "B",
        rollNo: "105",
        rollNumber: "105",
        dob: "2011-03-19",
        gender: "Female",
        bloodGroup: "AB+",
        fatherName: "Deepak Verma",
        motherName: "Sunita Verma",
        parentEmail: "deepak.verma@gmail.com",
        address: "91 C-Scheme, Jaipur",
        city: "Jaipur",
        state: "Rajasthan",
        zipCode: "302001",
        latitude: "26.9052",
        longitude: "75.7985",
        admissionNo: "ADM-1004",
        busId: "bus-1",
        isActive: true,
        createdAt: "2026-02-20T09:00:00.000Z",
        updatedAt: nowIso
      },
      {
        id: "user-student-5",
        name: "Kabir Mehta",
        email: "kabir@sunrise.edu",
        phone: "9822233305",
        role: "student",
        schoolId: "school-1",
        className: "9th B",
        class: "9th B",
        section: "B",
        rollNo: "204",
        rollNumber: "204",
        dob: "2012-07-04",
        gender: "Male",
        bloodGroup: "O-",
        fatherName: "Manish Mehta",
        motherName: "Pooja Mehta",
        parentEmail: "manish.mehta@gmail.com",
        address: "33 Raja Park, Jaipur",
        city: "Jaipur",
        state: "Rajasthan",
        zipCode: "302004",
        latitude: "26.8920",
        longitude: "75.8260",
        admissionNo: "ADM-1005",
        busId: "bus-2",
        isActive: true,
        createdAt: "2026-02-22T09:00:00.000Z",
        updatedAt: nowIso
      },
      {
        id: "user-student-6",
        name: "Ishaan Nair",
        email: "ishaan@greenvalley.edu",
        phone: "9822233306",
        role: "student",
        schoolId: "school-2",
        className: "10th A",
        class: "10th A",
        section: "A",
        rollNo: "110",
        rollNumber: "110",
        dob: "2011-09-12",
        gender: "Male",
        bloodGroup: "B+",
        fatherName: "Raghav Nair",
        motherName: "Lakshmi Nair",
        parentEmail: "raghav.nair@gmail.com",
        address: "12 Gomti Nagar, Lucknow",
        city: "Lucknow",
        state: "Uttar Pradesh",
        zipCode: "226010",
        admissionNo: "ADM-2001",
        busId: "bus-1",
        isActive: true,
        createdAt: "2026-03-12T09:00:00.000Z",
        updatedAt: nowIso
      }
    ],

    classes: [
      { id: "cls-1", name: "10th A", schoolId: "school-1", teacherId: "user-teacher-1" },
      { id: "cls-2", name: "10th B", schoolId: "school-1", teacherId: "user-teacher-2" },
      { id: "cls-3", name: "9th A", schoolId: "school-1", teacherId: "user-teacher-1" },
      { id: "cls-4", name: "9th B", schoolId: "school-1", teacherId: "user-teacher-2" },
      { id: "cls-5", name: "8th A", schoolId: "school-1", teacherId: "user-teacher-3" }
    ],

    subjects: [
      { id: "sub-1", name: "Mathematics", code: "MATH-101", type: "Core", class: "10th A", className: "10th A", schoolId: "school-1" },
      { id: "sub-2", name: "Physics", code: "PHY-102", type: "Core", class: "10th A", className: "10th A", schoolId: "school-1" },
      { id: "sub-3", name: "Chemistry", code: "CHEM-103", type: "Core", class: "10th A", className: "10th A", schoolId: "school-1" },
      { id: "sub-4", name: "English", code: "ENG-104", type: "Language", class: "10th A", className: "10th A", schoolId: "school-1" },
      { id: "sub-5", name: "Science", code: "SCI-091", type: "Core", class: "9th A", className: "9th A", schoolId: "school-1" },
      { id: "sub-6", name: "Mathematics", code: "MATH-092", type: "Core", class: "9th A", className: "9th A", schoolId: "school-1" },
      { id: "sub-7", name: "Mathematics", code: "MATH-10B", type: "Core", class: "10th B", className: "10th B", schoolId: "school-1" },
      { id: "sub-8", name: "English", code: "ENG-081", type: "Language", class: "8th A", className: "8th A", schoolId: "school-1" }
    ],

    attendances: [
      { id: "att-1", studentId: "user-student-1", studentName: "Aarav Sharma", class: "10th A", schoolId: "school-1", date: TODAY, status: "present", markedBy: "Priya Sharma", createdAt: `${TODAY}T08:15:00.000Z` },
      { id: "att-2", studentId: "user-student-2", studentName: "Diya Patel", class: "10th A", schoolId: "school-1", date: TODAY, status: "present", markedBy: "Priya Sharma", createdAt: `${TODAY}T08:16:00.000Z` },
      { id: "att-3", studentId: "user-student-3", studentName: "Rohan Gupta", class: "9th A", schoolId: "school-1", date: TODAY, status: "present", markedBy: "Priya Sharma", createdAt: `${TODAY}T08:17:00.000Z` },
      { id: "att-4", studentId: "user-student-4", studentName: "Ananya Verma", class: "10th B", schoolId: "school-1", date: TODAY, status: "absent", markedBy: "Amit Kumar", createdAt: `${TODAY}T08:20:00.000Z` },
      { id: "att-5", studentId: "user-student-1", studentName: "Aarav Sharma", class: "10th A", schoolId: "school-1", date: daysAgo(1), status: "present", markedBy: "Priya Sharma", createdAt: `${daysAgo(1)}T08:15:00.000Z` },
      { id: "att-6", studentId: "user-student-1", studentName: "Aarav Sharma", class: "10th A", schoolId: "school-1", date: daysAgo(2), status: "present", markedBy: "Priya Sharma", createdAt: `${daysAgo(2)}T08:15:00.000Z` },
      { id: "att-7", studentId: "user-student-1", studentName: "Aarav Sharma", class: "10th A", schoolId: "school-1", date: daysAgo(3), status: "late", markedBy: "Gate Biometric", createdAt: `${daysAgo(3)}T08:40:00.000Z` },
      { id: "att-8", studentId: "user-student-1", studentName: "Aarav Sharma", class: "10th A", schoolId: "school-1", date: daysAgo(4), status: "present", markedBy: "Priya Sharma", createdAt: `${daysAgo(4)}T08:15:00.000Z` }
    ],

    exams: [
      {
        id: "exam-1",
        name: "Mid-Term Examination 2026",
        classes: "10th A, 10th B, 9th A",
        status: "Scheduled",
        notes: "Students must carry admit cards and arrive 15 minutes early.",
        schoolId: "school-1",
        schedules: [
          { subject: "Mathematics", date: daysFromNow(10), time: "09:00 AM - 12:00 PM", room: "Hall A-101" },
          { subject: "Physics", date: daysFromNow(12), time: "09:00 AM - 12:00 PM", room: "Hall A-102" },
          { subject: "English", date: daysFromNow(14), time: "09:00 AM - 12:00 PM", room: "Hall A-101" }
        ]
      },
      {
        id: "exam-2",
        name: "Unit Test II",
        classes: "10th A, 9th A",
        status: "Published",
        notes: "Syllabus covers Chapters 1 to 4.",
        schoolId: "school-1",
        schedules: [
          { subject: "Science", date: daysFromNow(22), time: "10:00 AM - 11:30 AM", room: "Room 204" },
          { subject: "Chemistry", date: daysFromNow(24), time: "10:00 AM - 11:30 AM", room: "Room 205" }
        ]
      }
    ],

    exam_marks: [
      { id: "mark-1", studentId: "user-student-1", examName: "Midterm Examination", subject: "Mathematics", marks: "92", className: "10th A", schoolId: "school-1" },
      { id: "mark-2", studentId: "user-student-1", examName: "Midterm Examination", subject: "Physics", marks: "88", className: "10th A", schoolId: "school-1" },
      { id: "mark-3", studentId: "user-student-1", examName: "Midterm Examination", subject: "English", marks: "85", className: "10th A", schoolId: "school-1" },
      { id: "mark-4", studentId: "user-student-2", examName: "Midterm Examination", subject: "Mathematics", marks: "95", className: "10th A", schoolId: "school-1" },
      { id: "mark-5", studentId: "user-student-2", examName: "Midterm Examination", subject: "Physics", marks: "91", className: "10th A", schoolId: "school-1" },
      { id: "mark-6", studentId: "user-student-3", examName: "Midterm Examination", subject: "Science", marks: "78", className: "9th A", schoolId: "school-1" }
    ],

    fees: [
      {
        id: "fee-1",
        studentId: "user-student-1",
        studentName: "Aarav Sharma",
        class: "10th A",
        amount: 480,
        status: "Pending",
        date: "2026-06-10",
        schoolId: "school-1",
        paymentType: "Installment",
        q1_amount: 120, q1_status: "Paid", q1_dueDate: "2026-06-15", q1_paidDate: "2026-06-10",
        q2_amount: 120, q2_status: "Paid", q2_dueDate: "2026-09-15", q2_paidDate: "2026-09-11",
        q3_amount: 120, q3_status: "Pending", q3_dueDate: daysFromNow(6), q3_paidDate: "-",
        q4_amount: 120, q4_status: "Pending", q4_dueDate: "2027-03-15", q4_paidDate: "-"
      },
      {
        id: "fee-2",
        studentId: "user-student-2",
        studentName: "Diya Patel",
        class: "10th A",
        amount: 480,
        status: "Paid",
        date: "2026-06-12",
        schoolId: "school-1",
        paymentType: "One-Time",
        q1_amount: 120, q1_status: "Paid", q1_dueDate: "2026-06-15", q1_paidDate: "2026-06-12",
        q2_amount: 120, q2_status: "Paid", q2_dueDate: "2026-09-15", q2_paidDate: "2026-06-12",
        q3_amount: 120, q3_status: "Paid", q3_dueDate: daysFromNow(6), q3_paidDate: "2026-06-12",
        q4_amount: 120, q4_status: "Paid", q4_dueDate: "2027-03-15", q4_paidDate: "2026-06-12"
      },
      {
        id: "fee-3",
        studentId: "user-student-3",
        studentName: "Rohan Gupta",
        class: "9th A",
        amount: 480,
        status: "Pending",
        date: "-",
        schoolId: "school-1",
        paymentType: "Installment",
        q1_amount: 120, q1_status: "Paid", q1_dueDate: "2026-06-15", q1_paidDate: "2026-06-14",
        q2_amount: 120, q2_status: "Pending", q2_dueDate: "2026-09-15", q2_paidDate: "-",
        q3_amount: 120, q3_status: "Pending", q3_dueDate: daysFromNow(6), q3_paidDate: "-",
        q4_amount: 120, q4_status: "Pending", q4_dueDate: "2027-03-15", q4_paidDate: "-"
      }
    ],

    events: [
      {
        id: "evt-1",
        title: "Annual Science & Robotics Expo",
        description: "Students from Grades 6 to 12 will present working robotics and clean-energy models.",
        category: "Academic",
        venue: "Main Auditorium, Sunrise Academy",
        startDate: daysFromNow(14),
        startTime: "09:30 AM",
        endDate: daysFromNow(14),
        endTime: "03:30 PM",
        organizer: "Science Department",
        targetAudience: "All Students & Parents",
        status: "upcoming",
        schoolId: "school-1"
      },
      {
        id: "evt-2",
        title: "Parent-Teacher Consultation (PTM)",
        description: "Term I academic progress review and attendance briefing with class teachers.",
        category: "Meeting",
        venue: "Respective Classrooms",
        startDate: daysFromNow(7),
        startTime: "10:00 AM",
        endDate: daysFromNow(7),
        endTime: "01:30 PM",
        organizer: "Principal Office",
        targetAudience: "Parents",
        status: "upcoming",
        schoolId: "school-1"
      },
      {
        id: "evt-3",
        title: "Inter-House Sports Championship",
        description: "Track and field events, relay races, and football finals.",
        category: "Sports",
        venue: "Sunrise Sports Ground",
        startDate: daysFromNow(25),
        startTime: "08:00 AM",
        endDate: daysFromNow(26),
        endTime: "04:00 PM",
        organizer: "Physical Education Dept",
        targetAudience: "All Students",
        status: "upcoming",
        schoolId: "school-1"
      }
    ],

    notices: [
      {
        id: "not-1",
        title: "Winter Uniform & Timing Update",
        description: "School timings from next Monday will be 08:00 AM to 02:00 PM. Full winter uniform is mandatory.",
        category: "All",
        schoolId: "school-1",
        publishDate: `${TODAY}T08:00:00.000Z`,
        status: "published",
        createdAt: `${TODAY}T08:00:00.000Z`
      },
      {
        id: "not-2",
        title: "Science Lab Practical Schedule Released",
        description: "Class 10th A & B Physics practical assessments are scheduled for next Wednesday.",
        category: "Students",
        schoolId: "school-1",
        publishDate: `${daysAgo(1)}T10:30:00.000Z`,
        status: "published",
        createdAt: `${daysAgo(1)}T10:30:00.000Z`
      },
      {
        id: "not-3",
        title: "Fee Reminder: Aarav Sharma Q3 Installment",
        description: "Dear Parent, Q3 tuition installment ($120) for Aarav Sharma is due in 6 days.",
        category: "Fees",
        schoolId: "school-1",
        publishDate: `${TODAY}T09:00:00.000Z`,
        status: "published",
        createdAt: `${TODAY}T09:00:00.000Z`
      },
      {
        id: "not-4",
        title: "Platform Maintenance Complete",
        description: "All school portals are operating at 99.99% uptime with updated GPS telemetry.",
        category: "All Schools",
        schoolId: "ALL",
        publishDate: `${daysAgo(2)}T12:00:00.000Z`,
        status: "published",
        createdAt: `${daysAgo(2)}T12:00:00.000Z`
      }
    ],

    contacts: [
      {
        id: "cnt-1",
        name: "Dr. Rajesh Verma",
        email: "admin@sunrise.edu",
        schoolName: "Sunrise Academy",
        schoolId: "school-1",
        subject: "GPS Tracker Sync Request",
        message: "Category: Hardware\nSeverity: Medium\n\nPlease verify SIM webhook for Bus #102 GPS device.",
        status: "Resolved",
        reply: "Webhook verified and live telemetry is active for Bus #102.",
        replyDate: daysAgo(1),
        createdAt: `${daysAgo(3)}T11:00:00.000Z`
      },
      {
        id: "cnt-2",
        name: "Meenakshi Iyer",
        email: "admin@greenvalley.edu",
        schoolName: "Green Valley Public School",
        schoolId: "school-2",
        subject: "Enable Hostel Add-on Module",
        message: "Category: Billing\nSeverity: Low\n\nWe want to enable Hostel Management for our Lucknow campus.",
        status: "new",
        reply: "",
        replyDate: "",
        createdAt: `${daysAgo(1)}T14:20:00.000Z`
      }
    ],

    homeworks: [
      {
        id: "hw-1",
        title: "Newton's Laws Numericals",
        subject: "Physics",
        class: "10th A",
        className: "10th A",
        date: daysFromNow(2),
        dueDate: daysFromNow(2),
        content: "Solve Exercises 3.1 to 3.10 from NCERT Chapter 3 in your Physics notebook.",
        description: "Solve Exercises 3.1 to 3.10 from NCERT Chapter 3 in your Physics notebook.",
        teacherId: "user-teacher-1",
        createdBy: "user-teacher-1",
        schoolId: "school-1",
        createdAt: `${TODAY}T09:00:00.000Z`
      },
      {
        id: "hw-2",
        title: "Quadratic Equations Practice",
        subject: "Mathematics",
        class: "10th A",
        className: "10th A",
        date: daysFromNow(3),
        dueDate: daysFromNow(3),
        content: "Complete Worksheet #4 (Questions 1-15) using factorization and quadratic formula.",
        description: "Complete Worksheet #4 (Questions 1-15) using factorization and quadratic formula.",
        teacherId: "user-teacher-2",
        createdBy: "user-teacher-2",
        schoolId: "school-1",
        createdAt: `${daysAgo(1)}T11:00:00.000Z`
      },
      {
        id: "hw-3",
        title: "Motion & Force Revision",
        subject: "Science",
        class: "9th A",
        className: "9th A",
        date: daysFromNow(2),
        dueDate: daysFromNow(2),
        content: "Draw velocity-time graphs for uniform and non-uniform acceleration.",
        description: "Draw velocity-time graphs for uniform and non-uniform acceleration.",
        teacherId: "user-teacher-1",
        createdBy: "user-teacher-1",
        schoolId: "school-1",
        createdAt: `${TODAY}T10:00:00.000Z`
      }
    ],

    assignments: [
      {
        id: "asmt-1",
        title: "Optics & Ray Diagrams Project",
        subject: "Physics",
        class: "10th A",
        className: "10th A",
        assignmentType: "Project",
        submissionMode: "Online PDF upload",
        maxMarks: 50,
        passingMarks: 18,
        dueDate: daysFromNow(5),
        dueTime: "11:59 PM",
        description: "Prepare neat labelled ray diagrams for concave and convex lenses with focal length calculations.",
        allowLate: false,
        teacherId: "user-teacher-1",
        createdBy: "user-teacher-1",
        schoolId: "school-1",
        createdAt: `${daysAgo(2)}T10:00:00.000Z`
      },
      {
        id: "asmt-2",
        title: "Trigonometry Applications Lab Report",
        subject: "Mathematics",
        class: "10th A",
        className: "10th A",
        assignmentType: "Lab Report",
        submissionMode: "Offline Physical Submission",
        maxMarks: 25,
        passingMarks: 10,
        dueDate: daysFromNow(4),
        dueTime: "04:00 PM",
        description: "Measure heights and distances using clinometer readings recorded during math lab.",
        allowLate: true,
        teacherId: "user-teacher-2",
        createdBy: "user-teacher-2",
        schoolId: "school-1",
        createdAt: `${daysAgo(1)}T12:00:00.000Z`
      }
    ],

    timetables: [
      { id: "tt-1", day: "Monday", time: "08:30 AM - 09:20 AM", class: "10th A", className: "10th A", subject: "Physics", room: "Room 104", schoolId: "school-1" },
      { id: "tt-2", day: "Monday", time: "10:15 AM - 11:05 AM", class: "9th A", className: "9th A", subject: "Science", room: "Science Lab", schoolId: "school-1" },
      { id: "tt-3", day: "Tuesday", time: "09:25 AM - 10:15 AM", class: "10th A", className: "10th A", subject: "Mathematics", room: "Room 104", schoolId: "school-1" },
      { id: "tt-4", day: "Wednesday", time: "08:30 AM - 09:20 AM", class: "10th A", className: "10th A", subject: "Physics Lab", room: "Physics Lab B", schoolId: "school-1" },
      { id: "tt-5", day: "Thursday", time: "11:15 AM - 12:05 PM", class: "9th A", className: "9th A", subject: "Science", room: "Room 201", schoolId: "school-1" },
      { id: "tt-6", day: "Friday", time: "09:25 AM - 10:15 AM", class: "10th B", className: "10th B", subject: "Mathematics", room: "Room 105", schoolId: "school-1" }
    ],

    book_categories: [
      { id: "bcat-1", name: "Science & Physics", color: "#3B82F6", schoolId: "school-1" },
      { id: "bcat-2", name: "Mathematics", color: "#10B981", schoolId: "school-1" },
      { id: "bcat-3", name: "Literature", color: "#8B5CF6", schoolId: "school-1" },
      { id: "bcat-4", name: "Computer Science", color: "#F59E0B", schoolId: "school-1" }
    ],

    books: [
      { id: "book-1", title: "Concepts of Physics Vol 1", author: "H.C. Verma", isbn: "9788177091878", category: "Science & Physics", quantity: 20, available: 18, schoolId: "school-1", coverImage_url: "" },
      { id: "book-2", title: "Higher Algebra", author: "Hall & Knight", isbn: "9789351762454", category: "Mathematics", quantity: 15, available: 14, schoolId: "school-1", coverImage_url: "" },
      { id: "book-3", title: "Wren & Martin English Grammar", author: "P.C. Wren", isbn: "9789352530144", category: "Literature", quantity: 25, available: 24, schoolId: "school-1", coverImage_url: "" },
      { id: "book-4", title: "Introduction to Python", author: "Sumita Arora", isbn: "9788177002300", category: "Computer Science", quantity: 12, available: 11, schoolId: "school-1", coverImage_url: "" }
    ],

    issued_books: [
      {
        id: "iss-1",
        bookId: "book-1",
        bookTitle: "Concepts of Physics Vol 1",
        studentId: "user-student-1",
        studentName: "Aarav Sharma",
        issueDate: daysAgo(10),
        dueDate: daysFromNow(4),
        returnDate: null,
        status: "Issued",
        fineAmount: 0,
        schoolId: "school-1"
      },
      {
        id: "iss-2",
        bookId: "book-2",
        bookTitle: "Higher Algebra",
        studentId: "user-student-3",
        studentName: "Rohan Gupta",
        issueDate: daysAgo(20),
        dueDate: daysAgo(3),
        returnDate: null,
        status: "Overdue",
        fineAmount: 30,
        schoolId: "school-1"
      },
      {
        id: "iss-3",
        bookId: "book-4",
        bookTitle: "Introduction to Python",
        studentId: "user-student-2",
        studentName: "Diya Patel",
        issueDate: daysAgo(12),
        dueDate: daysAgo(2),
        returnDate: daysAgo(3),
        status: "Returned",
        fineAmount: 0,
        schoolId: "school-1"
      }
    ],

    buses: [
      {
        id: "bus-1",
        busNumber: "102",
        vehicleNumber: "RJ-14-PC-4521",
        busName: "Sodala - Civil Lines Express",
        capacity: 40,
        status: "Active",
        driverId: "driver-1",
        schoolId: "school-1",
        gpsDeviceId: "GPS-RJ14-102",
        isTripActive: true,
        tripStatus: "Moving",
        latitude: "26.9015",
        longitude: "75.7742",
        speed: "34"
      },
      {
        id: "bus-2",
        busNumber: "105",
        vehicleNumber: "RJ-14-PC-8890",
        busName: "Mansarovar - Raja Park Route",
        capacity: 45,
        status: "Active",
        driverId: "driver-2",
        schoolId: "school-1",
        gpsDeviceId: "GPS-RJ14-105",
        isTripActive: false,
        tripStatus: "Offline",
        latitude: "26.8750",
        longitude: "75.7680",
        speed: "0"
      }
    ],

    drivers: [
      {
        id: "driver-1",
        name: "Ramesh Kumar",
        phone: "9876501122",
        email: "driver@sunrise.edu",
        busId: "bus-1",
        schoolId: "school-1",
        isActive: true
      },
      {
        id: "driver-2",
        name: "Mahesh Choudhary",
        phone: "9876501133",
        email: "mahesh.driver@sunrise.edu",
        busId: "bus-2",
        schoolId: "school-1",
        isActive: true
      }
    ],

    bus_stops: [
      { id: "stop-1", busId: "bus-1", stopName: "Shyam Nagar Metro Gate", stopOrder: 1, estimatedMinutes: 25, latitude: "26.8925", longitude: "75.7640" },
      { id: "stop-2", busId: "bus-1", stopName: "Sodala Sabzi Mandi Pickup", stopOrder: 2, estimatedMinutes: 18, latitude: "26.9024", longitude: "75.7714" },
      { id: "stop-3", busId: "bus-1", stopName: "Civil Lines Crossing", stopOrder: 3, estimatedMinutes: 10, latitude: "26.9078", longitude: "75.7832" },
      { id: "stop-4", busId: "bus-1", stopName: "Sunrise Academy Campus", stopOrder: 4, estimatedMinutes: 0, latitude: "26.9124", longitude: "75.7920" },

      { id: "stop-5", busId: "bus-2", stopName: "Mansarovar Sector 5", stopOrder: 1, estimatedMinutes: 28, latitude: "26.8660", longitude: "75.7610" },
      { id: "stop-6", busId: "bus-2", stopName: "Gopalpura Bypass", stopOrder: 2, estimatedMinutes: 15, latitude: "26.8790", longitude: "75.7880" },
      { id: "stop-7", busId: "bus-2", stopName: "Sunrise Academy Campus", stopOrder: 3, estimatedMinutes: 0, latitude: "26.9124", longitude: "75.7920" }
    ],

    bus_leaves: [],

    biometric_devices: [
      { id: "bio-1", deviceName: "Main Gate ZKTeco K40", deviceIp: "192.168.1.201", port: 4370, status: "Online", schoolId: "school-1", lastSync: "2 mins ago" },
      { id: "bio-2", deviceName: "Hostel Block A Scanner", deviceIp: "192.168.1.202", port: 4370, status: "Online", schoolId: "school-1", lastSync: "5 mins ago" }
    ],

    biometric_enrollments: [
      { id: "enr-1", studentId: "user-student-1", deviceEnrollId: 101, schoolId: "school-1" }
    ],

    hostels: [
      { id: "hostel-a", name: "Block A - Boys Hostel", type: "Boys", totalRooms: 3, schoolId: "school-1" },
      { id: "hostel-b", name: "Block B - Girls Hostel", type: "Girls", totalRooms: 2, schoolId: "school-1" }
    ],

    hostel_rooms: [
      { id: "hroom-1", hostelId: "hostel-a", block: "Block A - Boys Hostel", roomNumber: "101", type: "AC", capacity: 3, occupied: 2, rent: 5500, floor: "1st Floor", status: "Available", schoolId: "school-1" },
      { id: "hroom-2", hostelId: "hostel-a", block: "Block A - Boys Hostel", roomNumber: "102", type: "Non-AC", capacity: 3, occupied: 1, rent: 4200, floor: "1st Floor", status: "Available", schoolId: "school-1" },
      { id: "hroom-3", hostelId: "hostel-a", block: "Block A - Boys Hostel", roomNumber: "201", type: "AC", capacity: 2, occupied: 0, rent: 6000, floor: "2nd Floor", status: "Available", schoolId: "school-1" },
      { id: "hroom-4", hostelId: "hostel-b", block: "Block B - Girls Hostel", roomNumber: "G-101", type: "AC", capacity: 3, occupied: 1, rent: 5800, floor: "1st Floor", status: "Available", schoolId: "school-1" },
      { id: "hroom-5", hostelId: "hostel-b", block: "Block B - Girls Hostel", roomNumber: "G-102", type: "Non-AC", capacity: 2, occupied: 0, rent: 4500, floor: "1st Floor", status: "Available", schoolId: "school-1" }
    ],

    hostel_students: [
      {
        id: "hst-1",
        name: "Aarav Sharma",
        class: "10th A",
        roomNumber: "101",
        block: "Block A - Boys Hostel",
        parentName: "Suresh Sharma",
        phone: "9822233301",
        rent: 5500,
        status: "Active",
        checkInDate: "2026-07-01",
        schoolId: "school-1"
      },
      {
        id: "hst-2",
        name: "Rohan Gupta",
        class: "9th A",
        roomNumber: "101",
        block: "Block A - Boys Hostel",
        parentName: "Sanjay Gupta",
        phone: "9822233303",
        rent: 5500,
        status: "Active",
        checkInDate: "2026-07-02",
        schoolId: "school-1"
      },
      {
        id: "hst-3",
        name: "Kabir Mehta",
        class: "9th B",
        roomNumber: "102",
        block: "Block A - Boys Hostel",
        parentName: "Manish Mehta",
        phone: "9822233305",
        rent: 4200,
        status: "Active",
        checkInDate: "2026-07-05",
        schoolId: "school-1"
      },
      {
        id: "hst-4",
        name: "Diya Patel",
        class: "10th A",
        roomNumber: "G-101",
        block: "Block B - Girls Hostel",
        parentName: "Ketan Patel",
        phone: "9822233302",
        rent: 5800,
        status: "Active",
        checkInDate: "2026-07-01",
        schoolId: "school-1"
      }
    ],

    hostel_allotments: [
      {
        id: "hal-1",
        studentId: "hst-1",
        studentName: "Aarav Sharma",
        studentPhone: "9822233301",
        hostelName: "Block A - Boys Hostel",
        roomNumber: "101",
        bedNumber: "Bed 1",
        monthlyRent: 5500,
        checkInDate: "2026-07-01",
        status: "Active",
        schoolId: "school-1"
      },
      {
        id: "hal-2",
        studentId: "hst-2",
        studentName: "Rohan Gupta",
        studentPhone: "9822233303",
        hostelName: "Block A - Boys Hostel",
        roomNumber: "101",
        bedNumber: "Bed 2",
        monthlyRent: 5500,
        checkInDate: "2026-07-02",
        status: "Active",
        schoolId: "school-1"
      },
      {
        id: "hal-3",
        studentId: "hst-4",
        studentName: "Diya Patel",
        studentPhone: "9822233302",
        hostelName: "Block B - Girls Hostel",
        roomNumber: "G-101",
        bedNumber: "Bed 1",
        monthlyRent: 5800,
        checkInDate: "2026-07-01",
        status: "Active",
        schoolId: "school-1"
      }
    ],

    hostel_attendance: [
      { id: "hatt-1", studentId: "hst-1", studentName: "Aarav Sharma", date: TODAY, status: "Present", block: "Block A - Boys Hostel", schoolId: "school-1" },
      { id: "hatt-2", studentId: "hst-2", studentName: "Rohan Gupta", date: TODAY, status: "Present", block: "Block A - Boys Hostel", schoolId: "school-1" },
      { id: "hatt-3", studentId: "hst-3", studentName: "Kabir Mehta", date: TODAY, status: "Present", block: "Block A - Boys Hostel", schoolId: "school-1" },
      { id: "hatt-4", studentId: "hst-4", studentName: "Diya Patel", date: TODAY, status: "Present", block: "Block B - Girls Hostel", schoolId: "school-1" }
    ],

    hostel_outings: [
      { id: "hout-1", studentId: "hst-1", studentName: "Aarav Sharma", destination: "City Bookstore", outTime: "04:15 PM", expectedReturn: "06:30 PM", status: "Returned", date: TODAY, schoolId: "school-1" }
    ],

    hostel_leaves: [],

    hostel_assets: [
      { id: "hass-1", name: "Study Tables & Chairs", category: "Furniture", total: 60, utilized: 48, damaged: 2, available: 10, schoolId: "school-1" },
      { id: "hass-2", name: "Single Bed Frames", category: "Furniture", total: 50, utilized: 42, damaged: 1, available: 7, schoolId: "school-1" },
      { id: "hass-3", name: "Ceiling Fans & Coolers", category: "Electrical", total: 35, utilized: 32, damaged: 0, available: 3, schoolId: "school-1" }
    ],

    hostel_damages: [
      { id: "hdmg-1", studentName: "Kabir Mehta", rollNo: "204", category: "Furniture", roomNumber: "102", level: "Minor", fineAmount: 350, status: "Unpaid", description: "Chair leg screw damaged", date: daysAgo(2), schoolId: "school-1" }
    ],

    hostel_maintenance: [
      { id: "hmnt-1", roomNumber: "102", type: "Plumbing", description: "Washbasin tap leaking in bathroom", dateReported: daysAgo(1), severity: "Medium", status: "Pending", schoolId: "school-1" },
      { id: "hmnt-2", roomNumber: "G-101", type: "Electrical", description: "Study lamp socket replacement", dateReported: daysAgo(4), severity: "Low", status: "Resolved", schoolId: "school-1" }
    ],

    hostel_visitors: [
      { id: "hvis-1", visitorName: "Suresh Sharma", phone: "9822233301", relation: "Father", studentName: "Aarav Sharma", purpose: "Delivering winter clothes", entryTime: `${TODAY} 11:20 AM`, exitTime: `${TODAY} 12:05 PM`, status: "Checked Out", schoolId: "school-1" }
    ],

    hostel_payments: [
      { id: "hpay-1", studentId: "hst-1", studentName: "Aarav Sharma", roomNumber: "101", month: "July 2026", amount: 5500, dueDate: "2026-07-10", paidDate: "2026-07-06", status: "Paid", schoolId: "school-1" },
      { id: "hpay-2", studentId: "hst-2", studentName: "Rohan Gupta", roomNumber: "101", month: "July 2026", amount: 5500, dueDate: "2026-07-10", paidDate: "-", status: "Pending", schoolId: "school-1" },
      { id: "hpay-3", studentId: "hst-4", studentName: "Diya Patel", roomNumber: "G-101", month: "July 2026", amount: 5800, dueDate: "2026-07-10", paidDate: "2026-07-05", status: "Paid", schoolId: "school-1" }
    ],

    hostel_defaulters: [
      { id: "hdef-1", name: "Rohan Gupta", room: "101", hostel: "Block A - Boys Hostel", dueRent: 5500, defaultsCount: 1, phone: "9822233303", remark: "July hostel rent overdue", dateAdded: "12 Jul 2026", status: "Pending", schoolId: "school-1" }
    ],

    hostel_accounts: [],
    gallery: [],
    admissions: [],
    faculty: [],
    news: [],
    achievements: [],
    alumni: [],
    careers: [],
    testimonials: [],
    downloads: []
  };
}

export function loadDb() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn("Failed to parse mock DB, re-seeding:", e);
  }
  const seeded = createSeedData();
  saveDb(seeded);
  return seeded;
}

export function saveDb(db) {
  try {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  } catch (e) {
    console.warn("Failed to save mock DB:", e);
  }
}

export function ensureSeeded() {
  const db = loadDb();
  // Enable Hostel module for seeded schools so the Hostel Portal works out-of-the-box
  ["school-1", "school-2"].forEach((sid) => {
    if (localStorage.getItem(`sms_${sid}_hostel_enabled`) === null) {
      localStorage.setItem(`sms_${sid}_hostel_enabled`, "true");
    }
  });
  return db;
}

export function resetMockDb() {
  const fresh = createSeedData();
  saveDb(fresh);
  return fresh;
}

export function generateId(prefix = "id") {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
