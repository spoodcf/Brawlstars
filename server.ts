import express from 'express';
import path from 'path';
import fs from 'fs';

interface QueuePlayer {
  id: string;
  username: string;
  brawlerId: string;
  level: number;
  skinId: string;
  gadget: string;
  starPower: string;
  gears: string[];
  hypercharge: boolean;
  lastSeen: number;
  roomId?: string;
  role?: string;
}

interface RoomPlayer {
  id: string;
  username: string;
  brawlerId: string;
  level: number;
  skinId: string;
  gadget: string;
  starPower: string;
  gears: string[];
  hypercharge: boolean;
  ready: boolean;
  role: string;
}

interface RoomEvent {
  id: number;
  senderId: string;
  role: string;
  [key: string]: any;
}

interface Room {
  id: string;
  players: RoomPlayer[];
  mapName: string;
  seed: number;
  events: RoomEvent[];
  eventCounter: number;
  lastActive: number;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // Health check endpoints
  app.get(['/api/health', '/health', '/healthz'], (req, res) => {
    res.json({ status: 'ok', time: new Date() });
  });

  // Matchmaking & Room State
  let matchmakingQueue: QueuePlayer[] = [];
  const rooms = new Map<string, Room>();

  let queueCountdownTimer: NodeJS.Timeout | null = null;
  let queueSecondsRemaining = 15;

  function pruneInactivePlayers() {
    const now = Date.now();
    matchmakingQueue = matchmakingQueue.filter(p => now - p.lastSeen < 12000);
    if (matchmakingQueue.length === 0 && queueCountdownTimer) {
      clearInterval(queueCountdownTimer);
      queueCountdownTimer = null;
      queueSecondsRemaining = 15;
    }
  }

  function startQueueCountdown() {
    if (queueCountdownTimer) return;
    queueSecondsRemaining = 15;

    queueCountdownTimer = setInterval(() => {
      pruneInactivePlayers();
      queueSecondsRemaining--;

      if (queueSecondsRemaining <= 0 || matchmakingQueue.length >= 10) {
        clearInterval(queueCountdownTimer!);
        queueCountdownTimer = null;
        triggerMatchmaking();
      }
    }, 1000);
  }

