export const FACULTY_ROLES = ["FACULTY", "ADMIN"];

export const isFaculty = (user) => !!user && FACULTY_ROLES.includes(user.role);

// Express middleware: runs BEFORE the route handler; only calls next() for faculty.
export function requireFaculty(req, res, next) {
  const user = req.session["currentUser"];
  if (!user) return res.sendStatus(401);             // not signed in
  if (!isFaculty(user)) return res.sendStatus(403);  // signed in, but not allowed
  next();
}