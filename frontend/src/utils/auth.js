// utils/auth.js

/**
 * Logs out the current user by:
 * 1. Clearing the JWT token
 * 2. Redirecting to login page
 */
export const logout = () => {
  // Remove JWT token → user becomes unauthenticated
  localStorage.removeItem("token");

  // Redirect user to login page
  window.location.href = "/login";
};
