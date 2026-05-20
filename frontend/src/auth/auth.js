const TOKEN_KEY = "auth_token";
const USERNAME_KEY = "auth_user";
const ROLES_KEY = "auth_roles";

export function getAuth() {
  const token = localStorage.getItem(TOKEN_KEY);
  const username = localStorage.getItem(USERNAME_KEY) || "";
  const rolesRaw = localStorage.getItem(ROLES_KEY);
  let roles = [];

  if (rolesRaw) {
    try {
      const parsed = JSON.parse(rolesRaw);
      roles = Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      roles = [];
    }
  }

  return { token, username, roles };
}

export function setAuth({ token, username, roles }) {
  localStorage.setItem(TOKEN_KEY, token || "");
  localStorage.setItem(USERNAME_KEY, username || "");
  localStorage.setItem(ROLES_KEY, JSON.stringify(roles || []));
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USERNAME_KEY);
  localStorage.removeItem(ROLES_KEY);
}

export function hasRole(roles, role) {
  return Array.isArray(roles) && roles.includes(role);
}

export function isAdmin(roles) {
  return hasRole(roles, "ADMIN");
}

export function isEmployee(roles) {
  return hasRole(roles, "EMPLOYEE");
}
