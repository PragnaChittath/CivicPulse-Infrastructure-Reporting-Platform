import { ReportCategory, AIDamageAssessment } from '../types';

export interface PhotoMetadata {
  fileName?: string;
  fileSize?: number; // bytes
  fileType?: string;
  lastModified?: number;
  width?: number;
  height?: number;
  aspectRatio?: number;
  source?: 'camera' | 'upload';
}

export interface CategorySuggestionResult {
  suggestedCategory: ReportCategory;
  confidence: number; // 0 to 100
  reasoning: string;
  signals: string[];
  candidates: Array<{
    category: ReportCategory;
    label: string;
    confidence: number;
    description: string;
  }>;
  metadataSummary?: string;
}

export const CATEGORY_META_INFO: Record<
  ReportCategory,
  { label: string; defaultDept: string; keywords: string[]; filenameKeywords: string[] }
> = {
  pothole: {
    label: 'Pothole / Road Surface Defect',
    defaultDept: 'Department of Transportation (DOT)',
    keywords: [
      'pothole',
      'crater',
      'asphalt',
      'road damage',
      'tar',
      'pit',
      'cavity',
      'tarmac',
      'bump',
      'rut',
      'gadda',
      'khadda',
      'sadak',
      'two-wheeler skid',
      'chasm',
      'spalling',
      'depression',
      'loose gravel',
      'carriageway',
      'highway hole',
      'bitumen',
    ],
    filenameKeywords: ['pothole', 'crater', 'road', 'asphalt', 'hole', 'gadda', 'khadda'],
  },
  broken_light: {
    label: 'Broken Streetlight / Dark Hazard',
    defaultDept: 'Bureau of Street Lighting',
    keywords: [
      'streetlight',
      'street light',
      'broken light',
      'pole',
      'lamp',
      'dark',
      'bulb',
      'luminaire',
      'night',
      'illumination',
      'electricity',
      'blackout',
      'tubelight',
      'batti',
      'andhera',
      'blinking',
      'darkness',
      'wire dangling',
      'electric post',
    ],
    filenameKeywords: ['light', 'lamp', 'pole', 'street_light', 'dark', 'bulb', 'night'],
  },
  water_leak: {
    label: 'Water Main Leak / Flooding',
    defaultDept: 'Water & Sewer Authority',
    keywords: [
      'water leak',
      'leak',
      'pipe',
      'pipeline',
      'burst',
      'flood',
      'flooding',
      'gushing',
      'seepage',
      'potable',
      'water supply',
      'paani',
      'jal',
      'puddle',
      'spill',
      'tap',
      'water line',
      'valves',
      'pipe burst',
      'bwssb',
      'djb',
    ],
    filenameKeywords: ['water', 'leak', 'pipe', 'pipeline', 'burst', 'flood', 'paani'],
  },
  damaged_sidewalk: {
    label: 'Damaged Sidewalk / Footpath',
    defaultDept: 'Department of Transportation (DOT)',
    keywords: [
      'sidewalk',
      'footpath',
      'paver',
      'pavement',
      'curb',
      'kerb',
      'slab',
      'walkway',
      'pedestrian',
      'trip hazard',
      'stumble',
      'tactile tile',
      'broken tile',
      'rastaa',
      'platform',
      'broken slab',
      'cobblestone',
    ],
    filenameKeywords: ['sidewalk', 'footpath', 'paver', 'slab', 'pavement', 'curb', 'walkway'],
  },
  overflowing_waste: {
    label: 'Overflowing Waste Bin / Litter',
    defaultDept: 'Dept of Sanitation & Waste',
    keywords: [
      'waste',
      'garbage',
      'trash',
      'bin',
      'dump',
      'dumpster',
      'litter',
      'plastic',
      'debris',
      'stench',
      'smell',
      'kachra',
      'safai',
      'solid waste',
      'rubbish',
      'compost',
      'swachh',
      'foul odor',
      'black spot',
    ],
    filenameKeywords: ['waste', 'garbage', 'trash', 'dump', 'bin', 'kachra', 'litter'],
  },
  traffic_signal: {
    label: 'Traffic Signal Malfunction',
    defaultDept: 'Department of Transportation (DOT)',
    keywords: [
      'traffic signal',
      'signal',
      'traffic light',
      'junction signal',
      'red light',
      'yellow light',
      'green light',
      'crossing',
      'blinking signal',
      'traffic jam',
      'intersection',
      'signal dead',
      'signal outage',
      'timer broken',
    ],
    filenameKeywords: ['signal', 'traffic', 'traffic_light', 'red_light', 'junction'],
  },
  storm_drain: {
    label: 'Clogged Storm Drain / Nullah',
    defaultDept: 'Water & Sewer Authority',
    keywords: [
      'storm drain',
      'drain',
      'gutter',
      'nalah',
      'nullah',
      'manhole',
      'sewer',
      'sewage',
      'clog',
      'clogged',
      'grate',
      'waterlogging',
      'culvert',
      'monsoon drain',
      'overflowing drain',
      'open manhole',
      'silt',
    ],
    filenameKeywords: ['drain', 'gutter', 'nalah', 'nullah', 'manhole', 'sewer', 'storm_drain'],
  },
  tree_hazard: {
    label: 'Fallen Tree / Branch Hazard',
    defaultDept: 'Parks & Urban Forestry',
    keywords: [
      'tree',
      'branch',
      'fallen tree',
      'timber',
      'foliage',
      'trunk',
      'overhanging',
      'roots',
      'ped',
      'daali',
      'wire on tree',
      'storm damage',
      'vegetation',
      'uprooted',
      'pruning',
    ],
    filenameKeywords: ['tree', 'branch', 'fallen_tree', 'wood', 'plant', 'ped'],
  },
  graffiti: {
    label: 'Graffiti / Public Defacement',
    defaultDept: 'Code Compliance & Facilities',
    keywords: [
      'graffiti',
      'vandalism',
      'poster',
      'defacement',
      'paint',
      'wall',
      'illegal hoarding',
      'banner',
      'scribble',
      'spray paint',
      'public wall',
    ],
    filenameKeywords: ['graffiti', 'poster', 'wall', 'paint', 'vandalism'],
  },
  other: {
    label: 'Other Civic Defect',
    defaultDept: 'Code Compliance & Facilities',
    keywords: ['other', 'general', 'maintenance', 'civic', 'issue', 'complaint'],
    filenameKeywords: ['misc', 'photo', 'capture', 'issue'],
  },
};

