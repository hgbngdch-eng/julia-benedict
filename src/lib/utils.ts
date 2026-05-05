export function parseHardwareString(hwString: string) {
  // Expected format: "X GB / Y núcleos / Z GB [Type]"
  const parts = hwString.split('/').map(p => p.trim());
  
  const ramPart = parts[0] || '0 GB';
  const cpuPart = parts[1] || '0 núcleo';
  const storagePart = parts[2] || '0 GB';

  const parseValue = (part: string) => {
    const match = part.match(/(\d+(?:\.\d+)?)\s*(MB|GB|TB)/i);
    if (!match) return 0;
    const value = parseFloat(match[1]);
    const unit = match[2].toUpperCase();
    if (unit === 'MB') return value / 1024;
    if (unit === 'TB') return value * 1024;
    return value;
  };

  const ram = parseValue(ramPart);

  const cpuMatch = cpuPart.match(/(\d+)\s*n[úu]cleo/i);
  const cpuCores = cpuMatch ? parseInt(cpuMatch[1]) : 0;

  const storage = parseValue(storagePart);

  const storageType = storagePart.toLowerCase().includes('nvme') 
    ? 'NVMe' 
    : storagePart.toLowerCase().includes('ssd') 
      ? 'SSD' 
      : 'HDD';

  // Heuristic: Estimate required CPU performance score
  // Modern apps usually expect ~2000 points per core for "recommended"
  // and ~1000 points per core for "minimum"
  const estimatedCpuScore = cpuCores * 1500; 

  return { ram, cpuCores, storage, storageType, estimatedCpuScore };
}

export function calculateCompatibility(
  userSpecs: { 
    cpuScore: number, 
    cpuCores: number, 
    ram: number, 
    ramSpeed: number, 
    storage: number, 
    storageType: string, 
    isServerCpu?: boolean, 
    isEccRam?: boolean,
    cpuArchitecture?: 'x86' | 'ARM'
  }, 
  minSpecs: { ram: number, cpuCores: number, storage: number, storageType: string, estimatedCpuScore: number }, 
  recSpecs: { ram: number, cpuCores: number, storage: number, storageType: string, estimatedCpuScore: number }
) {
  let score = 0;

  // CPU Weight: 40%
  const cpuScoreRatio = userSpecs.cpuScore / recSpecs.estimatedCpuScore;
  const cpuCoreRatio = userSpecs.cpuCores / recSpecs.cpuCores;
  
  // Mix score: 75% performance score, 25% core count
  let cpuPerformance = (cpuScoreRatio * 0.75) + (Math.min(cpuCoreRatio, 1.5) * 0.25);
  
  // Server CPU Bonus (Reliability)
  if (userSpecs.isServerCpu) {
    cpuPerformance *= 1.08; // 8% bonus for server-grade stability
  }

  // Architecture Bonus (Modern ARM like Apple Silicon is very efficient for inference)
  if (userSpecs.cpuArchitecture === 'ARM') {
    cpuPerformance *= 1.1; // 10% bonus for ARM efficiency in modern workloads
  }

  if (cpuPerformance >= 1.0) score += 40;
  else if (userSpecs.cpuScore >= minSpecs.estimatedCpuScore * 0.7) {
    const minScore = minSpecs.estimatedCpuScore * 0.7;
    const recScore = recSpecs.estimatedCpuScore;
    score += 20 + (Math.max(0, userSpecs.cpuScore - minScore) / (recScore - minScore)) * 20;
  } else {
    score += (userSpecs.cpuScore / (minSpecs.estimatedCpuScore * 0.7)) * 15;
  }

  // RAM Weight: 40% (Capacity + Speed + ECC)
  let ramScore = 0;
  if (userSpecs.ram >= recSpecs.ram) ramScore += 30;
  else if (userSpecs.ram >= minSpecs.ram) ramScore += 15 + (userSpecs.ram - minSpecs.ram) / (recSpecs.ram - minSpecs.ram) * 15;
  else ramScore += (userSpecs.ram / minSpecs.ram) * 10;

  // RAM Speed bonus (up to 10 points)
  // DDR5 6000MHz is the new high standard
  let ramSpeedRatio = Math.min(userSpecs.ramSpeed / 6000, 1.0);
  
  // ECC RAM Bonus (Stability)
  if (userSpecs.isEccRam) {
    ramSpeedRatio += 0.15; // Flat 15% boost to speed ratio for reliability
  }
  
  ramScore += Math.min(ramSpeedRatio * 10, 10);
  score += ramScore;

  // Storage Weight: 20% (Capacity + Type)
  let storageScore = 0;
  if (userSpecs.storage >= recSpecs.storage) storageScore += 10;
  else if (userSpecs.storage >= minSpecs.storage) storageScore += 5 + (userSpecs.storage - minSpecs.storage) / (recSpecs.storage - minSpecs.storage) * 5;
  else storageScore += (userSpecs.storage / minSpecs.storage) * 3;

  // Storage Type Multiplier
  const typeMap: Record<string, number> = { 'HDD': 1, 'SSD': 2, 'NVMe': 3 };
  const userTypeVal = typeMap[userSpecs.storageType] || 1;
  const recTypeVal = typeMap[recSpecs.storageType] || 1;

  if (userTypeVal >= recTypeVal) storageScore += 10;
  else if (userTypeVal >= (recTypeVal - 1)) storageScore += 7;
  else storageScore += 3;

  score += storageScore;

  return Math.min(Math.round(score), 100);
}
