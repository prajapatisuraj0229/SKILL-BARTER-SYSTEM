import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';
const allowedOrigins = (process.env.CORS_ORIGINS || FRONTEND_URL)
  .split(',')
  .map((origin) => origin.trim());

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'skill_barter',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

pool
  .getConnection()
  .then((connection) => {
    console.log('✅ Database connected successfully');
    connection.release();
  })
  .catch((error) => {
    console.error('❌ Database connection error:', error.message);
    console.log('⚠️  Make sure MySQL is running and the schema has been imported.');
  });

const normalizeDate = (value) =>
  value instanceof Date ? value.toISOString() : value;

app.get('/api/leaderboard', async (req, res) => {
  try {
    // First, try to get data from leaderboard table
    const [leaderboardRows] = await pool.query(
      `
      SELECT
        COALESCE(l.rank_position, 999) AS rank,
        COALESCE(l.score, 0) AS score,
        COALESCE(l.total_credits, 0) AS totalCredits,
        u.id AS userId,
        u.full_name AS fullName,
        u.city,
        u.country,
        COALESCE(u.rating, 0) AS rating,
        COALESCE(u.completed_trades, 0) AS completedTrades
      FROM leaderboard l
      INNER JOIN users u ON u.id = l.user_id
      WHERE l.user_id IS NOT NULL
      ORDER BY COALESCE(l.rank_position, 999) ASC, l.score DESC
    `
    );

    // If leaderboard table has data, return it
    console.log(`Found ${leaderboardRows?.length || 0} rows in leaderboard table`);
    if (leaderboardRows && leaderboardRows.length > 0) {
      console.log('✅ Returning leaderboard data from leaderboard table');
      const payload = leaderboardRows.map((row) => ({
        rank: row.rank === 999 ? null : row.rank,
        score: row.score || 0,
        totalCredits: row.totalCredits || 0,
        userId: row.userId,
        fullName: row.fullName,
        city: row.city || '',
        country: row.country || '',
        rating: Number(row.rating) || 0,
        completedTrades: row.completedTrades || 0,
      }));
      return res.json(payload);
    }

    // Fallback: Generate leaderboard from users table if leaderboard table is empty
    console.log('Leaderboard table is empty, generating from users data...');
    const [userRows] = await pool.query(
      `
      SELECT
        id AS userId,
        full_name AS fullName,
        city,
        country,
        COALESCE(rating, 0) AS rating,
        COALESCE(completed_trades, 0) AS completedTrades,
        COALESCE(credits_balance, 0) AS creditsBalance
      FROM users
      WHERE (status = 'active' OR status IS NULL)
      ORDER BY completed_trades DESC, rating DESC
    `
    );

    const payload = userRows.map((user, index) => {
      const score = Math.round((user.completedTrades || 0) * 15 + (user.rating || 0) * 10);
      return {
        rank: index + 1,
        score: score,
        totalCredits: user.creditsBalance || 0,
        userId: user.userId,
        fullName: user.fullName,
        city: user.city || '',
        country: user.country || '',
        rating: Number(user.rating) || 0,
        completedTrades: user.completedTrades || 0,
      };
    });

    console.log(`✅ Generated leaderboard from ${payload.length} users`);
    if (payload.length === 0) {
      console.warn('⚠️  No users found in database!');
    }
    res.json(payload);
  } catch (error) {
    console.error('Leaderboard error:', error);
    console.error('Error details:', {
      code: error.code,
      sqlMessage: error.sqlMessage,
      sqlState: error.sqlState,
    });
    // If table doesn't exist, try fallback to users table
    if (
      error.code === 'ER_NO_SUCH_TABLE' ||
      error.code === 'ER_BAD_FIELD_ERROR' ||
      error.message?.includes("doesn't exist") ||
      error.message?.includes("Unknown column")
    ) {
      console.log('Leaderboard table not found, trying users fallback...');
      try {
        const [userRows] = await pool.query(
          `
          SELECT
            id AS userId,
            full_name AS fullName,
            city,
            country,
            COALESCE(rating, 0) AS rating,
            COALESCE(completed_trades, 0) AS completedTrades,
            COALESCE(credits_balance, 0) AS creditsBalance
          FROM users
          WHERE (status = 'active' OR status IS NULL)
          ORDER BY completed_trades DESC, rating DESC
        `
        );

        const payload = userRows.map((user, index) => {
          const score = Math.round((user.completedTrades || 0) * 15 + (user.rating || 0) * 10);
          return {
            rank: index + 1,
            score: score,
            totalCredits: user.creditsBalance || 0,
            userId: user.userId,
            fullName: user.fullName,
            city: user.city || '',
            country: user.country || '',
            rating: Number(user.rating) || 0,
            completedTrades: user.completedTrades || 0,
          };
        });

        return res.json(payload);
      } catch (fallbackError) {
        console.error('Fallback query also failed:', fallbackError);
        return res.json([]);
      }
    }
    // Last resort: Try a simple query without WHERE clause
    console.log('Trying simple users query without filters...');
    try {
      const [simpleUserRows] = await pool.query(
        `
        SELECT
          id AS userId,
          full_name AS fullName,
          city,
          country,
          COALESCE(rating, 0) AS rating,
          COALESCE(completed_trades, 0) AS completedTrades,
          COALESCE(credits_balance, 0) AS creditsBalance
        FROM users
        ORDER BY completed_trades DESC, rating DESC
      `
      );

      const payload = simpleUserRows.map((user, index) => {
        const score = Math.round((user.completedTrades || 0) * 15 + (user.rating || 0) * 10);
        return {
          rank: index + 1,
          score: score,
          totalCredits: user.creditsBalance || 0,
          userId: user.userId,
          fullName: user.fullName,
          city: user.city || '',
          country: user.country || '',
          rating: Number(user.rating) || 0,
          completedTrades: user.completedTrades || 0,
        };
      });

      console.log(`Generated leaderboard from ${payload.length} users (simple query)`);
      return res.json(payload);
    } catch (finalError) {
      console.error('All leaderboard queries failed:', finalError);
      return res.json([]);
    }
  }
});

