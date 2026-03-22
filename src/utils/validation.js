/**
 * Input validation & sanitization utilities
 * Prevents XSS, injection, and malformed data from reaching the backend.
 */

// Strip HTML tags to prevent stored XSS
export const sanitize = (str) => {
  if (typeof str !== 'string') return '';
  return str
    .replace(/[<>]/g, '') // Remove angle brackets
    .replace(/javascript:/gi, '') // Remove JS protocol
    .replace(/on\w+=/gi, '') // Remove inline event handlers
    .trim();
};

// Validate email format
export const isValidEmail = (email) => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};

// Validate phone number (digits, optional + prefix, 7-15 digits)
export const isValidPhone = (phone) => {
  const phoneRegex = /^\+?[0-9]{7,15}$/;
  return phoneRegex.test(phone.replace(/[\s-]/g, ''));
};

// Validate name (letters, spaces, hyphens, 2-100 chars)
export const isValidName = (name) => {
  const nameRegex = /^[a-zA-Z\s\-'.]{2,100}$/;
  return nameRegex.test(name);
};

// Max length check
export const isWithinLength = (str, max = 500) => {
  return typeof str === 'string' && str.length <= max;
};

// Validate file (type + size)
export const isValidFile = (file, { maxSizeMB = 5, allowedTypes = [] } = {}) => {
  if (!file) return { valid: false, error: 'No file selected' };
  
  const maxBytes = maxSizeMB * 1024 * 1024;
  if (file.size > maxBytes) {
    return { valid: false, error: `File must be under ${maxSizeMB}MB` };
  }

  if (allowedTypes.length > 0) {
    const ext = file.name.split('.').pop().toLowerCase();
    if (!allowedTypes.includes(ext)) {
      return { valid: false, error: `Allowed file types: ${allowedTypes.join(', ')}` };
    }
  }

  return { valid: true };
};

// Sanitize an entire form data object
export const sanitizeFormData = (data) => {
  const sanitized = {};
  for (const [key, value] of Object.entries(data)) {
    if (typeof value === 'string') {
      sanitized[key] = sanitize(value);
    } else {
      sanitized[key] = value; // Keep non-strings (files, numbers) as-is
    }
  }
  return sanitized;
};

// Validate contact form
export const validateContactForm = (data) => {
  const errors = {};

  if (!data.name || !isValidName(data.name)) {
    errors.name = 'Please enter a valid name (2-100 characters)';
  }
  if (!data.email || !isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address';
  }
  if (data.phone && !isValidPhone(data.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }
  if (!data.projectType || !isWithinLength(data.projectType, 200)) {
    errors.projectType = 'Please select or enter a project type';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
};

// Validate service inquiry form
export const validateServiceInquiry = (data) => {
  const errors = {};

  if (!data.companyName || !isWithinLength(data.companyName, 200)) {
    errors.companyName = 'Please enter a valid company name';
  }
  if (!data.address || !isWithinLength(data.address, 500)) {
    errors.address = 'Please enter a valid address';
  }
  if (!data.phone || !isValidPhone(data.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }
  if (!data.email || !isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address';
  }
  if (data.message && !isWithinLength(data.message, 2000)) {
    errors.message = 'Message must be under 2000 characters';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
};

// Validate job application form
export const validateJobApplication = (data) => {
  const errors = {};

  if (!data.fullName || !isValidName(data.fullName)) {
    errors.fullName = 'Please enter a valid name';
  }
  if (!data.email || !isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address';
  }
  if (!data.phone || !isValidPhone(data.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }
  if (!data.experience || !isWithinLength(data.experience, 100)) {
    errors.experience = 'Please enter your experience';
  }

  // Optional fields validation
  if (data.currentLocation && !isWithinLength(data.currentLocation, 255)) {
    errors.currentLocation = 'Location must be under 255 characters';
  }
  if (data.coverLetter && !isWithinLength(data.coverLetter, 5000)) {
    errors.coverLetter = 'Cover letter must be under 5000 characters';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
};
