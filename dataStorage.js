/**
 * Simple JSON-based Local Storage System for Lovely Management System 
 * This simulates file-based storage using localStorage
 */

class SMSDataStorage {
    constructor() {
        this.storageKeys = {
            students: 'sms_students',
            teachers: 'sms_teachers', 
            subjects: 'sms_subjects',
            classes: 'sms_classes',
            enrollments: 'sms_enrollments',
            grades: 'sms_grades',
            attendance: 'sms_attendance'
        };
        this.initializeStorage();
    }

    // Initialize storage with empty arrays if not exists
    initializeStorage() {
        Object.values(this.storageKeys).forEach(key => {
            if (!localStorage.getItem(key)) {
                localStorage.setItem(key, JSON.stringify([]));
            }
        });
    }

    // Generic methods for CRUD operations
    save(type, data) {
        try {
            const existingData = this.getAll(type);
            
            // Auto-generate ID if not provided
            if (!data.id) {
                data.id = this.generateId(existingData);
            }
            
            // Add timestamp
            data.createdAt = new Date().toISOString();
            
            existingData.push(data);
            localStorage.setItem(this.storageKeys[type], JSON.stringify(existingData));
            
            console.log(`${type} saved successfully:`, data);
            return { success: true, data: data, id: data.id };
        } catch (error) {
            console.error(`Error saving ${type}:`, error);
            return { success: false, error: error.message };
        }
    }

    getAll(type) {
        try {
            const data = localStorage.getItem(this.storageKeys[type]);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error(`Error getting ${type}:`, error);
            return [];
        }
    }

    getById(type, id) {
        const allData = this.getAll(type);
        return allData.find(item => item.id == id);
    }

    update(type, id, updatedData) {
        try {
            const allData = this.getAll(type);
            const index = allData.findIndex(item => item.id == id);
            
            if (index !== -1) {
                allData[index] = { ...allData[index], ...updatedData, updatedAt: new Date().toISOString() };
                localStorage.setItem(this.storageKeys[type], JSON.stringify(allData));
                console.log(`${type} updated successfully:`, allData[index]);
                return { success: true, data: allData[index] };
            } else {
                return { success: false, error: 'Record not found' };
            }
        } catch (error) {
            console.error(`Error updating ${type}:`, error);
            return { success: false, error: error.message };
        }
    }

    delete(type, id) {
        try {
            const allData = this.getAll(type);
            const filteredData = allData.filter(item => item.id != id);
            
            if (filteredData.length < allData.length) {
                localStorage.setItem(this.storageKeys[type], JSON.stringify(filteredData));
                console.log(`${type} with ID ${id} deleted successfully`);
                return { success: true };
            } else {
                return { success: false, error: 'Record not found' };
            }
        } catch (error) {
            console.error(`Error deleting ${type}:`, error);
            return { success: false, error: error.message };
        }
    }

    // Generate simple incremental ID
    generateId(existingData) {
        if (existingData.length === 0) return 1;
        return Math.max(...existingData.map(item => item.id || 0)) + 1;
    }

    // Specific methods for each entity type
    
    // Students
    saveStudent(studentData) {
        return this.save('students', studentData);
    }

    getAllStudents() {
        return this.getAll('students');
    }

    getStudentById(id) {
        return this.getById('students', id);
    }

    // Teachers
    saveTeacher(teacherData) {
        return this.save('teachers', teacherData);
    }

    getAllTeachers() {
        return this.getAll('teachers');
    }

    getTeacherById(id) {
        return this.getById('teachers', id);
    }

    // Subjects
    saveSubject(subjectData) {
        return this.save('subjects', subjectData);
    }

    getAllSubjects() {
        return this.getAll('subjects');
    }

    getSubjectById(id) {
        return this.getById('subjects', id);
    }

    // Classes
    saveClass(classData) {
        return this.save('classes', classData);
    }

    getAllClasses() {
        return this.getAll('classes');
    }

    getClassById(id) {
        return this.getById('classes', id);
    }

    // Enrollments
    saveEnrollment(enrollmentData) {
        return this.save('enrollments', enrollmentData);
    }

    getAllEnrollments() {
        return this.getAll('enrollments');
    }

    getEnrollmentsByClassId(classId) {
        return this.getAll('enrollments').filter(enrollment => enrollment.classId == classId);
    }

    getEnrollmentsByStudentId(studentId) {
        return this.getAll('enrollments').filter(enrollment => enrollment.studentId == studentId);
    }

    // Grades
    saveGrade(gradeData) {
        return this.save('grades', gradeData);
    }

    getAllGrades() {
        return this.getAll('grades');
    }

    getGradesByEnrollmentId(enrollmentId) {
        return this.getAll('grades').filter(grade => grade.enrollmentId == enrollmentId);
    }

    // Attendance
    saveAttendance(attendanceData) {
        return this.save('attendance', attendanceData);
    }

    getAllAttendance() {
        return this.getAll('attendance');
    }

    getAttendanceByEnrollmentId(enrollmentId) {
        return this.getAll('attendance').filter(attendance => attendance.enrollmentId == enrollmentId);
    }

    // Utility methods
    exportAllData() {
        const allData = {};
        Object.keys(this.storageKeys).forEach(type => {
            allData[type] = this.getAll(type);
        });
        return allData;
    }

    importAllData(data) {
        try {
            Object.keys(data).forEach(type => {
                if (this.storageKeys[type]) {
                    localStorage.setItem(this.storageKeys[type], JSON.stringify(data[type]));
                }
            });
            console.log('Data imported successfully');
            return { success: true };
        } catch (error) {
            console.error('Error importing data:', error);
            return { success: false, error: error.message };
        }
    }

    clearAllData() {
        Object.values(this.storageKeys).forEach(key => {
            localStorage.removeItem(key);
        });
        this.initializeStorage();
        console.log('All data cleared and reinitialized');
    }

    // Search functionality
    searchStudents(searchTerm) {
        const students = this.getAllStudents();
        return students.filter(student => 
            student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.address?.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    searchTeachers(searchTerm) {
        const teachers = this.getAllTeachers();
        return teachers.filter(teacher => 
            teacher.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            teacher.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            teacher.department?.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
}

// Initialize global storage instance
const smsStorage = new SMSDataStorage();

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SMSDataStorage;
}
