const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


const JWT_SECRET = process.env.JWT_SECRET;


function sign(user) {
return jwt.sign({ id: user.id, role: user.role, tenantId: user.tenantId, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
}


module.exports = { prisma, sign };