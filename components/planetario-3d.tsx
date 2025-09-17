
'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Play, Pause, RotateCcw, RotateCw, Info, Zap, Moon, 
  ZoomIn, ZoomOut, RotateCw as Reset, Navigation, 
  GraduationCap, BarChart3, Palette, Search, 
  Settings, Home, Target, Compass, Stars, Sparkles,
  Minus, Plus, Eye, EyeOff
} from 'lucide-react';
import { planetsData, sunData, type PlanetData } from '@/lib/planeta-data';

// Panel de información mejorado
function PanelInformacion({ selectedObject, onClose, onHide, educationMode }: {
  selectedObject: PlanetData | 'sun' | null;
  onClose: () => void;
  onHide?: () => void;
  educationMode?: boolean;
}) {
  if (!selectedObject) return null;
  
  const isSun = selectedObject === 'sun';
  const data = isSun ? sunData : selectedObject as PlanetData;
  
  const getEducationalFacts = (planetName: string) => {
    const facts: { [key: string]: string[] } = {
      'mercurio': [
        '🌡️ Variación extrema: -173°C a 427°C',
        '🚀 No tiene atmósfera protectora',
        '⚡ Día solar dura 176 días terrestres'
      ],
      'venus': [
        '🌋 Efecto invernadero extremo',
        '🔄 Rotación retrógrada (opuesta al resto)',
        '☁️ Lluvia de ácido sulfúrico'
      ],
      'tierra': [
        '🌊 70% de superficie cubierta por agua',
        '🛡️ Campo magnético protector',
        '🌱 Único planeta conocido con vida'
      ],
      'marte': [
        '🏔️ Volcán más grande: Monte Olimpo (22 km)',
        '❄️ Casquetes polares de hielo',
        '🤖 Presencia de rovers exploradores'
      ],
      'jupiter': [
        '🌪️ Gran Mancha Roja: tormenta de 400 años',
        '🛡️ Protege planetas internos de asteroides',
        '🌙 Tiene más de 95 satélites conocidos'
      ],
      'saturno': [
        '💍 Anillos visibles desde la Tierra',
        '🎈 Densidad menor que el agua',
        '🌙 Titán tiene atmósfera densa'
      ],
      'urano': [
        '🔄 Rotación lateral (98° de inclinación)',
        '❄️ Planeta más frío (-224°C)',
        '💎 Posible lluvia de diamantes'
      ],
      'neptuno': [
        '🌪️ Vientos de hasta 2,100 km/h',
        '🔵 Color azul por metano atmosférico',
        '🌙 Tritón orbita en dirección retrógrada'
      ],
      'pluton': [
        '💑 Sistema binario con Caronte',
        '🏔️ Montañas de hielo de agua',
        '🌌 Órbita excéntrica de 248 años'
      ]
    };
    return facts[planetName] || [];
  };
  
  return (
    <Card className={`absolute top-4 right-4 w-96 max-h-[85vh] overflow-y-auto backdrop-blur-sm`} style={{ backgroundColor: 'rgba(0, 0, 0, 0.9)', borderColor: 'rgba(255, 255, 255, 0.2)', color: '#FFFFFF' }}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            {isSun ? <Zap className="h-5 w-5 text-yellow-400" /> : <Info className="h-5 w-5" />}
            {data.displayName}
          </span>
          <div className="flex items-center gap-1">
            {onHide && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onHide} 
                className="text-white hover:text-gray-300 h-6 w-6 p-0"
                title="Ocultar Panel"
              >
                <EyeOff className="h-3 w-3" />
              </Button>
            )}
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClose} 
              className="text-white hover:text-gray-300 h-6 w-6 p-0"
              title="Cerrar"
            >
              ×
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isSun ? (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-300 mb-1">Radio</p>
                <p className="font-semibold">{data.radius.toLocaleString()} km</p>
                <p className="text-xs text-gray-400">109× el radio terrestre</p>
              </div>
              <div>
                <p className="text-sm text-gray-300 mb-1">Masa</p>
                <p className="font-semibold">1.989 × 10³⁰ kg</p>
                <p className="text-xs text-gray-400">333,000× la masa terrestre</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-300 mb-1">Temperatura</p>
              <p className="font-semibold">{data.temperature}</p>
              <p className="text-xs text-gray-400">Núcleo: ~15 millones °C</p>
            </div>
            <div>
              <p className="text-sm text-gray-300 mb-1">Composición</p>
              <p className="text-sm">{data.composition}</p>
            </div>
            {educationMode && (
              <div className="mt-4 p-3 bg-yellow-900/30 rounded-lg">
                <h4 className="font-semibold text-yellow-300 mb-2">🌟 Datos Fascinantes</h4>
                <ul className="text-xs space-y-1 text-yellow-100">
                  <li>• Convierte 4 millones de toneladas de masa en energía cada segundo</li>
                  <li>• Un rayo de luz tarda 8.3 minutos en llegar a la Tierra</li>
                  <li>• Su gravedad mantiene unidos todos los planetas del sistema</li>
                </ul>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-300 mb-1">Radio</p>
                <p className="font-semibold">{(data as PlanetData).radius.toLocaleString()} km</p>
                <p className="text-xs text-gray-400">
                  {((data as PlanetData).radius / 6371).toFixed(1)}× el radio terrestre
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-300 mb-1">Distancia al Sol</p>
                <p className="font-semibold">{(data as PlanetData).distanceFromSun.toLocaleString()} M km</p>
                <p className="text-xs text-gray-400">
                  {((data as PlanetData).distanceFromSun / 149.6).toFixed(1)} UA
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-300 mb-1">Período Orbital</p>
                <p className="font-semibold">{(data as PlanetData).orbitalPeriod.toLocaleString()} días</p>
                <p className="text-xs text-gray-400">
                  {((data as PlanetData).orbitalPeriod / 365.25).toFixed(1)} años terrestres
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-300 mb-1">Día (rotación)</p>
                <p className="font-semibold">{Math.abs((data as PlanetData).rotationPeriod).toFixed(1)} h</p>
                <p className="text-xs text-gray-400">
                  {(data as PlanetData).rotationPeriod < 0 ? 'Retrógrada' : 'Normal'}
                </p>
              </div>
            </div>
            
            <div>
              <p className="text-sm text-gray-300 mb-1">Temperatura</p>
              <p className="font-semibold">{(data as PlanetData).temperature}</p>
            </div>
            
            <div>
              <p className="text-sm text-gray-300 mb-1">Composición</p>
              <p className="text-sm">{(data as PlanetData).composition}</p>
            </div>
            
            {(data as PlanetData).rings && (data as PlanetData).rings!.length > 0 && (
              <div>
                <p className="text-sm text-gray-300 mb-2 flex items-center gap-1">
                  ⭕ Sistema de Anillos ({(data as PlanetData).rings!.length})
                </p>
                <div className="flex flex-wrap gap-1 mb-2">
                  {(data as PlanetData).rings!.map((ring, index) => (
                    <Badge key={index} variant="secondary" className="text-xs bg-white/10">
                      {ring.name}
                    </Badge>
                  ))}
                </div>
                {(data as PlanetData).tilt && (data as PlanetData).tilt! > 45 && (
                  <p className="text-xs text-yellow-300 mt-1">
                    ⚠️ Inclinación especial: {(data as PlanetData).tilt}°
                  </p>
                )}
              </div>
            )}

            {(data as PlanetData).moons.length > 0 && (
              <div>
                <p className="text-sm text-gray-300 mb-2 flex items-center gap-1">
                  <Moon className="h-4 w-4" />
                  Satélites Principales ({(data as PlanetData).moons.length})
                </p>
                <div className="flex flex-wrap gap-1">
                  {(data as PlanetData).moons.map((moon, index) => (
                    <Badge key={index} variant="secondary" className="text-xs bg-white/10">
                      {moon}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {educationMode && (
              <div className="mt-4 p-3 bg-blue-900/30 rounded-lg">
                <h4 className="font-semibold text-blue-300 mb-2">🧠 Datos Fascinantes</h4>
                <ul className="text-xs space-y-1 text-blue-100">
                  {getEducationalFacts((data as PlanetData).name).map((fact, index) => (
                    <li key={index}>• {fact}</li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

// Interfaz para planetas en Canvas
interface Planet {
  data: PlanetData;
  angle: number;
  rotationAngle: number;
  x: number;
  y: number;
  z: number;
}

// Funciones matemáticas para proyección 3D
const project3D = (x: number, y: number, z: number, distance: number) => {
  const perspective = distance / (distance + z);
  return {
    x: x * perspective,
    y: y * perspective,
    scale: perspective
  };
};

// Función helper para ajustar brillo de colores
const adjustBrightness = (color: string, amount: number): string => {
  // Extraer componentes RGB del color hex
  const hex = color.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  // Ajustar brillo
  const newR = Math.max(0, Math.min(255, r + amount));
  const newG = Math.max(0, Math.min(255, g + amount));
  const newB = Math.max(0, Math.min(255, b + amount));
  
  // Convertir de vuelta a hex
  return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
};



// Componente principal del Planetario 3D con Canvas
export default function Planetario3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [speed, setSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedObject, setSelectedObject] = useState<PlanetData | 'sun' | null>(null);
  const [rotation, setRotation] = useState({ x: -0.3, y: 0.5 });
  const [mouseDown, setMouseDown] = useState(false);
  const [lastMouse, setLastMouse] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  
  // Nuevos estados para funcionalidades avanzadas
  const [showTrajectories, setShowTrajectories] = useState(true);
  const [educationMode, setEducationMode] = useState(false);
  const [visualStyle, setVisualStyle] = useState<'realistic' | 'dark' | 'colorful' | 'minimalist' | 'neon'>('realistic');
  const [searchQuery, setSearchQuery] = useState('');
  const [showComparison, setShowComparison] = useState(false);
  const [selectedForComparison, setSelectedForComparison] = useState<PlanetData[]>([]);
  const [showControls, setShowControls] = useState(true);
  
  // Estados para nuevas mejoras
  const [starMovement, setStarMovement] = useState(true);
  const [shootingStars, setShootingStars] = useState(true);
  const [shootingStarSpeed, setShootingStarSpeed] = useState(1);
  const [starAnimationOffset, setStarAnimationOffset] = useState(0);
  const [shootingStarsArray, setShootingStarsArray] = useState<Array<{x: number, y: number, vx: number, vy: number, life: number}>>([]);
  
  // Estados para controlar visibilidad de paneles
  const [showInfoPanel, setShowInfoPanel] = useState(true);
  const [showRightPanel, setShowRightPanel] = useState(true);
  const [showNavigationPanel, setShowNavigationPanel] = useState(true);
  
  const planets = useRef<Planet[]>(
    planetsData.map((data, index) => ({
      data,
      angle: (index * Math.PI * 2) / planetsData.length + (Math.PI / 4), // Offset inicial para mejor vista
      rotationAngle: 0,
      x: 0,
      y: Math.sin(index * 0.2) * 10, // Ligera variación en Y para efecto 3D
      z: 0
    }))
  );

  const handleSpeedChange = (delta: number) => {
    setSpeed(prev => Math.max(0.1, Math.min(5, prev + delta)));
  };

  // Nuevas funciones para herramientas avanzadas
  const navigateToPlanet = (planetName: string) => {
    if (planetName === 'sun') {
      setRotation({ x: -0.3, y: 0.5 });
      setZoom(1);
      setSelectedObject('sun');
    } else {
      const planet = planetsData.find(p => p.name === planetName);
      if (planet) {
        setSelectedObject(planet);
        // Ajustar vista hacia el planeta
        const planetIndex = planetsData.findIndex(p => p.name === planetName);
        const targetAngle = (planetIndex * Math.PI * 2) / planetsData.length;
        setRotation({ x: -0.3, y: targetAngle });
        setZoom(1.5);
      }
    }
  };

  const handleZoomIn = () => setZoom(prev => Math.min(3, prev + 0.3));
  const handleZoomOut = () => setZoom(prev => Math.max(0.3, prev - 0.3));
  const handleResetView = () => {
    setRotation({ x: -0.3, y: 0.5 });
    setZoom(1);
    setSelectedObject(null);
  };

  const filteredPlanets = planetsData.filter(planet =>
    planet.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    planet.moons.some(moon => moon.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const toggleComparison = (planet: PlanetData) => {
    setSelectedForComparison(prev => {
      const exists = prev.find(p => p.name === planet.name);
      if (exists) {
        return prev.filter(p => p.name !== planet.name);
      } else if (prev.length < 3) {
        return [...prev, planet];
      }
      return prev;
    });
  };

  const getVisualTheme = () => {
    switch (visualStyle) {
      case 'dark':
        return { 
          background: '#0a0a0a',
          starColor: '#E8E8E8',
          planetGlow: '#404040',
          textColor: '#F0F0F0',
          panelBg: 'bg-gray-900/95',
          panelBorder: 'border-gray-600/40',
          accentColor: '#6B7280',
          orbitOpacity: 0.6,
          planetBrightness: 0.9,
          glowIntensity: 0.8,
          shadowColor: '#1F2937'
        };
      case 'colorful':
        return { 
          background: '#1a0033',
          starColor: '#FFD700',
          planetGlow: '#FF1493',
          textColor: '#FFFFFF',
          panelBg: 'bg-purple-900/90',
          panelBorder: 'border-pink-400/50',
          accentColor: '#FF69B4',
          orbitOpacity: 0.9,
          planetBrightness: 1.3,
          glowIntensity: 1.4,
          shadowColor: '#8B5CF6'
        };
      case 'minimalist':
        return { 
          background: '#1c1c1c',
          starColor: '#D4D4D4',
          planetGlow: '#F5F5F5',
          textColor: '#E5E5E5',
          panelBg: 'bg-neutral-800/90',
          panelBorder: 'border-neutral-500/30',
          accentColor: '#A3A3A3',
          orbitOpacity: 0.4,
          planetBrightness: 0.85,
          glowIntensity: 0.6,
          shadowColor: '#525252'
        };
      case 'neon':
        return { 
          background: '#000012',
          starColor: '#00FFFF',
          planetGlow: '#00FF41',
          textColor: '#00FFFF',
          panelBg: 'bg-black/95',
          panelBorder: 'border-cyan-400/60',
          accentColor: '#00FFD4',
          orbitOpacity: 1.0,
          planetBrightness: 1.5,
          glowIntensity: 2.0,
          shadowColor: '#00FFD4'
        };
      default: // realistic
        return { 
          background: '#000015',
          starColor: '#FFFFFF',
          planetGlow: '#4A90E2',
          textColor: '#FFFFFF',
          panelBg: 'bg-black/90',
          panelBorder: 'border-white/20',
          accentColor: '#4A90E2',
          orbitOpacity: 0.7,
          planetBrightness: 1.0,
          glowIntensity: 1.0,
          shadowColor: '#4A90E2'
        };
    }
  };

  const handleCanvasClick = useCallback((event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left - canvas.width / 2;
    const y = event.clientY - rect.top - canvas.height / 2;
    
    // Verificar si se hizo clic en el sol
    const sunProjected = project3D(0, 0, 0, 500);
    const sunDistance = Math.sqrt((x - sunProjected.x) ** 2 + (y - sunProjected.y) ** 2);
    if (sunDistance < 40 * sunProjected.scale * zoom) {
      setSelectedObject('sun');
      return;
    }

    // Verificar si se hizo clic en algún planeta
    for (const planet of planets.current) {
      const projected = project3D(planet.x, planet.y, planet.z, 500);
      const distance = Math.sqrt((x - projected.x * zoom) ** 2 + (y - projected.y * zoom) ** 2);
      const planetRadius = planet.data.scale * 3 * projected.scale * zoom;
      
      if (distance < planetRadius) {
        setSelectedObject(planet.data);
        return;
      }
    }
    
    setSelectedObject(null);
  }, [zoom]);

  const handleMouseDown = (event: React.MouseEvent<HTMLCanvasElement>) => {
    setMouseDown(true);
    setLastMouse({ x: event.clientX, y: event.clientY });
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (mouseDown) {
      const deltaX = event.clientX - lastMouse.x;
      const deltaY = event.clientY - lastMouse.y;
      
      setRotation(prev => ({
        x: prev.x + deltaY * 0.01,
        y: prev.y + deltaX * 0.01
      }));
      
      setLastMouse({ x: event.clientX, y: event.clientY });
    }
  };

  const handleMouseUp = () => {
    setMouseDown(false);
  };

  const handleWheel = (event: React.WheelEvent<HTMLCanvasElement>) => {
    event.preventDefault();
    const delta = -event.deltaY * 0.001;
    setZoom(prev => Math.max(0.3, Math.min(3, prev + delta)));
  };

  const drawStars = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const theme = getVisualTheme();
    
    // MEJORA: Estrellas con movimiento controlable y estilo adaptativo
    ctx.fillStyle = theme.starColor;
    for (let i = 0; i < 200; i++) {
      // Movimiento de estrellas si está habilitado
      const baseX = (i * 7 + 13) % width;
      const baseY = (i * 11 + 17) % height;
      
      let x = baseX;
      let y = baseY;
      
      if (starMovement) {
        x = baseX + Math.sin(starAnimationOffset * 0.001 + i * 0.1) * 2;
        y = baseY + Math.cos(starAnimationOffset * 0.001 + i * 0.15) * 2;
      }
      
      const opacity = Math.random() * 0.8 + 0.2;
      ctx.globalAlpha = opacity;
      
      // Diferentes tipos de estrellas según el estilo
      if (visualStyle === 'colorful') {
        // Estrellas coloridas y más grandes
        ctx.fillRect(x, y, 2, 2);
        if (Math.random() > 0.9) {
          ctx.fillStyle = '#FF69B4';
          ctx.fillRect(x-1, y, 3, 1);
          ctx.fillRect(x, y-1, 1, 3);
          ctx.fillStyle = theme.starColor;
        }
      } else if (visualStyle === 'neon') {
        // Estrellas neón brillantes
        ctx.shadowBlur = 3;
        ctx.shadowColor = theme.starColor;
        ctx.fillRect(x, y, 1, 1);
        if (Math.random() > 0.95) {
          ctx.fillRect(x-1, y, 3, 1);
          ctx.fillRect(x, y-1, 1, 3);
        }
        ctx.shadowBlur = 0;
      } else if (visualStyle === 'minimalist') {
        // Estrellas minimalistas simples
        ctx.globalAlpha = opacity * 0.6;
        ctx.fillRect(x, y, 1, 1);
      } else {
        // Estrellas normales para realistic y dark
        ctx.fillRect(x, y, 1, 1);
      }
    }
    
    // MEJORA: Estrellas fugaces controlables
    if (shootingStars) {
      drawShootingStars(ctx, width, height);
    }
    
    ctx.globalAlpha = 1;
  };

  const drawShootingStars = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    const theme = getVisualTheme();
    
    // Generar nuevas estrellas fugaces ocasionalmente
    if (Math.random() < 0.005 * shootingStarSpeed && shootingStarsArray.length < 5) {
      setShootingStarsArray(prev => [...prev, {
        x: Math.random() * width,
        y: 0,
        vx: (Math.random() - 0.5) * 4 * shootingStarSpeed,
        vy: Math.random() * 8 * shootingStarSpeed + 2,
        life: 1
      }]);
    }
    
    // Dibujar y actualizar estrellas fugaces
    setShootingStarsArray(prev => prev.map(star => ({
      ...star,
      x: star.x + star.vx,
      y: star.y + star.vy,
      life: star.life - 0.02 * shootingStarSpeed
    })).filter(star => star.life > 0 && star.x > -50 && star.x < width + 50 && star.y < height + 50));
    
    shootingStarsArray.forEach(star => {
      const gradient = ctx.createLinearGradient(
        star.x, star.y,
        star.x - star.vx * 3, star.y - star.vy * 3
      );
      gradient.addColorStop(0, `${theme.starColor}${Math.floor(star.life * 255).toString(16).padStart(2, '0')}`);
      gradient.addColorStop(1, `${theme.starColor}00`);
      
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(star.x, star.y);
      ctx.lineTo(star.x - star.vx * 3, star.y - star.vy * 3);
      ctx.stroke();
    });
  };

  const drawOrbit = (ctx: CanvasRenderingContext2D, radius: number, color: string, planetName: string) => {
    if (!showTrajectories) return;
    
    const theme = getVisualTheme();
    
    // Primera línea: línea principal de trayectoria adaptada al tema
    const isSelectedPlanet = selectedObject !== 'sun' && selectedObject?.name === planetName;
    const selectedColor = visualStyle === 'neon' ? theme.accentColor : '#FFD700';
    
    ctx.strokeStyle = isSelectedPlanet ? selectedColor : color;
    ctx.globalAlpha = isSelectedPlanet ? (theme.orbitOpacity * 1.3) : theme.orbitOpacity;
    ctx.lineWidth = isSelectedPlanet ? 5 : (visualStyle === 'minimalist' ? 2 : 3);
    ctx.setLineDash([]);
    
    // Efectos especiales por estilo
    if (visualStyle === 'neon' && isSelectedPlanet) {
      ctx.shadowBlur = 8;
      ctx.shadowColor = selectedColor;
    }
    
    ctx.beginPath();
    
    for (let i = 0; i <= 360; i += 1) {
      const angle = (i * Math.PI) / 180;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      
      // Aplicar rotación
      const rotatedX = x * Math.cos(rotation.y) - z * Math.sin(rotation.y);
      const rotatedZ = x * Math.sin(rotation.y) + z * Math.cos(rotation.y);
      const rotatedY = 0;
      
      const projected = project3D(rotatedX, rotatedY, rotatedZ, 500);
      
      if (i === 0) {
        ctx.moveTo(projected.x * zoom, projected.y * zoom);
      } else {
        ctx.lineTo(projected.x * zoom, projected.y * zoom);
      }
    }
    
    ctx.closePath();
    ctx.stroke();
    
    // Segunda línea: efecto de resplandor adaptado al tema
    if (visualStyle !== 'minimalist') {
      ctx.globalAlpha = isSelectedPlanet ? (theme.orbitOpacity * 0.6) : (theme.orbitOpacity * 0.4);
      ctx.strokeStyle = isSelectedPlanet ? selectedColor : `${color}88`;
      ctx.lineWidth = isSelectedPlanet ? (visualStyle === 'neon' ? 15 : 10) : 6;
      ctx.stroke();
    }
    
    // Limpiar efectos
    ctx.shadowBlur = 0;
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  };

  const drawPlanetRings = (ctx: CanvasRenderingContext2D, planet: Planet, screenX: number, screenY: number, scale: number) => {
    if (!planet.data.rings || scale <= 0) return;
    
    const planetRadius = planet.data.scale * 3 * scale; // Radio visual del planeta
    const tilt = planet.data.tilt || 0;
    
    planet.data.rings.forEach(ring => {
      // MEJORA: Hacer anillos que pasen por el medio del planeta con tamaño más reducido
      // Calcular radios basados en el radio visual del planeta (no el real)
      let innerRadius = planetRadius * 0.9; // Los anillos empiezan más cerca del planeta
      let outerRadius = planetRadius * 1.4; // Tamaño más reducido pero visibles
      
      // Para anillos múltiples, crear capas
      const ringIndex = planet.data.rings?.indexOf(ring) ?? 0;
      const spacing = (outerRadius - innerRadius) / (planet.data.rings?.length ?? 1);
      innerRadius = innerRadius + (ringIndex * spacing * 0.7);
      outerRadius = innerRadius + spacing * 1.3;
      
      // Asegurar visibilidad mínima
      if (outerRadius < 2) return;
      
      ctx.save();
      ctx.translate(screenX, screenY);
      
      // Aplicar inclinación especial (especialmente para Urano)
      if (tilt !== 0) {
        ctx.rotate((tilt * Math.PI) / 180);
      }
      
      try {
        // MEJORA: Crear anillo que pase por el medio del planeta con mejor gradiente
        const gradient = ctx.createRadialGradient(0, 0, innerRadius, 0, 0, outerRadius);
        gradient.addColorStop(0, `${ring.color}00`);
        gradient.addColorStop(0.2, `${ring.color}${Math.floor(ring.opacity * 0.8 * 255).toString(16).padStart(2, '0')}`);
        gradient.addColorStop(0.5, `${ring.color}${Math.floor(ring.opacity * 1.2 * 255).toString(16).padStart(2, '0')}`);
        gradient.addColorStop(0.8, `${ring.color}${Math.floor(ring.opacity * 0.6 * 255).toString(16).padStart(2, '0')}`);
        gradient.addColorStop(1, `${ring.color}00`);
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, outerRadius, 0, Math.PI * 2);
        ctx.arc(0, 0, innerRadius, 0, Math.PI * 2, true);
        ctx.fill();
        
        // MEJORA: Borde del anillo más visible y detallado
        ctx.strokeStyle = ring.color;
        ctx.globalAlpha = Math.max(0.2, ring.opacity * 0.8);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, innerRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, outerRadius, 0, Math.PI * 2);
        ctx.stroke();
        
        // Agregar líneas de textura en el anillo para mayor realismo
        ctx.globalAlpha = Math.max(0.1, ring.opacity * 0.3);
        ctx.lineWidth = 0.5;
        for (let i = 0; i < 8; i++) {
          const midRadius = (innerRadius + outerRadius) / 2 + (Math.random() - 0.5) * spacing * 0.3;
          ctx.beginPath();
          ctx.arc(0, 0, midRadius, 0, Math.PI * 2);
          ctx.stroke();
        }
        
        ctx.globalAlpha = 1;
      } catch (error) {
        // Manejo seguro de errores de canvas
        console.warn('Error dibujando anillo:', error);
      }
      
      ctx.restore();
    });
  };

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    const theme = getVisualTheme();
    
    // MEJORA: Actualizar animación de estrellas
    if (starMovement && isPlaying) {
      setStarAnimationOffset(prev => prev + speed);
    }
    
    // Limpiar canvas
    ctx.fillStyle = theme.background;
    ctx.fillRect(0, 0, width, height);
    
    // Dibujar estrellas
    drawStars(ctx, width, height);
    
    // Centrar el canvas
    ctx.save();
    ctx.translate(width / 2, height / 2);

    // Dibujar órbitas/trayectorias
    planetsData.forEach(planetData => {
      drawOrbit(ctx, planetData.orbitScale * 4, planetData.color, planetData.name);
    });

    // Actualizar y dibujar planetas
    planets.current.forEach(planet => {
      if (isPlaying) {
        const orbitSpeed = (speed * 0.01) / (planet.data.orbitalPeriod / 100);
        planet.angle += orbitSpeed;
        planet.rotationAngle += speed * 0.02;
      }

      // Calcular posición orbital
      const orbitRadius = planet.data.orbitScale * 4;
      const x = Math.cos(planet.angle) * orbitRadius;
      const z = Math.sin(planet.angle) * orbitRadius;
      const y = Math.sin(planet.angle * 0.1) * 5; // Ligera variación orbital en Y para efecto 3D

      // Aplicar rotación de la vista
      const rotatedX = x * Math.cos(rotation.y) - z * Math.sin(rotation.y);
      const rotatedZ = x * Math.sin(rotation.y) + z * Math.cos(rotation.y);
      const rotatedY = y * Math.cos(rotation.x) - rotatedZ * Math.sin(rotation.x);
      const finalZ = y * Math.sin(rotation.x) + rotatedZ * Math.cos(rotation.x);

      planet.x = rotatedX;
      planet.y = rotatedY;
      planet.z = finalZ;

      // Proyectar a 2D
      const projected = project3D(rotatedX, rotatedY, finalZ, 500);
      const screenX = projected.x * zoom;
      const screenY = projected.y * zoom;
      const scale = projected.scale * zoom;

      // Dibujar anillos del planeta (antes del planeta para que aparezcan detrás)
      drawPlanetRings(ctx, planet, screenX, screenY, scale);

      // Dibujar planeta con efectos temáticos mejorados
      const radius = Math.max(1, planet.data.scale * 3 * scale);
      const isSelected = selectedObject === planet.data;
      const planetTheme = getVisualTheme();
      
      // Solo dibujar si el radio es válido y visible
      if (radius > 0 && scale > 0) {
        ctx.save();
        
        // Crear gradiente radial adaptado al tema
        const gradient = ctx.createRadialGradient(
          screenX - radius * 0.3, screenY - radius * 0.3, 0,
          screenX, screenY, radius
        );
        
        // Gradiente basado en el color del planeta y tema
        const baseColor = planet.data.color;
        const brightnessFactor = planetTheme.planetBrightness;
        const lightColor = adjustBrightness(baseColor, 40 * brightnessFactor);
        const shadowColor = adjustBrightness(baseColor, -60 * brightnessFactor);
        
        gradient.addColorStop(0, lightColor); // Punto de luz
        gradient.addColorStop(0.6, baseColor); // Color base
        gradient.addColorStop(1, shadowColor); // Sombra
        
        ctx.fillStyle = gradient;
        
        // Efecto de selección adaptado al tema
        if (isSelected) {
          const selectedColor = visualStyle === 'neon' ? planetTheme.accentColor : '#FFD700';
          ctx.shadowBlur = 25 * planetTheme.glowIntensity;
          ctx.shadowColor = selectedColor;
          ctx.filter = `brightness(${1.2 * brightnessFactor})`;
        }
        
        // Efectos especiales por estilo
        if (visualStyle === 'neon') {
          ctx.shadowBlur = 8 * planetTheme.glowIntensity;
          ctx.shadowColor = planetTheme.planetGlow;
        } else if (visualStyle === 'colorful') {
          ctx.filter = `brightness(${brightnessFactor}) saturate(1.4)`;
        }
        
        // Dibujar el planeta
        ctx.beginPath();
        ctx.arc(screenX, screenY, radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Agregar brillo atmosférico adaptado al tema
        const atmosphereGradient = ctx.createRadialGradient(
          screenX, screenY, radius * 0.8,
          screenX, screenY, radius * (1.3 * planetTheme.glowIntensity)
        );
        atmosphereGradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
        
        const atmosphereColor = visualStyle === 'neon' ? planetTheme.planetGlow : baseColor;
        const atmosphereOpacity = Math.floor(30 * planetTheme.glowIntensity).toString(16).padStart(2, '0');
        atmosphereGradient.addColorStop(1, `${atmosphereColor}${atmosphereOpacity}`);
        
        if (planetTheme.glowIntensity > 0.5) {
          ctx.fillStyle = atmosphereGradient;
          ctx.beginPath();
          ctx.arc(screenX, screenY, radius * (1.3 * planetTheme.glowIntensity), 0, Math.PI * 2);
          ctx.fill();
        }
        
        ctx.restore();

        // Dibujar nombre del planeta con colores temáticos
        const selectedColor = visualStyle === 'neon' ? planetTheme.accentColor : '#FFD700';
        ctx.fillStyle = isSelected ? selectedColor : planetTheme.textColor;
        ctx.font = `${Math.max(8, 12 * scale)}px Arial`;
        ctx.textAlign = 'center';
        
        // Efectos de texto por estilo
        if (visualStyle === 'neon') {
          ctx.shadowBlur = 4;
          ctx.shadowColor = isSelected ? selectedColor : planetTheme.textColor;
        }
        
        ctx.fillText(planet.data.displayName, screenX, screenY - radius - 10);

        // Indicador de lunas con colores temáticos
        if (planet.data.moons.length > 0) {
          ctx.shadowBlur = 0;
          ctx.fillStyle = planetTheme.textColor;
          ctx.font = `${Math.max(6, 8 * scale)}px Arial`;
          ctx.fillText(`🌙 ${planet.data.moons.length}`, screenX, screenY + radius + 15);
        }
        
        ctx.shadowBlur = 0;
      }
    });

    // Dibujar el Sol con efectos temáticos
    const sunProjected = project3D(0, 0, 0, 500);
    const sunX = sunProjected.x * zoom;
    const sunY = sunProjected.y * zoom;
    const sunScale = sunProjected.scale * zoom;
    const sunRadius = Math.max(5, 30 * sunScale);
    const sunTheme = getVisualTheme();
    
    const isSunSelected = selectedObject === 'sun';
    
    // Solo dibujar si el Sol es visible
    if (sunRadius > 0 && sunScale > 0) {
      // Efecto de brillo del sol adaptado al tema
      const sunColor1 = visualStyle === 'neon' ? '#FFFF00' : '#FDB813';
      const sunColor2 = visualStyle === 'neon' ? '#00FFFF' : '#FF8C00';
      
      const gradient = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunRadius * 2 * sunTheme.glowIntensity);
      gradient.addColorStop(0, sunColor1);
      gradient.addColorStop(0.5, sunColor2);
      gradient.addColorStop(1, 'rgba(255, 140, 0, 0)');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunRadius * 2 * sunTheme.glowIntensity, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.fillStyle = sunColor1;
      
      // Efectos de selección adaptados al tema
      if (isSunSelected) {
        const selectedColor = visualStyle === 'neon' ? sunTheme.accentColor : '#FFD700';
        ctx.shadowBlur = 30 * sunTheme.glowIntensity;
        ctx.shadowColor = selectedColor;
      }
      
      // Efectos especiales por estilo
      if (visualStyle === 'neon') {
        ctx.shadowBlur = 15 * sunTheme.glowIntensity;
        ctx.shadowColor = sunColor1;
      }
      
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
      ctx.fill();
      
      // Dibujar nombre del Sol con colores temáticos
      ctx.shadowBlur = 0;
      const selectedColor = visualStyle === 'neon' ? sunTheme.accentColor : '#FFD700';
      ctx.fillStyle = isSunSelected ? selectedColor : (visualStyle === 'neon' ? sunTheme.textColor : sunColor1);
      ctx.font = `${Math.max(10, 16 * sunScale)}px Arial`;
      ctx.textAlign = 'center';
      
      if (visualStyle === 'neon') {
        ctx.shadowBlur = 4;
        ctx.shadowColor = ctx.fillStyle;
      }
      
      ctx.fillText('Sol', sunX, sunY - sunRadius - 15);
      ctx.shadowBlur = 0;
    }

    ctx.restore();

    animationRef.current = requestAnimationFrame(animate);
  }, [isPlaying, speed, rotation, zoom, selectedObject, showTrajectories, starMovement, shootingStars, shootingStarSpeed, visualStyle, starAnimationOffset, shootingStarsArray]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animate]);

  // Panel de Comparación de Planetas
  const ComparisonPanel = () => {
    if (!showComparison || selectedForComparison.length === 0) return null;
    
    return (
      <Card className="absolute top-4 left-1/2 transform -translate-x-1/2 w-96 max-h-[60vh] overflow-y-auto bg-black/90 backdrop-blur-sm border-white/20 text-white">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Comparación Planetaria ({selectedForComparison.length})
            </span>
            <Button variant="ghost" size="sm" onClick={() => setShowComparison(false)} className="text-white hover:text-gray-300">
              ×
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-3">
          <div className="space-y-3">
            {selectedForComparison.map((planet, index) => (
              <div key={planet.name} className="p-2 bg-white/10 rounded">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-sm">{planet.displayName}</h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleComparison(planet)}
                    className="text-red-400 hover:text-red-300 h-6 w-6 p-0"
                  >
                    ×
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>Radio: {planet.radius.toLocaleString()} km</div>
                  <div>Lunas: {planet.moons.length}</div>
                  <div>Período: {planet.orbitalPeriod} días</div>
                  <div>Temp: {planet.temperature}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  };

  // Panel de Navegación
  const NavigationPanel = () => (
    <Card className="absolute top-4 right-4 w-64 max-h-[80vh] overflow-y-auto bg-black/80 backdrop-blur-sm border-white/20 text-white">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-sm">
          <Compass className="h-4 w-4" />
          Navegación Rápida
        </CardTitle>
      </CardHeader>
      <CardContent className="p-3 space-y-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigateToPlanet('sun')}
          className="w-full text-left justify-start text-yellow-400 hover:text-yellow-300"
        >
          <Home className="h-3 w-3 mr-2" />
          Sol (Centro)
        </Button>
        {filteredPlanets.map((planet) => (
          <Button
            key={planet.name}
            variant="ghost"
            size="sm"
            onClick={() => navigateToPlanet(planet.name)}
            className={`w-full text-left justify-start hover:text-gray-300 ${
              selectedObject !== 'sun' && selectedObject?.name === planet.name ? 'text-yellow-400' : 'text-white'
            }`}
          >
            <Target className="h-3 w-3 mr-2" />
            {planet.displayName}
            {planet.moons.length > 0 && (
              <Badge variant="secondary" className="ml-auto text-xs bg-white/20">
                {planet.moons.length}🌙
              </Badge>
            )}
          </Button>
        ))}
      </CardContent>
    </Card>
  );

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Canvas 3D */}
      <canvas
        ref={canvasRef}
        className="cursor-move"
        onClick={handleCanvasClick}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      />
      
      {/* Panel de Herramientas Principal */}
      {showControls && (
        <Card className={`absolute bottom-4 left-4 ${getVisualTheme().panelBg} backdrop-blur-sm ${getVisualTheme().panelBorder}`} style={{ color: getVisualTheme().textColor }}>
          <CardContent className="p-4">
            <div className="space-y-4">
              {/* Controles de Reproducción */}
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="hover:text-gray-300"
                  style={{ color: getVisualTheme().textColor }}
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSpeedChange(-0.2)}
                  className="hover:text-gray-300"
                  style={{ color: getVisualTheme().textColor }}
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
                <div className="text-sm min-w-[60px] text-center" style={{ color: getVisualTheme().textColor }}>
                  {speed.toFixed(1)}x
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleSpeedChange(0.2)}
                  className="hover:text-gray-300"
                  style={{ color: getVisualTheme().textColor }}
                >
                  <RotateCw className="h-4 w-4" />
                </Button>
              </div>

              {/* Controles de Zoom */}
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleZoomOut}
                  className="text-white hover:text-gray-300"
                  title="Zoom Out"
                >
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleZoomIn}
                  className="text-white hover:text-gray-300"
                  title="Zoom In"
                >
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleResetView}
                  className="text-white hover:text-gray-300"
                  title="Reset Vista"
                >
                  <Reset className="h-4 w-4" />
                </Button>
                <div className="text-white text-xs">
                  {zoom.toFixed(1)}x
                </div>
              </div>

              {/* Herramientas Avanzadas */}
              <div className="flex items-center gap-2">
                <Button
                  variant={showTrajectories ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setShowTrajectories(!showTrajectories)}
                  className="text-white hover:text-gray-300"
                  title="Mostrar/Ocultar Trayectorias"
                >
                  <Navigation className="h-4 w-4" />
                </Button>
                <Button
                  variant={educationMode ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setEducationMode(!educationMode)}
                  className="text-white hover:text-gray-300"
                  title="Modo Educativo"
                >
                  <GraduationCap className="h-4 w-4" />
                </Button>
                <Button
                  variant={showComparison ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setShowComparison(!showComparison)}
                  className="text-white hover:text-gray-300"
                  title="Comparar Planetas"
                >
                  <BarChart3 className="h-4 w-4" />
                </Button>
              </div>

              {/* NUEVOS CONTROLES: Controles de Estrellas */}
              <div className="flex items-center gap-2">
                <Button
                  variant={starMovement ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setStarMovement(!starMovement)}
                  className="text-white hover:text-gray-300"
                  title="Movimiento de Estrellas"
                >
                  <Stars className="h-4 w-4" />
                </Button>
                <Button
                  variant={shootingStars ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setShootingStars(!shootingStars)}
                  className="text-white hover:text-gray-300"
                  title="Estrellas Fugaces"
                >
                  <Sparkles className="h-4 w-4" />
                </Button>
                {shootingStars && (
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShootingStarSpeed(Math.max(0.1, shootingStarSpeed - 0.2))}
                      className="text-white hover:text-gray-300 h-6 w-6 p-0"
                      title="Reducir Velocidad"
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <div className="text-white text-xs min-w-[30px] text-center">
                      {shootingStarSpeed.toFixed(1)}x
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShootingStarSpeed(Math.min(3, shootingStarSpeed + 0.2))}
                      className="text-white hover:text-gray-300 h-6 w-6 p-0"
                      title="Aumentar Velocidad"
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                )}
              </div>

              {/* Selector de Estilo Visual Mejorado */}
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4" style={{ color: getVisualTheme().accentColor }} />
                <Select value={visualStyle} onValueChange={(value) => setVisualStyle(value as 'realistic' | 'dark' | 'colorful' | 'minimalist' | 'neon')}>
                  <SelectTrigger className={`w-36 h-8 ${getVisualTheme().panelBg} ${getVisualTheme().panelBorder} text-xs`} style={{ color: getVisualTheme().textColor }}>
                    <SelectValue placeholder="Estilo" />
                  </SelectTrigger>
                  <SelectContent className={`${getVisualTheme().panelBg} ${getVisualTheme().panelBorder}`} style={{ color: getVisualTheme().textColor }}>
                    <SelectItem value="realistic">🌍 Realista</SelectItem>
                    <SelectItem value="dark">🌑 Oscuro</SelectItem>
                    <SelectItem value="colorful">🌈 Colorido</SelectItem>
                    <SelectItem value="minimalist">⚪ Minimalista</SelectItem>
                    <SelectItem value="neon">⚡ Neón</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Buscador */}
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-white" />
                <input
                  type="text"
                  placeholder="Buscar planetas o lunas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-black/50 border border-white/20 rounded px-2 py-1 text-white text-xs placeholder-gray-400 w-40"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Botón para ocultar/mostrar controles */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setShowControls(!showControls)}
        className="absolute bottom-4 left-80 text-white hover:text-gray-300 bg-black/50"
        title={showControls ? "Ocultar Controles" : "Mostrar Controles"}
      >
        <Settings className="h-4 w-4" />
      </Button>
      
      {/* Información del Sistema */}
      {showInfoPanel ? (
        <Card className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm border-white/20 text-white">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-sm">
              <span>🌌 Planetario 3D Avanzado</span>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setShowInfoPanel(false)} 
                className="text-white hover:text-gray-300 h-6 w-6 p-0"
                title="Ocultar Panel"
              >
                <EyeOff className="h-3 w-3" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-3 pt-0">
            <div className="text-xs space-y-1">
              <p>• Clic en planetas para información detallada</p>
              <p>• Arrastra para rotar • Rueda para zoom</p>
              <p>• Controla estrellas y efectos visuales</p>
              <p>• Cambia estilos visuales • Explora anillos mejorados</p>
              {educationMode && (
                <div className="mt-2 p-2 bg-blue-900/30 rounded text-yellow-200">
                  <p className="font-semibold">💡 Modo Educativo Activo</p>
                  <p>Información científica adicional disponible</p>
                </div>
              )}

              {starMovement && (
                <div className="mt-2 p-2 bg-purple-900/30 rounded text-purple-200">
                  <p className="font-semibold">✨ Estrellas en Movimiento</p>
                  <p>Fondo estrellado dinámico activo</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowInfoPanel(true)}
          className="absolute top-4 left-4 text-white hover:text-gray-300 bg-black/50 backdrop-blur-sm h-8 w-8 p-0"
          title="Mostrar Panel de Información"
        >
          <Eye className="h-4 w-4" />
        </Button>
      )}

      {/* Panel de información del planeta seleccionado */}
      {selectedObject && showRightPanel && (
        <PanelInformacion
          selectedObject={selectedObject}
          onClose={() => setSelectedObject(null)}
          onHide={() => setShowRightPanel(false)}
          educationMode={educationMode}
        />
      )}
      
      {/* Botón para mostrar/ocultar panel derecho cuando hay objeto seleccionado */}
      {selectedObject && !showRightPanel && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowRightPanel(true)}
          className="absolute top-4 right-4 text-white hover:text-gray-300 bg-black/50 backdrop-blur-sm h-8 w-8 p-0"
          title="Mostrar Panel de Información"
        >
          <Eye className="h-4 w-4" />
        </Button>
      )}

      {/* Botones de comparación flotantes */}
      {selectedObject && selectedObject !== 'sun' && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => toggleComparison(selectedObject as PlanetData)}
          className={`absolute top-20 right-80 text-white hover:text-gray-300 bg-black/50 ${
            selectedForComparison.find(p => p.name === (selectedObject as PlanetData).name) 
              ? 'border-yellow-400' 
              : ''
          }`}
          title="Agregar a Comparación"
        >
          <BarChart3 className="h-4 w-4" />
          {selectedForComparison.find(p => p.name === (selectedObject as PlanetData).name) ? '✓' : '+'}
        </Button>
      )}

      {/* Panel de Navegación Rápida */}
      {showNavigationPanel ? (
        <Card className="absolute top-4 right-80 w-64 bg-black/80 backdrop-blur-sm border-white/20 text-white">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2">
                <Compass className="h-4 w-4" />
                Navegación Rápida
              </span>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setShowNavigationPanel(false)} 
                className="text-white hover:text-gray-300 h-6 w-6 p-0"
                title="Ocultar Panel"
              >
                <EyeOff className="h-3 w-3" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-3 pt-0">
            <div className="space-y-1">
              {/* Sol */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigateToPlanet('sun')}
                className="w-full justify-start text-left text-yellow-300 hover:text-yellow-200 hover:bg-white/10 h-7 px-2"
              >
                <span className="flex items-center gap-2">
                  ☀️ Sol (Centro)
                </span>
              </Button>
              
              {/* Planetas */}
              {planetsData.map((planet) => (
                <Button
                  key={planet.name}
                  variant="ghost"
                  size="sm"
                  onClick={() => navigateToPlanet(planet.name)}
                  className="w-full justify-start text-left text-white hover:text-gray-200 hover:bg-white/10 h-7 px-2"
                >
                  <span className="flex items-center justify-between w-full">
                    <span>🪐 {planet.displayName}</span>
                    {planet.moons.length > 0 && (
                      <span className="text-xs text-gray-400">
                        {planet.moons.length}🌙
                      </span>
                    )}
                  </span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowNavigationPanel(true)}
          className="absolute top-4 right-80 text-white hover:text-gray-300 bg-black/50 backdrop-blur-sm h-8 w-8 p-0"
          title="Mostrar Panel de Navegación"
        >
          <Eye className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}
