/**
 * Central Mock API Service Layer
 * Replaces all backend HTTP calls with localStorage-backed dummy data.
 */

import { ensureSeeded, loadDb, saveDb, generateId } from "./mockDb";

// Initialize seed data immediately on module load
ensureSeeded();

export function seedLocalStorageDb() {
  ensureSeeded();
}

// ─── Helpers ──────────────────────────────────────────────────
function normalizePayload(data) {
  if (!data) return {};
  if (typeof FormData !== "undefined" && data instanceof FormData) {
    const obj = {};
    for (const [k, v] of data.entries()) {
      if (typeof File !== "undefined" && v instanceof File) {
        obj[k] = v.name;
      } else {
        obj[k] = v;
      }
    }
    return obj;
  }
  return { ...data };
}

function filterCollection(items, params = {}) {
  let list = Array.isArray(items) ? [...items] : [];
  if (params.schoolId) {
    list = list.filter(
      (item) =>
        !item.schoolId ||
        item.schoolId === params.schoolId ||
        item.schoolId === "ALL" ||
        item.schoolId === "all"
    );
  }
  if (params.role) {
    const targetRole = String(params.role).toLowerCase();
    list = list.filter((item) => {
      const r = String(item.role || "").toLowerCase();
      if (targetRole === "admin" || targetRole === "school_admin") {
        return r === "admin" || r === "school_admin";
      }
      return r === targetRole;
    });
  }
  if (params.studentId) {
    list = list.filter((item) => String(item.studentId) === String(params.studentId));
  }
  if (params.date) {
    list = list.filter((item) => !item.date || item.date === params.date);
  }
  if (params.class) {
    const targetCls = String(params.class).trim().toLowerCase();
    list = list.filter(
      (item) => String(item.class || item.className || "").trim().toLowerCase() === targetCls
    );
  }
  if (params.examName) {
    const targetEx = String(params.examName).trim().toLowerCase();
    list = list.filter((item) => String(item.examName || "").trim().toLowerCase() === targetEx);
  }
  if (params.subject) {
    const targetSub = String(params.subject).trim().toLowerCase();
    list = list.filter((item) => String(item.subject || "").trim().toLowerCase() === targetSub);
  }
  if (params.limit && Number(params.limit) > 0) {
    list = list.slice(0, Number(params.limit));
  }
  return list;
}

function createResourceApi(collectionKey, idPrefix, hooks = {}) {
  return {
    async getAll(params = {}) {
      const db = ensureSeeded();
      const raw = db[collectionKey] || [];
      const filtered = filterCollection(raw, params);
      return { success: true, data: filtered };
    },

    async getById(id) {
      const db = ensureSeeded();
      const found = (db[collectionKey] || []).find((item) => String(item.id) === String(id));
      if (!found) {
        throw new Error(`${collectionKey} record not found`);
      }
      return { success: true, data: found };
    },

    async create(rawData) {
      const db = ensureSeeded();
      const payload = normalizePayload(rawData);
      const now = new Date().toISOString();
      let record = {
        id: payload.id || generateId(idPrefix),
        ...payload,
        createdAt: payload.createdAt || now,
        updatedAt: now,
      };
      if (hooks.beforeCreate) {
        record = hooks.beforeCreate(record, db);
      }
      db[collectionKey] = [...(db[collectionKey] || []), record];
      saveDb(db);
      return { success: true, data: record };
    },

    async update(id, rawData) {
      const db = ensureSeeded();
      const payload = normalizePayload(rawData);
      const list = db[collectionKey] || [];
      const idx = list.findIndex((item) => String(item.id) === String(id));
      if (idx === -1) {
        throw new Error(`${collectionKey} record not found`);
      }
      let updated = {
        ...list[idx],
        ...payload,
        id: list[idx].id,
        updatedAt: new Date().toISOString(),
      };
      if (hooks.beforeUpdate) {
        updated = hooks.beforeUpdate(updated, list[idx], db);
      }
      list[idx] = updated;
      db[collectionKey] = list;
      saveDb(db);
      return { success: true, data: updated };
    },

    async updateStatus(id, status) {
      return this.update(id, { status });
    },

    async delete(id) {
      const db = ensureSeeded();
      const list = db[collectionKey] || [];
      db[collectionKey] = list.filter((item) => String(item.id) !== String(id));
      if (hooks.afterDelete) {
        hooks.afterDelete(id, db);
      }
      saveDb(db);
      return { success: true, data: { id } };
    },
  };
}

