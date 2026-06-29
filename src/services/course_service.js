const APP_URL = import.meta.env.VITE_API_URL;

console.log("API:", APP_URL);

// =========================
// HANDLE RESPONSE SAFE
// =========================
async function handleResponse(response) {
  let data;

  try {
    data = await response.json();
  } catch (error) {
    data = null;
  }

  if (!response.ok) {
    throw new Error(data?.message || "Request failed");
  }

  return data;
}

// =========================
// GET ALL COURSES
// =========================
export async function getAllCourses() {
  const res = await fetch(`${APP_URL}/api/course`);
  return handleResponse(res);
}

// =========================
// GET COURSE BY ID
// =========================
export async function getCourseById(id) {
  const res = await fetch(`${APP_URL}/api/course/${id}`);
  return handleResponse(res);
}

// =========================
// CREATE COURSE
// =========================
export async function createCourse(course) {
  const res = await fetch(`${APP_URL}/api/course`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(course),
  });

  return handleResponse(res);
}

// =========================
// UPDATE COURSE
// =========================
export async function updateCourse(id, course) {
  const res = await fetch(`${APP_URL}/api/course/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(course),
  });

  return handleResponse(res);
}

// =========================
// DELETE COURSE
// =========================
export async function deleteCourse(id) {
  const res = await fetch(`${APP_URL}/api/course/${id}`, {
    method: "DELETE",
  });

  return handleResponse(res);
}
