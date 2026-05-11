const express = require('express');
const cors = require('cors');
const { Todo, Category, sequelize } = require('./models'); // Import model Sequelize
const { Op } = require('sequelize'); // <--- WAJIB: Import Op untuk fitur Search
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// --- API ROUTES ---

// 1. Ambil semua Kategori (CRUD Kategori - 8 Poin Industrix)
app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Ambil semua Todos (SELESAI: FITUR PAGINASI & SEARCH - 10 Poin Industrix)
app.get('/api/todos', async (req, res) => {
  try {
    // A. Tangkap query parameter dari URL sesuai dokumen (default page 1, limit 10)
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';
    
    // B. Hitung offset untuk SQL query
    const offset = (page - 1) * limit;

    // C. Buat kondisi pencarian berdasarkan title (Case Insensitive menggunakan iLike/like)
    const whereCondition = search ? {
      title: {
        // Gunakan Op.iLike jika PostgreSQL, atau Op.like jika MySQL
        [Op.iLike]: `%${search}%` 
      }
    } : {};

    // D. Gunakan findAndCountAll agar mendapat total baris keseluruhan untuk paginasi
    const { count, rows } = await Todo.findAndCountAll({
      where: whereCondition,
      include: [{
        model: Category,
        as: 'category' 
      }],
      limit: limit,
      offset: offset,
      order: [['createdAt', 'DESC']]
    });

    // E. Kirim respons dengan format JSON EXACTLY sesuai halaman 4 dokumen Industrix
    res.json({
      data: rows,
      pagination: {
        current_page: page,
        per_page: limit,
        total: count,
        total_pages: Math.ceil(count / limit)
      }
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Tambah Todo Baru
app.post('/api/todos', async (req, res) => {
  try {
    const { title, description, category_id, priority, completed } = req.body;
    const newTodo = await Todo.create({
      title,
      description,
      category_id,
      priority,
      completed: completed || false
    });
    res.status(201).json(newTodo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 4. Update Todo (untuk tombol edit/switch status)
app.put('/api/todos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Todo.update(req.body, { where: { id } });
    const updatedTodo = await Todo.findByPk(id);
    res.json(updatedTodo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 5. Hapus Todo
app.delete('/api/todos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Todo.destroy({ where: { id } });
    res.json({ message: "Todo berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

sequelize.authenticate()
  .then(() => {
    console.log('Koneksi database berhasil.');
    app.listen(PORT, () => {
      console.log(`==========================================`);
      console.log(`Server berjalan di: http://localhost:${PORT}`);
      console.log(`==========================================`);
    });
  })
  .catch(err => {
    console.error('Gagal koneksi database:', err);
  });