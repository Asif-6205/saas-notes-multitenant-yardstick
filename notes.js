const express = require('express');
const router = express.Router();
const { prisma } = require('../utils');
const { auth } = require('../middlewares');


// All routes require auth
router.use(auth);


router.post('/', async (req, res) => {
const { title, content } = req.body;
const tenantId = req.user.tenantId;


const tenant = await prisma.tenant.findUnique({ where: { id: tenantId } });
const count = await prisma.note.count({ where: { tenantId } });
if (tenant.plan === 'FREE' && count >= 3) {
return res.status(403).json({ error: 'Upgrade required' });
}


const note = await prisma.note.create({ data: { title, content, tenantId, userId: req.user.id } });
res.json(note);
});


router.get('/', async (req, res) => {
const tenantId = req.user.tenantId;
const notes = await prisma.note.findMany({ where: { tenantId }, orderBy: { createdAt: 'desc' } });
res.json(notes);
});


router.get('/:id', async (req, res) => {
const tenantId = req.user.tenantId;
const note = await prisma.note.findUnique({ where: { id: req.params.id } });
if (!note || note.tenantId !== tenantId) return res.status(404).json({ error: 'Not found' });
res.json(note);
});


router.put('/:id', async (req, res) => {
const tenantId = req.user.tenantId;
const note = await prisma.note.findUnique({ where: { id: req.params.id } });
if (!note || note.tenantId !== tenantId) return res.status(404).json({ error: 'Not found' });
const updated = await prisma.note.update({ where: { id: req.params.id }, data: { ...req.body } });
res.json(updated);
});


router.delete('/:id', async (req, res) => {
const tenantId = req.user.tenantId;
const note = await prisma.note.findUnique({ where: { id: req.params.id } });
if (!note || note.tenantId !== tenantId) return res.status(404).json({ error: 'Not found' });
await prisma.note.delete({ where: { id: req.params.id } });
res.json({ success: true });
});


module.exports = router;