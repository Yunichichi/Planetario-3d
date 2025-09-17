
// Datos astronómicos de los planetas del sistema solar
export interface RingData {
  innerRadius: number; // en kilómetros desde el centro del planeta
  outerRadius: number; // en kilómetros desde el centro del planeta
  color: string; // color del anillo
  opacity: number; // opacidad del anillo (0-1)
  name: string; // nombre del anillo
}

export interface PlanetData {
  name: string;
  displayName: string;
  radius: number; // en kilómetros
  distanceFromSun: number; // en millones de kilómetros
  orbitalPeriod: number; // en días terrestres
  rotationPeriod: number; // en horas
  temperature: string;
  composition: string;
  moons: string[];
  texture: string;
  color: string;
  scale: number; // escala para visualización 3D
  orbitScale: number; // escala de órbita para visualización
  rings?: RingData[]; // anillos del planeta (opcional)
  tilt?: number; // inclinación axial en grados (para anillos de Urano)
}

export interface SunData {
  name: string;
  displayName: string;
  radius: number;
  temperature: string;
  composition: string;
  texture: string;
  scale: number;
}

export const sunData: SunData = {
  name: 'sol',
  displayName: 'Sol',
  radius: 696340,
  temperature: '5778 K (superficie)',
  composition: 'Hidrógeno (73%), Helio (25%), otros elementos (2%)',
  texture: '/textures/sol.jpg',
  scale: 8
};

