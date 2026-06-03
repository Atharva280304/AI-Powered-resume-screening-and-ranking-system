export interface CarSpec {
  horsepower: number;
  zeroToSixty: number;
  topSpeed: number; // mph
  engine: string;
}

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  bodyStyle: 'Coupe' | 'Sedan' | 'SUV' | 'Convertible' | 'Hypercar';
  description: string;
  specs: CarSpec;
  colorHex: string; // Used for the 3D model color
}

export const cars: Car[] = [
  {
    id: 'porsche-911-gt3-rs',
    make: 'Porsche',
    model: '911 GT3 RS',
    year: 2024,
    price: 241300,
    bodyStyle: 'Coupe',
    description: 'The definitive track tool. A masterpiece of aerodynamic engineering and naturally aspirated flat-six perfection.',
    specs: {
      horsepower: 518,
      zeroToSixty: 3.0,
      topSpeed: 184,
      engine: '4.0L Flat-6',
    },
    colorHex: '#C52B2B', // Guards Red-ish
  },
  {
    id: 'ferrari-sf90-stradale',
    make: 'Ferrari',
    model: 'SF90 Stradale',
    year: 2024,
    price: 524000,
    bodyStyle: 'Coupe',
    description: 'Ferrari\'s first plug-in hybrid supercar, blending a twin-turbo V8 with three electric motors for mind-bending acceleration.',
    specs: {
      horsepower: 986,
      zeroToSixty: 2.0,
      topSpeed: 211,
      engine: '4.0L Twin-Turbo V8 Hybrid',
    },
    colorHex: '#FF2800', // Rosso Corsa
  },
  {
    id: 'lamborghini-revuelto',
    make: 'Lamborghini',
    model: 'Revuelto',
    year: 2024,
    price: 608358,
    bodyStyle: 'Hypercar',
    description: 'The first HPEV (High Performance Electrified Vehicle) hybrid super sports car, bringing the V12 into a new era.',
    specs: {
      horsepower: 1001,
      zeroToSixty: 2.5,
      topSpeed: 217,
      engine: '6.5L V12 Hybrid',
    },
    colorHex: '#ED7E18', // Arancio Borealis
  },
  {
    id: 'mclaren-750s',
    make: 'McLaren',
    model: '750S',
    year: 2024,
    price: 324000,
    bodyStyle: 'Coupe',
    description: 'Lighter, more powerful, and more engaging than the 720S. It is the lightest and most powerful series-production McLaren.',
    specs: {
      horsepower: 740,
      zeroToSixty: 2.7,
      topSpeed: 206,
      engine: '4.0L Twin-Turbo V8',
    },
    colorHex: '#FF8800', // Papaya Spark
  },
  {
    id: 'aston-martin-dbs-770',
    make: 'Aston Martin',
    model: 'DBS 770 Ultimate',
    year: 2023,
    price: 413640,
    bodyStyle: 'Coupe',
    description: 'The ultimate finale to the DBS bloodline. A ferocious, twin-turbo V12 grand tourer of unparalleled beauty.',
    specs: {
      horsepower: 759,
      zeroToSixty: 3.2,
      topSpeed: 211,
      engine: '5.2L Twin-Turbo V12',
    },
    colorHex: '#263430', // Aston Martin Racing Green
  },
  {
    id: 'mercedes-amg-one',
    make: 'Mercedes-AMG',
    model: 'ONE',
    year: 2023,
    price: 2720000,
    bodyStyle: 'Hypercar',
    description: 'Formula 1 technology for the road. The Project ONE brings the latest and most efficient hybrid racing technology directly from F1 to the streets.',
    specs: {
      horsepower: 1049,
      zeroToSixty: 2.9,
      topSpeed: 219,
      engine: '1.6L V6 Turbo Hybrid (F1-derived)',
    },
    colorHex: '#C0C0C0', // Silver
  }
];
