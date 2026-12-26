export const loginCredentials = {
  valid: {
    username: 'John Doe',
    password: 'ThisIsNotAPassword',
  },
  invalid: {
    username: 'invalid-user',
    password: 'invalid-password',
  },
  errorMessage: 'Login failed! Please ensure the username and password are valid.',
} as const;