// ─── Core Stub (for any default import callers) ───────────────
async function apiFetch(endpoint) {
  console.info(`[Mock API] Handled locally: ${endpoint}`);
  return { success: true, data: [] };
}

// ─── AUTH ─────────────────────────────────────────────────────
export const authApi = {
  async login(identifier, password) {
    const db = ensureSeeded();
    const idClean = String(identifier || "").trim().toLowerCase();
    if (!idClean || !String(password || "").trim()) {
      throw new Error("Please enter both email/phone and password");
    }

    // Match existing users by email or phone
    let user = (db.users || []).find(
      (u) =>
        (u.email && u.email.toLowerCase() === idClean) ||
        (u.phone && String(u.phone).trim().toLowerCase() === idClean)
    );

    // Match driver accounts by email or phone
    if (!user) {
      const driver = (db.drivers || []).find(
        (d) =>
          (d.email && d.email.toLowerCase() === idClean) ||
          (d.phone && String(d.phone).trim().toLowerCase() === idClean)
      );
      if (driver) {
        user = {
          id: driver.id,
          name: driver.name,
          email: driver.email || `${driver.phone}@sunrise.edu`,
          phone: driver.phone,
          role: "driver",
          schoolId: driver.schoolId || "school-1",
          busId: driver.busId,
          isActive: driver.isActive !== false,
        };
      }
    }

    // Friendly parent demo alias: parent@sunrise.edu -> Aarav Sharma's parent view
    if (!user && idClean === "parent@sunrise.edu") {
      const student = (db.users || []).find((u) => u.id === "user-student-1");
      user = {
        id: student ? student.id : "user-student-1",
        name: "Suresh Sharma (Parent)",
        email: "parent@sunrise.edu",
        phone: "9822233301",
        role: "parent",
        schoolId: "school-1",
        className: student?.className || "10th A",
        class: student?.class || "10th A",
        rollNumber: student?.rollNumber || "101",
        isActive: true,
      };
    }

    // Friendly warden demo alias: warden@sunrise.edu -> School Admin / Hostel Warden view
    if (!user && idClean === "warden@sunrise.edu") {
      user = {
        id: "warden-1",
        name: "Rajesh Kumar (Warden)",
        email: "warden@sunrise.edu",
        phone: "9876504321",
        role: "warden",
        schoolId: "school-1",
        isActive: true,
      };
    }

    if (!user) {
      throw new Error(
        "Account not found. Try superadmin@edusphere.in, admin@sunrise.edu, priya@sunrise.edu, parent@sunrise.edu, or driver@sunrise.edu"
      );
    }

    const sessionUser = { ...user };
    if (sessionUser.role === "admin") {
      sessionUser.role = "school_admin";
    }

    return {
      success: true,
      data: {
        user: sessionUser,
        accessToken: `mock-jwt-${sessionUser.id}-${Date.now()}`,
      },
    };
  },

  async logout() {
    localStorage.removeItem("sms_user");
    localStorage.removeItem("sms_token");
    localStorage.removeItem("sms_active_school");
    return { success: true };
  },

  async me() {
    try {
      const u = JSON.parse(localStorage.getItem("sms_user") || "null");
      return { success: true, data: u };
    } catch {
      return { success: true, data: null };
    }
  },

  async changePassword() {
    return { success: true, message: "Password updated in local demo store" };
  },
};

