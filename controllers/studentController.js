import studentService from '../services/studentService.js';

class StudentController {
  async createStudent(req, res) {
    try {
      const student = await studentService.createStudent(req.body);
      res.status(201).json(student);
    } catch (error) {
      if (error.code === 11000) { // Duplicate key error
        res.status(400).json({ message: 'Student with this email or ID already exists' });
      } else {
        res.status(500).json({ message: error.message });
      }
    }
  }

  async getAllStudents(req, res) {
    try {
      const students = await studentService.getAllStudents();
      res.json(students);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async getStudentById(req, res) {
    try {
      const student = await studentService.getStudentById(req.params.id);
      res.json(student);
    } catch (error) {
      if (error.message === 'Student not found') {
        res.status(404).json({ message: error.message });
      } else {
        res.status(500).json({ message: error.message });
      }
    }
  }

  async updateStudent(req, res) {
    try {
      const student = await studentService.updateStudent(req.params.id, req.body);
      res.json(student);
    } catch (error) {
      if (error.message === 'Student not found') {
        res.status(404).json({ message: error.message });
      } else {
        res.status(500).json({ message: error.message });
      }
    }
  }

  async deleteStudent(req, res) {
    try {
      const student = await studentService.deleteStudent(req.params.id);
      res.json({ message: 'Student deleted successfully' });
    } catch (error) {
      if (error.message === 'Student not found') {
        res.status(404).json({ message: error.message });
      } else {
        res.status(500).json({ message: error.message });
      }
    }
  }
}

export default new StudentController();