const Joi = require('joi');

const userValidationSchema = Joi.object({
    username: Joi.string()
        .required()
        .min(3)
        .max(30)
        .trim()
        .messages({
            'any.required': 'Username is required.',
            'string.empty': 'Username cannot be empty.',
            'string.min': 'Username must be at least {#limit} characters long.',
            'string.max': 'Username cannot exceed {#limit} characters.',
        }),

    email: Joi.string()
        .email()
        .required()
        .trim()
        .lowercase()
        .messages({
            'any.required': 'Email is required.',
            'string.empty': 'Email cannot be empty.',
            'string.email': 'Please enter a valid email address.',
        }),

    role: Joi.string()
        .valid('user', 'agent', 'admin')
        .default('user')
        .optional()
        .messages({
            'any.only': 'Role must be one of "user", "agent", or "admin".',
        }),

    createdAt: Joi.date()
        .iso() 
        .default(() => new Date())
        .optional(), 
});

const userValidation = (req, res, next) => {
    const { error, value } = userValidationSchema.validate(req.body, {
        abortEarly: false, // Collect all errors instead of stopping at the first
    });
    if (error) {
        const errorMessages = error.details.map(err => err.message);
        return res.status(400).json({
            message: 'Validation failed',
            errors: errorMessages,
        });
    }
    req.body = value; // Replace the request body with the validated value
    next(); // Proceed to the next middleware or route handler
};

const loginValidationSchema = Joi.object({
    email: Joi.string()
        .email()
        .required()
        .trim()
        .lowercase()
        .messages({
            'any.required': 'Email is required.',
            'string.empty': 'Email cannot be empty.',
            'string.email': 'Please enter a valid email address.',
        }),
    password: Joi.string()
        .required()
        .min(6)
        .messages({
            'any.required': 'Password is required.',
            'string.empty': 'Password cannot be empty.',
            'string.min': 'Password must be at least {#limit} characters long.',
        }),
});

const loginValidation = (req, res, next) => {
    const { error, value } = loginValidationSchema.validate(req.body, {
        abortEarly: false,
    });
    if (error) {
        const errorMessages = error.details.map(err => err.message);
        return res.status(400).json({
            message: 'Validation failed',
            errors: errorMessages,
        });
    }
    req.body = value; 
    next(); 
}

module.exports = { userValidation, loginValidation };