/**
 * Extracts basic metadata from a File object
 */
export async function extractPhotoMetadataFromFile(file: File): Promise<PhotoMetadata> {
  const metadata: PhotoMetadata = {
    fileName: file.name,
    fileSize: file.size,
    fileType: file.type,
    lastModified: file.lastModified,
    source: 'upload',
  };

  // Extract visual dimensions via an offscreen Image element
  try {
    const dimensions = await new Promise<{ width: number; height: number; aspectRatio: number }>(
      (resolve) => {
        const img = new Image();
        img.onload = () => {
          resolve({
            width: img.naturalWidth,
            height: img.naturalHeight,
            aspectRatio: Number((img.naturalWidth / img.naturalHeight).toFixed(2)),
          });
        };
        img.onerror = () => {
          resolve({ width: 0, height: 0, aspectRatio: 1 });
        };
        img.src = URL.createObjectURL(file);
      }
    );
    metadata.width = dimensions.width;
    metadata.height = dimensions.height;
    metadata.aspectRatio = dimensions.aspectRatio;
  } catch (e) {
    // Graceful fallback
  }

  return metadata;
}

/**
 * Generates human readable summary of photo metadata
 */
export function formatMetadataSummary(meta?: PhotoMetadata): string {
  if (!meta) return '';
  const parts: string[] = [];

  if (meta.fileName) {
    parts.push(meta.fileName);
  }
  if (meta.fileSize) {
    const mb = (meta.fileSize / (1024 * 1024)).toFixed(1);
    const kb = Math.round(meta.fileSize / 1024);
    parts.push(meta.fileSize > 1024 * 1024 ? `${mb} MB` : `${kb} KB`);
  }
  if (meta.width && meta.height) {
    parts.push(`${meta.width}×${meta.height} px`);
  }
  if (meta.source === 'camera') {
    parts.push('Live Camera Capture');
  }

  return parts.join(' • ');
}

/**
 * Core category recommendation function that evaluates:
 * 1. Text description & title semantic cues
 * 2. Photo file metadata (filename patterns, dimensions, night capture timestamps)
 * 3. AI damage assessment data (if already completed)
 */
