import { ref } from "vue";

// State yang digunakan oleh Hero.vue
export const detectedOS = ref("Desktop");
export const osDetail = ref("64-bit Installer");
export const isMenuOpen = ref(false);

// Deteksi sistem operasi
export function detectUserDevice() {
  if (typeof navigator === "undefined") {
    return { name: "Desktop", detail: "macOS · Windows · Linux" };
  }

  const ua = navigator.userAgent || "";
  const platform =
    navigator.userAgentData?.platform || navigator.platform || "";
  const combined = `${platform} ${ua}`.toLowerCase();

  if (/android|iphone|ipad|ipod/.test(combined)) {
    return { name: "Desktop", detail: "macOS · Windows · Linux" };
  }

  if (combined.includes("mac")) {
    return {
      name: "macOS",
      detail: "Universal (Apple Silicon & Intel)",
    };
  }

  if (combined.includes("win")) {
    return {
      name: "Windows",
      detail: "Windows 10 / 11 (x64)",
    };
  }

  if (combined.includes("linux") || combined.includes("x11")) {
    return {
      name: "Linux",
      detail: "AppImage & .deb (x64)",
    };
  }

  return { name: "Desktop", detail: "macOS · Windows · Linux" };
}

// Pilihan download
export const downloadOptions = [
  {
    os: "macOS",
    file: "Ikazuchi-1.4.0-universal.dmg",
    meta: "macOS 12+ · 64 MB",
  },
  {
    os: "Windows",
    file: "Ikazuchi-Setup-1.4.0.exe",
    meta: "Windows 10/11 · 58 MB",
  },
  {
    os: "Linux",
    file: "Ikazuchi-1.4.0-x86_64.AppImage",
    meta: "Ubuntu / Fedora / Arch · 61 MB",
  },
];

