const pool = require('../config/db');

async function getReservas(req, res) {
  try {
    const [reservas] = await pool.query(
      `SELECT r.*,u.nombre AS usuario_nombre,u.email AS usuario_email
       FROM reservas r JOIN usuarios u ON u.id=r.usuario_id
       WHERE r.usuario_id=? ORDER BY r.fecha ASC,r.hora ASC`, [req.usuario.id]);
    const [ocupados] = await pool.query(`SELECT fecha,hora FROM reservas WHERE estado!='cancelada'`);
    return res.json({ reservas, ocupados });
  } catch (e) { return res.status(500).json({ mensaje: 'Error al obtener reservas.' }); }
}

async function getDisponibilidad(req, res) {
  try {
    const [ocupados] = await pool.query(`SELECT fecha,hora FROM reservas WHERE estado!='cancelada'`);
    return res.json({ ocupados });
  } catch (e) { return res.status(500).json({ mensaje: 'Error.' }); }
}

async function crearReserva(req, res) {
  const { fecha, hora, numero_personas, nombre_contacto, telefono, notas } = req.body;
  if (!fecha || !hora || !numero_personas || !nombre_contacto || !telefono)
    return res.status(400).json({ mensaje: 'Todos los campos obligatorios deben completarse.' });
  const hoy = new Date(); hoy.setHours(0,0,0,0);
  if (new Date(fecha) < hoy) return res.status(400).json({ mensaje: 'No se pueden crear reservas en fechas pasadas.' });
  try {
    const [c] = await pool.query(`SELECT id FROM reservas WHERE fecha=? AND hora=? AND estado!='cancelada' LIMIT 1`, [fecha, hora]);
    if (c.length) return res.status(409).json({ mensaje: 'Ese horario ya está reservado.' });
    const [r] = await pool.query(
      `INSERT INTO reservas (usuario_id,fecha,hora,numero_personas,nombre_contacto,telefono,notas) VALUES (?,?,?,?,?,?,?)`,
      [req.usuario.id, fecha, hora, numero_personas, nombre_contacto.trim(), telefono.trim(), notas || null]);
    const [nr] = await pool.query('SELECT * FROM reservas WHERE id=?', [r.insertId]);
    return res.status(201).json({ mensaje: '¡Reserva creada!', reserva: nr[0] });
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ mensaje: 'Horario ocupado.' });
    return res.status(500).json({ mensaje: 'Error al crear reserva.' });
  }
}

async function cancelarReserva(req, res) {
  const { id } = req.params;
  try {
    const [rows] = await pool.query('SELECT id,usuario_id FROM reservas WHERE id=?', [id]);
    if (!rows.length) return res.status(404).json({ mensaje: 'Reserva no encontrada.' });
    if (rows[0].usuario_id !== req.usuario.id) return res.status(403).json({ mensaje: 'Sin permiso.' });
    await pool.query(`UPDATE reservas SET estado='cancelada' WHERE id=?`, [id]);
    return res.json({ mensaje: 'Reserva cancelada.' });
  } catch (e) { return res.status(500).json({ mensaje: 'Error.' }); }
}

module.exports = { getReservas, crearReserva, cancelarReserva, getDisponibilidad };
