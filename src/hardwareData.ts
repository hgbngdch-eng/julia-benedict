export interface CPU {
  id: string;
  name: string;
  cores: number;
  threads: number;
  baseClock: number; // GHz
  boostClock: number; // GHz
  architecture: 'x86' | 'ARM';
  performanceScore: number; // Arbitrary score for comparison
  supportsInference: boolean; // Supports AVX2 or equivalent instructions
  isServer: boolean;
}

export interface RAM {
  id: string;
  name: string;
  type: 'DDR2' | 'DDR3' | 'DDR4' | 'DDR5' | 'LPDDR4' | 'LPDDR5';
  speed: number; // MHz
  isECC: boolean;
}

export interface Storage {
  id: string;
  name: string;
  type: 'HDD' | 'SSD' | 'NVMe';
  readSpeed: number; // MB/s
  writeSpeed: number; // MB/s
}

export const CPUS: CPU[] = [
  // High-End Modern
  { id: 'i9-13900k', name: 'Intel Core i9-13900K', cores: 24, threads: 32, baseClock: 3.0, boostClock: 5.8, architecture: 'x86', performanceScore: 60000, supportsInference: true, isServer: false },
  { id: 'r9-7950x', name: 'AMD Ryzen 9 7950X', cores: 16, threads: 32, baseClock: 4.5, boostClock: 5.7, architecture: 'x86', performanceScore: 63000, supportsInference: true, isServer: false },
  { id: 'i7-13700k', name: 'Intel Core i7-13700K', cores: 16, threads: 24, baseClock: 3.4, boostClock: 5.4, architecture: 'x86', performanceScore: 46000, supportsInference: true, isServer: false },
  { id: 'r7-7700x', name: 'AMD Ryzen 7 7700X', cores: 8, threads: 16, baseClock: 4.5, boostClock: 5.4, architecture: 'x86', performanceScore: 36000, supportsInference: true, isServer: false },
  
  // Mid-Range Modern
  { id: 'i5-13600k', name: 'Intel Core i5-13600K', cores: 14, threads: 20, baseClock: 3.5, boostClock: 5.1, architecture: 'x86', performanceScore: 38000, supportsInference: true, isServer: false },
  { id: 'r5-7600x', name: 'AMD Ryzen 5 7600X', cores: 6, threads: 12, baseClock: 4.7, boostClock: 5.3, architecture: 'x86', performanceScore: 28000, supportsInference: true, isServer: false },
  { id: 'i5-12400', name: 'Intel Core i5-12400', cores: 6, threads: 12, baseClock: 2.5, boostClock: 4.4, architecture: 'x86', performanceScore: 19500, supportsInference: true, isServer: false },
  { id: 'r5-5600x', name: 'AMD Ryzen 5 5600X', cores: 6, threads: 12, baseClock: 3.7, boostClock: 4.6, architecture: 'x86', performanceScore: 22000, supportsInference: true, isServer: false },
  
  // Entry-Level Modern
  { id: 'i3-12100', name: 'Intel Core i3-12100', cores: 4, threads: 8, baseClock: 3.3, boostClock: 4.3, architecture: 'x86', performanceScore: 14500, supportsInference: true, isServer: false },
  { id: 'r3-5300g', name: 'AMD Ryzen 3 5300G', cores: 4, threads: 8, baseClock: 4.0, boostClock: 4.2, architecture: 'x86', performanceScore: 13500, supportsInference: true, isServer: false },
  
  // Apple Silicon
  { id: 'apple-m2-ultra', name: 'Apple M2 Ultra', cores: 24, threads: 24, baseClock: 3.5, boostClock: 3.5, architecture: 'ARM', performanceScore: 41000, supportsInference: true, isServer: false },
  { id: 'apple-m2-max', name: 'Apple M2 Max', cores: 12, threads: 12, baseClock: 3.5, boostClock: 3.5, architecture: 'ARM', performanceScore: 22000, supportsInference: true, isServer: false },
  { id: 'apple-m2', name: 'Apple M2', cores: 8, threads: 8, baseClock: 3.5, boostClock: 3.5, architecture: 'ARM', performanceScore: 15500, supportsInference: true, isServer: false },
  { id: 'apple-m1', name: 'Apple M1', cores: 8, threads: 8, baseClock: 3.2, boostClock: 3.2, architecture: 'ARM', performanceScore: 14200, supportsInference: true, isServer: false },
  
  // Older High-End
  { id: 'i7-8700k', name: 'Intel Core i7-8700K', cores: 6, threads: 12, baseClock: 3.7, boostClock: 4.7, architecture: 'x86', performanceScore: 13800, supportsInference: true, isServer: false },
  { id: 'r7-2700x', name: 'AMD Ryzen 7 2700X', cores: 8, threads: 16, baseClock: 3.7, boostClock: 4.3, architecture: 'x86', performanceScore: 17500, supportsInference: true, isServer: false },
  { id: 'i7-4790k', name: 'Intel Core i7-4790K', cores: 4, threads: 8, baseClock: 4.0, boostClock: 4.4, architecture: 'x86', performanceScore: 8000, supportsInference: true, isServer: false },
  
  // Low-End / Obsolete (Requested)
  { id: 'i7-3770', name: 'Intel Core i7-3770 (3rd Gen)', cores: 4, threads: 8, baseClock: 3.4, boostClock: 3.9, architecture: 'x86', performanceScore: 6400, supportsInference: false, isServer: false },
  { id: 'i5-3570k', name: 'Intel Core i5-3570K (3rd Gen)', cores: 4, threads: 4, baseClock: 3.4, boostClock: 3.8, architecture: 'x86', performanceScore: 4900, supportsInference: false, isServer: false },
  { id: 'i5-2500k', name: 'Intel Core i5-2500K (2nd Gen)', cores: 4, threads: 4, baseClock: 3.3, boostClock: 3.7, architecture: 'x86', performanceScore: 4100, supportsInference: false, isServer: false },
  { id: 'i3-2100', name: 'Intel Core i3-2100 (2nd Gen)', cores: 2, threads: 4, baseClock: 3.1, boostClock: 3.1, architecture: 'x86', performanceScore: 1800, supportsInference: false, isServer: false },
  { id: 'i7-920', name: 'Intel Core i7-920 (1st Gen)', cores: 4, threads: 8, baseClock: 2.66, boostClock: 2.93, architecture: 'x86', performanceScore: 2700, supportsInference: false, isServer: false },
  { id: 'i5-750', name: 'Intel Core i5-750 (1st Gen)', cores: 4, threads: 4, baseClock: 2.66, boostClock: 3.2, architecture: 'x86', performanceScore: 2500, supportsInference: false, isServer: false },
  
  { id: 'fx-8350', name: 'AMD FX-8350 (3rd Gen Vishera)', cores: 8, threads: 8, baseClock: 4.0, boostClock: 4.2, architecture: 'x86', performanceScore: 5900, supportsInference: false, isServer: false },
  { id: 'fx-8150', name: 'AMD FX-8150 (2nd Gen Zambezi)', cores: 8, threads: 8, baseClock: 3.6, boostClock: 4.2, architecture: 'x86', performanceScore: 5100, supportsInference: false, isServer: false },
  { id: 'phenom-ii-955', name: 'AMD Phenom II X4 955 (1st Gen)', cores: 4, threads: 4, baseClock: 3.2, boostClock: 3.2, architecture: 'x86', performanceScore: 2400, supportsInference: false, isServer: false },
  { id: 'athlon-860k', name: 'AMD Athlon X4 860K (4th Gen)', cores: 4, threads: 4, baseClock: 3.7, boostClock: 4.0, architecture: 'x86', performanceScore: 3400, supportsInference: false, isServer: false },
  
  { id: 'c2q-q6600', name: 'Intel Core 2 Quad Q6600', cores: 4, threads: 4, baseClock: 2.4, boostClock: 2.4, architecture: 'x86', performanceScore: 1800, supportsInference: false, isServer: false },
  { id: 'c2d-e8400', name: 'Intel Core 2 Duo E8400', cores: 2, threads: 2, baseClock: 3.0, boostClock: 3.0, architecture: 'x86', performanceScore: 1250, supportsInference: false, isServer: false },
  { id: 'pentium-g4560', name: 'Intel Pentium G4560', cores: 2, threads: 4, baseClock: 3.5, boostClock: 3.5, architecture: 'x86', performanceScore: 3500, supportsInference: false, isServer: false },
  { id: 'celeron-n4020', name: 'Intel Celeron N4020', cores: 2, threads: 2, baseClock: 1.1, boostClock: 2.8, architecture: 'x86', performanceScore: 1600, supportsInference: false, isServer: false },
  
  // SBCs
  { id: 'pi-5', name: 'Raspberry Pi 5 (Cortex-A76)', cores: 4, threads: 4, baseClock: 2.4, boostClock: 2.4, architecture: 'ARM', performanceScore: 2800, supportsInference: true, isServer: false },
  { id: 'pi-4', name: 'Raspberry Pi 4 (Cortex-A72)', cores: 4, threads: 4, baseClock: 1.5, boostClock: 1.8, architecture: 'ARM', performanceScore: 1200, supportsInference: true, isServer: false },
  { id: 'pi-3', name: 'Raspberry Pi 3 (Cortex-A53)', cores: 4, threads: 4, baseClock: 1.2, boostClock: 1.2, architecture: 'ARM', performanceScore: 600, supportsInference: false, isServer: false },
  
  // Xeons (Server Grade)
  { id: 'xeon-w9-3495x', name: 'Intel Xeon w9-3495X (Sapphire Rapids)', cores: 56, threads: 112, baseClock: 1.9, boostClock: 4.8, architecture: 'x86', performanceScore: 95000, supportsInference: true, isServer: true },
  { id: 'xeon-gold-6430', name: 'Intel Xeon Gold 6430', cores: 32, threads: 64, baseClock: 2.1, boostClock: 3.4, architecture: 'x86', performanceScore: 68000, supportsInference: true, isServer: true },
  { id: 'xeon-e5-2699v4', name: 'Intel Xeon E5-2699 v4 (Broadwell-EP)', cores: 22, threads: 44, baseClock: 2.2, boostClock: 3.6, architecture: 'x86', performanceScore: 28000, supportsInference: true, isServer: true },
  { id: 'xeon-e5-2697v3', name: 'Intel Xeon E5-2697 v3 (Haswell-EP)', cores: 14, threads: 28, baseClock: 2.6, boostClock: 3.6, architecture: 'x86', performanceScore: 18500, supportsInference: true, isServer: true },
  { id: 'xeon-e5-2690v2', name: 'Intel Xeon E5-2690 v2 (Ivy Bridge-EP)', cores: 10, threads: 20, baseClock: 3.0, boostClock: 3.6, architecture: 'x86', performanceScore: 13500, supportsInference: true, isServer: true },
  { id: 'xeon-e5-2670', name: 'Intel Xeon E5-2670 (Sandy Bridge-EP)', cores: 8, threads: 16, baseClock: 2.6, boostClock: 3.3, architecture: 'x86', performanceScore: 9800, supportsInference: false, isServer: true },
  { id: 'xeon-e3-1230v2', name: 'Intel Xeon E3-1230 v2', cores: 4, threads: 8, baseClock: 3.3, boostClock: 3.7, architecture: 'x86', performanceScore: 6200, supportsInference: false, isServer: true },
  
  // AMD EPYC (Server Grade)
  { id: 'epyc-9654', name: 'AMD EPYC 9654 (Genoa)', cores: 96, threads: 192, baseClock: 2.4, boostClock: 3.7, architecture: 'x86', performanceScore: 165000, supportsInference: true, isServer: true },
  { id: 'epyc-7763', name: 'AMD EPYC 7763 (Milan)', cores: 64, threads: 128, baseClock: 2.45, boostClock: 3.5, architecture: 'x86', performanceScore: 112000, supportsInference: true, isServer: true },
  { id: 'epyc-7551p', name: 'AMD EPYC 7551P (Naples)', cores: 32, threads: 64, baseClock: 2.0, boostClock: 3.0, architecture: 'x86', performanceScore: 48000, supportsInference: true, isServer: true },
  { id: 'epyc-4564p', name: 'AMD EPYC 4564P (AM5 Server)', cores: 16, threads: 32, baseClock: 4.5, boostClock: 5.7, architecture: 'x86', performanceScore: 62000, supportsInference: true, isServer: true },
];

