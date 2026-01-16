const cloudinary = require('../config/cloudinary');
const db = require('../config/db');

const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No se envió imagen' });
    }

    // Subir a Cloudinary
    const result = await cloudinary.uploader.upload(
      `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`,
      { folder: 'compuplay' }
    );

    // Guardar URL en MySQL
    const sql = `
      INSERT INTO productos (nombre, precio, imagen)
      VALUES (?, ?, ?)
    `;

    const { nombre, precio } = req.body;

    db.query(sql, [nombre, precio, result.secure_url], (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Producto guardado correctamente' });
    });

  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = { uploadImage };
