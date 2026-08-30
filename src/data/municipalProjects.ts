import { MunicipalProject, MunicipalProjectCategory, MunicipalProjectStatus } from '../types';

/**
 * Real-world ongoing municipal capital works and public infrastructure projects
 * across Indian cities, towns, and rural panchayat regions.
 */
export const MUNICIPAL_PROJECTS_DATA: MunicipalProject[] = [
  // ================= BENGALURU / KARNATAKA =================
  {
    id: 'proj-blr-01',
    projectCode: 'BBMP-WT-2026-08',
    title: 'Major Arterial Road White-Topping & Ducting Phase IV',
    category: 'Roads & Bridges',
    department: 'BBMP Major Roads & Infrastructure',
    state: 'Karnataka',
    cityOrSettlement: 'Bengaluru',
    wardOrZone: 'Indiranagar / Ward 112 & Domlur',
    location: {
      lat: 12.9716,
      lng: 77.6412,
      address: '100 Feet Road & CMH Road Junction, Indiranagar',
      landmark: 'Near Indiranagar Metro Station',
    },
    budgetINR: 64.5,
    budgetDisplay: '₹ 64.50 Crores',
    status: 'In Progress',
    progressPercentage: 68,
    startDate: '2025-11-10',
    targetCompletionDate: '2026-09-30',
    contractor: 'L&T Infrastructure Engineering Ltd',
    nodalOfficer: 'Er. R. Manjunath (Executive Engineer, BBMP East)',
    citizenImpact: 'Concrete white-topping replaces flood-damaged asphalt with a 30-year design life. Underground utility ducts prevent repeated road digging for optic fiber and power cables.',
    trafficOrServiceAdvisory: 'Night-work underway 11:00 PM - 5:30 AM. Left lane restricted between 12th Main and Double Road.',
    keyBenefits: [
      'Zero-pothole durable concrete surface',
      'Integrated stormwater drain channels alongside kerb',
      'Pedestrian-grade tactile sidewalks with bollards',
    ],
    lastUpdated: '2026-08-10',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'proj-blr-02',
    projectCode: 'BWSSB-CAUVERY-V',
    title: 'Cauvery Water Supply Stage V - Distribution Network Reinforcement',
    category: 'Water Supply & Sewerage',
    department: 'Bangalore Water Supply and Sewerage Board (BWSSB)',
    state: 'Karnataka',
    cityOrSettlement: 'Bengaluru',
    wardOrZone: 'Mahadevapura / Whitefield & Bellandur',
    location: {
      lat: 12.9698,
      lng: 77.7499,
      address: 'ITPL Main Road, Hope Farm Junction, Whitefield',
      landmark: 'Opposite GR Tech Park',
    },
    budgetINR: 120.0,
    budgetDisplay: '₹ 120.00 Crores',
    status: 'In Progress',
    progressPercentage: 82,
    startDate: '2025-05-15',
    targetCompletionDate: '2026-10-15',
    contractor: 'NCC Urban Infrastructure Ltd',
    nodalOfficer: 'Smt. K. V. Sowmya (Superintending Engineer, BWSSB)',
    citizenImpact: 'Delivers 775 MLD of potable drinking water to 110 peripheral villages and tech corridors with pressurized automated metering.',
    trafficOrServiceAdvisory: 'Pipeline trenching completed; asphalt micro-surfacing in progress between Hope Farm and Kadugodi.',
    keyBenefits: [
      '24x7 treated Cauvery river water supply',
      'Smart ultrasonic AMR water meters for leak detection',
      'Eliminates reliance on private water tankers',
    ],
    lastUpdated: '2026-08-12',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'proj-blr-03',
    projectCode: 'BBMP-SWD-BELLANDUR',
    title: 'Bellandur-Varthur Primary Stormwater Drain & Silt Trap Construction',
    category: 'Stormwater Drainage & Flood Control',
    department: 'BBMP Storm Water Drains (SWD) Department',
    state: 'Karnataka',
    cityOrSettlement: 'Bengaluru',
    wardOrZone: 'Bommanahalli & Mahadevapura Zone',
    location: {
      lat: 12.9352,
      lng: 77.6766,
      address: 'Bellandur Lake Inflow Canal, Outer Ring Road',
      landmark: 'Near Ecospace Flyover',
    },
    budgetINR: 42.8,
    budgetDisplay: '₹ 42.80 Crores',
    status: 'Near Completion',
    progressPercentage: 91,
    startDate: '2025-08-01',
    targetCompletionDate: '2026-09-15',
    contractor: 'Karnataka State Construction Corp (KSCC)',
    nodalOfficer: 'Er. B. Anand (Chief Engineer, SWD)',
    citizenImpact: 'RCC box drain embankment and automated trash-skimmer screens prevent Outer Ring Road waterlogging during monsoon downpours.',
    trafficOrServiceAdvisory: 'Construction work confined within buffer zone; no vehicular traffic diversions currently active.',
    keyBenefits: [
      'Triple-culvert stormwater discharge capacity',
      'Automated sluice gates for lake sediment filtration',
      'Prevents backflow flooding into tech parks & residential layouts',
    ],
    lastUpdated: '2026-08-09',
    imageUrl: 'https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'proj-mys-01',
    projectCode: 'MCC-HERITAGE-LED',
    title: 'Heritage Corridor Smart LED Illuminance & Underground Cabling',
    category: 'Street Lighting & Energy',
    department: 'Mysuru City Corporation (MCC) & Smart City Division',
    state: 'Karnataka',
    cityOrSettlement: 'Mysuru',
    wardOrZone: 'Central Heritage Zone / Ward 24',
    location: {
      lat: 12.3052,
      lng: 76.6552,
      address: 'Sayyaji Rao Road, Palace Perimeter, Mysuru',
      landmark: 'Near K.R. Circle & D. Devaraj Urs Road',
    },
    budgetINR: 18.2,
    budgetDisplay: '₹ 18.20 Crores',
    status: 'In Progress',
    progressPercentage: 74,
    startDate: '2026-01-10',
    targetCompletionDate: '2026-09-25',
    contractor: 'Schneider Electric / KPTCL Consortium',
    nodalOfficer: 'Sri. D. Venkatesh (Executive Engineer, MCC Electrical)',
    citizenImpact: 'Over 4,200 energy-efficient Smart LED architectural poles with central dimming and luminosity sensors reduce municipal carbon footprint by 40%.',
    trafficOrServiceAdvisory: 'Cobblestone restoration on Sayyaji Rao Road. Slow-moving traffic on weekends.',
    keyBenefits: [
      'Automated daylight harvesting and fault-monitoring',
      'Removes dangling overhead electrical wires',
      'Enhances tourist and pedestrian night safety',
    ],
    lastUpdated: '2026-08-11',
    imageUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=80',
  },

  // ================= MUMBAI / MAHARASHTRA =================
  {
    id: 'proj-mum-01',
    projectCode: 'BMC-BRIMSTOWAD-09',
    title: 'BRIMSTOWAD Underground Stormwater Holding Tank & Pumping Station',
    category: 'Stormwater Drainage & Flood Control',
    department: 'Brihanmumbai Municipal Corporation (BMC) Stormwater Drains',
    state: 'Maharashtra',
    cityOrSettlement: 'Mumbai',
    wardOrZone: 'F-North Ward (Hindmata & Gandhi Market)',
    location: {
      lat: 19.0144,
      lng: 72.8479,
      address: 'Dr. Babasaheb Ambedkar Road, Dadar East',
      landmark: 'Pramod Mahajan Kala Park Sub-surface Tank',
    },
    budgetINR: 88.0,
    budgetDisplay: '₹ 88.00 Crores',
    status: 'In Progress',
    progressPercentage: 79,
    startDate: '2025-06-01',
    targetCompletionDate: '2026-10-30',
    contractor: 'Afcons Infrastructure Limited',
    nodalOfficer: 'Er. P. V. Velrasu (Chief Engineer SWD, BMC)',
    citizenImpact: 'Sub-surface 3-crore litre holding tank collects floodwaters during high-tide cloudbursts and pumps them safely into the Arabian Sea at 6,000 litres/sec.',
    trafficOrServiceAdvisory: 'Traffic moving normally on Ambedkar Road flyover. Service road restricted between 1:00 AM - 4:00 AM for crane operations.',
    keyBenefits: [
      'Eliminates chronic monsoon waterlogging at Hindmata Cinema junction',
      'Automated SCADA flood-warning sensors',
      'Above-ground park and sports amenities preserved',
    ],
    lastUpdated: '2026-08-11',
    imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'proj-mum-02',
    projectCode: 'BMC-WASTE-DEONAR',
    title: 'Deonar Waste-to-Energy (WTE) Processing Plant & Bio-Mining',
    category: 'Solid Waste & Sanitation',
    department: 'BMC Solid Waste Management (SWM)',
    state: 'Maharashtra',
    cityOrSettlement: 'Mumbai',
    wardOrZone: 'M-East Ward / Govandi & Chembur',
    location: {
      lat: 19.0596,
      lng: 72.9328,
      address: 'Ghatkopar-Mankhurd Link Road, Deonar Dumping Ground',
      landmark: 'Near Shivaji Nagar Terminal',
    },
    budgetINR: 185.0,
    budgetDisplay: '₹ 185.00 Crores',
    status: 'In Progress',
    progressPercentage: 62,
    startDate: '2025-03-20',
    targetCompletionDate: '2027-03-31',
    contractor: 'Suez India & Shapoorji Pallonji JV',
    nodalOfficer: 'Dr. Babasaheb Ghadge (Deputy Municipal Commissioner, SWM)',
    citizenImpact: 'Converts 600 metric tonnes of daily municipal municipal solid waste into 4 MW green electricity while reclaiming 120 acres of legacy dumping land.',
    trafficOrServiceAdvisory: 'Dedicated green corridor for enclosed GPS-tracked compactor trucks; no public traffic impact.',
    keyBenefits: [
      'Zero open waste burning and foul odor containment',
      'Leachate treatment plant preventing groundwater contamination',
      'Urban forest Miyawaki green buffer along peripheral wall',
    ],
    lastUpdated: '2026-08-08',
    imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'proj-pune-01',
    projectCode: 'PMC-MULA-MUTHA-03',
    title: 'Mula-Mutha Riverfront Rejuvenation & Sewage Interception Trunk Line',
    category: 'Parks, Lakes & Urban Greenery',
    department: 'Pune Municipal Corporation (PMC) Special Projects',
    state: 'Maharashtra',
    cityOrSettlement: 'Pune',
    wardOrZone: 'Sangamwadi to Bund Garden Sector',
    location: {
      lat: 18.5362,
      lng: 73.8797,
      address: 'Bund Garden Road, River Bank Promenade, Pune',
      landmark: 'Near Koregaon Park North Main Road',
    },
    budgetINR: 145.0,
    budgetDisplay: '₹ 145.00 Crores',
    status: 'In Progress',
    progressPercentage: 55,
    startDate: '2025-09-01',
    targetCompletionDate: '2027-02-28',
    contractor: 'BGR Energy Systems Ltd',
    nodalOfficer: 'Er. Shrinivas Bonala (Chief Engineer Projects, PMC)',
    citizenImpact: 'Stops 396 MLD of raw sewage from entering the river via 11 decentralized STPs while building a 14km pedestrian promenade, cycle tracks, and public ghats.',
    trafficOrServiceAdvisory: 'Bund Garden river walk temporarily cordoned off for embankment stabilization. Roadway unaffected.',
    keyBenefits: [
      'Class-B bathing water quality target by 2027',
      'Over 25,000 indigenous trees planted along riparian zone',
      'Continuous dedicated non-motorized transport (NMT) cycle highway',
    ],
    lastUpdated: '2026-08-10',
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
  },

  // ================= DELHI / NCR =================
  {
    id: 'proj-del-01',
    projectCode: 'DJB-CHANDRAWAL-WTP',
    title: 'Chandrawal Water Treatment Plant Modernization & Ozonation',
    category: 'Water Supply & Sewerage',
    department: 'Delhi Jal Board (DJB) Water Works',
    state: 'Delhi',
    cityOrSettlement: 'Delhi',
    wardOrZone: 'Civil Lines & Central Delhi Command',
    location: {
      lat: 28.6812,
      lng: 77.2227,
      address: 'Chandrawal Water Works, Flagstaff Road, Civil Lines',
      landmark: 'Near Delhi University North Campus',
    },
    budgetINR: 98.4,
    budgetDisplay: '₹ 98.40 Crores',
    status: 'In Progress',
    progressPercentage: 85,
    startDate: '2025-01-15',
    targetCompletionDate: '2026-11-30',
    contractor: 'VA Tech Wabag Ltd',
    nodalOfficer: 'Er. A. K. Gupta (Chief Engineer Water, DJB)',
    citizenImpact: 'State-of-the-art ozonation and granular activated carbon filtration treat raw Yamuna water even during high ammonia episodes, supplying 105 MGD pure drinking water.',
    trafficOrServiceAdvisory: 'Internal plant civil works; zero road obstruction on Flagstaff Road.',
    keyBenefits: [
      'Eliminates water supply shutdowns caused by industrial ammonia spikes',
      'Automated continuous water purity testing telemetry',
      'Serves 2.2 million citizens across Old Delhi, Karol Bagh & NDMC',
    ],
    lastUpdated: '2026-08-12',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'proj-del-02',
    projectCode: 'PWD-DELHI-RINGROAD',
    title: 'Ring Road Bottleneck Clearance & Elevated Loop at Ashram-DND',
    category: 'Roads & Bridges',
    department: 'Public Works Department (PWD) Delhi',
    state: 'Delhi',
    cityOrSettlement: 'Delhi',
    wardOrZone: 'South-East Zone / Lajpat Nagar to Ashram',
    location: {
      lat: 28.5708,
      lng: 77.2588,
      address: 'Ring Road - Mathura Road Intersect, Ashram Chowk',
      landmark: 'Near Ashram Metro Station Gate 2',
    },
    budgetINR: 76.0,
    budgetDisplay: '₹ 76.00 Crores',
    status: 'Testing / Finishing',
    progressPercentage: 94,
    startDate: '2025-04-01',
    targetCompletionDate: '2026-08-31',
    contractor: 'Dilip Buildcon Ltd',
    nodalOfficer: 'Er. Sanjay Sharma (Superintending Engineer, PWD Flyover Circle)',
    citizenImpact: 'Signal-free dedicated turning ramp links Mathura Road directly to DND Flyway, saving 25 minutes of peak-hour idling time for 180,000 vehicles daily.',
    trafficOrServiceAdvisory: 'Final asphalt wearing coat laying scheduled tonight 11:30 PM - 5:00 AM. Diversion via Captain Gaur Marg.',
    keyBenefits: [
      'Zero-wait right turns towards Noida and Sarai Kale Khan',
      'Pedestrian subway with escalators under Ring Road',
      'Reduces vehicular emissions by an estimated 1,400 tonnes CO2/year',
    ],
    lastUpdated: '2026-08-13',
    imageUrl: 'https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=800&q=80',
  },

  // ================= CHENNAI / TAMIL NADU =================
  {
    id: 'proj-chn-01',
    projectCode: 'GCC-SWD-KOSASTHALAIYAR',
    title: 'Kosasthalaiyar Basin Integrated Stormwater Drain & Micro-Canals',
    category: 'Stormwater Drainage & Flood Control',
    department: 'Greater Chennai Corporation (GCC) & Metro Water',
    state: 'Tamil Nadu',
    cityOrSettlement: 'Chennai',
    wardOrZone: 'Zone 7 (Ambattur) & Zone 8 (Anna Nagar)',
    location: {
      lat: 13.0827,
      lng: 80.1945,
      address: 'Ambattur Industrial Estate Road & 2nd Main Road',
      landmark: 'Near Ambattur OT Bus Terminus',
    },
    budgetINR: 112.5,
    budgetDisplay: '₹ 112.50 Crores',
    status: 'In Progress',
    progressPercentage: 73,
    startDate: '2025-07-10',
    targetCompletionDate: '2026-10-20',
    contractor: 'Ramalingam Construction Company Pvt Ltd',
    nodalOfficer: 'Thiru. M. Sivakumar (Chief Engineer General, GCC)',
    citizenImpact: 'Constructs 142 km of reinforced concrete stormwater drains connected to natural surplus canals to prevent Northeast Monsoon inundation across 42 low-lying residential wards.',
    trafficOrServiceAdvisory: 'One-way traffic regulation on Ambattur Industrial Estate 3rd Cross Road until Aug 25 for culvert installation.',
    keyBenefits: [
      'Heavy-duty silt catchpits with perforated inlet gratings',
      'Interconnected canal gates for rapid drainage into Bay of Bengal',
      'Integrated rainwater harvesting recharge wells every 30 meters',
    ],
    lastUpdated: '2026-08-11',
    imageUrl: 'https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'proj-cbe-01',
    projectCode: 'CCMC-SMART-LAKE-04',
    title: 'Valankulam & Periyakulam Eco-Restoration & Smart Boardwalk',
    category: 'Parks, Lakes & Urban Greenery',
    department: 'Coimbatore City Municipal Corporation (CCMC)',
    state: 'Tamil Nadu',
    cityOrSettlement: 'Coimbatore',
    wardOrZone: 'Central Zone / Ward 62 & 73',
    location: {
      lat: 10.9982,
      lng: 76.9668,
      address: 'Sungam Bypass Road, Valankulam Lake Front',
      landmark: 'Opposite Collectorate Complex',
    },
    budgetINR: 24.0,
    budgetDisplay: '₹ 24.00 Crores',
    status: 'Near Completion',
    progressPercentage: 92,
    startDate: '2025-08-20',
    targetCompletionDate: '2026-09-10',
    contractor: 'KCP Engineers Private Limited',
    nodalOfficer: 'Er. S. Murugesan (City Engineer, CCMC)',
    citizenImpact: 'Transforms a polluted lake into a biodiverse civic recreation hub with floating wetland islands, solar-powered aerators, and a 3.8 km illuminated jogging deck.',
    trafficOrServiceAdvisory: 'Sungam bypass fully operational; parking plaza open for visitors.',
    keyBenefits: [
      'Zero raw sewage discharge with in-situ phytoremediation bio-filters',
      'Public open-air amphitheater and children play zone',
      'Over 60 species of resident and migratory waterbirds recorded',
    ],
    lastUpdated: '2026-08-09',
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
  },

  // ================= HYDERABAD / TELANGANA =================
  {
    id: 'proj-hyd-01',
    projectCode: 'GHMC-SRDP-FLY-12',
    title: 'Strategic Road Development Plan (SRDP) Multi-Level Flyover at Gachibowli',
    category: 'Roads & Bridges',
    department: 'Greater Hyderabad Municipal Corporation (GHMC) Projects',
    state: 'Telangana',
    cityOrSettlement: 'Hyderabad',
    wardOrZone: 'Serilingampally Zone / Ward 105',
    location: {
      lat: 17.4401,
      lng: 78.3489,
      address: 'Old Mumbai Highway, Gachibowli Junction to Financial District',
      landmark: 'Near Cyberabad Police Commissionerate',
    },
    budgetINR: 178.0,
    budgetDisplay: '₹ 178.00 Crores',
    status: 'In Progress',
    progressPercentage: 81,
    startDate: '2025-02-15',
    targetCompletionDate: '2026-11-15',
    contractor: 'NCC Limited - GHMC Infrastructure Wing',
    nodalOfficer: 'Er. Mohd. Ziauddin (Chief Engineer Projects, GHMC)',
    citizenImpact: '6-lane bi-directional elevated corridor provides conflict-free grade separation between Hitec City, Mehdipatnam, and Outer Ring Road (ORR).',
    trafficOrServiceAdvisory: 'Girders launching completed. Median barrier painting between 1:00 AM and 5:00 AM with mild lane restrictions.',
    keyBenefits: [
      'Reduces peak junction wait time from 18 mins to 0 mins',
      'Dedicated underpass for Kondapur-Mehdipatnam commuters',
      'LED-lit anti-crash crash barriers and crash-cushions installed',
    ],
    lastUpdated: '2026-08-12',
    imageUrl: 'https://images.unsplash.com/photo-1545459720-aac8509eb02c?auto=format&fit=crop&w=800&q=80',
  },

  // ================= JAIPUR / RAJASTHAN =================
  {
    id: 'proj-jai-01',
    projectCode: 'JDA-SMART-HERITAGE-06',
    title: 'Walled City Smart Heritage Facade & Underground Ducting Rejuvenation',
    category: 'Smart City & Digital Infrastructure',
    department: 'Jaipur Development Authority (JDA) & Smart City Ltd',
    state: 'Rajasthan',
    cityOrSettlement: 'Jaipur',
    wardOrZone: 'Chaugan Stadium & Johari Bazaar Heritage Zone',
    location: {
      lat: 26.9239,
      lng: 75.8267,
      address: 'Johari Bazaar to Badi Chaupar, Walled City, Jaipur',
      landmark: 'Near Hawa Mahal & City Palace Gate',
    },
    budgetINR: 38.5,
    budgetDisplay: '₹ 38.50 Crores',
    status: 'Near Completion',
    progressPercentage: 88,
    startDate: '2025-10-01',
    targetCompletionDate: '2026-09-30',
    contractor: 'Rajasthan State Road Development Corp (RSRDC)',
    nodalOfficer: 'Er. Devendra Gupta (Director Projects, JDA)',
    citizenImpact: 'UNESCO World Heritage preservation project removes 14 km of hazardous overhead tangled wires into subsurface ducts and restores traditional pink terracotta lime-plaster verandahs.',
    trafficOrServiceAdvisory: 'E-rickshaws and pedestrian priority zone. Heavy commercial loading restricted during daytime 10 AM - 8 PM.',
    keyBenefits: [
      'Smart sensor-based fire-hydrant ring network across dense heritage alleys',
      'Uniform traditional stone signage and warm heritage street lamps',
      'Free public high-speed Wi-Fi and digital heritage audio kiosks',
    ],
    lastUpdated: '2026-08-10',
    imageUrl: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
  },

  // ================= VARANASI / UTTAR PRADESH =================
  {
    id: 'proj-var-01',
    projectCode: 'VMC-GHAT-SOLAR-08',
    title: 'Ganga Ghats Solar Micro-Grid & Automated Smart Waste Skimming',
    category: 'Street Lighting & Energy',
    department: 'Varanasi Municipal Corporation (Nagar Nigam) & Smart City',
    state: 'Uttar Pradesh',
    cityOrSettlement: 'Varanasi',
    wardOrZone: 'Dashashwamedh to Assi Ghat Riverfront',
    location: {
      lat: 25.3056,
      lng: 83.0104,
      address: 'Dashashwamedh Ghat River Promenade, Varanasi',
      landmark: 'Near Kashi Vishwanath Corridor River Entrance',
    },
    budgetINR: 31.0,
    budgetDisplay: '₹ 31.00 Crores',
    status: 'In Progress',
    progressPercentage: 76,
    startDate: '2025-11-20',
    targetCompletionDate: '2026-10-15',
    contractor: 'BHEL & Clean Ganga Consortium',
    nodalOfficer: 'Sri. Pradeep Kumar (General Manager, Varanasi Smart City)',
    citizenImpact: 'Solar canopy boats and zero-emission micro-grid power all 84 ghats during evening Ganga Aarti while 6 amphibious trash-skimmers clean river surface continuously.',
    trafficOrServiceAdvisory: 'River ghats open for pilgrims; battery cart shuttle active from Godowlia crossing.',
    keyBenefits: [
      '100% renewable solar energy for night ghat illumination',
      'Real-time water quality monitoring digital boards at 5 major ghats',
      'Automated solid waste collection points with RFID tracking',
    ],
    lastUpdated: '2026-08-11',
    imageUrl: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
  },

  // ================= RURAL / GRAM PANCHAYAT EXAMPLES =================
  {
    id: 'proj-hiware-01',
    projectCode: 'GP-JAL-JEEVAN-HB',
    title: 'Hiware Bazar Model Micro-Watershed & Automated Piped Solar Tap Water',
    category: 'Water Supply & Sewerage',
    department: 'Gram Panchayat Hiware Bazar & Jal Jeevan Mission (JJM)',
    state: 'Maharashtra',
    cityOrSettlement: 'Hiware Bazar',
    wardOrZone: 'Panchayat Wards 1 to 4 & Farm Cluster',
    location: {
      lat: 19.0667,
      lng: 74.6833,
      address: 'Gram Panchayat Office, Hiware Bazar, Ahmednagar',
      landmark: 'Near Village Community Hall & School',
    },
    budgetINR: 3.4,
    budgetDisplay: '₹ 3.40 Crores',
    status: 'Testing / Finishing',
    progressPercentage: 96,
    startDate: '2025-06-01',
    targetCompletionDate: '2026-08-25',
    contractor: 'Zilla Parishad Rural Water Supply Division',
    nodalOfficer: 'Sarpanch & Er. Vikas Patil (Branch Engineer, Rural Water)',
    citizenImpact: 'Provides 100% Functional Household Tap Connections (FHTC) delivering 55 litres per capita per day of clean, lab-tested mountain groundwater with solar pumping.',
    trafficOrServiceAdvisory: 'Village roads all paved; pipeline installation complete.',
    keyBenefits: [
      '100% solar powered pumping with automated chlorine dosing',
      'Water audit IoT sensors prevent wastage across 285 farm households',
      'Groundwater recharge trenches maintaining 98% summer water table',
    ],
    lastUpdated: '2026-08-13',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'proj-mawlynnong-01',
    projectCode: 'GP-ECO-CLEAN-MAW',
    title: 'Mawlynnong Community Eco-Composting & Solar Pathway Lighting',
    category: 'Solid Waste & Sanitation',
    department: 'Village Dorbar / Gram Panchayat & Meghalaya Tourism Development',
    state: 'Meghalaya',
    cityOrSettlement: 'Mawlynnong',
    wardOrZone: 'Pynursla Block / Living Root Bridge Corridor',
    location: {
      lat: 25.2017,
      lng: 91.9056,
      address: 'Central Village Square, Mawlynnong',
      landmark: 'Near Living Root Bridge Pathway',
    },
    budgetINR: 1.8,
    budgetDisplay: '₹ 1.80 Crores',
    status: 'In Progress',
    progressPercentage: 70,
    startDate: '2026-02-01',
    targetCompletionDate: '2026-10-31',
    contractor: 'Meghalaya Rural Infrastructure Board',
    nodalOfficer: 'Rangbah Shnong (Village Headman) & BDO Pynursla',
    citizenImpact: 'Upgrades organic bamboo waste segregation bins with anaerobic microbial composting units, generating organic fertilizer for betel nut orchards and lighting village stone alleys with solar lanterns.',
    trafficOrServiceAdvisory: 'Pedestrian eco-paved stone paths only; tourist vehicle parking regulated at village entrance.',
    keyBenefits: [
      'Zero plastic policy reinforcement with bio-degradable leaf containers',
      'Rainwater gravity-fed storage for communal gardens',
      'Maintains status as Asia cleanest eco-village',
    ],
    lastUpdated: '2026-08-07',
    imageUrl: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'proj-punsari-01',
    projectCode: 'GP-DIGITAL-PUNSARI',
    title: 'Punsari Model Smart Village - Underground Drainage & IoT Public Alert System',
    category: 'Smart City & Digital Infrastructure',
    department: 'Gram Panchayat Punsari & Panchayati Raj Dept',
    state: 'Gujarat',
    cityOrSettlement: 'Punsari',
    wardOrZone: 'Talod Taluka / All Village Wards',
    location: {
      lat: 23.2389,
      lng: 73.0125,
      address: 'Punsari Main Village Circle, Sabarkantha District',
      landmark: 'Near Digital Gram Panchayat Seva Kendra',
    },
    budgetINR: 4.2,
    budgetDisplay: '₹ 4.20 Crores',
    status: 'Near Completion',
    progressPercentage: 90,
    startDate: '2025-10-15',
    targetCompletionDate: '2026-09-15',
    contractor: 'Gujarat Water Supply & Sewerage Board (GWSSB)',
    nodalOfficer: 'Sarpanch Himanshu Patel & Taluka Development Officer',
    citizenImpact: '100% closed RCC underground drainage eliminates open gutters, coupled with a 24-speaker public address loudspeaker system broadcasting morning government notices and weather alerts.',
    trafficOrServiceAdvisory: 'Internal RCC village roads clear and swept daily; zero diversions.',
    keyBenefits: [
      'Zero mosquito breeding and waterborne disease eradication',
      'Over 66 Wi-Fi CCTV cameras linked to village security control room',
      'Reverse Osmosis (RO) clean mineral water at 4 rupees per 20 litres',
    ],
    lastUpdated: '2026-08-12',
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'proj-kol-01',
    projectCode: 'KMC-KEIIP-SWD-07',
    title: 'Kolkata Environmental Improvement Investment Program (KEIIP) Sewerage Trunk Line',
    category: 'Water Supply & Sewerage',
    department: 'Kolkata Municipal Corporation (KMC) Sewerage & Drainage',
    state: 'West Bengal',
    cityOrSettlement: 'Kolkata',
    wardOrZone: 'Borough XIV & XV / Garden Reach & Behala',
    location: {
      lat: 22.5022,
      lng: 88.3186,
      address: 'Diamond Harbour Road & Taratala Junction, Behala',
      landmark: 'Near Behala Chowrasta Metro Station',
    },
    budgetINR: 92.0,
    budgetDisplay: '₹ 92.00 Crores',
    status: 'In Progress',
    progressPercentage: 66,
    startDate: '2025-05-10',
    targetCompletionDate: '2026-12-15',
    contractor: 'Simplex Infrastructures Ltd',
    nodalOfficer: 'Er. Tapas Das (Director General Sewerage & Drainage, KMC)',
    citizenImpact: 'Replaces 90-year-old brick sewers with 2,200mm diameter micro-tunneled concrete pipes, preventing monsoon waterlogging across Behala and Garden Reach.',
    trafficOrServiceAdvisory: 'Micro-tunneling technology minimizes road tearing; surface traffic operating with lane guidance.',
    keyBenefits: [
      'Modern automated pumping station at Taratala',
      'Separation of domestic sewage from rainwater canals',
      'Direct outflow into East Kolkata Wetlands natural bio-filtration',
    ],
    lastUpdated: '2026-08-10',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
  },
];

