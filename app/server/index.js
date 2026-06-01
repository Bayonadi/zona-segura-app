import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import db from './db.js';
import { getAIResponse } from './gemini.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// ========================================
// AUTH ROUTES
// ========================================

// Register
app.post('/api/auth/register', (req, res) => {
  try {
    const { alias, password } = req.body;
    
    if (!alias || !password) {
      return res.status(400).json({ error: 'Alias y contraseña son requeridos' });
    }
    
    if (alias.trim().length < 3) {
      return res.status(400).json({ error: 'El alias debe tener al menos 3 caracteres' });
    }
    
    if (password.length < 4) {
      return res.status(400).json({ error: 'La contraseña debe tener al menos 4 caracteres' });
    }
    
    // Check if alias already exists
    const existing = db.prepare('SELECT id FROM users WHERE alias = ?').get(alias.trim());
    if (existing) {
      return res.status(409).json({ error: 'Este alias ya está en uso. Prueba con otro.' });
    }
    
    const id = uuidv4();
    const passwordHash = bcrypt.hashSync(password, 10);
    
    db.prepare('INSERT INTO users (id, alias, password_hash, user_type) VALUES (?, ?, ?, ?)').run(
      id, alias.trim(), passwordHash, 'registered'
    );
    
    // Create default health cards for demo
    const card1Id = uuidv4();
    const card2Id = uuidv4();
    db.prepare('INSERT INTO health_cards (id, user_id, test_name, test_type, result, date, institution) VALUES (?, ?, ?, ?, ?, ?, ?)').run(
      card1Id, id, 'Prueba VIH', 'vih', 'negative', '2025-03-15', 'Clínica del Norte'
    );
    db.prepare('INSERT INTO health_cards (id, user_id, test_name, test_type, result, date, institution) VALUES (?, ?, ?, ?, ?, ?, ?)').run(
      card2Id, id, 'Prueba Sífilis', 'sifilis', 'negative', '2025-03-15', 'Clínica del Norte'
    );
    
    console.log(`✅ Nuevo usuario registrado: ${alias.trim()}`);
    
    res.json({
      userId: id,
      alias: alias.trim(),
      userType: 'registered',
    });
  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Login
app.post('/api/auth/login', (req, res) => {
  try {
    const { alias, password } = req.body;
    
    if (!alias || !password) {
      return res.status(400).json({ error: 'Alias y contraseña son requeridos' });
    }
    
    const user = db.prepare('SELECT * FROM users WHERE alias = ? AND user_type = ?').get(alias.trim(), 'registered');
    
    if (!user) {
      return res.status(401).json({ error: 'Alias no encontrado. ¿Quieres registrarte?' });
    }
    
    const validPassword = bcrypt.compareSync(password, user.password_hash);
    if (!validPassword) {
      return res.status(401).json({ error: 'Contraseña incorrecta' });
    }
    
    console.log(`✅ Login exitoso: ${alias.trim()}`);
    
    res.json({
      userId: user.id,
      alias: user.alias,
      userType: 'registered',
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Anonymous
app.post('/api/auth/anonymous', (_req, res) => {
  try {
    const id = uuidv4();
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const rand = (n) => Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    const alias = `ZS-${rand(4)}-${rand(4)}`;
    
    db.prepare('INSERT INTO users (id, alias, password_hash, user_type) VALUES (?, ?, ?, ?)').run(
      id, alias, 'anonymous', 'anonymous'
    );
    
    console.log(`👤 Acceso anónimo: ${alias}`);
    
    res.json({
      userId: id,
      alias,
      userType: 'anonymous',
    });
  } catch (error) {
    console.error('Error en acceso anónimo:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// ========================================
// CHAT / AI ROUTES
// ========================================

app.post('/api/chat', async (req, res) => {
  try {
    const { message, userId, chatHistory = [] } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'El mensaje es requerido' });
    }
    
    // Save user message to DB
    if (userId) {
      const msgId = uuidv4();
      db.prepare('INSERT INTO chat_history (id, user_id, role, content) VALUES (?, ?, ?, ?)').run(
        msgId, userId, 'user', message
      );
    }
    
    // Get AI response
    const aiResponse = await getAIResponse(message, chatHistory);
    
    // Save AI response to DB
    if (userId) {
      const aiMsgId = uuidv4();
      db.prepare(
        'INSERT INTO chat_history (id, user_id, role, content, is_risk_card, risk_level, recommended_tests, risk_description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
      ).run(
        aiMsgId,
        userId,
        'ai',
        aiResponse.text,
        aiResponse.risk ? 1 : 0,
        aiResponse.risk?.riskLevel || null,
        aiResponse.risk?.tests ? JSON.stringify(aiResponse.risk.tests) : null,
        aiResponse.risk?.description || null
      );
    }
    
    res.json({
      text: aiResponse.text,
      risk: aiResponse.risk,
    });
  } catch (error) {
    console.error('Error en chat:', error);
    res.status(500).json({ error: 'Error procesando tu mensaje. Inténtalo de nuevo.' });
  }
});

// ========================================
// HEALTH CARDS ROUTES
// ========================================

// Get all cards for a user
app.get('/api/health-cards/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const cards = db.prepare(
      'SELECT id, test_name, test_type, result, date, institution, is_encrypted FROM health_cards WHERE user_id = ? ORDER BY date DESC'
    ).all(userId);
    
    res.json(cards.map(c => ({
      id: c.id,
      testName: c.test_name,
      testType: c.test_type,
      result: c.result,
      date: c.date,
      institution: c.institution,
      isEncrypted: !!c.is_encrypted,
    })));
  } catch (error) {
    console.error('Error obteniendo tarjetas:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Add a new card
app.post('/api/health-cards', (req, res) => {
  try {
    const { userId, testName, testType, result, date, institution } = req.body;
    
    if (!userId || !testName || !testType || !result || !date || !institution) {
      return res.status(400).json({ error: 'Todos los campos son requeridos' });
    }
    
    const id = uuidv4();
    db.prepare(
      'INSERT INTO health_cards (id, user_id, test_name, test_type, result, date, institution) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).run(id, userId, testName, testType, result, date, institution);
    
    console.log(`💳 Nueva tarjeta de salud agregada para usuario ${userId}`);
    
    res.json({
      id,
      testName,
      testType,
      result,
      date,
      institution,
      isEncrypted: true,
    });
  } catch (error) {
    console.error('Error agregando tarjeta:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Delete a card
app.delete('/api/health-cards/:cardId', (req, res) => {
  try {
    const { cardId } = req.params;
    db.prepare('DELETE FROM health_cards WHERE id = ?').run(cardId);
    res.json({ success: true });
  } catch (error) {
    console.error('Error eliminando tarjeta:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// ========================================
// START SERVER
// ========================================

app.listen(PORT, () => {
  console.log(`\n🛡️  Zona Segura Backend`);
  console.log(`📡 Servidor escuchando en http://localhost:${PORT}`);
  console.log(`💾 Base de datos SQLite activa`);
  console.log(`\n📋 Rutas disponibles:`);
  console.log(`   POST /api/auth/register`);
  console.log(`   POST /api/auth/login`);
  console.log(`   POST /api/auth/anonymous`);
  console.log(`   POST /api/chat`);
  console.log(`   GET  /api/health-cards/:userId`);
  console.log(`   POST /api/health-cards`);
  console.log(`   DELETE /api/health-cards/:cardId\n`);
});