// ─── SCHOOLS ──────────────────────────────────────────────────
const baseSchoolsApi = createResourceApi("schools", "school", {
  beforeCreate(rec) {
    return {
      ...rec,
      schoolId: rec.schoolId || `SCH-${Math.floor(1000 + Math.random() * 9000)}`,
      storageUsage: rec.storageUsage || 5 * 1024 * 1024 * 1024,
      storageLimit: rec.storageLimit || "100 GB",
      isActive: rec.isActive !== false,
    };
  },
});

export const schoolsApi = {
  ...baseSchoolsApi,
  async getAll() {
    // Schools list should not be filtered by params.schoolId
    const db = ensureSeeded();
    return { success: true, data: [...(db.schools || [])] };
  },
  async updateSubscription(id, planData) {
    return baseSchoolsApi.update(id, {
      planName: planData.planName,
      subscriptionAmount: planData.subscriptionAmount,
      amount: planData.subscriptionAmount,
      subscriptionStatus: "Paid",
    });
  },
};

// ─── USERS ────────────────────────────────────────────────────
const baseUsersApi = createResourceApi("users", "usr", {
  beforeCreate(rec) {
    return {
      ...rec,
      isActive: rec.isActive !== false,
      class: rec.class || rec.className || "",
      className: rec.className || rec.class || "",
      rollNo: rec.rollNo || rec.rollNumber || "",
      rollNumber: rec.rollNumber || rec.rollNo || "",
    };
  },
  beforeUpdate(updated) {
    return {
      ...updated,
      class: updated.class || updated.className || "",
      className: updated.className || updated.class || "",
      rollNo: updated.rollNo || updated.rollNumber || "",
      rollNumber: updated.rollNumber || updated.rollNo || "",
    };
  },
});

export const usersApi = {
  ...baseUsersApi,
  async updateStatus(id, isActive) {
    return baseUsersApi.update(id, { isActive });
  },
};

// ─── PLANS ────────────────────────────────────────────────────
export const plansApi = createResourceApi("plans", "plan");

// ─── DASHBOARD ────────────────────────────────────────────────
export const dashboardApi = {
  async getStats() {
    const db = ensureSeeded();
    return {
      success: true,
      data: {
        schools: (db.schools || []).length,
        users: (db.users || []).length,
        plans: (db.plans || []).length,
      },
    };
  },
  async getRecentActivity(limit = 5) {
    const db = ensureSeeded();
    return { success: true, data: (db.notices || []).slice(0, limit) };
  },
};

// ─── CORE ACADEMIC & PORTAL RESOURCES ─────────────────────────
export const noticesApi = createResourceApi("notices", "not");
export const eventsApi = createResourceApi("events", "evt");
export const galleryApi = createResourceApi("gallery", "gal");
export const admissionsApi = createResourceApi("admissions", "adm");
export const contactsApi = createResourceApi("contacts", "cnt");
export const facultyApi = createResourceApi("faculty", "fac");
export const newsApi = createResourceApi("news", "nws");
export const achievementsApi = createResourceApi("achievements", "ach");
export const alumniApi = createResourceApi("alumni", "alm");
export const careersApi = createResourceApi("careers", "car");
export const testimonialsApi = createResourceApi("testimonials", "tst");
export const downloadsApi = createResourceApi("downloads", "dnl");
export const classesApi = createResourceApi("classes", "cls");
export const subjectsApi = createResourceApi("subjects", "sub", {
  beforeCreate(rec) {
    return { ...rec, className: rec.className || rec.class || "" };
  },
});
export const examsApi = createResourceApi("exams", "exm");

