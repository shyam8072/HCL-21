import { users, admins } from "../utils/dummyData";

// Simulate API Delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class AuthService {
  async login(email, password, role) {
    await delay(500);

    let userData;
    if (role === "user") {
      userData = users.find((u) => u.email === email && u.password === password);
    } else if (role === "admin") {
      userData = admins.find((a) => a.email === email && a.password === password);
    }

    if (userData) {
      const token = btoa(`${userData.email}:${userData.id}`);
      const user = { ...userData, token };
      localStorage.setItem("user", JSON.stringify(user));
      return { success: true, user };
    }

    return { success: false, message: "Invalid email or password" };
  }

  async register(name, email, password) {
    await delay(500);

    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      return { success: false, message: "Email already registered" };
    }

    const newUser = {
      id: users.length + 1,
      name,
      email,
      password,
      role: "user",
    };

    users.push(newUser);
    const token = btoa(`${newUser.email}:${newUser.id}`);
    const user = { ...newUser, token };
    localStorage.setItem("user", JSON.stringify(user));
    return { success: true, user };
  }

  logout() {
    localStorage.removeItem("user");
    return { success: true };
  }

  getCurrentUser() {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  }

  isAuthenticated() {
    return !!this.getCurrentUser();
  }
}

export default new AuthService();