export const planetsData: PlanetData[] = [
  {
    name: 'mercurio',
    displayName: 'Mercurio',
    radius: 2439.7,
    distanceFromSun: 57.9,
    orbitalPeriod: 88,
    rotationPeriod: 1407.6,
    temperature: '167°C (día), -173°C (noche)',
    composition: 'Núcleo de hierro, manto rocoso',
    moons: [],
    texture: '/textures/mercurio.jpg',
    color: '#8C7853',
    scale: 1.1,
    orbitScale: 15
  },
  {
    name: 'venus',
    displayName: 'Venus',
    radius: 6051.8,
    distanceFromSun: 108.2,
    orbitalPeriod: 225,
    rotationPeriod: -5832.5,
    temperature: '464°C (superficie)',
    composition: 'Núcleo de hierro, manto rocoso, atmósfera densa de CO₂',
    moons: [],
    texture: '/textures/venus.jpg',
    color: '#FFC649',
    scale: 2.6,
    orbitScale: 22
  },
  {
    name: 'tierra',
    displayName: 'Tierra',
    radius: 6371,
    distanceFromSun: 149.6,
    orbitalPeriod: 365.25,
    rotationPeriod: 24,
    temperature: '15°C (promedio global)',
    composition: 'Núcleo de hierro-níquel, manto rocoso, corteza continental/oceánica',
    moons: ['Luna'],
    texture: '/textures/tierra.jpg',
    color: '#6B93D6',
    scale: 2.8,
    orbitScale: 30
  },
  {
    name: 'marte',
    displayName: 'Marte',
    radius: 3389.5,
    distanceFromSun: 227.9,
    orbitalPeriod: 687,
    rotationPeriod: 24.6,
    temperature: '-65°C (promedio)',
    composition: 'Núcleo de hierro, manto rocoso, atmósfera tenue de CO₂',
    moons: ['Fobos', 'Deimos'],
    texture: '/textures/marte.jpg',
    color: '#CD5C5C',
    scale: 1.9,
    orbitScale: 40
  },
  {
    name: 'jupiter',
    displayName: 'Júpiter',
    radius: 69911,
    distanceFromSun: 778.5,
    orbitalPeriod: 4333,
    rotationPeriod: 9.9,
    temperature: '-110°C (nubes superiores)',
    composition: 'Hidrógeno (89%), Helio (10%), metano, amoníaco',
    moons: ['Ío', 'Europa', 'Ganimedes', 'Calisto', 'Metis', 'Adrastea', 'Amaltea', 'Thebe'],
    texture: '/textures/jupiter.jpg',
    color: '#D8CA9D',
    scale: 7.6,
    orbitScale: 65,
    rings: [
      { innerRadius: 89400, outerRadius: 123000, color: '#8B4513', opacity: 0.05, name: 'Halo Ring' },
      { innerRadius: 123000, outerRadius: 128940, color: '#A0522D', opacity: 0.08, name: 'Main Ring' },
      { innerRadius: 128940, outerRadius: 181350, color: '#8B4513', opacity: 0.03, name: 'Amalthea Gossamer' },
      { innerRadius: 181350, outerRadius: 221900, color: '#8B4513', opacity: 0.03, name: 'Thebe Gossamer' }
    ]
  },
  {
    name: 'saturno',
    displayName: 'Saturno',
    radius: 58232,
    distanceFromSun: 1432,
    orbitalPeriod: 10759,
    rotationPeriod: 10.7,
    temperature: '-140°C (nubes superiores)',
    composition: 'Hidrógeno (96%), Helio (3%), metano, amoníaco',
    moons: ['Titán', 'Encélado', 'Mimas', 'Rea', 'Dione', 'Tetis', 'Jápeto'],
    texture: '/textures/saturno.jpg',
    color: '#FAD5A5',
    scale: 6.2,
    orbitScale: 85,
    tilt: 26.73,
    rings: [
      { innerRadius: 74658, outerRadius: 91975, color: '#C0C0C0', opacity: 0.3, name: 'C Ring' },
      { innerRadius: 91975, outerRadius: 117507, color: '#E0E0E0', opacity: 0.8, name: 'B Ring' },
      { innerRadius: 122340, outerRadius: 136780, color: '#D0D0D0', opacity: 0.6, name: 'A Ring' },
      { innerRadius: 139826, outerRadius: 139826, color: '#F0F0F0', opacity: 0.4, name: 'F Ring' }
    ]
  },
  {
    name: 'urano',
    displayName: 'Urano',
    radius: 25362,
    distanceFromSun: 2867,
    orbitalPeriod: 30687,
    rotationPeriod: -17.2,
    temperature: '-195°C (nubes superiores)',
    composition: 'Agua, metano y hielo de amoníaco, atmósfera de H₂ y He',
    moons: ['Miranda', 'Ariel', 'Umbriel', 'Titania', 'Oberón'],
    texture: '/textures/urano.jpg',
    color: '#4FD0E3',
    scale: 3.9,
    orbitScale: 110,
    tilt: 98,
    rings: [
      { innerRadius: 41837, outerRadius: 41837, color: '#2F2F2F', opacity: 0.3, name: '6 Ring' },
      { innerRadius: 42234, outerRadius: 42234, color: '#2F2F2F', opacity: 0.3, name: '5 Ring' },
      { innerRadius: 44718, outerRadius: 44718, color: '#2F2F2F', opacity: 0.4, name: 'Alpha Ring' },
      { innerRadius: 45661, outerRadius: 45661, color: '#2F2F2F', opacity: 0.3, name: 'Beta Ring' },
      { innerRadius: 47627, outerRadius: 47627, color: '#2F2F2F', opacity: 0.3, name: 'Gamma Ring' },
      { innerRadius: 51149, outerRadius: 51149, color: '#2F2F2F', opacity: 0.5, name: 'Epsilon Ring' }
    ]
  },
  {
    name: 'neptuno',
    displayName: 'Neptuno',
    radius: 24622,
    distanceFromSun: 4515,
    orbitalPeriod: 60190,
    rotationPeriod: 16.1,
    temperature: '-200°C (nubes superiores)',
    composition: 'Agua, metano y hielo de amoníaco, atmósfera de H₂ y He',
    moons: ['Tritón', 'Nereid', 'Náyade', 'Talasa', 'Despina', 'Galatea'],
    texture: '/textures/neptuno.jpg',
    color: '#4B70DD',
    scale: 3.7,
    orbitScale: 135,
    rings: [
      { innerRadius: 41900, outerRadius: 43900, color: '#4A2C2A', opacity: 0.04, name: 'Galle Ring' },
      { innerRadius: 53200, outerRadius: 53313, color: '#4A2C2A', opacity: 0.06, name: 'Le Verrier Ring' },
      { innerRadius: 53200, outerRadius: 57200, color: '#4A2C2A', opacity: 0.04, name: 'Lassell Ring' },
      { innerRadius: 62933, outerRadius: 62948, color: '#6B4226', opacity: 0.12, name: 'Adams Ring' }
    ]
  },
  {
    name: 'pluton',
    displayName: 'Plutón (planeta enano)',
    radius: 1188.3,
    distanceFromSun: 5906,
    orbitalPeriod: 90497,
    rotationPeriod: 153.3,
    temperature: '-229°C (promedio)',
    composition: 'Núcleo rocoso, manto de hielo de agua, superficie de nitrógeno e hidrocarburos',
    moons: ['Charon', 'Styx', 'Nix', 'Kerberos', 'Hydra'],
    texture: '/textures/pluton.jpg',
    color: '#D4B896',
    scale: 1.1,
    orbitScale: 160
  }
];

export const moonData = {
  luna: {
    name: 'luna',
    displayName: 'Luna',
    radius: 1737.4,
    distanceFromPlanet: 384400,
    orbitalPeriod: 27.3,
    texture: '/textures/luna.jpg',
    scale: 0.5
  }
};
