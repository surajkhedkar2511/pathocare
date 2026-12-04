import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from '../db';
import { requireAuth, AuthRequest } from '../middleware/auth';
import type { RowDataPacket, ResultSetHeader } from 'mysql2';

export const authRouter = Router();

const JWT_SECRET = process.env.JWT_SECRET || 'morya_lims_super_secret_jwt_key_2026_tintarwani';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

interface UserRow extends RowDataPacket {
  id: string;
  name: string;
  username: string;
  email: string;
  password_hash: string;
  role: string;
  branch_id: string;
  branch_name?: string;
  phone: string;
  signature_url?: string;
}

// POST /api/auth/login
authRouter.post('/login', async (req, res: Response): Promise<void> => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      res.status(400).json({ error: 'Username/Email and Password are required.' });
      return;
    }

    const cleanId = String(identifier).trim().toLowerCase();
    const cleanPass = String(password).trim();

    // Query user by username, email, or phone
    const [rows] = await pool.query<UserRow[]>(
      `SELECT u.id, u.name, u.username, u.email, u.password_hash, u.role, u.branch_id, u.phone, u.signature_url,
              b.name AS branch_name
       FROM users u
       LEFT JOIN branches b ON u.branch_id = b.id
       WHERE LOWER(u.username) = ? OR LOWER(u.email) = ? OR u.phone = ?
       LIMIT 1`,
      [cleanId, cleanId, cleanId]
    );

    if (!rows || rows.length === 0) {
      res.status(401).json({ error: 'Invalid credentials. User not found.' });
      return;
    }

    const user = rows[0];

    // Verify bcrypt password
    const isPasswordValid = await bcrypt.compare(cleanPass, user.password_hash);
    if (!isPasswordValid) {
      res.status(401).json({ error: 'Invalid password. Please check your credentials.' });
      return;
    }

    // Generate JWT token
    const tokenPayload = {
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      role: user.role,
      branchId: user.branch_id
    };

    const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN } as any);

    // Record login into audit logs asynchronously
    const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '127.0.0.1';
    const auditId = `log-${Date.now()}`;
    pool.query(
      `INSERT INTO audit_logs (id, user_id, user_name, user_role, action, module, details, ip_address)
       VALUES (?, ?, ?, ?, 'User Login', 'Authentication', 'User successfully logged into Pathology LIMS', ?)`,
      [auditId, user.id, user.name, user.role, ip]
    ).catch(err => console.error('Error logging audit record:', err));

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        role: user.role,
        branchId: user.branch_id,
        branchName: user.branch_name || 'Morya Main - Tintarwani',
        phone: user.phone,
        signatureUrl: user.signature_url
      }
    });
  } catch (error: any) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error during authentication.' });
  }
});

// GET /api/auth/me (Verify active session)
authRouter.get('/me', requireAuth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ error: 'Invalid user token.' });
      return;
    }

    const [rows] = await pool.query<UserRow[]>(
      `SELECT u.id, u.name, u.username, u.email, u.role, u.branch_id, u.phone, u.signature_url,
              b.name AS branch_name
       FROM users u
       LEFT JOIN branches b ON u.branch_id = b.id
       WHERE u.id = ?
       LIMIT 1`,
      [userId]
    );

    if (!rows || rows.length === 0) {
      res.status(404).json({ error: 'User account not found.' });
      return;
    }

    const user = rows[0];
    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        role: user.role,
        branchId: user.branch_id,
        branchName: user.branch_name || 'Morya Main - Tintarwani',
        phone: user.phone,
        signatureUrl: user.signature_url
      }
    });
  } catch (error: any) {
    console.error('Session verification error:', error);
    res.status(500).json({ error: 'Internal server error checking session.' });
  }
});

// POST /api/auth/register (New User / Staff Registration)
authRouter.post('/register', async (req, res: Response): Promise<void> => {
  try {
    const {
      name,
      email,
      username,
      password,
      role = 'admin',
      phone = '9325494497',
      branchId = 'br-1',
      labNameMarathi,
      labNameEnglish,
      regNo,
      addressMarathi
    } = req.body;

    if (!name || !email || !password) {
      res.status(400).json({ error: 'Full name, email, and password are required.' });
      return;
    }

    if (String(password).length < 4) {
      res.status(400).json({ error: 'Password must be at least 4 characters long.' });
      return;
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const cleanUsername = username ? String(username).trim().toLowerCase() : cleanEmail.split('@')[0];

    // Check if user already exists
    const [existing] = await pool.query<UserRow[]>(
      'SELECT id FROM users WHERE LOWER(email) = ? OR LOWER(username) = ? LIMIT 1',
      [cleanEmail, cleanUsername]
    );

    if (existing && existing.length > 0) {
      res.status(409).json({ error: 'A user with this email or username already exists.' });
      return;
    }

    // Hash password with bcrypt
    const passwordHash = await bcrypt.hash(String(password).trim(), 10);
    const userId = `usr-${Date.now()}`;

    // Ensure branch exists or use default br-1
    let assignedBranchId = branchId;
    const [branchRows] = await pool.query<RowDataPacket[]>('SELECT id FROM branches LIMIT 1');
    if (branchRows.length > 0 && !branchId) {
      assignedBranchId = branchRows[0].id;
    }

    // Insert user into MySQL
    await pool.query<ResultSetHeader>(
      `INSERT INTO users (id, name, username, email, password_hash, role, branch_id, phone)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [userId, name, cleanUsername, cleanEmail, passwordHash, role, assignedBranchId, phone]
    );

    // Update lab settings if provided
    if (labNameMarathi || labNameEnglish || regNo || addressMarathi) {
      await pool.query(
        `UPDATE lab_settings 
         SET lab_name_marathi = COALESCE(?, lab_name_marathi),
             lab_name_english = COALESCE(?, lab_name_english),
             reg_no = COALESCE(?, reg_no),
             address_marathi = COALESCE(?, address_marathi)
         LIMIT 1`,
        [labNameMarathi || null, labNameEnglish || null, regNo || null, addressMarathi || null]
      ).catch(e => console.error('Lab settings update warning:', e));
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        id: userId,
        name,
        username: cleanUsername,
        email: cleanEmail,
        role,
        branchId: assignedBranchId
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN } as any
    );

    res.status(201).json({
      success: true,
      token,
      user: {
        id: userId,
        name,
        username: cleanUsername,
        email: cleanEmail,
        role,
        branchId: assignedBranchId,
        branchName: 'Morya Main - Tintarwani',
        phone
      }
    });
  } catch (error: any) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error during registration.' });
  }
});

// POST /api/auth/logout
authRouter.post('/logout', (req, res: Response) => {
  res.json({ success: true, message: 'Logged out successfully.' });
});
