import express from 'express';
import studentController from '../controllers/studentController.js';
import studentValidator from '../validators/studentValidator.js';

const router = express.Router();

// Create a new student
router.post('/',
  studentValidator.validateCreate,
  studentController.createStudent.bind(studentController)
);

// Get all students
router.get('/',
  studentController.getAllStudents.bind(studentController)
);

// Get a specific student
router.get('/:id',
  studentController.getStudentById.bind(studentController)
);

// Update a student
router.put('/:id',
  studentValidator.validateUpdate,
  studentController.updateStudent.bind(studentController)
);

// Delete a student
router.delete('/:id',
  studentController.deleteStudent.bind(studentController)
);

export default router;