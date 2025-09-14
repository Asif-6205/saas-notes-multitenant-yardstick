const express = require('express');
const router = express.Router();
const { prisma } = require('../utils');
const { auth, requireRole } = require('../middlewares');


// Only admin can upgrade
router.post('/:slug/upgrade', auth, requireRole('ADMIN'), async (req, res) => {
const { slug } = req.params;
const tenant = await prisma.tenant.findUnique({ where: { slug } });
if (!tenant) return res.status(404).json({ error: 'Tenant not found' });
await prisma.tenant.update({ where: { slug }, data: { plan: 'PRO' } });
res.json({ message: 'Upgraded to PRO' });
});


module.exports = router;