// GeoJSON Kepulauan Indonesia dalam koordinat geografis [longitude, latitude]
const INDONESIA_GEOJSON = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "Sumatra" },
      geometry: {
        type: "MultiPolygon",
        coordinates: [
          // Daratan Utama Sumatra
          [
            [
              [95.32, 5.55],
              [96.3, 5.25],
              [97.45, 5.15],
              [98.1, 4.35],
              [98.7, 3.78],
              [99.8, 3.0],
              [100.7, 2.25],
              [101.45, 1.68],
              [102.35, 1.38],
              [103.3, 0.75],
              [103.65, 0.05],
              [104.45, -0.9],
              [104.85, -1.95],
              [105.55, -2.55],
              [105.92, -3.2],
              [105.88, -4.35],
              [105.82, -5.82],
              [105.28, -5.48],
              [104.55, -5.85],
              [103.85, -5.15],
              [102.9, -4.45],
              [102.25, -3.8],
              [101.25, -2.75],
              [100.65, -1.65],
              [100.32, -0.92],
              [99.85, 0.15],
              [99.15, 0.95],
              [98.78, 1.72],
              [97.95, 2.25],
              [97.25, 2.95],
              [96.65, 3.65],
              [96.05, 4.2],
              [95.45, 4.95],
              [95.32, 5.55],
            ],
          ],
          // Nias
          [
            [
              [97.12, 1.48],
              [97.78, 1.32],
              [97.9, 0.56],
              [97.32, 0.72],
              [97.12, 1.48],
            ],
          ],
          // Siberut (Mentawai)
          [
            [
              [98.6, -1.0],
              [99.22, -1.18],
              [99.32, -1.82],
              [98.75, -1.68],
              [98.6, -1.0],
            ],
          ],
          // Batam & Bintan (Kepulauan Riau)
          [
            [
              [103.85, 1.16],
              [104.2, 1.15],
              [104.16, 0.88],
              [103.88, 0.9],
              [103.85, 1.16],
            ],
          ],
          [
            [
              [104.26, 1.2],
              [104.7, 1.18],
              [104.64, 0.8],
              [104.24, 0.86],
              [104.26, 1.2],
            ],
          ],
          // Bangka
          [
            [
              [105.15, -2.05],
              [105.85, -1.52],
              [106.22, -2.15],
              [106.45, -2.95],
              [105.82, -3.05],
              [105.35, -2.48],
              [105.15, -2.05],
            ],
          ],
          // Belitung
          [
            [
              [107.55, -2.55],
              [108.26, -2.65],
              [108.2, -3.22],
              [107.6, -3.25],
              [107.55, -2.55],
            ],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Jawa & Madura" },
      geometry: {
        type: "MultiPolygon",
        coordinates: [
          // Pulau Jawa
          [
            [
              [105.25, -6.78],
              [105.85, -6.02],
              [106.15, -5.92],
              [106.85, -6.1],
              [107.62, -6.02],
              [108.38, -6.22],
              [108.58, -6.72],
              [109.25, -6.85],
              [110.4, -6.95],
              [110.72, -6.48],
              [111.55, -6.7],
              [112.15, -6.88],
              [112.75, -7.18],
              [113.2, -7.75],
              [114.0, -7.7],
              [114.48, -7.85],
              [114.55, -8.55],
              [114.1, -8.65],
              [113.35, -8.4],
              [112.45, -8.38],
              [111.15, -8.25],
              [110.2, -8.02],
              [109.05, -7.75],
              [107.75, -7.65],
              [106.55, -7.12],
              [105.52, -6.88],
              [105.25, -6.78],
            ],
          ],
          // Pulau Madura
          [
            [
              [112.7, -7.02],
              [113.95, -6.88],
              [114.14, -7.06],
              [113.52, -7.22],
              [112.75, -7.18],
              [112.7, -7.02],
            ],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Bali & Nusa Tenggara" },
      geometry: {
        type: "MultiPolygon",
        coordinates: [
          // Bali
          [
            [
              [114.43, -8.15],
              [115.12, -8.08],
              [115.68, -8.35],
              [115.4, -8.76],
              [114.65, -8.45],
              [114.43, -8.15],
            ],
          ],
          // Lombok
          [
            [
              [116.02, -8.32],
              [116.66, -8.25],
              [116.62, -8.86],
              [115.98, -8.84],
              [116.02, -8.32],
            ],
          ],
          // Sumbawa
          [
            [
              [116.82, -8.45],
              [117.6, -8.4],
              [118.02, -8.15],
              [119.12, -8.5],
              [119.05, -8.86],
              [117.7, -8.92],
              [116.85, -8.95],
              [116.82, -8.45],
            ],
          ],
          // Sumba
          [
            [
              [118.95, -9.55],
              [119.82, -9.4],
              [120.76, -9.9],
              [120.46, -10.3],
              [119.35, -9.95],
              [118.95, -9.55],
            ],
          ],
          // Flores
          [
            [
              [119.85, -8.48],
              [120.82, -8.3],
              [122.22, -8.48],
              [123.02, -8.32],
              [122.92, -8.72],
              [121.62, -8.86],
              [120.22, -8.86],
              [119.85, -8.48],
            ],
          ],
          // Lembata, Pantar & Alor
          [
            [
              [123.3, -8.34],
              [124.92, -8.18],
              [124.86, -8.46],
              [123.38, -8.56],
              [123.3, -8.34],
            ],
          ],
          // Timor Bagian Indonesia & Rote
          [
            [
              [123.48, -10.18],
              [124.22, -9.48],
              [125.0, -8.94],
              [125.12, -9.46],
              [124.78, -9.62],
              [123.75, -10.35],
              [123.48, -10.18],
            ],
          ],
          [
            [
              [122.8, -10.65],
              [123.35, -10.58],
              [123.22, -10.92],
              [122.75, -10.86],
              [122.8, -10.65],
            ],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Kalimantan" },
      geometry: {
        type: "MultiPolygon",
        coordinates: [
          // Daratan Kalimantan (batas wilayah Indonesia)
          [
            [
              [109.65, 2.08],
              [108.9, 1.32],
              [109.15, 0.0],
              [109.95, -1.2],
              [110.22, -2.95],
              [111.72, -3.15],
              [113.02, -3.35],
              [114.52, -3.65],
              [114.66, -4.16],
              [115.9, -3.76],
              [116.3, -3.3],
              [116.52, -2.1],
              [116.86, -1.3],
              [117.52, -0.5],
              [117.92, 0.45],
              [118.96, 1.0],
              [118.22, 1.86],
              [117.6, 3.0],
              [117.9, 4.15],
              [117.0, 4.32],
              [115.82, 4.2],
              [115.32, 3.5],
              [114.92, 2.7],
              [114.0, 1.7],
              [112.92, 1.4],
              [111.9, 0.96],
              [110.62, 1.15],
              [109.65, 2.08],
            ],
          ],
          // Pulau Laut (Kotabaru)
          [
            [
              [116.02, -3.3],
              [116.32, -3.35],
              [116.26, -4.06],
              [116.02, -4.02],
              [116.02, -3.3],
            ],
          ],
          // Pulau Tarakan & Bunyu
          [
            [
              [117.48, 3.45],
              [117.82, 3.45],
              [117.78, 3.22],
              [117.52, 3.24],
              [117.48, 3.45],
            ],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Sulawesi" },
      geometry: {
        type: "MultiPolygon",
        coordinates: [
          // Daratan Utama Sulawesi
          [
            [
              [125.16, 1.66],
              [124.3, 1.2],
              [123.02, 0.95],
              [121.6, 1.05],
              [120.7, 1.25],
              [119.92, 0.65],
              [119.75, -0.55],
              [119.32, -1.5],
              [118.85, -2.65],
              [118.96, -3.55],
              [119.55, -4.0],
              [119.4, -5.15],
              [119.46, -5.66],
              [120.26, -5.6],
              [120.36, -4.5],
              [120.26, -3.0],
              [121.1, -2.75],
              [121.52, -3.95],
              [122.15, -4.65],
              [122.8, -4.45],
              [122.65, -3.95],
              [122.15, -2.9],
              [121.72, -2.15],
              [122.52, -1.3],
              [123.36, -0.8],
              [122.5, -0.7],
              [121.5, -1.15],
              [120.75, -1.35],
              [120.1, -0.75],
              [120.5, 0.3],
              [122.0, 0.5],
              [123.2, 0.48],
              [124.5, 0.85],
              [125.16, 1.66],
            ],
          ],
          // Buton & Muna
          [
            [
              [122.4, -4.75],
              [123.16, -4.8],
              [123.06, -5.56],
              [122.55, -5.56],
              [122.4, -4.75],
            ],
          ],
          // Kepulauan Banggai & Sula
          [
            [
              [124.3, -1.84],
              [126.16, -1.78],
              [126.12, -2.06],
              [124.35, -2.06],
              [124.3, -1.84],
            ],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Maluku" },
      geometry: {
        type: "MultiPolygon",
        coordinates: [
          // Halmahera
          [
            [
              [127.8, 2.22],
              [128.05, 1.45],
              [128.66, 1.36],
              [128.02, 0.9],
              [128.86, 0.35],
              [128.1, 0.14],
              [128.0, -0.86],
              [127.6, -0.76],
              [127.45, 0.5],
              [127.55, 1.6],
              [127.8, 2.22],
            ],
          ],
          // Buru
          [
            [
              [126.0, -3.2],
              [127.16, -3.14],
              [127.1, -3.86],
              [126.15, -3.72],
              [126.0, -3.2],
            ],
          ],
          // Seram
          [
            [
              [127.9, -3.0],
              [129.42, -2.8],
              [130.82, -3.35],
              [130.72, -3.8],
              [129.0, -3.4],
              [127.95, -3.46],
              [127.9, -3.0],
            ],
          ],
          // Kepulauan Tanimbar (Yamdena)
          [
            [
              [131.05, -7.15],
              [131.66, -7.2],
              [131.42, -8.12],
              [130.9, -7.96],
              [131.05, -7.15],
            ],
          ],
          // Kepulauan Aru
          [
            [
              [134.15, -5.45],
              [134.82, -5.55],
              [134.62, -6.96],
              [134.05, -6.82],
              [134.15, -5.45],
            ],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: { name: "Papua" },
      geometry: {
        type: "MultiPolygon",
        coordinates: [
          // Daratan Utama Papua (wilayah Indonesia hingga 141° BT)
          [
            [
              [131.2, -0.9],
              [132.6, -0.5],
              [134.05, -0.85],
              [134.2, -2.0],
              [134.8, -3.1],
              [135.56, -3.36],
              [136.32, -2.2],
              [137.82, -1.6],
              [139.22, -1.9],
              [140.72, -2.5],
              [141.0, -2.6],
              [141.0, -6.3],
              [140.85, -6.8],
              [141.0, -7.3],
              [141.0, -9.12],
              [140.35, -8.46],
              [139.1, -8.2],
              [138.02, -8.2],
              [138.22, -7.2],
              [138.52, -6.1],
              [137.42, -5.2],
              [136.12, -4.6],
              [134.6, -4.1],
              [133.52, -3.7],
              [132.3, -2.95],
              [132.3, -2.35],
              [133.6, -2.25],
              [132.2, -1.7],
              [131.2, -0.9],
            ],
          ],
          // Waigeo (Raja Ampat)
          [
            [
              [130.25, -0.08],
              [131.32, -0.15],
              [131.26, -0.46],
              [130.35, -0.4],
              [130.25, -0.08],
            ],
          ],
          // Biak & Supiori
          [
            [
              [135.55, -0.75],
              [136.26, -1.15],
              [135.96, -1.26],
              [135.45, -0.9],
              [135.55, -0.75],
            ],
          ],
          // Yapen
          [
            [
              [135.45, -1.72],
              [136.86, -1.75],
              [136.76, -1.96],
              [135.5, -1.9],
              [135.45, -1.72],
            ],
          ],
        ],
      },
    },
  ],
};

// Bounding box geografis Indonesia untuk proyeksi & rasterisasi
const GEO_BOUNDS = {
  minLon: 94.8,
  maxLon: 141.3,
  minLat: -11.2,
  maxLat: 6.2,
};
const LON_SPAN = GEO_BOUNDS.maxLon - GEO_BOUNDS.minLon;
const LAT_SPAN = GEO_BOUNDS.maxLat - GEO_BOUNDS.minLat;
const GEO_ASPECT_RATIO = LON_SPAN / LAT_SPAN;

// Pre-kompilasi ring poligon beserta bounding box lokal untuk rasterisasi cepat
const COMPILED_POLYGONS = [];
for (const feature of INDONESIA_GEOJSON.features) {
  const { type, coordinates } = feature.geometry;
  const polygonList = type === "Polygon" ? [coordinates] : coordinates;

  for (const polygon of polygonList) {
    const outerRing = polygon[0];
    let minLon = Infinity;
    let maxLon = -Infinity;
    let minLat = Infinity;
    let maxLat = -Infinity;

    for (let i = 0; i < outerRing.length; i++) {
      const [lon, lat] = outerRing[i];
      if (lon < minLon) minLon = lon;
      if (lon > maxLon) maxLon = lon;
      if (lat < minLat) minLat = lat;
      if (lat > maxLat) maxLat = lat;
    }

    COMPILED_POLYGONS.push({
      ring: outerRing,
      minLon,
      maxLon,
      minLat,
      maxLat,
    });
  }
}

export function isPointInRing(lon, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];

    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function isIndonesiaLand(lon, lat) {
  if (
    lon < GEO_BOUNDS.minLon ||
    lon > GEO_BOUNDS.maxLon ||
    lat < GEO_BOUNDS.minLat ||
    lat > GEO_BOUNDS.maxLat
  ) {
    return false;
  }

  for (let i = 0; i < COMPILED_POLYGONS.length; i++) {
    const poly = COMPILED_POLYGONS[i];
    if (
      lon < poly.minLon ||
      lon > poly.maxLon ||
      lat < poly.minLat ||
      lat > poly.maxLat
    ) {
      continue;
    }
    if (isPointInRing(lon, lat, poly.ring)) return true;
  }
  return false;
}

let cleanupCanvas = null;

export function setupDottedMap(canvasRef, mapContainerRef, heroRef) {
  const canvas = canvasRef.value;
  const mapContainer = mapContainerRef.value;
  const hero = heroRef.value;
  if (!canvas || !mapContainer || !hero) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let dots = [];
  let rafId = null;

  const pointer = {
    x: -9999,
    y: -9999,
    active: false,
  };

  const startLoop = () => {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(render);
    }
  };

  const buildGrid = () => {
    const rect = mapContainer.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    if (width <= 0 || height <= 0) return;

    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isDesktop = window.innerWidth >= 1024;
    // Spacing lebih rapat dan ukuran dot lebih kecil untuk detail kepulauan
    const spacing = isDesktop ? 7 : width < 640 ? 5 : 7;
    const landRadius = isDesktop ? 2 : 1.05;
    const oceanRadius = isDesktop ? 1.05 : 1.45;

    // Area proyeksi peta Indonesia: kiri dominan di desktop, penuh proporsional di mobile
    let mapWidth;
    let mapHeight;
    let mapLeft;
    let mapTop;

    if (isDesktop) {
      mapWidth = Math.min(width * 0.78, 1250);
      mapHeight = mapWidth / GEO_ASPECT_RATIO;

      const maxAvailableHeight = height * 0.95;

      if (mapHeight > maxAvailableHeight) {
        mapHeight = maxAvailableHeight;
        mapWidth = mapHeight * GEO_ASPECT_RATIO;
      }

      mapLeft = width - mapWidth * 0.92;
      mapTop = (height - mapHeight) * 0.5;
    } else {
      const padX = 16;
      const padY = 12;
      const availW = Math.max(width - padX * 2, 100);
      const availH = Math.max(height - padY * 2, 60);

      mapWidth = availW;
      mapHeight = mapWidth / GEO_ASPECT_RATIO;

      if (mapHeight > availH) {
        mapHeight = availH;
        mapWidth = mapHeight * GEO_ASPECT_RATIO;
      }

      mapLeft = (width - mapWidth) / 2;
      mapTop = (height - mapHeight) / 2;
    }

    // Batas render horizontal di desktop agar tidak memproses area yang 100% ter-mask
    const maxRenderX = width;
    const cols = Math.floor(maxRenderX / spacing);
    const rows = Math.floor(height / spacing);
    const offsetX = isDesktop
      ? 8
      : (width - Math.floor(width / spacing) * spacing) / 2;
    const offsetY = (height - rows * spacing) / 2;

    dots = [];
    for (let r = 0; r <= rows; r++) {
      const y = offsetY + r * spacing;
      const lat = GEO_BOUNDS.maxLat - ((y - mapTop) / mapHeight) * LAT_SPAN;

      for (let c = 0; c <= cols; c++) {
        const x = offsetX + c * spacing;
        const lon = GEO_BOUNDS.minLon + ((x - mapLeft) / mapWidth) * LON_SPAN;
        const land = isIndonesiaLand(lon, lat);

        dots.push({
          x,
          y,
          land,
          baseRadius: land ? landRadius : oceanRadius,
          glow: 0,
          angle: 0, // sudut rotasi awal (0 = kotak tegak)
        });
      }
    }

    startLoop();
  };

  const render = () => {
    ctx.clearRect(0, 0, width, height);

    const hoverRadius = width < 640 ? 72 : 105;
    const activeDots = [];
    let hasMotion = pointer.active && !prefersReducedMotion;

    // Batch 1: Gambar seluruh dot laut statis dalam 1 draw call
    ctx.fillStyle = "rgba(161, 161, 170, 0.18)";
    ctx.beginPath();
    for (let i = 0; i < dots.length; i++) {
      const dot = dots[i];
      let targetGlow = 0;

      if (pointer.active && !prefersReducedMotion) {
        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < hoverRadius * hoverRadius) {
          const dist = Math.sqrt(distSq);
          const t = 1 - dist / hoverRadius;
          targetGlow = t * t;
        }
      }

      dot.glow += (targetGlow - dot.glow) * 0.18;

      // Putar kotak daratan saat hover, lalu kembalikan ke sudut kelipatan 90° saat lepas
      if (dot.land && !prefersReducedMotion) {
        if (targetGlow > 0.01) {
          dot.angle += 0.035 * (0.4 + dot.glow);
        } else if (dot.angle !== 0) {
          const nearestRightAngle =
            Math.round(dot.angle / (Math.PI / 2)) * (Math.PI / 2);
          dot.angle += (nearestRightAngle - dot.angle) * 0.14;

          if (Math.abs(nearestRightAngle - dot.angle) < 0.015) {
            dot.angle = 0;
          }
        }
      }

      const isAnimating = dot.glow > 0.015 || (dot.land && dot.angle !== 0);

      if (isAnimating) {
        hasMotion = true;
        activeDots.push(dot);
      } else {
        dot.glow = 0;
        if (!dot.land) {
          ctx.moveTo(dot.x + dot.baseRadius, dot.y);
          ctx.arc(dot.x, dot.y, dot.baseRadius, 0, Math.PI * 2);
        }
      }
    }
    ctx.fill();

    // Batch 2: Gambar seluruh KOTAK daratan Indonesia statis dalam 1 draw call
    ctx.fillStyle = "rgba(49, 65, 88, 0.56)";
    ctx.beginPath();
    for (let i = 0; i < dots.length; i++) {
      const dot = dots[i];
      if (dot.land && dot.glow === 0 && dot.angle === 0) {
        const half = dot.baseRadius;
        ctx.rect(dot.x - half, dot.y - half, half * 2, half * 2);
      }
    }
    ctx.fill();

    // Batch 3: Gambar dot/kotak yang sedang terpengaruh hover pointer
    for (let i = 0; i < activeDots.length; i++) {
      const dot = activeDots[i];
      const maxBoost = dot.land ? 1.75 : 0.95;
      const radius = dot.baseRadius + dot.glow * maxBoost;

      const baseGray = dot.land ? 113 : 161;
      const r = Math.round(baseGray + (124 - baseGray) * dot.glow);
      const g = Math.round(baseGray + (58 - baseGray) * dot.glow);
      const b = Math.round(baseGray + (237 - baseGray) * dot.glow);
      const alpha =
        (dot.land ? 0.56 : 0.18) + dot.glow * (dot.land ? 0.39 : 0.5);

      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;

      if (dot.land) {
        // Tambahkan offset 45° (Math.PI / 4) saat glow aktif agar langsung membentuk belah ketupat sambil berputar
        const size = radius * 2;
        const renderAngle = dot.angle + dot.glow * (Math.PI / 4);

        ctx.save();
        ctx.translate(dot.x, dot.y);
        ctx.rotate(renderAngle);
        ctx.fillRect(-radius, -radius, size, size);
        ctx.restore();
      } else {
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (hasMotion) {
      rafId = window.requestAnimationFrame(render);
    } else {
      rafId = null;
    }
  };

  const handlePointerMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
    startLoop();
  };

  const handlePointerLeave = () => {
    pointer.active = false;
    startLoop();
  };

  let resizeTimer = null;

  const handleResize = () => {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      buildGrid();
    }, 60);
  };

  const resizeObserver =
    typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(() => handleResize())
      : null;

  buildGrid();

  resizeObserver?.observe(mapContainer);

  hero.addEventListener("pointermove", handlePointerMove, {
    passive: true,
  });

  hero.addEventListener("pointerleave", handlePointerLeave, {
    passive: true,
  });

  window.addEventListener("resize", handleResize, {
    passive: true,
  });

  return () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
    }

    if (resizeTimer !== null) {
      window.clearTimeout(resizeTimer);
    }

    resizeObserver?.disconnect();

    hero.removeEventListener("pointermove", handlePointerMove);
    hero.removeEventListener("pointerleave", handlePointerLeave);
    window.removeEventListener("resize", handleResize);
  };
}
