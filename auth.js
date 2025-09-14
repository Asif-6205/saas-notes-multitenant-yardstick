const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { prisma, sign } = require('../utils');


router.post('/login', async (req, res) => {
const { email, password } = req.body;
if (!email || !password) return res.status(400).json({ error: 'Missing' });
const user = await prisma.user.findUnique({ where: { email } });
if (!user) return res.status(401).json({ error: 'Invalid' });
const ok = await bcrypt.compare(password, user.password);
if (!ok) return res.status(401).json({ error: 'Invalid' });
const token = sign(user);
res.json({ token, role: user.role, tenantId: user.tenantId });
});


module.exports = router;