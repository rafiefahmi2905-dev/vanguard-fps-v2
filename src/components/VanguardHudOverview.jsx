import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const TACTICAL_MODES = [
  {
    id: "COMPETITIVE",
    label: "COMPETITIVE // 5V5",
    region: "AP-SOUTHEAST // SINGAPORE",
    accent: "text-[#ff4655] border-[#ff4655]/50 bg-[#ff4655]/10",
    note: "Full economy discipline, site executes, dan post-plant control.",
  },
  {
    id: "FIRING_RANGE",
    label: "FIRING RANGE // 3D DRILL",
    region: "LOCAL PRACTICE // SANDBOX 3D",
    accent: "text-[#00f0ff] border-[#00f0ff]/50 bg-[#00f0ff]/10",
    note: "8 agent 3D, buy menu, minimap radar, squad chat, dan mode multiplayer.",
  },
  {
    id: "SCRIM_INTEL",
    label: "SCRIM BRIEFING // RECON",
    region: "TACTICAL HUB // LIVE FEED",
    accent: "text-amber-400 border-amber-400/50 bg-amber-400/10",
    note: "Review komposisi role tim dan kesiapan sebelum masuk ronde.",
  },
];

const WEAPONS_3D = [
  {
    id: "GHOST",
    name: "GHOST",
    category: "SIDEARM",
    cost: 0,
    magSize: 15,
    fireCooldownMs: 125,
    reloadMs: 850,
    scopeFov: 46,
    baseSpread: 0.011,
    scopeSpread: 0.003,
    bodyPts: 90,
    hsPts: 140,
    tracerColor: "#38bdf8",
    desc: "Pistol taktis ringan dengan recoil kecil & reload cepat.",
  },
  {
    id: "PHANTOM",
    name: "PHANTOM",
    category: "RIFLE",
    cost: 2900,
    magSize: 30,
    fireCooldownMs: 95,
    reloadMs: 1050,
    scopeFov: 40,
    baseSpread: 0.014,
    scopeSpread: 0.004,
    bodyPts: 110,
    hsPts: 165,
    tracerColor: "#00f0ff",
    desc: "Rifle otomatis cepat & stabil untuk spray jarak menengah.",
  },
  {
    id: "VANDAL",
    name: "VANDAL",
    category: "RIFLE",
    cost: 2900,
    magSize: 25,
    fireCooldownMs: 115,
    reloadMs: 1050,
    scopeFov: 42,
    baseSpread: 0.017,
    scopeSpread: 0.0045,
    bodyPts: 125,
    hsPts: 200,
    tracerColor: "#fde047",
    desc: "Rifle daya hancur tinggi dengan bonus headshot paling besar.",
  },
  {
    id: "OPERATOR",
    name: "OPERATOR",
    category: "SNIPER",
    cost: 4700,
    magSize: 5,
    fireCooldownMs: 650,
    reloadMs: 1350,
    scopeFov: 24,
    baseSpread: 0.045,
    scopeSpread: 0.001,
    bodyPts: 180,
    hsPts: 260,
    tracerColor: "#ff4655",
    desc: "Sniper jarak jauh dengan zoom scope tajam & akurasi tinggi saat ADS.",
  },
];

const AGENTS_3D = [
  {
    id: "PHOENIX",
    name: "PHOENIX",
    role: "DUELIST",
    color: "#fb923c",
    eAbility: {
      key: "E",
      name: "FIREBALL",
      cd: 5,
      desc: "Lempar bola api 3D ke lantai (+60 burn score bot di area api).",
    },
    qAbility: {
      key: "Q",
      name: "FLASH",
      cd: 4,
      desc: "Lempar flash orb 3D yang meledak & mem-flash bot (+75 bonus hit).",
    },
    ultAbility: {
      key: "X",
      name: "BLAZE SURGE",
      desc: "ULTI: Full HP + zona api besar di tengah arena (+150 score).",
    },
  },
  {
    id: "JETT",
    name: "JETT",
    role: "DUELIST",
    color: "#00f0ff",
    eAbility: {
      key: "E",
      name: "TAILWIND DASH",
      cd: 4,
      desc: "Dash cepat ke arah hadap kamera untuk entry.",
    },
    qAbility: {
      key: "Q",
      name: "UPDRAFT",
      cd: 5,
      desc: "Dorongan vertikal ke udara untuk high angle.",
    },
    ultAbility: {
      key: "X",
      name: "BLADE STORM",
      desc: "ULTI: Badai pisau 7 detik (+120 bonus score tiap hit).",
    },
  },
  {
    id: "BRIMSTONE",
    name: "BRIMSTONE",
    role: "CONTROLLER",
    color: "#34d399",
    eAbility: {
      key: "E",
      name: "SKY SMOKE",
      cd: 6,
      desc: "Kubah smoke 3D untuk menutup garis pandang bot.",
    },
    qAbility: {
      key: "Q",
      name: "INCENDIARY",
      cd: 5,
      desc: "Bola api 3D ke titik target (+60 burn score bot di area api).",
    },
    ultAbility: {
      key: "X",
      name: "ORBITAL STRIKE",
      desc: "ULTI: Kolom cahaya orbital menghantam bot (+180 score).",
    },
  },
  {
    id: "SOVA",
    name: "SOVA",
    role: "INITIATOR",
    color: "#facc15",
    eAbility: {
      key: "E",
      name: "RECON PULSE",
      cd: 5,
      desc: "Gelombang scan 3D menandai semua bot (+50 bonus hit).",
    },
    qAbility: {
      key: "Q",
      name: "SHOCK FLASH",
      cd: 4,
      desc: "Ledakan orb energi menandai bot di radius (+75 bonus hit).",
    },
    ultAbility: {
      key: "X",
      name: "HUNTER'S FURY",
      desc: "ULTI: Gelombang energi menghantam semua bot (+160 score).",
    },
  },
  {
    id: "REYNA",
    name: "REYNA",
    role: "DUELIST",
    color: "#e879f9",
    eAbility: {
      key: "E",
      name: "DISMISS DASH",
      cd: 4,
      desc: "Dash cepat untuk keluar dari garis tembak musuh.",
    },
    qAbility: {
      key: "Q",
      name: "LEER ORB",
      cd: 4,
      desc: "Orb mata 3D yang mem-flash & menandai bot (+75 bonus hit).",
    },
    ultAbility: {
      key: "X",
      name: "EMPRESS SURGE",
      desc: "ULTI: Heal +40 HP + bonus +135 score & scan bot.",
    },
  },
  {
    id: "OMEN",
    name: "OMEN",
    role: "CONTROLLER",
    color: "#818cf8",
    eAbility: {
      key: "E",
      name: "DARK SHROUD",
      cd: 6,
      desc: "Kubah bayangan 3D untuk memblokir tembakan bot.",
    },
    qAbility: {
      key: "Q",
      name: "PARANOIA ORB",
      cd: 4,
      desc: "Proyektil bayangan yang mem-flash & menunda tembak bot (+75).",
    },
    ultAbility: {
      key: "X",
      name: "FROM SHADOWS",
      desc: "ULTI: Teleport reposisi ke posisi depan + scan semua bot (+150).",
    },
  },
  {
    id: "YORU",
    name: "YORU",
    role: "DUELIST",
    color: "#60a5fa",
    eAbility: {
      key: "E",
      name: "GATECRASH DASH",
      cd: 4,
      desc: "Dash dimensi cepat ke arah hadap kamera.",
    },
    qAbility: {
      key: "Q",
      name: "BLINDSIDE FLASH",
      cd: 4,
      desc: "Flash orb dimensi yang mem-flash bot (+75 bonus hit).",
    },
    ultAbility: {
      key: "X",
      name: "DIMENSIONAL DRIFT",
      desc: "ULTI: Masuk fase aman + scan semua bot (+155 score).",
    },
  },
  {
    id: "CHAMBER",
    name: "CHAMBER",
    role: "SENTINEL",
    color: "#fbbf24",
    eAbility: {
      key: "E",
      name: "RENDEZVOUS",
      cd: 4,
      desc: "Tele-dash taktis cepat ke arah hadap.",
    },
    qAbility: {
      key: "Q",
      name: "TRADEMARK PULSE",
      cd: 5,
      desc: "Pulse sensor yang menandai & memperlambat bot (+65 bonus).",
    },
    ultAbility: {
      key: "X",
      name: "TOUR DE FORCE",
      desc: "ULTI: Tembakan presisi orbital ke semua bot (+185 score).",
    },
  },
];

const MAPS_3D = [
  {
    id: "ASCENT_RANGE",
    name: "ASCENT // RANGE",
    floorColor: "#0d1320",
    accentColor: "#00f0ff",
    obstacles: [
      { x: -3.4, y: 0.65, z: 3.5, w: 2.2, h: 1.3, d: 1.1 },
      { x: 3.4, y: 0.65, z: 3.5, w: 2.2, h: 1.3, d: 1.1 },
      { x: 0, y: 1.2, z: -2.2, w: 1.5, h: 2.4, d: 1.5 },
    ],
  },
  {
    id: "HAVEN_COURTYARD",
    name: "HAVEN // COURTYARD",
    floorColor: "#0b151e",
    accentColor: "#ff4655",
    obstacles: [
      { x: -5.2, y: 0.85, z: 1.5, w: 2.6, h: 1.7, d: 1.6 },
      { x: 5.2, y: 0.85, z: 1.5, w: 2.6, h: 1.7, d: 1.6 },
      { x: 0, y: 0.5, z: -3.5, w: 4.4, h: 1.0, d: 1.2 },
    ],
  },
  {
    id: "SPLIT_MID",
    name: "SPLIT // MID LANE",
    floorColor: "#11101d",
    accentColor: "#fbbf24",
    obstacles: [
      { x: -2.2, y: 1.1, z: 2.0, w: 1.8, h: 2.2, d: 1.4 },
      { x: 2.6, y: 0.75, z: -1.5, w: 2.4, h: 1.5, d: 1.4 },
      { x: 0, y: 0.6, z: 4.5, w: 2.0, h: 1.2, d: 1.0 },
    ],
  },
  {
    id: "BIND_TP",
    name: "BIND // TELEPORTER",
    floorColor: "#17111a",
    accentColor: "#c084fc",
    obstacles: [
      { x: -4.2, y: 1.0, z: -1.0, w: 2.0, h: 2.0, d: 2.0 },
      { x: 4.2, y: 1.0, z: -1.0, w: 2.0, h: 2.0, d: 2.0 },
      { x: 0, y: 0.7, z: 3.0, w: 2.8, h: 1.4, d: 1.1 },
    ],
  },
  {
    id: "LOTUS_RUINS",
    name: "LOTUS // RUINS",
    floorColor: "#0c1717",
    accentColor: "#2dd4bf",
    obstacles: [
      { x: -3.8, y: 1.35, z: 0.5, w: 1.4, h: 2.7, d: 1.4 },
      { x: 3.8, y: 1.35, z: 0.5, w: 1.4, h: 2.7, d: 1.4 },
      { x: 0, y: 0.55, z: -4.2, w: 3.6, h: 1.1, d: 1.3 },
    ],
  },
  {
    id: "ICEBOX_YARD",
    name: "ICEBOX // SNOW YARD",
    floorColor: "#0a1624",
    accentColor: "#38bdf8",
    obstacles: [
      { x: -2.8, y: 1.25, z: 2.2, w: 2.2, h: 2.5, d: 1.6 },
      { x: 3.5, y: 0.9, z: -2.8, w: 2.5, h: 1.8, d: 1.6 },
      { x: 0, y: 0.5, z: 4.8, w: 2.4, h: 1.0, d: 1.0 },
    ],
  },
];

