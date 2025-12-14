/**
 * Demo Data Generator for Lovely Management System 
 * This file contains functions to populate the system with sample data for testing
 */

function loadDemoData() {
    console.log('Loading demo data...');
    
    // Clear existing data first
    smsStorage.clearAllData();
    
    // Sample subjects
    const subjects = [
        { subjectName: "Mathematics", subjectCode: "MATH101", description: "Basic algebra and geometry concepts" },
        { subjectName: "English Literature", subjectCode: "ENG201", description: "Classic and modern literature analysis" },
        { subjectName: "Biology", subjectCode: "BIO101", description: "Introduction to life sciences and cellular biology" },
        { subjectName: "World History", subjectCode: "HIST101", description: "Survey of world civilizations and cultures" },
        { subjectName: "Chemistry", subjectCode: "CHEM101", description: "Basic chemical principles and laboratory techniques" }
    ];
    
    subjects.forEach(subject => {
        smsStorage.saveSubject(subject);
    });
    
    // Sample teachers
    const teachers = [
        { firstName: "Sarah", lastName: "Johnson", hireDate: "2020-08-15", contactEmail: "s.johnson@school.edu", department: "Mathematics" },
        { firstName: "Michael", lastName: "Chen", hireDate: "2019-08-20", contactEmail: "m.chen@school.edu", department: "English" },
        { firstName: "Emily", lastName: "Rodriguez", hireDate: "2021-08-10", contactEmail: "e.rodriguez@school.edu", department: "Science" },
        { firstName: "David", lastName: "Thompson", hireDate: "2018-08-25", contactEmail: "d.thompson@school.edu", department: "History" },
        { firstName: "Lisa", lastName: "Wang", hireDate: "2022-08-12", contactEmail: "l.wang@school.edu", department: "Science" }
    ];
    
    teachers.forEach(teacher => {
        smsStorage.saveTeacher(teacher);
    });
    
    // Sample students
    const students = [
        { firstName: "Alex", lastName: "Martinez", dob: "2008-03-15", address: "123 Maple St, Anytown, ST 12345", enrollmentDate: "2024-08-20", gradeLevel: "10", gradYear: "2026" },
        { firstName: "Emma", lastName: "Davis", dob: "2007-07-22", address: "456 Oak Ave, Anytown, ST 12345", enrollmentDate: "2024-08-20", gradeLevel: "11", gradYear: "2025" },
        { firstName: "Jordan", lastName: "Kim", dob: "2008-11-10", address: "789 Pine Rd, Anytown, ST 12345", enrollmentDate: "2024-08-20", gradeLevel: "10", gradYear: "2026" },
        { firstName: "Taylor", lastName: "Brown", dob: "2007-05-08", address: "321 Elm St, Anytown, ST 12345", enrollmentDate: "2024-08-20", gradeLevel: "11", gradYear: "2025" },
        { firstName: "Casey", lastName: "Wilson", dob: "2008-09-30", address: "654 Birch Ln, Anytown, ST 12345", enrollmentDate: "2024-08-20", gradeLevel: "10", gradYear: "2026" },
        { firstName: "Riley", lastName: "Anderson", dob: "2007-12-18", address: "987 Cedar Dr, Anytown, ST 12345", enrollmentDate: "2024-08-20", gradeLevel: "11", gradYear: "2025" }
    ];
    
    students.forEach(student => {
        smsStorage.saveStudent(student);
    });
    
    // Sample classes (using the IDs that were auto-generated)
    const classes = [
        { className: "Algebra I - Period 1", classCode: "ALG1-01", teacherId: 1, subjectId: 1, semester: "Fall", classYear: 2024 },
        { className: "English Literature - Period 2", classCode: "ENG2-01", teacherId: 2, subjectId: 2, semester: "Fall", classYear: 2024 },
        { className: "Biology - Period 3", classCode: "BIO1-01", teacherId: 3, subjectId: 3, semester: "Fall", classYear: 2024 },
        { className: "World History - Period 4", classCode: "HIST1-01", teacherId: 4, subjectId: 4, semester: "Fall", classYear: 2024 },
        { className: "Chemistry - Period 5", classCode: "CHEM1-01", teacherId: 5, subjectId: 5, semester: "Fall", classYear: 2024 }
    ];
    
    classes.forEach(classData => {
        smsStorage.saveClass(classData);
    });
    
    // Sample enrollments (enroll students in various classes)
    const enrollments = [
        // Alex Martinez (Student ID 1)
        { studentId: 1, classId: 1, enrollmentDate: "2024-08-25" }, // Algebra I
        { studentId: 1, classId: 2, enrollmentDate: "2024-08-25" }, // English Literature
        { studentId: 1, classId: 3, enrollmentDate: "2024-08-25" }, // Biology
        
        // Emma Davis (Student ID 2)
        { studentId: 2, classId: 1, enrollmentDate: "2024-08-25" }, // Algebra I
        { studentId: 2, classId: 4, enrollmentDate: "2024-08-25" }, // World History
        { studentId: 2, classId: 5, enrollmentDate: "2024-08-25" }, // Chemistry
        
        // Jordan Kim (Student ID 3)
        { studentId: 3, classId: 2, enrollmentDate: "2024-08-25" }, // English Literature
        { studentId: 3, classId: 3, enrollmentDate: "2024-08-25" }, // Biology
        { studentId: 3, classId: 4, enrollmentDate: "2024-08-25" }, // World History
        
        // Taylor Brown (Student ID 4)
        { studentId: 4, classId: 1, enrollmentDate: "2024-08-25" }, // Algebra I
        { studentId: 4, classId: 2, enrollmentDate: "2024-08-25" }, // English Literature
        { studentId: 4, classId: 5, enrollmentDate: "2024-08-25" }, // Chemistry
        
        // Casey Wilson (Student ID 5)
        { studentId: 5, classId: 3, enrollmentDate: "2024-08-25" }, // Biology
        { studentId: 5, classId: 4, enrollmentDate: "2024-08-25" }, // World History
        { studentId: 5, classId: 5, enrollmentDate: "2024-08-25" }, // Chemistry
        
        // Riley Anderson (Student ID 6)
        { studentId: 6, classId: 1, enrollmentDate: "2024-08-25" }, // Algebra I
        { studentId: 6, classId: 3, enrollmentDate: "2024-08-25" }, // Biology
        { studentId: 6, classId: 4, enrollmentDate: "2024-08-25" }, // World History
    ];
    
    enrollments.forEach(enrollment => {
        smsStorage.saveEnrollment(enrollment);
    });
    
    console.log('Demo data loaded successfully!');
    console.log('Data summary:');
    console.log('- Subjects:', smsStorage.getAllSubjects().length);
    console.log('- Teachers:', smsStorage.getAllTeachers().length);
    console.log('- Students:', smsStorage.getAllStudents().length);
    console.log('- Classes:', smsStorage.getAllClasses().length);
    console.log('- Enrollments:', smsStorage.getAllEnrollments().length);
    
    return {
        subjects: smsStorage.getAllSubjects().length,
        teachers: smsStorage.getAllTeachers().length,
        students: smsStorage.getAllStudents().length,
        classes: smsStorage.getAllClasses().length,
        enrollments: smsStorage.getAllEnrollments().length
    };
}