app.get('/api/users', async (req, res) => {
  try {
    const [users] = await pool.query(
      `
      SELECT
        id,
        full_name AS fullName,
        username,
        email,
        city,
        country,
        timezone,
        rating,
        completed_trades AS completedTrades,
        credits_balance AS creditsBalance,
        profile_views AS profileViews,
        created_at AS createdAt
      FROM users
      ORDER BY completed_trades DESC, rating DESC
    `
    );

    const [skillRows] = await pool.query(
      `
      SELECT
        us.user_id AS userId,
        s.name AS skillName,
        us.level
      FROM user_skills us
      INNER JOIN skills s ON s.id = us.skill_id
      ORDER BY us.user_id, FIELD(us.level, 'Advanced','Intermediate','Beginner'), us.experience_years DESC
    `
    );

    const highlightSkillByUser = new Map();
    skillRows.forEach((row) => {
      if (!highlightSkillByUser.has(row.userId)) {
        highlightSkillByUser.set(row.userId, row);
      }
    });

    const payload = users.map((user) => {
      const skill = highlightSkillByUser.get(user.id);
      return {
        id: user.id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        city: user.city,
        country: user.country,
        timezone: user.timezone,
        rating: Number(user.rating),
        completedTrades: user.completedTrades,
        creditsBalance: user.creditsBalance,
        profileViews: user.profileViews,
        joinedOn: normalizeDate(user.createdAt),
        highlightSkill: skill?.skillName || null,
        highlightSkillLevel: skill?.level || null,
      };
    });

    res.json(payload);
  } catch (error) {
    console.error('Users error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

app.get('/api/users/:id/profile', async (req, res) => {
  try {
    const { id } = req.params;
    const [[profile]] = await pool.query(
      `
      SELECT
        id,
        full_name AS fullName,
        username,
        email,
        city,
        country,
        timezone,
        headline,
        bio,
        rating,
        completed_trades AS completedTrades,
        credits_balance AS creditsBalance,
        profile_views AS profileViews,
        created_at AS createdAt
      FROM users
      WHERE id = ?
    `,
      [id]
    );

    if (!profile) {
      return res.status(404).json({ error: 'User not found' });
    }

    const [skillRows] = await pool.query(
      `
      SELECT
        us.id,
        s.name AS skillName,
        s.category,
        us.level,
        us.experience_years AS experienceYears,
        us.hourly_value AS hourlyValue,
        us.availability,
        us.created_at AS createdAt
      FROM user_skills us
      INNER JOIN skills s ON s.id = us.skill_id
      WHERE us.user_id = ?
      ORDER BY FIELD(us.level, 'Advanced','Intermediate','Beginner'), us.experience_years DESC
    `,
      [id]
    );

    const [transactionRows] = await pool.query(
      `
      SELECT
        t.id,
        t.credits_exchanged AS creditsExchanged,
        t.status,
        t.completed_at AS completedAt,
        skills.name AS skillName,
        CASE
          WHEN t.request_user_id = ? THEN offer_user.full_name
          ELSE request_user.full_name
        END AS partnerName
      FROM transactions t
      INNER JOIN matches m ON m.id = t.match_id
      INNER JOIN skills ON skills.id = m.skill_id
      INNER JOIN users request_user ON request_user.id = t.request_user_id
      INNER JOIN users offer_user ON offer_user.id = t.offer_user_id
      WHERE t.request_user_id = ? OR t.offer_user_id = ?
      ORDER BY t.completed_at DESC
    `,
      [id, id, id]
    );

    res.json({
      profile: {
        ...profile,
        rating: Number(profile.rating),
        completedTrades: profile.completedTrades,
        creditsBalance: profile.creditsBalance,
        profileViews: profile.profileViews,
        createdAt: normalizeDate(profile.createdAt),
      },
      skills: skillRows.map((skill) => ({
        id: skill.id,
        skillName: skill.skillName,
        category: skill.category,
        level: skill.level,
        experienceYears: Number(skill.experienceYears),
        hourlyValue: skill.hourlyValue,
        availability: skill.availability,
        createdAt: normalizeDate(skill.createdAt),
      })),
      recentTransactions: transactionRows.map((txn) => ({
        id: txn.id,
        skillName: txn.skillName,
        creditsExchanged: txn.creditsExchanged,
        status: txn.status,
        completedAt: normalizeDate(txn.completedAt),
        partnerName: txn.partnerName,
      })),
    });
  } catch (error) {
    console.error('User profile error:', error);
    res.status(500).json({ error: 'Failed to fetch user profile' });
  }
});

app.get('/api/skills', async (req, res) => {
  try {
    const { q } = req.query;
    let rows;

    if (q) {
      const searchTerm = `%${q}%`;
      [rows] = await pool.query(
        `
        SELECT
          us.id AS userSkillId,
          s.id AS skillId,
          us.user_id AS userId,
          u.full_name AS userName,
          s.name AS skillName,
          s.category,
          s.difficulty,
          u.full_name AS expertName,
          u.city,
          u.country,
          us.level,
          us.experience_years AS experienceYears
        FROM user_skills us
        INNER JOIN skills s ON s.id = us.skill_id
        INNER JOIN users u ON u.id = us.user_id
        WHERE s.name LIKE ? OR s.category LIKE ? OR u.full_name LIKE ?
        ORDER BY s.name ASC
      `,
        [searchTerm, searchTerm, searchTerm]
      );
    } else {
      [rows] = await pool.query(
        `
        SELECT
          us.id AS userSkillId,
          s.id AS skillId,
          us.user_id AS userId,
          u.full_name AS userName,
          s.name AS skillName,
          s.category,
          s.difficulty,
          u.full_name AS expertName,
          u.city,
          u.country,
          us.level,
          us.experience_years AS experienceYears
        FROM user_skills us
        INNER JOIN skills s ON s.id = us.skill_id
        INNER JOIN users u ON u.id = us.user_id
        ORDER BY us.created_at DESC
      `
      );
    }

    const payload = rows.map((skill) => ({
      id: skill.userSkillId || skill.skillId,
      skillId: skill.skillId,
      userId: skill.userId,
      userName: skill.userName || skill.expertName,
      skillName: skill.skillName || skill.name,
      name: skill.skillName || skill.name,
      category: skill.category,
      difficulty: skill.difficulty,
      expertName: skill.expertName,
      city: skill.city,
      country: skill.country,
      level: skill.level,
      experienceYears: Number(skill.experienceYears),
    }));

    res.json(payload);
  } catch (error) {
    console.error('Skills search error:', error);
    res.status(500).json({ error: 'Failed to search skills' });
  }
});

app.get('/api/health', async (req, res) => {
  try {
    const [leaderboardCount] = await pool.query('SELECT COUNT(*) as count FROM leaderboard');
    const [usersCount] = await pool.query('SELECT COUNT(*) as count FROM users');
    const [activeUsersCount] = await pool.query("SELECT COUNT(*) as count FROM users WHERE status = 'active' OR status IS NULL");
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      database: {
        leaderboardRows: leaderboardCount[0]?.count || 0,
        usersRows: usersCount[0]?.count || 0,
        activeUsersRows: activeUsersCount[0]?.count || 0,
      },
    });
  } catch (error) {
    res.json({
      status: 'error',
      timestamp: new Date().toISOString(),
      error: error.message,
    });
  }
});

// Requests endpoint
app.get('/api/requests', async (req, res) => {
  try {
    const { urgency, status } = req.query;
    let query = `
      SELECT
        r.id,
        r.user_id AS userId,
        u.full_name AS fullName,
        s.name AS skillName,
        r.title,
        r.summary,
        r.urgency,
        r.status,
        r.credits_offered AS creditsOffered,
        r.created_at AS postedOn
      FROM requests r
      INNER JOIN users u ON u.id = r.user_id
      INNER JOIN skills s ON s.id = r.skill_id
      WHERE 1=1
    `;
    const params = [];
    
    if (urgency && urgency !== 'all') {
      query += ' AND r.urgency = ?';
      params.push(urgency);
    }
    if (status && status !== 'all') {
      query += ' AND r.status = ?';
      params.push(status);
    }
    
    query += ' ORDER BY r.created_at DESC';
    
    const [rows] = await pool.query(query, params);
    
    const payload = rows.map((row) => ({
      id: row.id,
      userId: row.userId,
      user: row.fullName,
      skill: row.skillName,
      title: row.title,
      summary: row.summary,
      urgency: row.urgency,
      status: row.status,
      creditsOffered: row.creditsOffered,
      postedOn: normalizeDate(row.postedOn),
    }));
    
    res.json(payload);
  } catch (error) {
    console.error('Requests error:', error);
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
});

// Matches endpoint
app.get('/api/matches', async (req, res) => {
  try {
    const { status } = req.query;
    let query = `
      SELECT
        m.id,
        m.request_id AS requestId,
        req_user.full_name AS requesterName,
        m.offer_id AS offerId,
        offer_user.full_name AS offererName,
        s.name AS skillName,
        m.compatibility_score AS score,
        m.status,
        m.created_at AS matchedOn
      FROM matches m
      INNER JOIN requests req ON req.id = m.request_id
      INNER JOIN offers off ON off.id = m.offer_id
      INNER JOIN users req_user ON req_user.id = req.user_id
      INNER JOIN users offer_user ON offer_user.id = off.user_id
      INNER JOIN skills s ON s.id = m.skill_id
      WHERE 1=1
    `;
    const params = [];
    
    if (status && status !== 'all') {
      query += ' AND m.status = ?';
      params.push(status);
    }
    
    query += ' ORDER BY m.created_at DESC';
    
    const [rows] = await pool.query(query, params);
    
    const payload = rows.map((row) => ({
      id: row.id,
      requestId: row.requestId,
      requester: row.requesterName,
      offerId: row.offerId,
      offerer: row.offererName,
      skill: row.skillName,
      score: row.score,
      status: row.status,
      matchedOn: normalizeDate(row.matchedOn),
    }));
    
    res.json(payload);
  } catch (error) {
    console.error('Matches error:', error);
    res.status(500).json({ error: 'Failed to fetch matches' });
  }
});

// Transactions endpoint
app.get('/api/transactions', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `
      SELECT
        t.id,
        t.request_user_id AS requestUserId,
        req_user.full_name AS requestUserName,
        t.offer_user_id AS offerUserId,
        offer_user.full_name AS offerUserName,
        s.name AS skillName,
        t.credits_exchanged AS creditsExchanged,
        t.status,
        t.completed_at AS completedAt,
        t.notes
      FROM transactions t
      INNER JOIN matches m ON m.id = t.match_id
      INNER JOIN skills s ON s.id = m.skill_id
      INNER JOIN users req_user ON req_user.id = t.request_user_id
      INNER JOIN users offer_user ON offer_user.id = t.offer_user_id
      ORDER BY t.completed_at DESC
    `
    );
    
    const payload = rows.map((row) => ({
      id: row.id,
      parties: `${row.requestUserName} ↔ ${row.offerUserName}`,
      detail: `${row.skillName} barter`,
      skillName: row.skillName,
      requestUserName: row.requestUserName,
      offerUserName: row.offerUserName,
      credits: row.creditsExchanged,
      status: row.status,
      date: normalizeDate(row.completedAt),
      notes: row.notes,
    }));
    
    res.json(payload);
  } catch (error) {
    console.error('Transactions error:', error);
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

// Ratings endpoint
app.get('/api/ratings', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `
      SELECT
        r.id,
        rater.full_name AS raterName,
        ratee.full_name AS rateeName,
        r.score,
        r.comment AS feedback,
        s.name AS skillName,
        r.created_at AS recordedAt
      FROM ratings r
      INNER JOIN users rater ON rater.id = r.rater_id
      INNER JOIN users ratee ON ratee.id = r.ratee_id
      INNER JOIN transactions t ON t.id = r.transaction_id
      INNER JOIN matches m ON m.id = t.match_id
      INNER JOIN skills s ON s.id = m.skill_id
      ORDER BY r.created_at DESC
    `
    );
    
    const payload = rows.map((row) => ({
      id: row.id,
      user: `${row.raterName} → ${row.rateeName}`,
      raterName: row.raterName,
      rateeName: row.rateeName,
      feedback: row.feedback || `Rated for ${row.skillName}`,
      score: Number(row.score),
      skillName: row.skillName,
      date: normalizeDate(row.recordedAt),
    }));
    
    res.json(payload);
  } catch (error) {
    console.error('Ratings error:', error);
    res.status(500).json({ error: 'Failed to fetch ratings' });
  }
});