const START_CREDITS = 4500;
const DRILL_DURATION = 45;

// Konversi koordinat arena 3D (x: -13..13, z: -13..13) ke persentase minimap (0..100%)
const toMinimapPct = (x, z) => {
  const leftPct = ((x + 13) / 26) * 100;
  const topPct = ((z + 13) / 26) * 100;
  return {
    left: `${Math.max(4, Math.min(96, leftPct))}%`,
    top: `${Math.max(4, Math.min(96, topPct))}%`,
  };
};

function TacticalAimTrainer3D() {
  const mountRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [endReason, setEndReason] = useState("IDLE");
  const [matchMode, setMatchMode] = useState("MULTIPLAYER");
  const [roomCode, setRoomCode] = useState("VNG-404");
  const [squadMembers, setSquadMembers] = useState([
    { name: "YOU (HOST)", agent: "PHOENIX", ping: "14ms", status: "READY" },
    { name: "WINGMAN_BOT", agent: "JETT", ping: "22ms", status: "ACTIVE" },
  ]);

  // Squad Chat state
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: "WINGMAN", text: "Siap cover flank, pakai [E] / [Q] / [X] buat kontrol area!" },
  ]);

  // Koordinat real-time untuk Minimap pojok kiri atas
  const [radarState, setRadarState] = useState({
    player: { x: 0, z: 9 },
    ally: { x: -2.4, z: 6.2 },
    bots: [
      { id: 0, x: -5.5, z: -6 },
      { id: 1, x: 0, z: -9.5 },
      { id: 2, x: 5.5, z: -6 },
    ],
  });

  const [selectedWeaponId, setSelectedWeaponId] = useState("PHANTOM");
  const [ownedWeapons, setOwnedWeapons] = useState(["GHOST", "PHANTOM"]);
  const [credits, setCredits] = useState(START_CREDITS);

  const [hasArmor, setHasArmor] = useState(false);
  const [hp, setHp] = useState(100);

  const [playerUlt, setPlayerUlt] = useState(100);
  const [bladeStormSec, setBladeStormSec] = useState(0);

  const [enemyUltCharge, setEnemyUltCharge] = useState(0);
  const [enemyUltState, setEnemyUltState] = useState("CHARGING");

  const [selectedAgentId, setSelectedAgentId] = useState("PHOENIX");
  const [selectedMapId, setSelectedMapId] = useState("ASCENT_RANGE");
  const [score, setScore] = useState(0);
  const [hits, setHits] = useState(0);
  const [shots, setShots] = useState(0);
  const [timeLeft, setTimeLeft] = useState(DRILL_DURATION);
  const [ammo, setAmmo] = useState(30);
  const [isReloading, setIsReloading] = useState(false);
  const [isScoped, setIsScoped] = useState(false);
  const [cdE, setCdE] = useState(0);
  const [cdQ, setCdQ] = useState(0);
  const [flashOverlay, setFlashOverlay] = useState(false);
  const [damageFlash, setDamageFlash] = useState(false);
  const [lastHitLabel, setLastHitLabel] = useState("READY");

  const maxHp = hasArmor ? 150 : 100;
  const activeWeapon = WEAPONS_3D.find((w) => w.id === selectedWeaponId) || WEAPONS_3D[1];
  const activeAgent = AGENTS_3D.find((a) => a.id === selectedAgentId) || AGENTS_3D[0];
  const activeMap = MAPS_3D.find((m) => m.id === selectedMapId) || MAPS_3D[0];

  const reloadLockRef = useRef(false);
  const useAbilityRef = useRef(null);
  const triggerUltRef = useRef(null);
  const channelRef = useRef(null);

  const gameRef = useRef({
    isPlaying: false,
    isScoped: false,
    isReloading: false,
    ammo: activeWeapon.magSize,
    weaponId: selectedWeaponId,
    agentId: selectedAgentId,
    mapId: selectedMapId,
    matchMode,
    cdE: 0,
    cdQ: 0,
    hp: 100,
    hasArmor: false,
    playerUlt: 100,
    bladeStormTimer: 0,
    resetFlag: false,
    mapDirty: false,
  });

  gameRef.current = {
    isPlaying,
    isScoped,
    isReloading,
    ammo,
    weaponId: selectedWeaponId,
    agentId: selectedAgentId,
    mapId: selectedMapId,
    matchMode,
    cdE,
    cdQ,
    hp,
    hasArmor,
    playerUlt,
    bladeStormTimer: gameRef.current.bladeStormTimer,
    resetFlag: gameRef.current.resetFlag,
    mapDirty: gameRef.current.mapDirty,
  };

  useEffect(() => {
    setSquadMembers((prev) =>
      prev.map((m, idx) =>
        idx === 0 ? { ...m, agent: selectedAgentId, status: isPlaying ? "IN DRILL" : "READY" } : m
      )
    );
  }, [selectedAgentId, isPlaying]);

  // BroadcastChannel untuk sync squad & chat antar-tab
  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const ch = new BroadcastChannel(`vanguard_room_${roomCode}`);
    channelRef.current = ch;
    ch.postMessage({
      type: "SQUAD_SYNC",
      agent: selectedAgentId,
      map: selectedMapId,
      score,
      mode: matchMode,
    });
    ch.onmessage = (ev) => {
      if (ev.data?.type === "SQUAD_SYNC") {
        setSquadMembers((prev) => {
          const updated = [...prev];
          if (updated[1]) {
            updated[1] = {
              ...updated[1],
              agent: ev.data.agent || "JETT",
              status: `SYNC (${ev.data.score ?? 0} PTS)`,
            };
          }
          return updated;
        });
      } else if (ev.data?.type === "CHAT_MSG" && ev.data?.text) {
        setChatMessages((prev) => [
          ...prev.slice(-14),
          {
            id: Date.now() + Math.random(),
            sender: ev.data.sender || "ALLY_TAB",
            text: ev.data.text,
          },
        ]);
      }
    };
    return () => {
      ch.close();
      channelRef.current = null;
    };
  }, [roomCode, selectedAgentId, selectedMapId, score, matchMode]);

  useEffect(() => {
    gameRef.current.mapDirty = true;
  }, [selectedMapId]);

  const handleSendChat = (e) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;

    const newMsg = {
      id: Date.now(),
      sender: `YOU (${selectedAgentId})`,
      text: trimmed,
    };
    setChatMessages((prev) => [...prev.slice(-14), newMsg]);
    channelRef.current?.postMessage({
      type: "CHAT_MSG",
      sender: `SQUAD (${selectedAgentId})`,
      text: trimmed,
    });
    setChatInput("");
  };

  const handleBuyOrEquipWeapon = (weapon) => {
    const alreadyOwned = ownedWeapons.includes(weapon.id);
    if (!alreadyOwned) {
      if (credits < weapon.cost) {
        setLastHitLabel("INSUFFICIENT CREDITS");
        return;
      }
      setCredits((c) => c - weapon.cost);
      setOwnedWeapons((prev) => [...prev, weapon.id]);
    }
    setSelectedWeaponId(weapon.id);
    setAmmo(weapon.magSize);
    setIsReloading(false);
    reloadLockRef.current = false;
    setLastHitLabel(`EQUIPPED ${weapon.name}`);
  };

  const handleBuyArmor = () => {
    const cost = 1000;
    if (hasArmor || credits < cost) return;
    setCredits((c) => c - cost);
    setHasArmor(true);
    setHp((prev) => Math.max(prev, 150));
    setLastHitLabel("ARMOR EQUIPPED (150 HP)");
  };

  const handleBuyHeal = () => {
    const cost = 500;
    const cap = hasArmor ? 150 : 100;
    if (hp >= cap || credits < cost) return;
    setCredits((c) => c - cost);
    setHp(cap);
    setLastHitLabel(`HP RESTORED (${cap})`);
  };

  const triggerReload = () => {
    const w = WEAPONS_3D.find((item) => item.id === gameRef.current.weaponId) || WEAPONS_3D[1];
    if (reloadLockRef.current || gameRef.current.ammo === w.magSize) return;
    reloadLockRef.current = true;
    setIsReloading(true);
    setTimeout(() => {
      setAmmo(w.magSize);
      setIsReloading(false);
      reloadLockRef.current = false;
    }, w.reloadMs);
  };

  const triggerAbilitySlot = (slot) => {
    if (!gameRef.current.isPlaying) return;
    if (slot === "E" && gameRef.current.cdE > 0) return;
    if (slot === "Q" && gameRef.current.cdQ > 0) return;
    useAbilityRef.current?.(slot);
  };

  const handleTriggerUltimate = () => {
    if (!gameRef.current.isPlaying || gameRef.current.playerUlt < 100) return;
    triggerUltRef.current?.();
  };

  const startGame = () => {
    const w = WEAPONS_3D.find((item) => item.id === selectedWeaponId) || WEAPONS_3D[1];
    const startHp = hasArmor ? 150 : 100;
    setScore(0);
    setHits(0);
    setShots(0);
    setTimeLeft(DRILL_DURATION);
    setHp(startHp);
    setPlayerUlt(100);
    setBladeStormSec(0);
    setEnemyUltCharge(0);
    setEnemyUltState("CHARGING");
    setCredits((c) => Math.max(c, 1500));
    setAmmo(w.magSize);
    setIsReloading(false);
    setIsScoped(false);
    setCdE(0);
    setCdQ(0);
    setFlashOverlay(false);
    setDamageFlash(false);
    setEndReason("IDLE");
    reloadLockRef.current = false;
    setLastHitLabel(matchMode === "MULTIPLAYER" ? "MULTIPLAYER ACTIVE" : "SOLO DRILL ACTIVE");
    gameRef.current.resetFlag = true;
    setIsPlaying(true);
  };

  useEffect(() => {
    if (cdE <= 0) return;
    const t = setTimeout(() => {
      setCdE((prev) => Math.max(0, Number((prev - 0.5).toFixed(1))));
    }, 500);
    return () => clearTimeout(t);
  }, [cdE]);

  useEffect(() => {
    if (cdQ <= 0) return;
    const t = setTimeout(() => {
      setCdQ((prev) => Math.max(0, Number((prev - 0.5).toFixed(1))));
    }, 500);
    return () => clearTimeout(t);
  }, [cdQ]);

  useEffect(() => {
    if (!isPlaying) return;
    if (timeLeft <= 0) {
      setIsPlaying(false);
      setIsScoped(false);
      setEndReason("TIME_UP");
      if (document.pointerLockElement) {
        document.exitPointerLock?.();
      }
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [isPlaying, timeLeft]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 760;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#070a10");

    const camera = new THREE.PerspectiveCamera(70, width / height, 0.1, 100);
    camera.position.set(0, 1.65, 9);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.95));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.35);
    dirLight.position.set(8, 14, 10);
    scene.add(dirLight);
    const accentLight = new THREE.PointLight(0x00f0ff, 1.25, 26);
    accentLight.position.set(0, 4.5, -5);
    scene.add(accentLight);

    const floorMat = new THREE.MeshStandardMaterial({ color: "#0d1320", roughness: 0.8 });
    const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(26, 28), floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    scene.add(floorMesh);

    const grid = new THREE.GridHelper(26, 26, "#1e293b", "#111827");
    grid.position.y = 0.01;
    scene.add(grid);

    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(26, 5, 0.6),
      new THREE.MeshStandardMaterial({ color: "#111827" })
    );
    backWall.position.set(0, 2.5, -13);
    scene.add(backWall);

    const obstaclesGroup = new THREE.Group();
    scene.add(obstaclesGroup);

    const rebuildMapObstacles = (mapId) => {
      while (obstaclesGroup.children.length > 0) {
        obstaclesGroup.remove(obstaclesGroup.children[0]);
      }
      const mapObj = MAPS_3D.find((m) => m.id === mapId) || MAPS_3D[0];
      floorMat.color.set(mapObj.floorColor);
      accentLight.color.set(mapObj.accentColor);

      const obsMat = new THREE.MeshStandardMaterial({
        color: "#1e293b",
        roughness: 0.6,
        metalness: 0.2,
      });

      mapObj.obstacles.forEach((o) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(o.w, o.h, o.d), obsMat);
        mesh.position.set(o.x, o.y, o.z);
        obstaclesGroup.add(mesh);
      });
    };

    rebuildMapObstacles(gameRef.current.mapId);

    const allyGroup = new THREE.Group();
    allyGroup.position.set(-2.4, 0, 6.2);
    const allyBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 1.25, 0.5),
      new THREE.MeshStandardMaterial({ color: "#0284c7" })
    );
    allyBody.position.y = 0.8;
    const allyHead = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.5, 0.5),
      new THREE.MeshStandardMaterial({ color: "#00f0ff" })
    );
    allyHead.position.y = 1.75;
    allyGroup.add(allyBody, allyHead);
    allyGroup.visible = gameRef.current.matchMode === "MULTIPLAYER";
    scene.add(allyGroup);

    let allyFireTimer = 1.6;
    let allyDir = 1;

    const botConfigs = [
      { id: 0, x: -5.5, z: -6, vx: 2.5, minX: -9.5, maxX: -1.5, fireInterval: 3.2 },
      { id: 1, x: 0, z: -9.5, vx: -3.0, minX: -5, maxX: 5, fireInterval: 3.6 },
      { id: 2, x: 5.5, z: -6, vx: 2.3, minX: 1.5, maxX: 9.5, fireInterval: 3.4 },
    ];

    const bots = botConfigs.map((cfg, idx) => {
      const group = new THREE.Group();
      group.position.set(cfg.x, 0, cfg.z);

      const bodyMat = new THREE.MeshStandardMaterial({ color: "#991b1b" });
      const headMat = new THREE.MeshStandardMaterial({ color: "#ff4655" });

      const body = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.3, 0.55), bodyMat);
      body.position.y = 0.85;
      body.userData = { botId: cfg.id, part: "body" };

      const head = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.52, 0.55), headMat);
      head.position.y = 1.82;
      head.userData = { botId: cfg.id, part: "head" };

      group.add(body, head);
      scene.add(group);

      return {
        ...cfg,
        group,
        body,
        head,
        bodyMat,
        headMat,
        hitFlash: 0,
        scanned: false,
        flashed: false,
        burnTickTimer: 0,
        fireTimer: 1.8 + idx * 0.9,
      };
    });

    const playerUltBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(3.6, 3.6, 16, 24, 1, true),
      new THREE.MeshBasicMaterial({
        color: "#00f0ff",
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45,
      })
    );
    playerUltBeam.position.set(0, 8, -7);
    playerUltBeam.visible = false;
    scene.add(playerUltBeam);
    let playerUltVisualTimer = 0;

    const enemyFireballMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 14, 10),
      new THREE.MeshBasicMaterial({ color: "#ff4655" })
    );
    enemyFireballMesh.visible = false;
    scene.add(enemyFireballMesh);

    const enemyFireZoneMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(3.0, 3.0, 0.14, 24),
      new THREE.MeshBasicMaterial({
        color: "#ff4655",
        transparent: true,
        opacity: 0.42,
      })
    );
    enemyFireZoneMesh.visible = false;
    scene.add(enemyFireZoneMesh);

    let enemyFireballActive = false;
    let enemyFireballPos = new THREE.Vector3();
    let enemyFireballVel = new THREE.Vector3();
    let enemyFireZoneTimer = 0;
    let enemyBurnTick = 0;
    let enemySkillCd = 6.5;

    const enemySmokeMesh = new THREE.Mesh(
      new THREE.SphereGeometry(2.6, 22, 16),
      new THREE.MeshStandardMaterial({
        color: "#7f1d1d",
        transparent: true,
        opacity: 0.52,
        roughness: 0.9,
      })
    );
    enemySmokeMesh.visible = false;
    scene.add(enemySmokeMesh);
    let enemySmokeTimer = 0;

    const ultWarningRing = new THREE.Mesh(
      new THREE.RingGeometry(0.2, 3.6, 28),
      new THREE.MeshBasicMaterial({
        color: "#ff4655",
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75,
      })
    );
    ultWarningRing.rotation.x = -Math.PI / 2;
    ultWarningRing.position.y = 0.05;
    ultWarningRing.visible = false;
    scene.add(ultWarningRing);

    const ultBeamMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(3.4, 3.4, 16, 24, 1, true),
      new THREE.MeshBasicMaterial({
        color: "#ff4655",
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45,
      })
    );
    ultBeamMesh.position.y = 8;
    ultBeamMesh.visible = false;
    scene.add(ultBeamMesh);

    let ultCharge = 0;
    let ultWarningTimer = 0;
    let ultBlastTimer = 0;
    let ultTargetPos = new THREE.Vector3(0, 0, 6);
    let ultBlastDealtDamage = false;

    const enemyTracerPos = new Float32Array([0, 0, 0, 0, 0, -1]);
    const enemyTracerGeo = new THREE.BufferGeometry();
    enemyTracerGeo.setAttribute("position", new THREE.BufferAttribute(enemyTracerPos, 3));
    const enemyTracerMat = new THREE.LineBasicMaterial({ color: "#ff4655" });
    const enemyTracerLine = new THREE.Line(enemyTracerGeo, enemyTracerMat);
    enemyTracerLine.visible = false;
    scene.add(enemyTracerLine);
    let enemyTracerTimer = 0;

    const fireballMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 16, 12),
      new THREE.MeshBasicMaterial({ color: "#ff5500" })
    );
    fireballMesh.visible = false;
    scene.add(fireballMesh);

    const fireZoneMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(2.8, 2.8, 0.14, 24),
      new THREE.MeshBasicMaterial({
        color: "#f97316",
        transparent: true,
        opacity: 0.48,
      })
    );
    fireZoneMesh.visible = false;
    scene.add(fireZoneMesh);

    let fireballActive = false;
    let fireballPos = new THREE.Vector3();
    let fireballVel = new THREE.Vector3();
    let fireZoneTimer = 0;

    const flashOrbMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 14, 10),
      new THREE.MeshBasicMaterial({ color: "#fef08a" })
    );
    flashOrbMesh.visible = false;
    scene.add(flashOrbMesh);

    const flashSphereMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 18, 14),
      new THREE.MeshBasicMaterial({
        color: "#fef9c3",
        wireframe: true,
        transparent: true,
        opacity: 0.7,
      })
    );
    flashSphereMesh.visible = false;
    scene.add(flashSphereMesh);

    let flashOrbActive = false;
    let flashOrbPos = new THREE.Vector3();
    let flashOrbVel = new THREE.Vector3();
    let flashBurstTimer = 0;

    const smokeMesh = new THREE.Mesh(
      new THREE.SphereGeometry(2.4, 24, 18),
      new THREE.MeshStandardMaterial({
        color: "#34d399",
        transparent: true,
        opacity: 0.42,
        roughness: 0.9,
      })
    );
    smokeMesh.visible = false;
    scene.add(smokeMesh);
    let smokeTimer = 0;

    const pulseMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 16, 12),
      new THREE.MeshBasicMaterial({
        color: "#facc15",
        wireframe: true,
        transparent: true,
        opacity: 0.75,
      })
    );
    pulseMesh.visible = false;
    scene.add(pulseMesh);
    let pulseTimer = 0;

    const tracerPositions = new Float32Array([0, 0, 0, 0, 0, -1]);
    const tracerGeo = new THREE.BufferGeometry();
    tracerGeo.setAttribute("position", new THREE.BufferAttribute(tracerPositions, 3));
    const tracerMat = new THREE.LineBasicMaterial({ color: "#fde047" });
    const tracerLine = new THREE.Line(tracerGeo, tracerMat);
    tracerLine.visible = false;
    scene.add(tracerLine);
    let tracerTimer = 0;

    const player = {
      pos: new THREE.Vector3(0, 1.65, 9),
      velY: 0,
      onGround: true,
      crouching: false,
      yaw: 0,
      pitch: 0,
      recoil: 0,
      lastShotAt: 0,
      dashTimer: 0,
      dashDir: new THREE.Vector3(0, 0, -1),
    };

    const keys = {};
    const raycaster = new THREE.Raycaster();

    const applyEnemyHit = (isHeadshot, customReason = null) => {
      const dmg = isHeadshot ? gameRef.current.hp : 70;
      const nextHp = isHeadshot ? 0 : Math.max(0, gameRef.current.hp - dmg);

      gameRef.current.hp = nextHp;
      setHp(nextHp);
      setDamageFlash(true);
      setTimeout(() => setDamageFlash(false), 180);
      setLastHitLabel(
        customReason || (isHeadshot ? "ENEMY HEADSHOT — DEAD" : `BODY HIT -${dmg} HP`)
      );

      if (nextHp <= 0) {
        gameRef.current.isPlaying = false;
        setIsPlaying(false);
        setIsScoped(false);
        setEndReason("ELIMINATED");
        if (document.pointerLockElement) {
          document.exitPointerLock?.();
        }
      }
    };

    const spawnFireZoneAt = (x, z) => {
      fireZoneMesh.position.set(
        THREE.MathUtils.clamp(x, -9.5, 9.5),
        0.08,
        THREE.MathUtils.clamp(z, -11, 4)
      );
      fireZoneMesh.visible = true;
      fireZoneTimer = 4.5;
      setLastHitLabel("FIREBALL ZONE ACTIVE");
    };

    const triggerFlashBurstAt = (posVec) => {
      flashSphereMesh.position.copy(posVec);
      flashSphereMesh.scale.setScalar(1);
      flashSphereMesh.visible = true;
      flashBurstTimer = 0.45;

      let flashedCount = 0;
      bots.forEach((b) => {
        const dist = Math.hypot(b.x - posVec.x, b.z - posVec.z);
        if (dist <= 6.5) {
          b.flashed = true;
          b.fireTimer = Math.max(b.fireTimer, 3.6);
          b.headMat.color.set("#fef08a");
          flashedCount += 1;
        }
      });

      if (camera.position.distanceTo(posVec) < 4.2) {
        setFlashOverlay(true);
        setTimeout(() => setFlashOverlay(false), 260);
      }

      setLastHitLabel(
        flashedCount > 0 ? `FLASHED ${flashedCount} BOT (+75)` : "FLASH POPPED"
      );
    };

    const launchFireball = (forward, flatForward, label) => {
      fireballActive = true;
      fireballPos.copy(player.pos).addScaledVector(flatForward, 1.2);
      fireballPos.y = Math.max(0.5, player.pos.y - 0.3);
      fireballVel.copy(forward).multiplyScalar(17);
      fireballMesh.position.copy(fireballPos);
      fireballMesh.visible = true;
      setLastHitLabel(label);
    };

    const launchFlashOrb = (forward, flatForward, label) => {
      flashOrbActive = true;
      flashOrbPos.copy(player.pos).addScaledVector(flatForward, 1.1);
      flashOrbPos.y = player.pos.y + 0.1;
      flashOrbVel.copy(forward).multiplyScalar(18.5);
      flashOrbMesh.position.copy(flashOrbPos);
      flashOrbMesh.visible = true;
      setLastHitLabel(label);
    };

    const launchSmokeDome = (flatForward, label) => {
      const smokePos = player.pos.clone().addScaledVector(flatForward, 7.5);
      smokeMesh.position.set(smokePos.x, 1.4, THREE.MathUtils.clamp(smokePos.z, -11, 5));
      smokeMesh.visible = true;
      smokeTimer = 5.5;
      setLastHitLabel(label);
    };

    const launchReconPulse = (label, bonusPts = 50) => {
      pulseMesh.position.set(0, 1.4, -7);
      pulseMesh.scale.setScalar(1);
      pulseMesh.visible = true;
      pulseTimer = 0.65;
      bots.forEach((b) => {
        b.scanned = true;
        b.headMat.color.set("#facc15");
      });
      setLastHitLabel(`${label} (+${bonusPts})`);
    };

    triggerUltRef.current = () => {
      if (!gameRef.current.isPlaying || gameRef.current.playerUlt < 100) return;
      const agent = AGENTS_3D.find((a) => a.id === gameRef.current.agentId) || AGENTS_3D[0];
      setPlayerUlt(0);
      gameRef.current.playerUlt = 0;

      if (agent.id === "PHOENIX") {
        const fullCap = gameRef.current.hasArmor ? 150 : 100;
        setHp(fullCap);
        gameRef.current.hp = fullCap;
        spawnFireZoneAt(0, -7);
        setScore((sc) => sc + 150);
        setLastHitLabel("PHOENIX ULT: BLAZE SURGE (+150 & FULL HP)");
      } else if (agent.id === "JETT") {
        gameRef.current.bladeStormTimer = 7.0;
        setBladeStormSec(7);
        setScore((sc) => sc + 120);
        setLastHitLabel("JETT ULT: BLADE STORM (+120)");
      } else if (agent.id === "REYNA") {
        const cap = gameRef.current.hasArmor ? 150 : 100;
        const nextHp = Math.min(cap, gameRef.current.hp + 40);
        setHp(nextHp);
        gameRef.current.hp = nextHp;
        launchReconPulse("REYNA ULT: EMPRESS SURGE", 135);
        setScore((sc) => sc + 135);
      } else if (agent.id === "OMEN") {
        player.pos.z = Math.max(2.5, player.pos.z - 3.5);
        launchReconPulse("OMEN ULT: FROM SHADOWS", 150);
        setScore((sc) => sc + 150);
      } else if (agent.id === "YORU") {
        launchSmokeDome(new THREE.Vector3(0, 0, -1), "YORU ULT: DIMENSIONAL DRIFT");
        launchReconPulse("YORU ULT: DRIFT SCAN", 155);
        setScore((sc) => sc + 155);
      } else if (agent.id === "CHAMBER") {
        playerUltBeam.material.color.set("#fbbf24");
        playerUltBeam.position.set(0, 8, -7);
        playerUltBeam.visible = true;
        playerUltVisualTimer = 1.0;
        bots.forEach((b) => {
          b.hitFlash = 0.25;
          b.bodyMat.color.set("#fbbf24");
        });
        setScore((sc) => sc + 185);
        setLastHitLabel("CHAMBER ULT: TOUR DE FORCE (+185)");
      } else if (agent.id === "BRIMSTONE") {
        playerUltBeam.material.color.set("#34d399");
        playerUltBeam.position.set(0, 8, -7.5);
        playerUltBeam.visible = true;
        playerUltVisualTimer = 1.1;
        bots.forEach((b) => {
          b.hitFlash = 0.25;
          b.bodyMat.color.set("#34d399");
        });
        setScore((sc) => sc + 180);
        setLastHitLabel("BRIM ULT: ORBITAL STRIKE (+180)");
      } else {
        playerUltBeam.material.color.set("#facc15");
        playerUltBeam.position.set(0, 8, -6.5);
        playerUltBeam.visible = true;
        playerUltVisualTimer = 0.85;
        bots.forEach((b) => {
          b.scanned = true;
          b.hitFlash = 0.25;
          b.headMat.color.set("#facc15");
        });
        setScore((sc) => sc + 160);
        setLastHitLabel("SOVA ULT: HUNTER'S FURY (+160)");
      }
    };

    useAbilityRef.current = (slot) => {
      if (!gameRef.current.isPlaying) return;
      const agent = AGENTS_3D.find((a) => a.id === gameRef.current.agentId) || AGENTS_3D[0];
      const abil = slot === "E" ? agent.eAbility : agent.qAbility;

      if (slot === "E") setCdE(abil.cd);
      if (slot === "Q") setCdQ(abil.cd);

      const forward = new THREE.Vector3(
        -Math.sin(player.yaw) * Math.cos(player.pitch),
        Math.sin(player.pitch),
        -Math.cos(player.yaw) * Math.cos(player.pitch)
      ).normalize();
      const flatForward = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw)).normalize();

      if (agent.id === "PHOENIX") {
        if (slot === "E") launchFireball(forward, flatForward, "PHOENIX [E] FIREBALL");
        else launchFlashOrb(forward, flatForward, "PHOENIX [Q] FLASH");
        return;
      }

      if (agent.id === "JETT" || agent.id === "REYNA" || agent.id === "YORU" || agent.id === "CHAMBER") {
        if (slot === "E") {
          player.dashDir.copy(flatForward);
          player.dashTimer = 0.22;
          setLastHitLabel(`${agent.name} [E] DASH`);
        } else if (agent.id === "JETT") {
          player.velY = 9.8;
          player.onGround = false;
          setLastHitLabel("JETT [Q] UPDRAFT");
        } else if (agent.id === "CHAMBER") {
          launchReconPulse("CHAMBER [Q] TRADEMARK", 65);
        } else {
          launchFlashOrb(forward, flatForward, `${agent.name} [Q] ORB`);
        }
        return;
      }

      if (agent.id === "BRIMSTONE" || agent.id === "OMEN") {
        if (slot === "E") launchSmokeDome(flatForward, `${agent.name} [E] SMOKE`);
        else if (agent.id === "BRIMSTONE") launchFireball(forward, flatForward, "BRIM [Q] INCENDIARY");
        else launchFlashOrb(forward, flatForward, "OMEN [Q] PARANOIA");
        return;
      }

      if (slot === "E") launchReconPulse("SOVA [E] RECON", 50);
      else launchFlashOrb(forward, flatForward, "SOVA [Q] SHOCK FLASH");
    };

    const resetWorld = () => {
      player.pos.set(0, 1.65, 9);
      player.velY = 0;
      player.onGround = true;
      player.crouching = false;
      player.yaw = 0;
      player.pitch = 0;
      player.recoil = 0;
      player.dashTimer = 0;

      allyGroup.position.set(-2.4, 0, 6.2);
      allyGroup.visible = gameRef.current.matchMode === "MULTIPLAYER";
      allyFireTimer = 1.6;
      allyDir = 1;

      fireballActive = false;
      fireballMesh.visible = false;
      fireZoneMesh.visible = false;
      fireZoneTimer = 0;

      flashOrbActive = false;
      flashOrbMesh.visible = false;
      flashSphereMesh.visible = false;
      flashBurstTimer = 0;

      smokeMesh.visible = false;
      smokeTimer = 0;
      pulseMesh.visible = false;
      pulseTimer = 0;
      enemyTracerLine.visible = false;
      enemyTracerTimer = 0;
      playerUltBeam.visible = false;
      playerUltVisualTimer = 0;
      gameRef.current.bladeStormTimer = 0;

      enemyFireballActive = false;
      enemyFireballMesh.visible = false;
      enemyFireZoneMesh.visible = false;
      enemyFireZoneTimer = 0;
      enemySmokeMesh.visible = false;
      enemySmokeTimer = 0;
      enemySkillCd = 6.5;

      ultCharge = 0;
      ultWarningTimer = 0;
      ultBlastTimer = 0;
      ultBlastDealtDamage = false;
      ultWarningRing.visible = false;
      ultBeamMesh.visible = false;

      bots.forEach((b, i) => {
        b.x = botConfigs[i].x;
        b.z = botConfigs[i].z;
        b.vx = botConfigs[i].vx;
        b.hitFlash = 0;
        b.scanned = false;
        b.flashed = false;
        b.burnTickTimer = 0;
        b.fireTimer = 1.8 + i * 0.9;
        b.group.position.set(b.x, 0, b.z);
        b.bodyMat.color.set("#991b1b");
        b.headMat.color.set("#ff4655");
      });

      setRadarState({
        player: { x: 0, z: 9 },
        ally: { x: -2.4, z: 6.2 },
        bots: bots.map((b) => ({ id: b.id, x: b.x, z: b.z })),
      });
    };

    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;

      const k = e.key.toLowerCase();
      if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) {
        e.preventDefault();
        keys[k] = true;
      } else if (k === "shift" || k === "c") {
        keys.crouch = true;
      } else if (k === "r" && gameRef.current.isPlaying) {
        e.preventDefault();
        triggerReload();
      } else if ((k === "e" || k === "q") && gameRef.current.isPlaying) {
        e.preventDefault();
        triggerAbilitySlot(k.toUpperCase());
      } else if (k === "x" && gameRef.current.isPlaying) {
        e.preventDefault();
        handleTriggerUltimate();
      }
    };

    const onKeyUp = (e) => {
      const k = e.key.toLowerCase();
      keys[k] = false;
      if (k === "shift" || k === "c") {
        keys.crouch = false;
      }
    };

    const onMouseMove = (e) => {
      if (!gameRef.current.isPlaying) return;
      if (document.pointerLockElement === renderer.domElement) {
        const sens = gameRef.current.isScoped ? 0.0013 : 0.0023;
        player.yaw -= e.movementX * sens;
        player.pitch -= e.movementY * sens;
        player.pitch = Math.max(-Math.PI / 2.3, Math.min(Math.PI / 2.3, player.pitch));
      }
    };

    const onMouseDown = (e) => {
      if (!gameRef.current.isPlaying) return;
      if (e.button === 2) {
        setIsScoped((prev) => !prev);
        return;
      }
      if (e.button !== 0 || gameRef.current.isReloading) return;

      if (document.pointerLockElement !== renderer.domElement) {
        renderer.domElement.requestPointerLock?.();
      }

      const weapon = WEAPONS_3D.find((w) => w.id === gameRef.current.weaponId) || WEAPONS_3D[1];

      if (gameRef.current.ammo <= 0) {
        triggerReload();
        return;
      }

      const now = performance.now();
      if (now - player.lastShotAt < weapon.fireCooldownMs) return;
      player.lastShotAt = now;

      setAmmo((prev) => {
        const next = Math.max(0, prev - 1);
        if (next === 0) {
          setTimeout(() => triggerReload(), 120);
        }
        return next;
      });

      const scopedNow = gameRef.current.isScoped;
      const baseSpread = scopedNow ? weapon.scopeSpread : weapon.baseSpread;
      const spreadScale = baseSpread + player.recoil * 0.004;
      const spreadX = (Math.random() - 0.5) * spreadScale;
      const spreadY = (Math.random() - 0.5) * spreadScale;

      raycaster.setFromCamera(new THREE.Vector2(spreadX, spreadY), camera);

      const hitMeshes = bots.flatMap((b) => [b.head, b.body]);
      const hitsFound = raycaster.intersectObjects(hitMeshes, false);

      const startPt = camera.position
        .clone()
        .add(new THREE.Vector3(0.18, -0.2, -0.45).applyQuaternion(camera.quaternion));
      const endPt =
        hitsFound.length > 0
          ? hitsFound[0].point.clone()
          : raycaster.ray.origin.clone().addScaledVector(raycaster.ray.direction, 45);

      const posArr = tracerGeo.attributes.position.array;
      posArr[0] = startPt.x;
      posArr[1] = startPt.y;
      posArr[2] = startPt.z;
      posArr[3] = endPt.x;
      posArr[4] = endPt.y;
      posArr[5] = endPt.z;
      tracerGeo.attributes.position.needsUpdate = true;
      tracerMat.color.set(
        gameRef.current.bladeStormTimer > 0 ? "#00f0ff" : scopedNow ? "#00f0ff" : weapon.tracerColor
      );
      tracerLine.visible = true;
      tracerTimer = 0.07;

      player.recoil = Math.min(4.2, player.recoil + (scopedNow ? 0.55 : 0.95));

      setShots((s) => s + 1);
      if (hitsFound.length > 0) {
        const hitObj = hitsFound[0].object;
        const isHeadshot = hitObj.userData.part === "head";
        const targetBot = bots.find((b) => b.id === hitObj.userData.botId);
        const bonus =
          (targetBot?.scanned ? 50 : 0) +
          (targetBot?.flashed ? 75 : 0) +
          (gameRef.current.bladeStormTimer > 0 ? 120 : 0);
        const basePts = isHeadshot ? weapon.hsPts : weapon.bodyPts;
        const pts = basePts + bonus;
        const earnedCreds = isHeadshot ? 250 : 150;

        if (targetBot) {
          targetBot.hitFlash = 0.14;
          targetBot.scanned = false;
          targetBot.flashed = false;
          targetBot.fireTimer = Math.max(targetBot.fireTimer, 1.8);
          targetBot.bodyMat.color.set("#ffffff");
          targetBot.headMat.color.set("#00f0ff");
          targetBot.x =
            targetBot.minX + Math.random() * Math.max(1, targetBot.maxX - targetBot.minX);
          targetBot.vx = (Math.random() > 0.5 ? 1 : -1) * (2.2 + Math.random() * 1.2);
          targetBot.group.position.x = targetBot.x;
        }

        setHits((h) => h + 1);
        setScore((sc) => sc + pts);
        setCredits((c) => c + earnedCreds);
        setPlayerUlt((u) => Math.min(100, u + (isHeadshot ? 25 : 15)));
        setLastHitLabel(`${isHeadshot ? "HS" : "HIT"} +${pts}`);
      } else {
        setLastHitLabel("MISS");
      }
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 760;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", onResize);
    renderer.domElement.addEventListener("mousedown", onMouseDown);

    let lastTime = performance.now();
    let frameId;
    let radarAccum = 0;

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (gameRef.current.mapDirty) {
        gameRef.current.mapDirty = false;
        rebuildMapObstacles(gameRef.current.mapId);
      }

      if (gameRef.current.resetFlag) {
        gameRef.current.resetFlag = false;
        resetWorld();
      }

      allyGroup.visible = gameRef.current.matchMode === "MULTIPLAYER";

      const activeW = WEAPONS_3D.find((w) => w.id === gameRef.current.weaponId) || WEAPONS_3D[1];
      const targetFov = gameRef.current.isScoped ? activeW.scopeFov : 70;
      if (Math.abs(camera.fov - targetFov) > 0.1) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * 16));
        camera.updateProjectionMatrix();
      }

      if (gameRef.current.isPlaying) {
        if (gameRef.current.bladeStormTimer > 0) {
          gameRef.current.bladeStormTimer = Math.max(0, gameRef.current.bladeStormTimer - dt);
          setBladeStormSec(Math.ceil(gameRef.current.bladeStormTimer));
        }

        player.crouching = Boolean(keys.crouch);
        const eyeHeight = player.crouching ? 1.05 : 1.65;
        const moveSpeed = player.crouching ? 4.2 : gameRef.current.isScoped ? 4.8 : 7.5;

        if (player.dashTimer > 0) {
          player.dashTimer -= dt;
          player.pos.addScaledVector(player.dashDir, 22 * dt);
        } else {
          const forward = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
          const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
          const wishDir = new THREE.Vector3();

          if (keys.w || keys.arrowup) wishDir.add(forward);
          if (keys.s || keys.arrowdown) wishDir.sub(forward);
          if (keys.d || keys.arrowright) wishDir.add(right);
          if (keys.a || keys.arrowleft) wishDir.sub(right);

          if (wishDir.lengthSq() > 0) {
            wishDir.normalize().multiplyScalar(moveSpeed * dt);
            player.pos.add(wishDir);
          }
        }

        if (keys[" "] && player.onGround) {
          player.velY = 6.6;
          player.onGround = false;
        }

        player.velY -= 16.5 * dt;
        player.pos.y += player.velY * dt;
        if (player.pos.y <= eyeHeight) {
          player.pos.y = eyeHeight;
          player.velY = 0;
          player.onGround = true;
        }

        player.pos.x = THREE.MathUtils.clamp(player.pos.x, -11, 11);
        player.pos.z = THREE.MathUtils.clamp(player.pos.z, -2, 11.5);
        player.recoil = Math.max(0, player.recoil - dt * 4.5);

        if (gameRef.current.matchMode === "MULTIPLAYER") {
          allyGroup.position.x += allyDir * 2.2 * dt;
          if (allyGroup.position.x > 4.5 || allyGroup.position.x < -5.5) {
            allyDir *= -1;
          }
          allyFireTimer -= dt;
          if (allyFireTimer <= 0) {
            allyFireTimer = 1.9 + Math.random() * 0.9;
            const b = bots[Math.floor(Math.random() * bots.length)];
            if (b && Math.random() < 0.65) {
              b.hitFlash = 0.12;
              b.bodyMat.color.set("#38bdf8");
              setScore((sc) => sc + 50);
              setLastHitLabel("SQUAD ASSIST +50");
            }
          }
        }

        if (fireballActive) {
          fireballVel.y -= 14 * dt;
          fireballPos.addScaledVector(fireballVel, dt);
          fireballMesh.position.copy(fireballPos);
          if (fireballPos.y <= 0.25 || fireballPos.z <= -12) {
            fireballActive = false;
            fireballMesh.visible = false;
            spawnFireZoneAt(fireballPos.x, fireballPos.z);
          }
        }

        if (fireZoneTimer > 0) {
          fireZoneTimer -= dt;
          fireZoneMesh.visible = true;
          for (const b of bots) {
            const distToFire = Math.hypot(b.x - fireZoneMesh.position.x, b.z - fireZoneMesh.position.z);
            if (distToFire <= 3.1) {
              b.burnTickTimer += dt;
              if (b.burnTickTimer >= 0.7) {
                b.burnTickTimer = 0;
                b.bodyMat.color.set("#f97316");
                setScore((sc) => sc + 60);
                setLastHitLabel("BURN DAMAGE +60");
              }
            }
          }
          if (fireZoneTimer <= 0) {
            fireZoneMesh.visible = false;
          }
        }

        if (flashOrbActive) {
          flashOrbVel.y -= 10 * dt;
          flashOrbPos.addScaledVector(flashOrbVel, dt);
          flashOrbMesh.position.copy(flashOrbPos);
          if (flashOrbPos.y <= 0.25 || flashOrbPos.z <= -12) {
            flashOrbActive = false;
            flashOrbMesh.visible = false;
            triggerFlashBurstAt(flashOrbPos.clone());
          }
        }

        if (flashBurstTimer > 0) {
          flashBurstTimer -= dt;
          const sc = 1 + (0.45 - flashBurstTimer) * 14;
          flashSphereMesh.scale.setScalar(sc);
          flashSphereMesh.visible = true;
          if (flashBurstTimer <= 0) {
            flashSphereMesh.visible = false;
          }
        }

        enemySkillCd -= dt;
        if (enemySkillCd <= 0 && ultWarningTimer <= 0 && ultBlastTimer <= 0) {
          enemySkillCd = 7.5 + Math.random() * 2.5;
          const caster = bots[Math.floor(Math.random() * bots.length)];
          if (Math.random() < 0.58) {
            enemyFireballActive = true;
            enemyFireballPos.set(caster.x, 1.4, caster.z);
            const targetSpot = new THREE.Vector3(
              THREE.MathUtils.clamp(player.pos.x + (Math.random() - 0.5) * 3, -9.5, 9.5),
              0.2,
              THREE.MathUtils.clamp(player.pos.z + (Math.random() - 0.5) * 3, -1, 10)
            );
            enemyFireballVel.copy(targetSpot).sub(enemyFireballPos).normalize().multiplyScalar(14);
            enemyFireballMesh.position.copy(enemyFireballPos);
            enemyFireballMesh.visible = true;
            setLastHitLabel("ENEMY USED FIREBALL!");
          } else {
            enemySmokeMesh.position.set(
              (Math.random() - 0.5) * 6,
              1.4,
              -1 + Math.random() * 3.5
            );
            enemySmokeMesh.visible = true;
            enemySmokeTimer = 4.5;
            setLastHitLabel("ENEMY USED SMOKE!");
          }
        }

        if (enemyFireballActive) {
          enemyFireballPos.addScaledVector(enemyFireballVel, dt);
          enemyFireballMesh.position.copy(enemyFireballPos);
          if (enemyFireballPos.y <= 0.25 || enemyFireballPos.distanceTo(player.pos) < 1.3) {
            enemyFireballActive = false;
            enemyFireballMesh.visible = false;
            enemyFireZoneMesh.position.set(enemyFireballPos.x, 0.08, enemyFireballPos.z);
            enemyFireZoneMesh.visible = true;
            enemyFireZoneTimer = 3.8;
            enemyBurnTick = 0.2;
          }
        }

        if (enemyFireZoneTimer > 0) {
          enemyFireZoneTimer -= dt;
          enemyFireZoneMesh.visible = true;
          const distPlayerFire = Math.hypot(
            player.pos.x - enemyFireZoneMesh.position.x,
            player.pos.z - enemyFireZoneMesh.position.z
          );
          if (distPlayerFire <= 3.1) {
            enemyBurnTick += dt;
            if (enemyBurnTick >= 0.75) {
              enemyBurnTick = 0;
              applyEnemyHit(false, "ENEMY FIRE -70 HP");
            }
          }
          if (enemyFireZoneTimer <= 0) {
            enemyFireZoneMesh.visible = false;
          }
        }

        if (enemySmokeTimer > 0) {
          enemySmokeTimer -= dt;
          enemySmokeMesh.visible = true;
          if (enemySmokeTimer <= 0) {
            enemySmokeMesh.visible = false;
          }
        }

        if (ultWarningTimer <= 0 && ultBlastTimer <= 0) {
          ultCharge = Math.min(100, ultCharge + dt * 7.5);
          setEnemyUltCharge(Math.floor(ultCharge));
          setEnemyUltState("CHARGING");

          if (ultCharge >= 100) {
            ultCharge = 0;
            setEnemyUltCharge(0);
            ultWarningTimer = 1.65;
            ultBlastDealtDamage = false;
            ultTargetPos.set(
              THREE.MathUtils.clamp(player.pos.x, -9.5, 9.5),
              0.05,
              THREE.MathUtils.clamp(player.pos.z, -1, 10.5)
            );
            ultWarningRing.position.set(ultTargetPos.x, 0.05, ultTargetPos.z);
            ultWarningRing.visible = true;
            setEnemyUltState("WARNING");
            setLastHitLabel("ENEMY ULT INCOMING! MOVE!");
          }
        } else if (ultWarningTimer > 0) {
          ultWarningTimer -= dt;
          const pulseScale = 0.85 + Math.sin(now * 0.025) * 0.15;
          ultWarningRing.scale.setScalar(pulseScale);
          if (ultWarningTimer <= 0) {
            ultWarningRing.visible = false;
            ultWarningRing.scale.setScalar(1);
            ultBeamMesh.position.set(ultTargetPos.x, 8, ultTargetPos.z);
            ultBeamMesh.visible = true;
            ultBlastTimer = 0.55;
            setEnemyUltState("BLAST");
            setLastHitLabel("ENEMY ORBITAL STRIKE!");
          }
        } else if (ultBlastTimer > 0) {
          ultBlastTimer -= dt;
          ultBeamMesh.visible = true;
          if (!ultBlastDealtDamage) {
            ultBlastDealtDamage = true;
            const distFromUlt = Math.hypot(player.pos.x - ultTargetPos.x, player.pos.z - ultTargetPos.z);
            if (distFromUlt <= 3.5) {
              applyEnemyHit(true, "ENEMY ULT HIT — ELIMINATED");
            }
          }
          if (ultBlastTimer <= 0) {
            ultBeamMesh.visible = false;
            setEnemyUltState("CHARGING");
          }
        }

        for (const b of bots) {
          b.x += b.vx * dt;
          if (b.x <= b.minX || b.x >= b.maxX) {
            b.vx *= -1;
            b.x = THREE.MathUtils.clamp(b.x, b.minX, b.maxX);
          }
          b.group.position.x = b.x;

          if (b.hitFlash > 0) {
            b.hitFlash -= dt;
            if (b.hitFlash <= 0) {
              b.bodyMat.color.set("#991b1b");
              b.headMat.color.set(
                b.flashed ? "#fef08a" : b.scanned ? "#facc15" : "#ff4655"
              );
            }
          }

          b.fireTimer -= dt;
          if (b.fireTimer <= 0 && gameRef.current.isPlaying) {
            b.fireTimer = b.fireInterval + Math.random() * 1.4;

            const botOrigin = new THREE.Vector3(b.x, 1.45, b.z);
            const playerTarget = player.pos.clone();

            let blockedBySmoke = false;
            if (smokeMesh.visible) {
              const seg = new THREE.Line3(botOrigin, playerTarget);
              const closestPt = new THREE.Vector3();
              seg.closestPointToPoint(smokeMesh.position, true, closestPt);
              if (closestPt.distanceTo(smokeMesh.position) < 2.35) {
                blockedBySmoke = true;
              }
            }

            if (!blockedBySmoke) {
              const isMoving = Math.abs(player.pos.x) > 0.4 || !player.onGround;
              const hitChance = player.crouching ? 0.14 : isMoving ? 0.18 : 0.25;
              const didHit = Math.random() < hitChance;

              const missOffset = new THREE.Vector3(
                (Math.random() > 0.5 ? 1 : -1) * (1.5 + Math.random() * 2.2),
                -0.4 + Math.random() * 1.6,
                (Math.random() - 0.5) * 1.5
              );
              const endTracer = didHit ? playerTarget : playerTarget.clone().add(missOffset);

              const eArr = enemyTracerGeo.attributes.position.array;
              eArr[0] = botOrigin.x;
              eArr[1] = botOrigin.y;
              eArr[2] = botOrigin.z;
              eArr[3] = endTracer.x;
              eArr[4] = endTracer.y;
              eArr[5] = endTracer.z;
              enemyTracerGeo.attributes.position.needsUpdate = true;
              enemyTracerLine.visible = true;
              enemyTracerTimer = 0.13;

              if (didHit) {
                const isEnemyHeadshot = Math.random() < 0.2;
                applyEnemyHit(isEnemyHeadshot);
              }
            }
          }
        }
      }

      radarAccum += dt;
      if (radarAccum >= 0.08) {
        radarAccum = 0;
        setRadarState({
          player: { x: player.pos.x, z: player.pos.z },
          ally: { x: allyGroup.position.x, z: allyGroup.position.z },
          bots: bots.map((b) => ({ id: b.id, x: b.x, z: b.z })),
        });
      }

      if (playerUltVisualTimer > 0) {
        playerUltVisualTimer -= dt;
        playerUltBeam.visible = true;
        if (playerUltVisualTimer <= 0) playerUltBeam.visible = false;
      }

      if (smokeTimer > 0) {
        smokeTimer -= dt;
        smokeMesh.visible = true;
        if (smokeTimer <= 0) smokeMesh.visible = false;
      }

      if (pulseTimer > 0) {
        pulseTimer -= dt;
        const scale = 1 + (0.65 - pulseTimer) * 14;
        pulseMesh.scale.setScalar(scale);
        pulseMesh.visible = true;
        if (pulseTimer <= 0) pulseMesh.visible = false;
      }

      if (enemyTracerTimer > 0) {
        enemyTracerTimer -= dt;
        enemyTracerLine.visible = true;
      } else {
        enemyTracerLine.visible = false;
      }

      const euler = new THREE.Euler(player.pitch + player.recoil * 0.004, player.yaw, 0, "YXZ");
      camera.quaternion.setFromEuler(euler);
      camera.position.copy(player.pos);

      if (tracerTimer > 0) {
        tracerTimer -= dt;
        tracerLine.visible = true;
      } else {
        tracerLine.visible = false;
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("mousedown", onMouseDown);
      renderer.dispose();
    };
  }, []);

  const accuracy = shots > 0 ? Math.round((hits / shots) * 100) : 100;
  const playerRadarPos = toMinimapPct(radarState.player.x, radarState.player.z);
  const allyRadarPos = toMinimapPct(radarState.ally.x, radarState.ally.z);

  return (
    <div className="mt-6 pt-5 border-t border-slate-800/90 space-y-4">
      {/* MULTIPLAYER LOBBY & SQUAD BAR */}
      <div className="bg-[#090b10]/85 border border-slate-800 p-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-mono tracking-widest text-[#00f0ff] uppercase">
            LOBBY MODE:
          </span>
          <button
            type="button"
            onClick={() => setMatchMode("MULTIPLAYER")}
            className={`px-2.5 py-1 text-[10px] font-mono uppercase border transition cursor-pointer ${
              matchMode === "MULTIPLAYER"
                ? "bg-[#00f0ff]/20 border-[#00f0ff] text-[#00f0ff] font-bold"
                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            MULTIPLAYER SQUAD
          </button>
          <button
            type="button"
            onClick={() => setMatchMode("SOLO")}
            className={`px-2.5 py-1 text-[10px] font-mono uppercase border transition cursor-pointer ${
              matchMode === "SOLO"
                ? "bg-[#ff4655]/20 border-[#ff4655] text-white font-bold"
                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            SOLO DRILL
          </button>
          <span className="text-[10px] font-mono text-amber-300 px-2 py-0.5 border border-amber-400/30 bg-amber-400/10">
            ROOM: {roomCode}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
          {squadMembers.map((m, idx) => (
            <span
              key={idx}
              className="px-2 py-1 bg-slate-900/90 border border-slate-800 text-slate-300"
            >
              <strong className={idx === 0 ? "text-[#00f0ff]" : "text-emerald-400"}>
                {m.name}
              </strong>{" "}
              · {m.agent} · {m.status}
            </span>
          ))}
          <button
            type="button"
            onClick={() =>
              setRoomCode(`VNG-${Math.floor(100 + Math.random() * 900)}`)
            }
            className="px-2 py-1 text-[10px] border border-slate-700 text-slate-300 hover:border-slate-500 cursor-pointer"
          >
            NEW CODE
          </button>
        </div>
      </div>

      {/* BUY MENU SENJATA & ARMOR/HEAL */}
      <div className="bg-[#090b10]/85 border border-slate-800 p-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-mono tracking-widest text-[#00f0ff] uppercase">
            TACTICAL BUY MENU // ARSENAL &amp; ARMOR ({hasArmor ? "150 HP ARMOR" : "100 HP BASE"})
          </span>
          <span className="text-xs font-mono font-bold text-amber-300">
            CREDITS: {credits} CRED
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {WEAPONS_3D.map((w) => {
            const isEquipped = w.id === selectedWeaponId;
            const isOwned = ownedWeapons.includes(w.id);
            const canAfford = credits >= w.cost;

            return (
              <button
                key={w.id}
                type="button"
                onClick={() => handleBuyOrEquipWeapon(w)}
                className={`text-left p-2.5 border transition cursor-pointer ${
                  isEquipped
                    ? "bg-[#ff4655]/20 border-[#ff4655] text-white"
                    : isOwned
                    ? "bg-slate-900/90 border-slate-700 text-slate-200 hover:border-slate-500"
                    : canAfford
                    ? "bg-slate-950 border-slate-800 text-slate-300 hover:border-[#00f0ff]/60"
                    : "bg-slate-950/50 border-slate-900 text-slate-600"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono font-bold">
                  <span>{w.name}</span>
                  <span className={isEquipped ? "text-[#ff4655]" : "text-amber-300"}>
                    {isEquipped ? "EQUIPPED" : isOwned ? "OWNED" : `${w.cost} C`}
                  </span>
                </div>
                <p className="text-[10px] font-mono text-slate-400 mt-0.5">
                  {w.category} · MAG {w.magSize} · HS +{w.hsPts}
                </p>
                <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">{w.desc}</p>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={handleBuyArmor}
            disabled={hasArmor || credits < 1000}
            className={`px-2.5 py-1 text-[10px] font-mono uppercase border transition ${
              hasArmor || credits < 1000
                ? "bg-slate-900/50 border-slate-800 text-slate-600 cursor-not-allowed"
                : "bg-cyan-500/15 border-cyan-400 text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
            }`}
          >
            {hasArmor ? "ARMOR ACTIVE (150 HP)" : "BUY ARMOR → 150 HP (1000 CRED)"}
          </button>
          <button
            type="button"
            onClick={handleBuyHeal}
            disabled={hp >= maxHp || credits < 500}
            className={`px-2.5 py-1 text-[10px] font-mono uppercase border transition ${
              hp >= maxHp || credits < 500
                ? "bg-slate-900/50 border-slate-800 text-slate-600 cursor-not-allowed"
                : "bg-emerald-500/15 border-emerald-400 text-emerald-200 hover:bg-emerald-500/25 cursor-pointer"
            }`}
          >
            MEDKIT FULL HP ({maxHp}) (500 CRED)
          </button>
        </div>
      </div>

      {/* Pilihan 6 Map 3D & 8 Agent 3D */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 bg-[#090b10]/70 border border-slate-800/90 p-3">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase block mb-1.5">
            3D MAP SELECTION (6 MAPS)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {MAPS_3D.map((m) => {
              const active = m.id === selectedMapId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMapId(m.id)}
                  className={`px-2.5 py-1 text-[10px] font-mono uppercase border transition cursor-pointer ${
                    active
                      ? "bg-[#00f0ff]/20 border-[#00f0ff] text-[#00f0ff] font-bold"
                      : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {m.name}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase block mb-1.5">
            3D AGENT SELECTION (8 AGENTS)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {AGENTS_3D.map((ag) => {
              const active = ag.id === selectedAgentId;
              return (
                <button
                  key={ag.id}
                  type="button"
                  onClick={() => setSelectedAgentId(ag.id)}
                  className={`px-2.5 py-1 text-[10px] font-mono uppercase border transition cursor-pointer ${
                    active
                      ? "bg-[#ff4655]/20 border-[#ff4655] text-white font-bold"
                      : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {ag.name} · {ag.role}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Info Detail Ability [E], [Q], dan Ultimate [X] Agent Aktif */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#090b10]/85 border border-slate-800 p-3">
        <div className="border-l-2 border-orange-400 pl-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-bold text-orange-300">
              [{activeAgent.eAbility.key}] {activeAgent.eAbility.name}
            </span>
            <span className="text-[10px] text-slate-400">CD: {activeAgent.eAbility.cd}s</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">{activeAgent.eAbility.desc}</p>
        </div>

        <div className="border-l-2 border-yellow-300 pl-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-bold text-yellow-200">
              [{activeAgent.qAbility.key}] {activeAgent.qAbility.name}
            </span>
            <span className="text-[10px] text-slate-400">CD: {activeAgent.qAbility.cd}s</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">{activeAgent.qAbility.desc}</p>
        </div>

        <div className="border-l-2 border-[#00f0ff] pl-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-bold text-[#00f0ff]">
              [{activeAgent.ultAbility.key}] {activeAgent.ultAbility.name}
            </span>
            <span className="text-[10px] text-amber-300">ULT: {playerUlt}%</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">{activeAgent.ultAbility.desc}</p>
        </div>
      </div>

      {/* HUD Telemetry & Tombol Aksi */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#090b10]/90 border border-slate-800 p-3">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-[#00f0ff] uppercase block">
            {matchMode} · {activeWeapon.name} · {activeMap.name} · {activeAgent.name} ({activeAgent.role})
          </span>
          <div className="flex flex-wrap gap-3 sm:gap-4 text-xs font-mono mt-1">
            <span>
              HP:{" "}
              <strong className={hp <= 35 ? "text-[#ff4655]" : hasArmor ? "text-cyan-400" : "text-emerald-400"}>
                {hp}/{maxHp}
              </strong>
            </span>
            <span>
              YOUR ULT: <strong className="text-[#00f0ff]">{playerUlt}%</strong>
            </span>
            <span>
              ENEMY ULT:{" "}
              <strong
                className={
                  enemyUltState === "WARNING" || enemyUltState === "BLAST"
                    ? "text-[#ff4655] animate-pulse"
                    : "text-amber-300"
                }
              >
                {enemyUltState === "CHARGING" ? `${enemyUltCharge}%` : enemyUltState}
              </strong>
            </span>
            <span>
              TIME: <strong className="text-[#ff4655]">{timeLeft}s</strong>
            </span>
            <span>
              SCORE: <strong className="text-white">{score}</strong>
            </span>
            <span>
              AMMO:{" "}
              <strong className={isReloading ? "text-amber-400" : "text-emerald-400"}>
                {isReloading ? "RELOAD" : `${ammo}/${activeWeapon.magSize}`}
              </strong>
            </span>
            <span>
              LOG: <strong className="text-amber-300">{lastHitLabel}</strong>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isPlaying && (
            <>
              <button
                type="button"
                onClick={() => triggerAbilitySlot("E")}
                disabled={cdE > 0}
                className={`px-3 py-2 text-xs font-mono uppercase border transition ${
                  cdE > 0
                    ? "bg-slate-900/60 border-slate-800 text-slate-500 cursor-not-allowed"
                    : "bg-orange-500/20 border-orange-400 text-orange-200 font-bold hover:bg-orange-500/30 cursor-pointer"
                }`}
              >
                {cdE > 0 ? `[E] ${cdE}s` : `[E] ${activeAgent.eAbility.name}`}
              </button>
              <button
                type="button"
                onClick={() => triggerAbilitySlot("Q")}
                disabled={cdQ > 0}
                className={`px-3 py-2 text-xs font-mono uppercase border transition ${
                  cdQ > 0
                    ? "bg-slate-900/60 border-slate-800 text-slate-500 cursor-not-allowed"
                    : "bg-yellow-400/20 border-yellow-300 text-yellow-200 font-bold hover:bg-yellow-400/30 cursor-pointer"
                }`}
              >
                {cdQ > 0 ? `[Q] ${cdQ}s` : `[Q] ${activeAgent.qAbility.name}`}
              </button>
              <button
                type="button"
                onClick={handleTriggerUltimate}
                disabled={playerUlt < 100}
                className={`px-3 py-2 text-xs font-mono uppercase border transition ${
                  playerUlt < 100
                    ? "bg-slate-900/60 border-slate-800 text-slate-500 cursor-not-allowed"
                    : "bg-[#00f0ff]/25 border-[#00f0ff] text-[#00f0ff] font-bold hover:bg-[#00f0ff]/35 cursor-pointer"
                }`}
              >
                {playerUlt < 100 ? `[X] ULT ${playerUlt}%` : `[X] ${activeAgent.ultAbility.name}`}
              </button>
              <button
                type="button"
                onClick={() => setIsScoped((s) => !s)}
                className={`px-3 py-2 text-xs font-mono uppercase border transition cursor-pointer ${
                  isScoped
                    ? "bg-[#00f0ff]/20 border-[#00f0ff] text-[#00f0ff] font-bold"
                    : "bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500"
                }`}
              >
                {isScoped ? "SCOPE: ON" : "SCOPE: OFF"}
              </button>
              <button
                type="button"
                onClick={triggerReload}
                className="px-3 py-2 text-xs font-mono uppercase bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 transition cursor-pointer"
              >
                RELOAD [R]
              </button>
            </>
          )}
          <button
            type="button"
            onClick={startGame}
            className="px-4 py-2 bg-[#ff4655] hover:bg-[#ff5c69] text-white text-xs font-mono font-bold uppercase tracking-wider transition cursor-pointer"
          >
            {isPlaying ? "RESTART 3D" : "START 3D DRILL"}
          </button>
        </div>
      </div>

      {/* Arena 3D + Minimap Radar Pojok Kiri Atas */}
      <div
        onContextMenu={(e) => e.preventDefault()}
        className="relative h-[420px] w-full overflow-hidden border border-slate-800 bg-[#070a10] select-none"
      >
        <div ref={mountRef} className="h-full w-full" />

        {/* MINIMAP POJOK KIRI ATAS */}
        <div className="pointer-events-none absolute top-3 left-3 z-10 w-32 h-32 bg-[#090b10]/90 border border-[#00f0ff]/60 shadow-lg p-1.5">
          <div className="flex items-center justify-between text-[8px] font-mono text-[#00f0ff] uppercase mb-0.5">
            <span>RADAR</span>
            <span className="truncate max-w-[78px]">{activeMap.name.split(" ")[0]}</span>
          </div>
          <div className="relative w-full h-[102px] border border-slate-800/90 bg-[#05080e] overflow-hidden">
            {/* Obstacle map di radar */}
            {activeMap.obstacles.map((o, idx) => {
              const pos = toMinimapPct(o.x, o.z);
              return (
                <span
                  key={idx}
                  style={{
                    left: pos.left,
                    top: pos.top,
                    width: `${Math.max(8, (o.w / 26) * 100)}%`,
                    height: `${Math.max(6, (o.d / 26) * 100)}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 bg-slate-600/60 border border-slate-500/50"
                />
              );
            })}

            {/* Bot musuh (merah) */}
            {radarState.bots.map((b) => {
              const bPos = toMinimapPct(b.x, b.z);
              return (
                <span
                  key={b.id}
                  style={{ left: bPos.left, top: bPos.top }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#ff4655]"
                />
              );
            })}

            {/* Wingman / Ally (hijau/cyan) */}
            {matchMode === "MULTIPLAYER" && (
              <span
                style={{ left: allyRadarPos.left, top: allyRadarPos.top }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-400"
              />
            )}

            {/* Pemain (cyan terang) */}
            <span
              style={{ left: playerRadarPos.left, top: playerRadarPos.top }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#00f0ff] ring-2 ring-[#00f0ff]/40"
            />
          </div>
        </div>

        {flashOverlay && (
          <div className="pointer-events-none absolute inset-0 bg-yellow-100/80 transition-opacity duration-200" />
        )}

        {damageFlash && (
          <div className="pointer-events-none absolute inset-0 bg-[#ff4655]/35 border-4 border-[#ff4655]/70 transition-opacity duration-150" />
        )}

        {isPlaying && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div
              className={`relative flex items-center justify-center transition-all ${
                isScoped ? "w-14 h-14 rounded-full border border-[#00f0ff]/70" : "w-6 h-6"
              }`}
            >
              <span className="w-1 h-1 rounded-full bg-[#ff4655]" />
              <span className="absolute -top-2 w-[1.5px] h-2 bg-[#34d399]" />
              <span className="absolute -bottom-2 w-[1.5px] h-2 bg-[#34d399]" />
              <span className="absolute -left-2 h-[1.5px] w-2 bg-[#34d399]" />
              <span className="absolute -right-2 h-[1.5px] w-2 bg-[#34d399]" />
            </div>
            {bladeStormSec > 0 && (
              <span className="absolute bottom-4 px-3 py-1 bg-cyan-500/20 border border-[#00f0ff] text-[#00f0ff] text-[11px] font-mono font-bold">
                BLADE STORM: {bladeStormSec}s (+120 HIT)
              </span>
            )}
            {isReloading && (
              <span className="absolute mt-12 text-[11px] font-mono font-bold text-amber-400">
                RELOADING...
              </span>
            )}
            {enemyUltState === "WARNING" && (
              <span className="absolute top-5 px-3 py-1 bg-[#ff4655]/90 text-white text-[11px] font-mono font-bold uppercase tracking-wider">
                ⚠ ENEMY ORBITAL STRIKE — KELUAR DARI RING MERAH!
              </span>
            )}
          </div>
        )}

        {!isPlaying && (
          <div className="absolute inset-0 bg-[#090b10]/85 flex flex-col items-center justify-center gap-2 text-center p-4">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#ff4655]">
              3D FIRING RANGE // 8 AGENTS · MINIMAP RADAR · SQUAD CHAT
            </p>
            <h3 className="text-lg sm:text-xl font-black text-white uppercase">
              {endReason === "ELIMINATED"
                ? `TERELIMINASI — SKOR AKHIR: ${score} (ACC ${accuracy}%)`
                : endReason === "TIME_UP"
                ? `DRILL SELESAI — SKOR AKHIR: ${score} (ACC ${accuracy}%)`
                : "PILIH 1 DARI 8 AGENT, CEK RADAR KIRI ATAS, LALU START 3D DRILL"}
            </h3>
            <p className="text-xs text-slate-400 max-w-xl">
              Gunakan <strong className="text-orange-300">[E]</strong> &amp; <strong className="text-yellow-200">[Q]</strong> untuk ability, <strong className="text-[#00f0ff]">[X]</strong> untuk ulti agent aktif, pantau posisi di <strong className="text-[#00f0ff]">RADAR</strong> pojok kiri atas, dan kirim pesan tim di <strong className="text-emerald-400">SQUAD CHAT</strong> di bawah.
            </p>
          </div>
        )}
      </div>

      {/* SQUAD CHAT BOX */}
      <div className="bg-[#090b10]/85 border border-slate-800 p-3 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 uppercase">
          <span className="text-emerald-400 font-bold">SQUAD CHAT // ROOM {roomCode}</span>
          <span>SYNCED ACROSS TABS</span>
        </div>

        <div className="max-h-24 overflow-y-auto space-y-1 text-xs font-mono bg-slate-950/80 border border-slate-900 p-2">
          {chatMessages.map((msg) => (
            <div key={msg.id} className="text-slate-300">
              <strong className="text-[#00f0ff]">[{msg.sender}]:</strong> {msg.text}
            </div>
          ))}
        </div>

        <form onSubmit={handleSendChat} className="flex gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Ketik pesan squad (misal: smoke mid / ult siap)..."
            className="flex-1 bg-slate-950 border border-slate-800 focus:border-[#00f0ff] px-3 py-1.5 text-xs font-mono text-white outline-none"
          />
          <button
            type="submit"
            className="px-3.5 py-1.5 bg-[#00f0ff]/20 hover:bg-[#00f0ff]/30 border border-[#00f0ff] text-[#00f0ff] text-xs font-mono font-bold uppercase cursor-pointer"
          >
            SEND
          </button>
        </form>
      </div>
    </div>
  );
}

export default function VanguardHudOverview() {
  const [selectedMode, setSelectedMode] = useState("COMPETITIVE");

  const activeMode =
    TACTICAL_MODES.find((m) => m.id === selectedMode) || TACTICAL_MODES[0];

  return (
    <div className="bg-[#0f1923]/90 border border-slate-800 p-5 shadow-xl">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div>
          <p className="text-[11px] font-mono tracking-[0.2em] text-slate-400 uppercase">
            PROTOCOL STATUS // TACTICAL HUD
          </p>
          <h2 className="text-lg sm:text-xl font-black tracking-wide text-white uppercase mt-0.5">
            MATCH COMMAND &amp; SESSION OVERVIEW
          </h2>
        </div>

        {/* Selector Mode Tampilan */}
        <div className="flex flex-wrap gap-2">
          {TACTICAL_MODES.map((mode) => {
            const isSelected = mode.id === selectedMode;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setSelectedMode(mode.id)}
                className={`px-3 py-1.5 text-[11px] font-mono tracking-wider uppercase border transition cursor-pointer ${
                  isSelected
                    ? "bg-[#ff4655] border-[#ff4655] text-white font-bold"
                    : "bg-[#090b10] border-slate-800 text-slate-400 hover:text-white hover:border-slate-600"
                }`}
              >
                {mode.id.replace("_", " ")}
              </button>
            );
          })}
        </div>
      </div>

      {/* Ringkasan 3 Kartu Info Taktis */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div className="bg-[#090b10]/90 border border-slate-800 p-3.5">
          <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
            ACTIVE PROTOCOL
          </span>
          <p className="text-sm font-bold text-white mt-1">{activeMode.label}</p>
          <p className="text-xs text-slate-400 mt-1">{activeMode.note}</p>
        </div>

        <div className="bg-[#090b10]/90 border border-slate-800 p-3.5">
          <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
            SHARD / ROUTING
          </span>
          <p className="text-sm font-mono font-bold text-[#00f0ff] mt-1">
            {activeMode.region}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Telemetry sinkron dengan modul Counter, Objectives, dan Intel.
          </p>
        </div>

        <div className="bg-[#090b10]/90 border border-slate-800 p-3.5 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
              SYSTEM INTEGRITY
            </span>
            <div className="flex items-center justify-between mt-1">
              <span className="text-sm font-mono font-bold text-emerald-400">
                ● NOMINAL
              </span>
              <span
                className={`text-[10px] font-mono px-2 py-0.5 border ${activeMode.accent}`}
              >
                {activeMode.id}
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            Siap dipakai langsung di browser tanpa konfigurasi tambahan.
          </p>
        </div>
      </div>

      {/* Mini-Game 3D Firing Range */}
      <TacticalAimTrainer3D />
    </div>
  );
}