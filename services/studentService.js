import Student from '../models/student.js';

class StudentService {
  async createStudent(studentData) {
    try {
      const student = new Student(studentData);
      return await student.save();
    } catch (error) {
      throw error;
    }
  }

  async getAllStudents() {
    try {
      return await Student.find();
    } catch (error) {
      throw error;
    }
  }

  async getStudentById(id) {
    try {
      const student = await Student.findById(id);
      if (!student) {
        throw new Error('Student not found');
      }
      return student;
    } catch (error) {
      throw error;
    }
  }

  async updateStudent(id, updateData) {
    try {
      const student = await Student.findByIdAndUpdate(
        id,
        updateData,
        { new: true, runValidators: true }
      );
      if (!student) {
        throw new Error('Student not found');
      }
      return student;
    } catch (error) {
      throw error;
    }
  }

  async deleteStudent(id) {
    try {
      const student = await Student.findByIdAndDelete(id);
      if (!student) {
        throw new Error('Student not found');
      }
      return student;
    } catch (error) {
      throw error;
    }
  }
}

export default new StudentService();