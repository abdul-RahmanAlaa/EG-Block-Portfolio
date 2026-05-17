export interface Project {
  id: string;
  contractor: string;
  projectName: string;
  sector: 'residential' | 'commercial' | 'hospitality' | 'infrastructure' | 'mixed-use';
  location?: string;
}

export const projects: Project[] = [
  { id: 'p1', contractor: 'Solid Constructions', projectName: 'Palm Hills', sector: 'residential' },
  { id: 'p2', contractor: 'Solid Constructions', projectName: 'Seashell Hotel', sector: 'hospitality' },
  { id: 'p3', contractor: 'Solid Constructions', projectName: 'Hyde Park', sector: 'residential' },
  { id: 'p4', contractor: 'Solid Constructions', projectName: 'Wood Ville', sector: 'residential' },
  { id: 'p5', contractor: 'Hassan Allam Sons', projectName: 'Sodic October Plaza', sector: 'commercial' },
  { id: 'p6', contractor: 'Hassan Allam Sons', projectName: 'Swan Lake October', sector: 'residential' },
  { id: 'p7', contractor: 'Hassan Allam Sons', projectName: 'Sodic Beverly Hills', sector: 'residential' },
  { id: 'p8', contractor: 'Hassan Allam Sons', projectName: 'Hyper 1', sector: 'commercial' },
  { id: 'p9', contractor: 'Constructions & Design', projectName: 'Mövenpick Hotel', sector: 'hospitality' },
  { id: 'p10', contractor: 'Constructions & Design', projectName: 'Beverly Hills', sector: 'residential' },
  { id: 'p11', contractor: 'Constructions & Design', projectName: 'Sodic 34', sector: 'residential' },
  { id: 'p12', contractor: 'Arab Contractors', projectName: 'Al Fatah Al Alem Mosque', sector: 'infrastructure' },
  { id: 'p13', contractor: 'Mabany Real Estate', projectName: 'Medical City', sector: 'infrastructure' },
  { id: 'p14', contractor: 'Mabany Real Estate', projectName: 'Green 3 & Green 4', sector: 'residential' },
  { id: 'p15', contractor: 'Concrete Plus', projectName: 'Porto October', sector: 'mixed-use' },
  { id: 'p16', contractor: 'Concrete Plus', projectName: 'Porto New Cairo', sector: 'mixed-use' },
  { id: 'p17', contractor: 'Concrete Plus', projectName: 'Hyde Park', sector: 'residential' },
  { id: 'p18', contractor: 'AlSheafar', projectName: 'Mivida', sector: 'residential' },
  { id: 'p19', contractor: 'Detac', projectName: 'AlAhly United Bank', sector: 'commercial' },
  { id: 'p20', contractor: 'Rowad', projectName: 'Beverly Hills Mall', sector: 'commercial' },
  { id: 'p21', contractor: 'Genza', projectName: 'ElNile University', sector: 'infrastructure' },
  { id: 'p22', contractor: 'Redcon', projectName: 'Mivida', sector: 'residential' },
  { id: 'p23', contractor: 'UECC', projectName: 'ABC Bank', sector: 'commercial' },
  { id: 'p24', contractor: 'UECC', projectName: 'Palm Hills (October & New Cairo)', sector: 'residential' },
  { id: 'p25', contractor: 'AlShams', projectName: 'El Gezira Club', sector: 'commercial' },
  { id: 'p26', contractor: 'Sama for Construction', projectName: 'Al Asmrat', sector: 'residential' },
  { id: 'p27', contractor: 'Dorra', projectName: 'Palm Hills', sector: 'residential' },
  { id: 'p28', contractor: 'Dorra', projectName: 'Palm Park', sector: 'residential' },
  { id: 'p29', contractor: 'Dorra', projectName: 'Sodic Block 34', sector: 'residential' },
  { id: 'p30', contractor: 'Global', projectName: 'Beverly Hills', sector: 'residential' },
];

export const contractors = [
  'Solid Constructions',
  'Hassan Allam Sons',
  'Constructions & Design',
  'Arab Contractors',
  'Mabany Real Estate',
  'Concrete Plus',
  'AlSheafar',
  'Detac',
  'Rowad',
  'Genza',
  'Redcon',
  'UECC',
  'AlShams',
  'Sama for Construction',
  'Dorra',
  'Global',
];
