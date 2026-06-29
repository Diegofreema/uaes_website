// Form validation utilities
export const validators = {
  required(value, fieldName = 'This field') {
    if (!value || (typeof value === 'string' && !value.trim())) {
      return `${fieldName} is required`;
    }
    return null;
  },

  email(value) {
    if (!value) return null;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return 'Invalid email address';
    }
    return null;
  },

  minLength(value, min, fieldName = 'This field') {
    if (!value) return null;
    if (value.length < min) {
      return `${fieldName} must be at least ${min} characters`;
    }
    return null;
  },

  maxLength(value, max, fieldName = 'This field') {
    if (!value) return null;
    if (value.length > max) {
      return `${fieldName} must not exceed ${max} characters`;
    }
    return null;
  },

  number(value, fieldName = 'This field') {
    if (!value) return null;
    if (isNaN(value)) {
      return `${fieldName} must be a number`;
    }
    return null;
  },

  min(value, min, fieldName = 'This field') {
    if (value === null || value === undefined) return null;
    if (Number(value) < min) {
      return `${fieldName} must be at least ${min}`;
    }
    return null;
  },

  max(value, max, fieldName = 'This field') {
    if (value === null || value === undefined) return null;
    if (Number(value) > max) {
      return `${fieldName} must not exceed ${max}`;
    }
    return null;
  },
};

// Validate form data
export function validateForm(data, rules) {
  const errors = {};

  Object.keys(rules).forEach((field) => {
    const fieldRules = rules[field];
    const value = data[field];

    for (const rule of fieldRules) {
      const error = rule(value);
      if (error) {
        errors[field] = error;
        break;
      }
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
