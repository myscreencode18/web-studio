
// export const adminAuth = (req, res, next) => {
//   const token = req.headers['x-admin-token']

//   if (!token) {
//     return res.status(401).json({
//       success: false,
//       message: 'Admin token required.',
//     })
//   }

//   if (token !== process.env.ADMIN_SECRET) {
//     return res.status(403).json({
//       success: false,
//       message: 'Invalid admin token.',
//     })
//   }

//   next()
// }

// middleware/auth.js

import jwt from 'jsonwebtoken'

export const adminAuth = (req, res, next) => {
  
  const token = req.headers.authorization?.split(' ')[1]

  if (!token) {
    return res.status(401).json({ message: 'No token' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.admin = decoded
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' })
  }
}