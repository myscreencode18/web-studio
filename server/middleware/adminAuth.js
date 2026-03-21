/**
 * adminAuth.js  ← NEW FILE: server/middleware/adminAuth.js
 *
 * Simple token-based protection for all admin API routes.
 * The frontend sends the token via the x-admin-token header.
 *
 * In production: replace with JWT (jsonwebtoken) + httpOnly cookies.
 */

export const adminAuth = (req, res, next) => {
  const token = req.headers['x-admin-token']

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Admin token required.',
    })
  }

  if (token !== process.env.ADMIN_SECRET) {
    return res.status(403).json({
      success: false,
      message: 'Invalid admin token.',
    })
  }

  next()
}