const baseFeesApi = createResourceApi("fees", "fee");
export const feesApi = {
  ...baseFeesApi,
  async checkNotifications() {
    const db = ensureSeeded();
    const feesList = db.fees || [];
    const noticesList = db.notices || [];
    const now = new Date();
    let added = 0;

    feesList.forEach((f) => {
      ["q1", "q2", "q3", "q4"].forEach((q) => {
        if (f[`${q}_status`] === "Paid") return;
        const dueStr = f[`${q}_dueDate`];
        if (!dueStr || dueStr === "-") return;
        const dueDate = new Date(dueStr);
        if (isNaN(dueDate.getTime())) return;
        const diffDays = Math.ceil((dueDate - now) / (1000 * 60 * 60 * 24));
        const qUpper = q.toUpperCase();
        const title = `Fee Reminder: ${f.studentName} ${qUpper} Installment`;
        const alreadyExists = noticesList.some(
          (n) => n.schoolId === f.schoolId && n.title === title
        );
        if (!alreadyExists && diffDays <= 15) {
          noticesList.push({
            id: generateId("not"),
            title,
            description:
              diffDays < 0
                ? `${qUpper} fee ($${f[`${q}_amount`] || 120}) for ${f.studentName} is overdue by ${Math.abs(diffDays)} days.`
                : `${qUpper} fee ($${f[`${q}_amount`] || 120}) for ${f.studentName} is due in ${diffDays} day(s) (${dueStr}).`,
            category: "Fees",
            schoolId: f.schoolId,
            publishDate: new Date().toISOString(),
            status: "published",
            createdAt: new Date().toISOString(),
          });
          added += 1;
        }
      });
    });

    if (added > 0) {
      db.notices = noticesList;
      saveDb(db);
    }
    return { success: true, data: { checked: true, generated: added } };
  },
};

export const attendanceApi = createResourceApi("attendances", "att");
export const homeworkApi = createResourceApi("homeworks", "hw");
export const assignmentsApi = createResourceApi("assignments", "asmt");
export const examMarksApi = createResourceApi("exam_marks", "mrk");
export const timetableApi = createResourceApi("timetables", "tt");
export const bookCategoriesApi = createResourceApi("book_categories", "bcat");
export const booksApi = createResourceApi("books", "book", {
  beforeCreate(rec) {
    const qty = Number(rec.quantity) || 1;
    return {
      ...rec,
      quantity: qty,
      available: rec.available !== undefined ? Number(rec.available) : qty,
    };
  },
});
export const issuedBooksApi = createResourceApi("issued_books", "iss");

// ─── BUSES & LIVE SYSTEM ──────────────────────────────────────
const baseBusesApi = createResourceApi("buses", "bus", {
  beforeCreate(rec) {
    return {
      ...rec,
      isTripActive: rec.isTripActive ?? false,
      tripStatus: rec.tripStatus || "Offline",
      latitude: rec.latitude || "26.9015",
      longitude: rec.longitude || "75.7742",
      speed: rec.speed || "0",
    };
  },
});

const baseDriversApi = createResourceApi("drivers", "drv", {
  afterDelete(driverId, db) {
    db.buses = (db.buses || []).map((b) =>
      b.driverId === driverId ? { ...b, driverId: null } : b
    );
  },
});