// Admin stats endpoint
app.get('/api/admin/stats', async (req, res) => {
  try {
    const [usersCount] = await pool.query('SELECT COUNT(*) as count FROM users');
    const [skillsCount] = await pool.query('SELECT COUNT(*) as count FROM skills');
    const [requestsCount] = await pool.query('SELECT COUNT(*) as count FROM requests');
    const [transactionsCount] = await pool.query('SELECT COUNT(*) as count FROM transactions WHERE status = "completed"');
    const [matchesCount] = await pool.query('SELECT COUNT(*) as count FROM matches');
    const [ratingsCount] = await pool.query('SELECT COUNT(*) as count FROM ratings');
    
    // Get recent activity
    const [recentRequests] = await pool.query(
      `SELECT r.id, r.title, u.full_name AS userName, r.status, r.created_at
       FROM requests r
       INNER JOIN users u ON u.id = r.user_id
       ORDER BY r.created_at DESC LIMIT 50`
    );
    
    const [recentMatches] = await pool.query(
      `SELECT m.id, req_user.full_name AS requester, offer_user.full_name AS offerer, s.name AS skillName, m.status, m.created_at
       FROM matches m
       INNER JOIN requests req ON req.id = m.request_id
       INNER JOIN offers off ON off.id = m.offer_id
       INNER JOIN users req_user ON req_user.id = req.user_id
       INNER JOIN users offer_user ON offer_user.id = off.user_id
       INNER JOIN skills s ON s.id = m.skill_id
       ORDER BY m.created_at DESC LIMIT 50`
    );
    
    const [recentTransactions] = await pool.query(
      `SELECT t.id, req_user.full_name AS requestUser, offer_user.full_name AS offerUser, s.name AS skillName, t.status, t.completed_at
       FROM transactions t
       INNER JOIN matches m ON m.id = t.match_id
       INNER JOIN skills s ON s.id = m.skill_id
       INNER JOIN users req_user ON req_user.id = t.request_user_id
       INNER JOIN users offer_user ON offer_user.id = t.offer_user_id
       ORDER BY t.completed_at DESC LIMIT 50`
    );
    
    const [recentRatings] = await pool.query(
      `SELECT r.id, rater.full_name AS raterName, ratee.full_name AS rateeName, r.score, r.created_at
       FROM ratings r
       INNER JOIN users rater ON rater.id = r.rater_id
       INNER JOIN users ratee ON ratee.id = r.ratee_id
       ORDER BY r.created_at DESC LIMIT 50`
    );
    
    const activity = [
      ...recentRequests.map(r => ({
        type: 'Request',
        ref: `#REQ-${r.id}`,
        user: r.userName,
        detail: r.title,
        date: normalizeDate(r.created_at),
      })),
      ...recentMatches.map(m => ({
        type: 'Match',
        ref: `#MATCH-${m.id}`,
        user: `${m.requester} ↔ ${m.offerer}`,
        detail: `Matched for ${m.skillName}`,
        date: normalizeDate(m.created_at),
      })),
      ...recentTransactions.map(t => ({
        type: 'Transaction',
        ref: `#TXN-${t.id}`,
        user: `${t.requestUser} ↔ ${t.offerUser}`,
        detail: `Completed ${t.skillName} barter`,
        date: normalizeDate(t.completed_at),
      })),
      ...recentRatings.map(r => ({
        type: 'Rating',
        ref: `#RAT-${r.id}`,
        user: `${r.raterName} → ${r.rateeName}`,
        detail: `Rated ${r.score}★`,
        date: normalizeDate(r.created_at),
      })),
    ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 20);
    
    res.json({
      stats: {
        totalUsers: usersCount[0]?.count || 0,
        totalSkills: skillsCount[0]?.count || 0,
        totalRequests: requestsCount[0]?.count || 0,
        completedTransactions: transactionsCount[0]?.count || 0,
        totalMatches: matchesCount[0]?.count || 0,
        totalRatings: ratingsCount[0]?.count || 0,
      },
      activity,
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({ error: 'Failed to fetch admin stats' });
  }
});

app.get('/', (req, res) => {
  res.json({ message: 'Skill Barter API Server', version: '1.0.0' });
});

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
});
