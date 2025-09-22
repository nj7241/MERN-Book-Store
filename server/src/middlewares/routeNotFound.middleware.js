// ╔═════════════════════════════════════════════════╗
// ║      Middleware : Route note found handler      ║
// ╚═════════════════════════════════════════════════╝
export const routeNotFound = (req, res, next) => {
  console.error("Route doesn't found");
  return res.status(404).json({
    success: false,
    message: "Route doesn't found",
  });
};