export function suggestCategoryFromMetadataAndDescription(
  metadata: PhotoMetadata | undefined,
  description: string,
  title?: string,
  damageAssessment?: AIDamageAssessment | null
): CategorySuggestionResult {
  // If visual AI damage assessment is already available with high confidence, give it top weighting
  if (damageAssessment && damageAssessment.category) {
    const cat = damageAssessment.category;
    const info = CATEGORY_META_INFO[cat] || CATEGORY_META_INFO.other;
    return {
      suggestedCategory: cat,
      confidence: Math.max(88, damageAssessment.confidence || 94),
      reasoning: `Visual AI Model identified: ${damageAssessment.detectedDefect}`,
      signals: [
        `Gemini Vision defect: "${damageAssessment.detectedDefect}"`,
        `Estimated severity: ${damageAssessment.severity} (${damageAssessment.severityScore}/10)`,
        metadata?.fileName ? `File: ${metadata.fileName}` : 'Live Camera Snapshot',
      ],
      candidates: [
        {
          category: cat,
          label: info.label,
          confidence: Math.max(88, damageAssessment.confidence || 94),
          description: damageAssessment.detectedDefect,
        },
        ...getRankedFallbackCandidates(cat),
      ],
      metadataSummary: formatMetadataSummary(metadata),
    };
  }

  const combinedText = `${title || ''} ${description || ''}`.toLowerCase();
  const rawFileName = (metadata?.fileName || '').toLowerCase();
  const signals: string[] = [];

  // Scoring map for categories
  const scores: Record<ReportCategory, number> = {
    pothole: 0,
    broken_light: 0,
    water_leak: 0,
    damaged_sidewalk: 0,
    overflowing_waste: 0,
    traffic_signal: 0,
    storm_drain: 0,
    tree_hazard: 0,
    graffiti: 0,
    other: 1, // baseline
  };

  // 1. Text Keyword Scoring
  for (const [catKey, meta] of Object.entries(CATEGORY_META_INFO)) {
    const category = catKey as ReportCategory;
    for (const kw of meta.keywords) {
      if (combinedText.includes(kw)) {
        // Exact keyword match
        const weight = kw.length > 7 ? 6 : 4;
        scores[category] += weight;
        if (signals.length < 4 && !signals.some((s) => s.includes(kw))) {
          signals.push(`Matched keyword "${kw}" in description`);
        }
      }
    }
  }

  // 2. Photo Filename Metadata Analysis
  if (rawFileName) {
    for (const [catKey, meta] of Object.entries(CATEGORY_META_INFO)) {
      const category = catKey as ReportCategory;
      for (const fnKw of meta.filenameKeywords) {
        if (rawFileName.includes(fnKw)) {
          scores[category] += 8;
          signals.push(`Photo file name contains "${fnKw}" (${metadata?.fileName})`);
        }
      }
    }
  }

  // 3. Photo Timestamp Analysis (e.g. night time capture)
  if (metadata?.lastModified) {
    const hour = new Date(metadata.lastModified).getHours();
    const isNight = hour >= 19 || hour < 6;
    if (isNight) {
      scores.broken_light += 3;
      scores.traffic_signal += 2;
      if (combinedText.includes('light') || combinedText.includes('dark') || combinedText.includes('lamp')) {
        signals.push('Night-time photo timestamp correlates with lighting defect');
      }
    }
  }

  // 4. Determine winning category
  const sortedCategories = (Object.keys(scores) as ReportCategory[]).sort(
    (a, b) => scores[b] - scores[a]
  );

  const topCategory = sortedCategories[0];
  const topScore = scores[topCategory];
  const secondCategory = sortedCategories[1];
  const secondScore = scores[secondCategory];

  // Calculate confidence percentage
  let confidence = 50;
  if (topScore >= 12) {
    confidence = Math.min(98, 80 + topScore);
  } else if (topScore >= 6) {
    confidence = 75;
  } else if (topScore >= 3) {
    confidence = 65;
  } else {
    confidence = 50; // Default generic confidence
  }

  // Construct explanation reasoning
  let reasoning = 'Suggested based on infrastructure defect classification rules.';
  if (signals.length > 0) {
    reasoning = `Identified from ${signals.slice(0, 2).join(' & ')}.`;
  } else if (metadata?.fileName) {
    reasoning = `Analyzed from photo metadata (${metadata.fileName}).`;
  }

  // Build ranked candidate list
  const totalScore = Object.values(scores).reduce((acc, s) => acc + s, 0) || 1;
  const candidates = sortedCategories.slice(0, 3).map((cat) => {
    const rawRatio = scores[cat] / totalScore;
    const catConf = Math.max(15, Math.min(99, Math.round(rawRatio * 100 + (cat === topCategory ? 20 : 0))));
    return {
      category: cat,
      label: CATEGORY_META_INFO[cat].label,
      confidence: cat === topCategory ? Math.max(confidence, catConf) : catConf,
      description: `Routes to ${CATEGORY_META_INFO[cat].defaultDept}`,
    };
  });

  return {
    suggestedCategory: topCategory,
    confidence,
    reasoning,
    signals: signals.length > 0 ? signals : ['Analyzed photo metadata and issue description'],
    candidates,
    metadataSummary: formatMetadataSummary(metadata),
  };
}

function getRankedFallbackCandidates(primaryCat: ReportCategory) {
  const fallbacks: ReportCategory[] =
    primaryCat === 'pothole'
      ? ['damaged_sidewalk', 'storm_drain']
      : primaryCat === 'broken_light'
      ? ['traffic_signal', 'other']
      : primaryCat === 'water_leak'
      ? ['storm_drain', 'pothole']
      : primaryCat === 'damaged_sidewalk'
      ? ['pothole', 'tree_hazard']
      : ['pothole', 'damaged_sidewalk'];

  return fallbacks.map((cat) => ({
    category: cat,
    label: CATEGORY_META_INFO[cat].label,
    confidence: 45,
    description: `Routes to ${CATEGORY_META_INFO[cat].defaultDept}`,
  }));
}