export const RAM_TYPES: RAM[] = [
  { id: 'ddr2-800', name: 'DDR2 800MHz', type: 'DDR2', speed: 800, isECC: false },
  { id: 'ddr3-1333', name: 'DDR3 1333MHz', type: 'DDR3', speed: 1333, isECC: false },
  { id: 'ddr3-1600-ecc', name: 'DDR3 1600MHz ECC', type: 'DDR3', speed: 1600, isECC: true },
  { id: 'ddr4-2400', name: 'DDR4 2400MHz', type: 'DDR4', speed: 2400, isECC: false },
  { id: 'ddr4-2666-ecc', name: 'DDR4 2666MHz ECC', type: 'DDR4', speed: 2666, isECC: true },
  { id: 'ddr4-3200', name: 'DDR4 3200MHz', type: 'DDR4', speed: 3200, isECC: false },
  { id: 'ddr5-4800', name: 'DDR5 4800MHz', type: 'DDR5', speed: 4800, isECC: false },
  { id: 'ddr5-5600-ecc', name: 'DDR5 5600MHz ECC', type: 'DDR5', speed: 5600, isECC: true },
  { id: 'ddr5-6000', name: 'DDR5 6000MHz', type: 'DDR5', speed: 6000, isECC: false },
];

export const STORAGE_TYPES: Storage[] = [
  { id: 'hdd-7200', name: 'HDD 7200 RPM', type: 'HDD', readSpeed: 150, writeSpeed: 150 },
  { id: 'ssd-sata', name: 'SSD SATA III', type: 'SSD', readSpeed: 550, writeSpeed: 520 },
  { id: 'ssd-nvme-gen3', name: 'SSD NVMe Gen 3', type: 'NVMe', readSpeed: 3500, writeSpeed: 3000 },
  { id: 'ssd-nvme-gen4', name: 'SSD NVMe Gen 4', type: 'NVMe', readSpeed: 7000, writeSpeed: 5000 },
];