  function triggerMatchmaking() {
    if (matchmakingQueue.length === 0) return;

    const playersToMatch = matchmakingQueue.splice(0, 10);
    const roomId = `room_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const seed = Math.floor(Math.random() * 1000000);
    const selectedMap = 'Feast or Famine';

    const roomPlayers: RoomPlayer[] = playersToMatch.map((p, idx) => ({
      id: p.id,
      username: p.username,
      brawlerId: p.brawlerId,
      level: p.level,
      skinId: p.skinId,
      gadget: p.gadget,
      starPower: p.starPower,
      gears: p.gears,
      hypercharge: p.hypercharge,
      ready: false,
      role: `p${idx + 1}`
    }));

    const room: Room = {
      id: roomId,
      players: roomPlayers,
      mapName: selectedMap,
      seed,
      events: [],
      eventCounter: 0,
      lastActive: Date.now()
    };

    rooms.set(roomId, room);

    // Assign room and role to players
    playersToMatch.forEach((p) => {
      const rp = roomPlayers.find(r => r.id === p.id);
      p.roomId = roomId;
      p.role = rp?.role;
    });

    console.log(`[HTTP MULTIPLAYER] Created Room ${roomId} with ${roomPlayers.length} players`);

    if (matchmakingQueue.length > 0) {
      startQueueCountdown();
    }
  }

  // HTTP Matchmaking Endpoints
  app.post('/api/multiplayer/queue/join', (req, res) => {
    pruneInactivePlayers();

    const { username, brawlerId, level, skinId, gadget, starPower, gears, hypercharge } = req.body;
    const playerId = `p_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    const player: QueuePlayer = {
      id: playerId,
      username: username || 'Brawler',
      brawlerId: brawlerId || 'shelly',
      level: level || 11,
      skinId: skinId || 'default',
      gadget: gadget || '',
      starPower: starPower || '',
      gears: gears || [],
      hypercharge: !!hypercharge,
      lastSeen: Date.now()
    };

    matchmakingQueue.push(player);

    if (matchmakingQueue.length === 1) {
      startQueueCountdown();
    } else if (matchmakingQueue.length >= 10) {
      if (queueCountdownTimer) {
        clearInterval(queueCountdownTimer);
        queueCountdownTimer = null;
      }
      triggerMatchmaking();
    }

    res.json({
      playerId,
      queueCount: matchmakingQueue.length,
      countdown: queueSecondsRemaining
    });
  });

  app.post('/api/multiplayer/queue/poll', (req, res) => {
    pruneInactivePlayers();
    const { playerId } = req.body;

    const queuedPlayer = matchmakingQueue.find(p => p.id === playerId);
    if (queuedPlayer) {
      queuedPlayer.lastSeen = Date.now();
      if (queuedPlayer.roomId) {
        const room = rooms.get(queuedPlayer.roomId);
        if (room) {
          const opponents = room.players.filter(r => r.id !== playerId).map(r => ({
            username: r.username,
            brawlerId: r.brawlerId,
            level: r.level,
            skinId: r.skinId,
            gadget: r.gadget,
            starPower: r.starPower,
            gears: r.gears,
            hypercharge: r.hypercharge,
            role: r.role
          }));

          return res.json({
            matched: true,
            roomId: room.id,
            seed: room.seed,
            mapName: room.mapName,
            role: queuedPlayer.role,
            opponents
          });
        }
      }

      return res.json({
        matched: false,
        queueCount: matchmakingQueue.length,
        countdown: queueSecondsRemaining
      });
    }

    // Check if player is already inside a room
    for (const room of rooms.values()) {
      const rp = room.players.find(p => p.id === playerId);
      if (rp) {
        const opponents = room.players.filter(r => r.id !== playerId).map(r => ({
          username: r.username,
          brawlerId: r.brawlerId,
          level: r.level,
          skinId: r.skinId,
          gadget: r.gadget,
          starPower: r.starPower,
          gears: r.gears,
          hypercharge: r.hypercharge,
          role: r.role
        }));

        return res.json({
          matched: true,
          roomId: room.id,
          seed: room.seed,
          mapName: room.mapName,
          role: rp.role,
          opponents
        });
      }
    }

    res.json({ matched: false, queueCount: matchmakingQueue.length, countdown: queueSecondsRemaining });
  });

  app.post('/api/multiplayer/queue/leave', (req, res) => {
    const { playerId } = req.body;
    matchmakingQueue = matchmakingQueue.filter(p => p.id !== playerId);
    if (matchmakingQueue.length === 0 && queueCountdownTimer) {
      clearInterval(queueCountdownTimer);
      queueCountdownTimer = null;
      queueSecondsRemaining = 15;
    }
    res.json({ status: 'left' });
  });

  app.post('/api/multiplayer/room/ready', (req, res) => {
    const { roomId, playerId } = req.body;
    const room = rooms.get(roomId);
    if (!room) return res.status(404).json({ error: 'Room not found' });

    const player = room.players.find(p => p.id === playerId);
    if (player) {
      player.ready = true;
    }

    const allReady = room.players.length > 0 && room.players.every(p => p.ready);
    res.json({ allReady, mapName: room.mapName });
  });

  app.post('/api/multiplayer/room/send', (req, res) => {
    const { roomId, playerId, event } = req.body;
    const room = rooms.get(roomId);
    if (!room) return res.status(404).json({ error: 'Room not found' });

    room.lastActive = Date.now();
    const player = room.players.find(p => p.id === playerId);
    const role = player ? player.role : 'unknown';

    room.eventCounter++;
    const newEvent: RoomEvent = {
      id: room.eventCounter,
      senderId: playerId,
      role: role,
      ...event
    };

    room.events.push(newEvent);

    // Keep only last 120 events
    if (room.events.length > 120) {
      room.events = room.events.slice(-120);
    }

    res.json({ success: true, eventId: newEvent.id });
  });

  app.post('/api/multiplayer/room/poll', (req, res) => {
    const { roomId, playerId, lastMsgId } = req.body;
    const room = rooms.get(roomId);
    if (!room) return res.status(404).json({ error: 'Room not found' });

    room.lastActive = Date.now();

    const minId = typeof lastMsgId === 'number' ? lastMsgId : 0;
    const newEvents = room.events.filter(e => e.id > minId && e.senderId !== playerId);

    res.json({ events: newEvents });
  });

  // Cleanup old inactive rooms (> 10 minutes)
  setInterval(() => {
    const now = Date.now();
    for (const [rId, room] of rooms.entries()) {
      if (now - room.lastActive > 600000) {
        rooms.delete(rId);
      }
    }
  }, 60000);

  // Serve static assets & SPA fallback
  const distPath = path.join(process.cwd(), 'dist');
  const hasDist = fs.existsSync(path.join(distPath, 'index.html'));

  if (process.env.NODE_ENV === 'production' || hasDist) {
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      const indexPath = path.join(distPath, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(200).send('<!DOCTYPE html><html><head><title>App Starting</title></head><body><h1>Server is running</h1><p>Client assets are being generated. Please refresh in a moment.</p></body></html>');
      }
    });
  } else {
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } catch (err) {
      console.warn('Vite middleware could not be loaded, falling back to static files:', err);
      app.use(express.static(distPath));
      app.get('*', (req, res) => {
        const indexPath = path.join(distPath, 'index.html');
        if (fs.existsSync(indexPath)) {
          res.sendFile(indexPath);
        } else {
          res.status(200).send('<!DOCTYPE html><html><body><h1>Server is running</h1></body></html>');
        }
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
