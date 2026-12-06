// Name: Maribel Frianeza 
// Section: IV-BSIT B 
// Activity: N6: Middleware 
// Date: December 5, 2026

const http = require("http");

const PORT = process.env.PORT || 3000;

// Sample data
let courses = [
  { id: 1, title: "Web Development", instructor: "Prof. Santos", units: 3 },
  { id: 2, title: "Database Management Systems", instructor: "Prof. Reyes", units: 3 },
  { id: 3, title: "Data Structures and Algorithms", instructor: "Prof. Cruz", units: 4 },
];
let nextId = 4;

// Middleware 1: logs method, URL, and date/time of every request
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toLocaleString()}`);
  next();
};

// Middleware 2: sets Content-Type for all API responses
const jsonMiddleware = (req, res, next) => {
  res.setHeader("Content-Type", "application/json");
  next();
};

// Send a JSON response with a status code
function sendJson(res, status, data) {
  res.statusCode = status;
  res.end(JSON.stringify(data));
}

// Read the request body and parse it as JSON
function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

// A course needs a non-empty title and instructor; units (optional) must be a number
function validateCourse(data) {
  if (typeof data.title !== "string" || data.title.trim() === "") {
    return "title is required and must be a non-empty string";
  }
  if (typeof data.instructor !== "string" || data.instructor.trim() === "") {
    return "instructor is required and must be a non-empty string";
  }
  if (data.units !== undefined && typeof data.units !== "number") {
    return "units must be a number";
  }
  return null;
}

async function routeHandler(req, res) {
  const { method } = req;
  const path = req.url.split("?")[0].replace(/\/+$/, ""); // strip query and trailing slash
  const parts = path.split("/").filter(Boolean); // e.g. ["api", "courses", "2"]

  // Only /api/courses and /api/courses/:id exist
  if (parts[0] !== "api" || parts[1] !== "courses" || parts.length > 3) {
    return sendJson(res, 404, { message: "Route not found" });
  }

  const hasId = parts.length === 3;
  const id = hasId ? Number(parts[2]) : null;

  try {
    // ---------- Collection: /api/courses ----------
    if (!hasId) {
      if (method === "GET") {
        return sendJson(res, 200, courses);
      }

      if (method === "POST") {
        const data = await readJsonBody(req);
        const error = validateCourse(data);
        if (error) return sendJson(res, 400, { message: error });

        const newCourse = {
          id: nextId++,
          title: data.title.trim(),
          instructor: data.instructor.trim(),
          units: data.units ?? null,
        };
        courses.push(newCourse);
        return sendJson(res, 201, newCourse);
      }

      return sendJson(res, 405, { message: `Method ${method} not allowed on /api/courses` });
    }

    // ---------- Single item: /api/courses/:id ----------
    const course = courses.find((c) => c.id === id);

    if (!["GET", "PUT", "DELETE"].includes(method)) {
      return sendJson(res, 405, { message: `Method ${method} not allowed on /api/courses/:id` });
    }

    if (!course) {
      return sendJson(res, 404, { message: `Course with id ${parts[2]} not found` });
    }

    if (method === "GET") {
      return sendJson(res, 200, course);
    }

    if (method === "PUT") {
      const data = await readJsonBody(req);
      const error = validateCourse(data);
      if (error) return sendJson(res, 400, { message: error });

      course.title = data.title.trim();
      course.instructor = data.instructor.trim();
      course.units = data.units ?? null;
      return sendJson(res, 200, course);
    }

    if (method === "DELETE") {
      courses = courses.filter((c) => c.id !== id);
      return sendJson(res, 200, { message: "Course deleted", course });
    }
  } catch (err) {
    if (err.message === "Invalid JSON body") {
      return sendJson(res, 400, { message: err.message });
    }
    return sendJson(res, 500, { message: "Internal server error" });
  }
}

const server = http.createServer((req, res) => {
  logger(req, res, () => {
    jsonMiddleware(req, res, () => {
      routeHandler(req, res);
    });
  });
});

server.listen(PORT, () => {
  console.log(`Courses API running at http://localhost:${PORT}/api/courses`);
});