export const busesApi = {
  getAll: () => baseBusesApi.getAll(),
  create: (data) => baseBusesApi.create(data),
  update: (id, data) => baseBusesApi.update(id, data),
  delete: (id) => baseBusesApi.delete(id),

  getDrivers: () => baseDriversApi.getAll(),
  createDriver: (data) => baseDriversApi.create(data),
  updateDriver: (id, data) => baseDriversApi.update(id, data),
  deleteDriver: (id) => baseDriversApi.delete(id),

  async getStudents() {
    const db = ensureSeeded();
    return (db.users || []).filter((u) => u.role === "student");
  },

  async assignStudent(studentId, busId) {
    const db = ensureSeeded();
    db.users = (db.users || []).map((u) =>
      String(u.id) === String(studentId) ? { ...u, busId: busId || null } : u
    );
    saveDb(db);
    return { success: true, data: { studentId, busId } };
  },

  async getLive() {
    const db = ensureSeeded();
    const buses = db.buses || [];
    let currentUser = null;
    try {
      currentUser = JSON.parse(localStorage.getItem("sms_user") || "null");
    } catch {}

    const isParentView =
      (typeof window !== "undefined" && window.location.pathname.includes("/parent-portal/")) ||
      currentUser?.role === "parent" ||
      currentUser?.role === "student";

    if (isParentView) {
      const assignedBus =
        buses.find((b) => b.id === currentUser?.busId) ||
        buses.find((b) => b.isTripActive) ||
        buses[0] ||
        null;
      const driver = assignedBus
        ? (db.drivers || []).find((d) => d.id === assignedBus.driverId)
        : null;
      return {
        success: true,
        data: assignedBus
          ? {
              ...assignedBus,
              driverName: driver?.name || "Ramesh Kumar",
              driverPhone: driver?.phone || "9876501122",
            }
          : null,
      };
    }

    return {
      success: true,
      data: buses.map((b) => {
        const driver = (db.drivers || []).find((d) => d.id === b.driverId);
        return {
          ...b,
          driverName: driver?.name || "Unassigned",
          driverPhone: driver?.phone || "",
        };
      }),
    };
  },

  async startTrip() {
    const db = ensureSeeded();
    let currentUser = null;
    try {
      currentUser = JSON.parse(localStorage.getItem("sms_user") || "null");
    } catch {}
    const buses = db.buses || [];
    const targetBus =
      buses.find((b) => b.driverId === currentUser?.id) || buses[0];
    if (targetBus) {
      targetBus.isTripActive = true;
      targetBus.tripStatus = "Moving";
      saveDb(db);
    }
    return { success: true, data: targetBus };
  },

  async endTrip() {
    const db = ensureSeeded();
    let currentUser = null;
    try {
      currentUser = JSON.parse(localStorage.getItem("sms_user") || "null");
    } catch {}
    const buses = db.buses || [];
    const targetBus =
      buses.find((b) => b.driverId === currentUser?.id) || buses[0];
    if (targetBus) {
      targetBus.isTripActive = false;
      targetBus.tripStatus = "Offline";
      targetBus.speed = "0";
      saveDb(db);
    }
    return { success: true, data: targetBus };
  },

  async updateLocation(latitude, longitude, speed) {
    const db = ensureSeeded();
    let currentUser = null;
    try {
      currentUser = JSON.parse(localStorage.getItem("sms_user") || "null");
    } catch {}
    const buses = db.buses || [];
    const targetBus =
      buses.find((b) => b.driverId === currentUser?.id) || buses[0];
    if (targetBus) {
      targetBus.latitude = String(latitude);
      targetBus.longitude = String(longitude);
      targetBus.speed = String(speed || 0);
      targetBus.isTripActive = true;
      targetBus.tripStatus = Number(speed) > 2 ? "Moving" : "Stopped";
      saveDb(db);
    }
    return {
      success: true,
      data: targetBus || {
        latitude: String(latitude),
        longitude: String(longitude),
        speed: String(speed || 0),
        tripStatus: "Moving",
      },
    };
  },

  // ── Bus Stops (returns array directly as expected by DriverHome / BusManagement / ParentLiveBus) ──
  async getStops(busId) {
    const db = ensureSeeded();
    return (db.bus_stops || [])
      .filter((s) => String(s.busId) === String(busId))
      .sort((a, b) => (a.stopOrder || 0) - (b.stopOrder || 0));
  },

  async createStop(busId, data) {
    const db = ensureSeeded();
    const stop = {
      id: generateId("stop"),
      busId,
      ...normalizePayload(data),
    };
    db.bus_stops = [...(db.bus_stops || []), stop];
    saveDb(db);
    return { success: true, data: stop };
  },

  async updateStop(stopId, data) {
    const db = ensureSeeded();
    const payload = normalizePayload(data);
    db.bus_stops = (db.bus_stops || []).map((s) =>
      String(s.id) === String(stopId) ? { ...s, ...payload } : s
    );
    saveDb(db);
    return { success: true, data: payload };
  },

  async deleteStop(stopId) {
    const db = ensureSeeded();
    db.bus_stops = (db.bus_stops || []).filter((s) => String(s.id) !== String(stopId));
    saveDb(db);
    return { success: true };
  },

  // ── Bus Leave ──
  async markLeave(data) {
    const db = ensureSeeded();
    const payload = normalizePayload(data);
    const leave = {
      id: generateId("bleave"),
      ...payload,
      leaveDate: payload.leaveDate || new Date().toISOString().split("T")[0],
    };
    db.bus_leaves = [...(db.bus_leaves || []), leave];
    saveDb(db);
    return { success: true, data: leave };
  },

  async cancelLeave(leaveId) {
    const db = ensureSeeded();
    db.bus_leaves = (db.bus_leaves || []).filter((l) => String(l.id) !== String(leaveId));
    saveDb(db);
    return { success: true };
  },

  async getTodayLeaves() {
    const db = ensureSeeded();
    const today = new Date().toISOString().split("T")[0];
    const leaves = (db.bus_leaves || []).filter((l) => l.leaveDate === today);
    return { success: true, data: leaves };
  },

  async getStudentLeaves(studentId) {
    const db = ensureSeeded();
    const today = new Date().toISOString().split("T")[0];
    const leaves = (db.bus_leaves || []).filter(
      (l) => String(l.studentId) === String(studentId)
    );
    const todayLeave = leaves.find((l) => l.leaveDate === today);
    const student = (db.users || []).find((u) => String(u.id) === String(studentId));
    return {
      success: true,
      isOnLeaveToday: !!todayLeave,
      todayLeaveId: todayLeave ? todayLeave.id : null,
      data: leaves.length > 0 ? leaves : student ? [{ studentName: student.name }] : [],
    };
  },

  async emulateDriver(driverId) {
    const db = ensureSeeded();
    const driver = (db.drivers || []).find((d) => String(d.id) === String(driverId));
    if (!driver) throw new Error("Driver not found");
    return {
      success: true,
      data: {
        user: {
          id: driver.id,
          name: driver.name,
          email: driver.email,
          phone: driver.phone,
          role: "driver",
          schoolId: driver.schoolId,
          busId: driver.busId,
        },
        accessToken: `mock-driver-jwt-${driver.id}`,
      },
    };
  },
};

