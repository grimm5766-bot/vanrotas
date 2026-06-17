const USERS_KEY = "vanrotas.users.v1";
const SESSION_KEY = "vanrotas.session.v1";

function readJson(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

function safeUser(user) {
  if (!user) return null;
  const publicUser = { ...user };
  delete publicUser.password;
  return publicUser;
}

function createId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `user-${Date.now()}`;
}

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

function getUsers() {
  return readJson(USERS_KEY, []);
}

function saveUsers(users) {
  writeJson(USERS_KEY, users);
}

export const authService = {
  getCurrentUser() {
    const session = readJson(SESSION_KEY, null);
    if (!session?.userId) return null;

    const user = getUsers().find((item) => item.id === session.userId);
    return safeUser(user);
  },

  register({ name, email, password, role }) {
    const cleanName = name.trim();
    const cleanEmail = normalizeEmail(email);

    if (!cleanName || !cleanEmail || !password || !role) {
      throw new Error("Preencha todos os campos.");
    }

    if (password.length < 6) {
      throw new Error("A senha precisa ter pelo menos 6 caracteres.");
    }

    const users = getUsers();
    const exists = users.some((user) => user.email === cleanEmail);

    if (exists) {
      throw new Error("Este e-mail já está cadastrado.");
    }

    const user = {
      id: createId(),
      name: cleanName,
      email: cleanEmail,
      password,
      role,
      createdAt: new Date().toISOString(),
    };

    saveUsers([...users, user]);
    writeJson(SESSION_KEY, { userId: user.id });

    return safeUser(user);
  },

  login({ email, password }) {
    const cleanEmail = normalizeEmail(email);
    const user = getUsers().find((item) => item.email === cleanEmail && item.password === password);

    if (!user) {
      throw new Error("E-mail ou senha inválidos.");
    }

    writeJson(SESSION_KEY, { userId: user.id });
    return safeUser(user);
  },

  logout() {
    window.localStorage.removeItem(SESSION_KEY);
  },
};
