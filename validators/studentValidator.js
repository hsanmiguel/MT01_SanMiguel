import Joi from 'joi';

const studentValidator = {
  validateCreate: (req, res, next) => {
    const schema = Joi.object({
      firstName: Joi.string().required(),
      lastName: Joi.string().required(),
      email: Joi.string().email().required(),
      studentId: Joi.string().required(),
      dateOfBirth: Joi.date().iso().required(),
      course: Joi.string().required()
    });

    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    next();
  },

  validateUpdate: (req, res, next) => {
    const schema = Joi.object({
      firstName: Joi.string(),
      lastName: Joi.string(),
      email: Joi.string().email(),
      studentId: Joi.string(),
      dateOfBirth: Joi.date().iso(),
      course: Joi.string()
    });

    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    next();
  }
};

export default studentValidator;