// ─── BIOMETRICS ───────────────────────────────────────────────
export const biometricsApi = {
  async getDevices() {
    const db = ensureSeeded();
    return { success: true, data: db.biometric_devices || [] };
  },
  async createDevice(data) {
    const db = ensureSeeded();
    const dev = {
      id: generateId("bio"),
      status: "Online",
      lastSync: "Just now",
      ...normalizePayload(data),
    };
    db.biometric_devices = [...(db.biometric_devices || []), dev];
    saveDb(db);
    return { success: true, data: dev };
  },
  async updateDevice(id, data) {
    const db = ensureSeeded();
    const payload = normalizePayload(data);
    db.biometric_devices = (db.biometric_devices || []).map((d) =>
      String(d.id) === String(id) ? { ...d, ...payload } : d
    );
    saveDb(db);
    return { success: true, data: payload };
  },
  async deleteDevice(id) {
    const db = ensureSeeded();
    db.biometric_devices = (db.biometric_devices || []).filter(
      (d) => String(d.id) !== String(id)
    );
    saveDb(db);
    return { success: true };
  },
  async enroll(data) {
    const db = ensureSeeded();
    const enr = { id: generateId("enr"), ...normalizePayload(data) };
    db.biometric_enrollments = [...(db.biometric_enrollments || []), enr];
    saveDb(db);
    return { success: true, data: enr };
  },
  async logEvent(params) {
    return { success: true, data: params };
  },
};