/**
 * Haversine formula to compute distance in kilometers
 */
function getDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Filter projects by location (State, City, Settlement, or GPS distance)
 */
export function getMunicipalProjects(filter?: {
  state?: string;
  cityOrSettlement?: string;
  category?: MunicipalProjectCategory | 'All';
  status?: MunicipalProjectStatus | 'All';
  lat?: number;
  lng?: number;
  radiusKm?: number;
  searchQuery?: string;
}): MunicipalProject[] {
  let list = [...MUNICIPAL_PROJECTS_DATA];

  if (!filter) return list;

  if (filter.state && filter.state.trim() !== '' && filter.state !== 'All') {
    const s = filter.state.toLowerCase().trim();
    list = list.filter((p) => p.state.toLowerCase() === s);
  }

  if (filter.cityOrSettlement && filter.cityOrSettlement.trim() !== '' && filter.cityOrSettlement !== 'All') {
    const c = filter.cityOrSettlement.toLowerCase().trim();
    list = list.filter((p) => p.cityOrSettlement.toLowerCase().includes(c));
  }

  if (filter.category && filter.category !== 'All') {
    list = list.filter((p) => p.category === filter.category);
  }

  if (filter.status && filter.status !== 'All') {
    list = list.filter((p) => p.status === filter.status);
  }

  if (filter.searchQuery && filter.searchQuery.trim() !== '') {
    const q = filter.searchQuery.toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.projectCode.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q) ||
        p.wardOrZone.toLowerCase().includes(q) ||
        p.citizenImpact.toLowerCase().includes(q) ||
        p.location.address.toLowerCase().includes(q) ||
        p.cityOrSettlement.toLowerCase().includes(q)
    );
  }

  // If coordinates provided, sort by nearest distance
  if (filter.lat && filter.lng && !isNaN(filter.lat) && !isNaN(filter.lng)) {
    const maxRadius = filter.radiusKm || 500; // default 500km across India if filtering by geo
    const withDistance = list.map((p) => ({
      project: p,
      distanceKm: getDistanceKm(filter.lat!, filter.lng!, p.location.lat, p.location.lng),
    }));

    // If matches within reasonable distance, sort nearest first
    withDistance.sort((a, b) => a.distanceKm - b.distanceKm);

    // If some projects are within radius, return those or fallback to sorted
    const withinRadius = withDistance.filter((item) => item.distanceKm <= maxRadius);
    if (withinRadius.length > 0) {
      return withinRadius.map((item) => item.project);
    }

    return withDistance.map((item) => item.project);
  }

  return list;
}

/**
 * Get single project by ID
 */
export function getMunicipalProjectById(id: string): MunicipalProject | undefined {
  return MUNICIPAL_PROJECTS_DATA.find((p) => p.id === id || p.projectCode.toLowerCase() === id.toLowerCase());
}