// ─── Utility: Map backend school → frontend school format ─────
export function mapSchoolFromBackend(s) {
  const formatIsoDate = (val) => {
    if (!val) return "";
    return String(val).trim().split("T")[0].split(" ")[0];
  };
  const planStorageDefaults = {
    "chek limit": "1 GB",
    basic: "100 GB",
    premium: "100 GB",
  };
  const planNameLower = (s.planName || "").toLowerCase();
  const defaultStorageLimit = planStorageDefaults[planNameLower] || "100 GB";
  let finalStorageLimit = s.storageLimit || defaultStorageLimit;
  if (finalStorageLimit === "1" || finalStorageLimit === 1) {
    finalStorageLimit = "1 GB";
  } else if (finalStorageLimit === "100" || finalStorageLimit === 100) {
    finalStorageLimit = "100 GB";
  }

  return {
    id: s.id,
    schoolId: s.schoolId,
    name: s.name,
    email: s.email,
    phone: s.phone || "",
    address: s.address || "",
    location: s.city || s.location || "",
    city: s.city || s.location || "",
    state: s.state || "",
    zipCode: s.zipCode || "",
    principalName: s.principalName || "",
    ownerName: s.ownerName || "",
    teachers: s.totalTeachers || s.teachers || 0,
    students: s.totalStudents || s.students || 0,
    planName: s.planName || "",
    status: s.subscriptionStatus || s.status || "Unpaid",
    amount: s.subscriptionAmount || s.amount || 0,
    startDate: formatIsoDate(s.startDate || s.subscriptionStart),
    endDate: formatIsoDate(s.endDate || s.subscriptionEnd),
    storageUsage: s.storageUsage || 0,
    storageLimit: finalStorageLimit,
    isActive: s.isActive,
    createdAt: s.createdAt,
  };
}

export function mapSchoolToBackend(s) {
  return {
    name: s.name,
    email: s.email,
    phone: s.phone || null,
    address: s.address || null,
    city: s.location || s.city || null,
    state: s.state || null,
    zipCode: s.zipCode || null,
    principalName: s.principalName || null,
    ownerName: s.ownerName || null,
    totalStudents: s.students || 0,
    totalTeachers: s.teachers || 0,
    planName: s.planName || null,
    subscriptionStatus: s.status || "Unpaid",
    subscriptionAmount: s.amount || 0,
    subscriptionStart: s.startDate || null,
    subscriptionEnd: s.endDate || null,
    startDate: s.startDate || null,
    endDate: s.endDate || null,
  };
}

// ─── HOSTEL PORTAL RESOURCES ──────────────────────────────────
export const hostelsApi = createResourceApi("hostels", "hst");
export const hostelRoomsApi = createResourceApi("hostel_rooms", "hrm");
export const hostelAllotmentsApi = createResourceApi("hostel_allotments", "hal");
export const hostelStudentsApi = createResourceApi("hostel_students", "hstu");
export const hostelOutingsApi = createResourceApi("hostel_outings", "hout");
export const hostelLeavesApi = createResourceApi("hostel_leaves", "hlv");
export const hostelAssetsApi = createResourceApi("hostel_assets", "hass");
export const hostelDamagesApi = createResourceApi("hostel_damages", "hdmg");
export const hostelMaintenanceApi = createResourceApi("hostel_maintenance", "hmnt");
export const hostelVisitorsApi = createResourceApi("hostel_visitors", "hvis");
export const hostelPaymentsApi = createResourceApi("hostel_payments", "hpay");
export const hostelAttendanceApi = createResourceApi("hostel_attendance", "hatt");
export const hostelDefaultersApi = createResourceApi("hostel_defaulters", "hdef");
export const hostelInventoryApi = hostelAssetsApi;
export const hostelAccountsApi = createResourceApi("hostel_accounts", "hacc");

export default apiFetch;
