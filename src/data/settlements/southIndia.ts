import { IndiaStateInfo } from '../../types';

export const SOUTH_INDIA_STATES: IndiaStateInfo[] = [
  {
    state: 'Karnataka',
    type: 'State',
    capital: 'Bengaluru',
    districts: ['Bengaluru Urban', 'Bengaluru Rural', 'Mysuru', 'Dakshina Kannada', 'Belagavi', 'Kalaburagi', 'Davanagere', 'Shivamogga', 'Tumakuru', 'Ballari', 'Udupi', 'Hassan', 'Mandya', 'Chikkamagaluru', 'Uttara Kannada', 'Kodagu', 'Kolar', 'Bagalkote', 'Vijayapura', 'Gadag'],
    settlements: [
      // CITIES
      { id: 'ka-bengaluru', name: 'Bengaluru', type: 'City', district: 'Bengaluru Urban', state: 'Karnataka', stateType: 'State', administrativeBody: 'BBMP (Bruhat Bengaluru Mahanagara Palike)', lat: 12.9716, lng: 77.5946, zoom: 14, defaultNeighborhood: 'MG Road / Indiranagar / Koramangala', defaultPincode: '560001', populationTier: 'Metropolitan' },
      { id: 'ka-mysuru', name: 'Mysuru', type: 'City', district: 'Mysuru', state: 'Karnataka', stateType: 'State', administrativeBody: 'MCC (Mysuru City Corporation)', lat: 12.2958, lng: 76.6394, zoom: 13, defaultNeighborhood: 'Sayyaji Rao Road / Saraswathipuram', defaultPincode: '570001', populationTier: 'Major Urban' },
      { id: 'ka-hubballi-dharwad', name: 'Hubballi-Dharwad', type: 'City', district: 'Dharwad', state: 'Karnataka', stateType: 'State', administrativeBody: 'HDMC (Hubballi-Dharwad Municipal Corp)', lat: 15.3647, lng: 75.1240, zoom: 13, defaultNeighborhood: 'CBT / Vidyanagar / Station Road', defaultPincode: '580020', populationTier: 'Major Urban' },
      { id: 'ka-mangaluru', name: 'Mangaluru', type: 'City', district: 'Dakshina Kannada', state: 'Karnataka', stateType: 'State', administrativeBody: 'MCC (Mangaluru City Corporation)', lat: 12.9141, lng: 74.8560, zoom: 13, defaultNeighborhood: 'Hampankatta / Kadri / Bejai', defaultPincode: '575001', populationTier: 'Major Urban' },
      { id: 'ka-belagavi', name: 'Belagavi', type: 'City', district: 'Belagavi', state: 'Karnataka', stateType: 'State', administrativeBody: 'City Corporation of Belagavi', lat: 15.8497, lng: 74.4977, zoom: 13, defaultNeighborhood: 'Tilakwadi / Camp / Khade Bazar', defaultPincode: '590001', populationTier: 'Major Urban' },
      { id: 'ka-kalaburagi', name: 'Kalaburagi (Gulbarga)', type: 'City', district: 'Kalaburagi', state: 'Karnataka', stateType: 'State', administrativeBody: 'GCC (Kalaburagi City Corporation)', lat: 17.3297, lng: 76.8343, zoom: 13, defaultNeighborhood: 'Super Market / Station Road', defaultPincode: '585101', populationTier: 'Major Urban' },
      { id: 'ka-shivamogga', name: 'Shivamogga', type: 'City', district: 'Shivamogga', state: 'Karnataka', stateType: 'State', administrativeBody: 'SMC (Shivamogga City Corporation)', lat: 13.9299, lng: 75.5681, zoom: 13, defaultNeighborhood: 'Gandhi Bazar / Durgigudi', defaultPincode: '577201', populationTier: 'Major Urban' },
      { id: 'ka-davanagere', name: 'Davanagere', type: 'City', district: 'Davanagere', state: 'Karnataka', stateType: 'State', administrativeBody: 'DCC (Davanagere City Corporation)', lat: 14.4644, lng: 75.9218, zoom: 13, defaultNeighborhood: 'PJ Extension / Mandipet', defaultPincode: '577002', populationTier: 'Major Urban' },
      { id: 'ka-ballari', name: 'Ballari', type: 'City', district: 'Ballari', state: 'Karnataka', stateType: 'State', administrativeBody: 'BCC (Ballari City Corporation)', lat: 15.1394, lng: 76.9214, zoom: 13, defaultNeighborhood: 'Cantonment / Brucepet', defaultPincode: '583101', populationTier: 'Major Urban' },
      { id: 'ka-tumakuru', name: 'Tumakuru', type: 'City', district: 'Tumakuru', state: 'Karnataka', stateType: 'State', administrativeBody: 'TMC (Tumakuru City Corporation)', lat: 13.3379, lng: 77.1173, zoom: 13, defaultNeighborhood: 'MG Road / Ashok Nagar', defaultPincode: '572101', populationTier: 'Major Urban' },
      { id: 'ka-vijayapura', name: 'Vijayapura (Bijapur)', type: 'City', district: 'Vijayapura', state: 'Karnataka', stateType: 'State', administrativeBody: 'Vijayapura City Corporation', lat: 16.8302, lng: 75.7100, zoom: 13, defaultNeighborhood: 'Gandhi Chowk / Station Road', defaultPincode: '586101', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'ka-udupi', name: 'Udupi', type: 'Town', district: 'Udupi', state: 'Karnataka', stateType: 'State', administrativeBody: 'Udupi City Municipal Council', lat: 13.3409, lng: 74.7421, zoom: 13, defaultNeighborhood: 'Car Street / Manipal / Kalsanka', defaultPincode: '576101', populationTier: 'Semi-Urban' },
      { id: 'ka-hassan', name: 'Hassan', type: 'Town', district: 'Hassan', state: 'Karnataka', stateType: 'State', administrativeBody: 'Hassan City Municipal Council', lat: 13.0033, lng: 76.1004, zoom: 13, defaultNeighborhood: 'BM Road / Vidyanagar', defaultPincode: '573201', populationTier: 'Semi-Urban' },
      { id: 'ka-mandya', name: 'Mandya', type: 'Town', district: 'Mandya', state: 'Karnataka', stateType: 'State', administrativeBody: 'Mandya City Municipal Council', lat: 12.5218, lng: 76.8951, zoom: 13, defaultNeighborhood: 'VV Road / Ashoknagar', defaultPincode: '571401', populationTier: 'Semi-Urban' },
      { id: 'ka-chikkamagaluru', name: 'Chikkamagaluru', type: 'Town', district: 'Chikkamagaluru', state: 'Karnataka', stateType: 'State', administrativeBody: 'Chikkamagaluru City Municipal Council', lat: 13.3161, lng: 75.7720, zoom: 13, defaultNeighborhood: 'MG Road / Indira Gandhi Road', defaultPincode: '577101', populationTier: 'Semi-Urban' },
      { id: 'ka-madikeri', name: 'Madikeri (Coorg)', type: 'Town', district: 'Kodagu', state: 'Karnataka', stateType: 'State', administrativeBody: 'Madikeri Town Municipal Council', lat: 12.4244, lng: 75.7382, zoom: 13, defaultNeighborhood: 'College Road / Raja Seat Road', defaultPincode: '571201', populationTier: 'Semi-Urban' },
      { id: 'ka-karwar', name: 'Karwar', type: 'Town', district: 'Uttara Kannada', state: 'Karnataka', stateType: 'State', administrativeBody: 'Karwar City Municipal Council', lat: 14.8135, lng: 74.1298, zoom: 13, defaultNeighborhood: 'Main Road / Kodibag', defaultPincode: '581301', populationTier: 'Semi-Urban' },
      { id: 'ka-hosapete', name: 'Hosapete', type: 'Town', district: 'Vijayanagara', state: 'Karnataka', stateType: 'State', administrativeBody: 'Hosapete City Municipal Council', lat: 15.2689, lng: 76.3909, zoom: 13, defaultNeighborhood: 'Station Road / Dam Road', defaultPincode: '583201', populationTier: 'Semi-Urban' },
      { id: 'ka-gokarna', name: 'Gokarna', type: 'Town', district: 'Uttara Kannada', state: 'Karnataka', stateType: 'State', administrativeBody: 'Gokarna Town Panchayat', lat: 14.5479, lng: 74.3188, zoom: 14, defaultNeighborhood: 'Temple Car Street / Main Beach Road', defaultPincode: '581326', populationTier: 'Semi-Urban' },
      { id: 'ka-dandeli', name: 'Dandeli', type: 'Town', district: 'Uttara Kannada', state: 'Karnataka', stateType: 'State', administrativeBody: 'Dandeli Town Municipal Council', lat: 15.2458, lng: 74.6234, zoom: 13, defaultNeighborhood: 'Kulai Road / Bus Stand Road', defaultPincode: '581325', populationTier: 'Semi-Urban' },
      { id: 'ka-thirthahalli', name: 'Thirthahalli', type: 'Town', district: 'Shivamogga', state: 'Karnataka', stateType: 'State', administrativeBody: 'Thirthahalli Town Panchayat', lat: 13.6934, lng: 75.2412, zoom: 13, defaultNeighborhood: 'Tunga River Road / Main Bazar', defaultPincode: '577432', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'ka-hampi-village', name: 'Hampi Heritage Village', type: 'Village', district: 'Vijayanagara', state: 'Karnataka', stateType: 'State', administrativeBody: 'Hampi Gram Panchayat & HWHAMA', lat: 15.3350, lng: 76.4600, zoom: 14, defaultNeighborhood: 'Virupaksha Bazaar / Kamalapura Road', defaultPincode: '583239', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Hosapete Taluk' },
      { id: 'ka-shravanabelagola', name: 'Shravanabelagola', type: 'Village', district: 'Hassan', state: 'Karnataka', stateType: 'State', administrativeBody: 'Shravanabelagola Gram Panchayat', lat: 12.8596, lng: 76.4837, zoom: 14, defaultNeighborhood: 'Vindhyagiri Foot / Car Street', defaultPincode: '573135', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Channarayapatna Taluk' },
      { id: 'ka-melukote', name: 'Melukote', type: 'Village', district: 'Mandya', state: 'Karnataka', stateType: 'State', administrativeBody: 'Melukote Gram Panchayat', lat: 12.6625, lng: 76.6547, zoom: 14, defaultNeighborhood: 'Kalyani Lake Road / Cheluvanarayana Swamy Temple', defaultPincode: '571431', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Pandavapura Taluk' },
      { id: 'ka-agumbe', name: 'Agumbe (Rainforest Village)', type: 'Village', district: 'Shivamogga', state: 'Karnataka', stateType: 'State', administrativeBody: 'Agumbe Gram Panchayat', lat: 13.5042, lng: 75.0935, zoom: 14, defaultNeighborhood: 'Sunset Point Road / ARRS Station', defaultPincode: '577411', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Thirthahalli Taluk' },
      { id: 'ka-banavasi', name: 'Banavasi', type: 'Village', district: 'Uttara Kannada', state: 'Karnataka', stateType: 'State', administrativeBody: 'Banavasi Gram Panchayat', lat: 14.5361, lng: 75.0125, zoom: 14, defaultNeighborhood: 'Madhukeshwara Temple Road', defaultPincode: '581318', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Sirsi Taluk' },
      { id: 'ka-kudremukh', name: 'Kudremukh Rural Hamlet', type: 'Village', district: 'Chikkamagaluru', state: 'Karnataka', stateType: 'State', administrativeBody: 'Samse Gram Panchayat', lat: 13.2185, lng: 75.2570, zoom: 13, defaultNeighborhood: 'National Park Road / Tea Estate Junction', defaultPincode: '577142', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Mudigere Taluk' },
      { id: 'ka-badami-rural', name: 'Badami Rural & Guledgudda', type: 'Village', district: 'Bagalkote', state: 'Karnataka', stateType: 'State', administrativeBody: 'Badami Rural Gram Panchayat', lat: 15.9189, lng: 75.6766, zoom: 13, defaultNeighborhood: 'Cave Road / Agastya Lake', defaultPincode: '587201', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Badami Taluk' },
    ],
    cities: [],
  },

  {
    state: 'Tamil Nadu',
    type: 'State',
    capital: 'Chennai',
    districts: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tiruppur', 'Erode', 'Tirunelveli', 'Vellore', 'Thoothukudi', 'Thanjavur', 'Kancheepuram', 'Dindigul', 'Nilgiris', 'Sivaganga', 'Ramanathapuram', 'Kanyakumari', 'Cuddalore', 'Nagapattinam', 'Chengalpattu'],
    settlements: [
      // CITIES
      { id: 'tn-chennai', name: 'Chennai', type: 'City', district: 'Chennai', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'GCC (Greater Chennai Corporation)', lat: 13.0827, lng: 80.2707, zoom: 14, defaultNeighborhood: 'Anna Nagar / T. Nagar / Mylapore', defaultPincode: '600001', populationTier: 'Metropolitan' },
      { id: 'tn-coimbatore', name: 'Coimbatore', type: 'City', district: 'Coimbatore', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'CCMC (Coimbatore City Municipal Corp)', lat: 11.0168, lng: 76.9558, zoom: 13, defaultNeighborhood: 'RS Puram / Gandhipuram / Race Course', defaultPincode: '641001', populationTier: 'Major Urban' },
      { id: 'tn-madurai', name: 'Madurai', type: 'City', district: 'Madurai', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'MCC (Madurai Corporation)', lat: 9.9252, lng: 78.1198, zoom: 13, defaultNeighborhood: 'Meenakshi Amman Temple Zone / KK Nagar', defaultPincode: '625001', populationTier: 'Major Urban' },
      { id: 'tn-tiruchirappalli', name: 'Tiruchirappalli (Trichy)', type: 'City', district: 'Tiruchirappalli', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'TMC (Tiruchirappalli City Corporation)', lat: 10.7905, lng: 78.7047, zoom: 13, defaultNeighborhood: 'Thillai Nagar / Srirangam / Cantonment', defaultPincode: '620001', populationTier: 'Major Urban' },
      { id: 'tn-salem', name: 'Salem', type: 'City', district: 'Salem', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Salem City Municipal Corporation', lat: 11.6643, lng: 78.1460, zoom: 13, defaultNeighborhood: 'Fairlands / Junction Road', defaultPincode: '636001', populationTier: 'Major Urban' },
      { id: 'tn-tiruppur', name: 'Tiruppur', type: 'City', district: 'Tiruppur', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Tiruppur City Municipal Corporation', lat: 11.1085, lng: 77.3411, zoom: 13, defaultNeighborhood: 'Kumaran Road / Avinashi Road', defaultPincode: '641601', populationTier: 'Major Urban' },
      { id: 'tn-erode', name: 'Erode', type: 'City', district: 'Erode', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Erode City Municipal Corporation', lat: 11.3410, lng: 77.7172, zoom: 13, defaultNeighborhood: 'Perundurai Road / Brough Road', defaultPincode: '638001', populationTier: 'Major Urban' },
      { id: 'tn-tirunelveli', name: 'Tirunelveli', type: 'City', district: 'Tirunelveli', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Tirunelveli City Municipal Corporation', lat: 8.7139, lng: 77.7567, zoom: 13, defaultNeighborhood: 'Palayamkottai / Junction / Town', defaultPincode: '627001', populationTier: 'Major Urban' },
      { id: 'tn-vellore', name: 'Vellore', type: 'City', district: 'Vellore', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Vellore City Municipal Corporation', lat: 12.9165, lng: 79.1325, zoom: 13, defaultNeighborhood: 'Katpadi / Gandhi Nagar / Fort Area', defaultPincode: '632001', populationTier: 'Major Urban' },
      { id: 'tn-thoothukudi', name: 'Thoothukudi (Tuticorin)', type: 'City', district: 'Thoothukudi', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Thoothukudi City Corporation', lat: 8.7642, lng: 78.1348, zoom: 13, defaultNeighborhood: 'Beach Road / Palayamkottai Road', defaultPincode: '628001', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'tn-thanjavur', name: 'Thanjavur', type: 'Town', district: 'Thanjavur', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Thanjavur Corporation / Municipality', lat: 10.7870, lng: 79.1378, zoom: 13, defaultNeighborhood: 'Big Temple Road / Medical College Road', defaultPincode: '613001', populationTier: 'Semi-Urban' },
      { id: 'tn-kancheepuram', name: 'Kancheepuram', type: 'Town', district: 'Kancheepuram', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Kancheepuram Municipality', lat: 12.8342, lng: 79.7036, zoom: 13, defaultNeighborhood: 'Gandhi Road / Ekambaranathar Sannidhi', defaultPincode: '631501', populationTier: 'Semi-Urban' },
      { id: 'tn-ooty', name: 'Udhagamandalam (Ooty)', type: 'Town', district: 'Nilgiris', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Ooty Municipality', lat: 11.4102, lng: 76.6950, zoom: 13, defaultNeighborhood: 'Commercial Road / Charing Cross', defaultPincode: '643001', populationTier: 'Semi-Urban' },
      { id: 'tn-kodaikanal', name: 'Kodaikanal', type: 'Town', district: 'Dindigul', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Kodaikanal Municipality', lat: 10.2381, lng: 77.4892, zoom: 13, defaultNeighborhood: 'Lake Road / Coaker Walk', defaultPincode: '624101', populationTier: 'Semi-Urban' },
      { id: 'tn-kumbakonam', name: 'Kumbakonam', type: 'Town', district: 'Thanjavur', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Kumbakonam Corporation', lat: 10.9601, lng: 79.3845, zoom: 13, defaultNeighborhood: 'Mahamaham Tank Road / TSR Big Street', defaultPincode: '612001', populationTier: 'Semi-Urban' },
      { id: 'tn-rameswaram', name: 'Rameswaram', type: 'Town', district: 'Ramanathapuram', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Rameswaram Municipality', lat: 9.2876, lng: 79.3129, zoom: 14, defaultNeighborhood: 'Car Street / Agni Theertham Road', defaultPincode: '623526', populationTier: 'Semi-Urban' },
      { id: 'tn-kanyakumari', name: 'Kanyakumari', type: 'Town', district: 'Kanyakumari', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Kanyakumari Town Panchayat', lat: 8.0883, lng: 77.5385, zoom: 14, defaultNeighborhood: 'Beach Road / Main Bazar', defaultPincode: '629702', populationTier: 'Semi-Urban' },
      { id: 'tn-mahabalipuram', name: 'Mamallapuram (Mahabalipuram)', type: 'Town', district: 'Chengalpattu', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Mamallapuram Town Panchayat', lat: 12.6269, lng: 80.1927, zoom: 14, defaultNeighborhood: 'Shore Temple Road / ECR Junction', defaultPincode: '603104', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'tn-kanadukathan', name: 'Kanadukathan (Chettinad Heritage Village)', type: 'Village', district: 'Sivaganga', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Kanadukathan Town & Gram Panchayat', lat: 10.1738, lng: 78.7845, zoom: 14, defaultNeighborhood: 'Chettinad Palace Street / Agraharam', defaultPincode: '630103', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Karaikkudi Taluk' },
      { id: 'tn-dhanushkodi', name: 'Dhanushkodi Coastal Village', type: 'Village', district: 'Ramanathapuram', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Rameswaram Rural Gram Panchayat', lat: 9.1770, lng: 79.4160, zoom: 14, defaultNeighborhood: 'Old Railway Station / Arichal Munai', defaultPincode: '623526', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Rameswaram Taluk' },
      { id: 'tn-poompuhar', name: 'Poompuhar (Kaveripoompattinam)', type: 'Village', district: 'Mayiladuthurai', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Poompuhar Gram Panchayat', lat: 11.1466, lng: 79.8519, zoom: 14, defaultNeighborhood: 'Silappathikara Art Gallery / Beach Area', defaultPincode: '609105', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Sirkazhi Taluk' },
      { id: 'tn-valparai-rural', name: 'Valparai Tea Hamlets', type: 'Village', district: 'Coimbatore', state: 'Tamil Nadu', stateType: 'State', administrativeBody: 'Valparai Rural Panchayat Union', lat: 10.3242, lng: 76.9558, zoom: 13, defaultNeighborhood: 'Sholayar Dam Road / Stanmore Estate', defaultPincode: '642127', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Valparai Taluk' },
    ],
    cities: [],
  },

  {
    state: 'Kerala',
    type: 'State',
    capital: 'Thiruvananthapuram',
    districts: ['Thiruvananthapuram', 'Ernakulam', 'Kozhikode', 'Kollam', 'Thrissur', 'Kannur', 'Alappuzha', 'Kottayam', 'Palakkad', 'Malappuram', 'Wayanad', 'Idukki', 'Pathanamthitta', 'Kasaragod'],
    settlements: [
      // CITIES
      { id: 'kl-thiruvananthapuram', name: 'Thiruvananthapuram', type: 'City', district: 'Thiruvananthapuram', state: 'Kerala', stateType: 'State', administrativeBody: 'TMC (Thiruvananthapuram Municipal Corp)', lat: 8.5241, lng: 76.9366, zoom: 14, defaultNeighborhood: 'MG Road / Kowdiar / Palayam', defaultPincode: '695001', populationTier: 'Major Urban' },
      { id: 'kl-kochi', name: 'Kochi (Cochin)', type: 'City', district: 'Ernakulam', state: 'Kerala', stateType: 'State', administrativeBody: 'KMC (Kochi Municipal Corporation)', lat: 9.9312, lng: 76.2673, zoom: 14, defaultNeighborhood: 'MG Road / Fort Kochi / Marine Drive', defaultPincode: '682001', populationTier: 'Metropolitan' },
      { id: 'kl-kozhikode', name: 'Kozhikode (Calicut)', type: 'City', district: 'Kozhikode', state: 'Kerala', stateType: 'State', administrativeBody: 'Kozhikode Municipal Corporation', lat: 11.2588, lng: 75.7804, zoom: 13, defaultNeighborhood: 'SM Street / Mavoor Road / Beach Road', defaultPincode: '673001', populationTier: 'Major Urban' },
      { id: 'kl-kollam', name: 'Kollam (Quilon)', type: 'City', district: 'Kollam', state: 'Kerala', stateType: 'State', administrativeBody: 'Kollam Municipal Corporation', lat: 8.8932, lng: 76.6141, zoom: 13, defaultNeighborhood: 'Chinnakada / Beach Road', defaultPincode: '691001', populationTier: 'Major Urban' },
      { id: 'kl-thrissur', name: 'Thrissur', type: 'City', district: 'Thrissur', state: 'Kerala', stateType: 'State', administrativeBody: 'Thrissur Municipal Corporation', lat: 10.5276, lng: 76.2144, zoom: 13, defaultNeighborhood: 'Swaraj Round / MG Road', defaultPincode: '680001', populationTier: 'Major Urban' },
      { id: 'kl-kannur', name: 'Kannur', type: 'City', district: 'Kannur', state: 'Kerala', stateType: 'State', administrativeBody: 'Kannur Municipal Corporation', lat: 11.8745, lng: 75.3704, zoom: 13, defaultNeighborhood: 'Fort Road / Thavakkara', defaultPincode: '670001', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'kl-alappuzha', name: 'Alappuzha (Alleppey)', type: 'Town', district: 'Alappuzha', state: 'Kerala', stateType: 'State', administrativeBody: 'Alappuzha Municipality', lat: 9.4981, lng: 76.3388, zoom: 13, defaultNeighborhood: 'Finishing Point / Beach Road / Mullakkal', defaultPincode: '688001', populationTier: 'Semi-Urban' },
      { id: 'kl-kottayam', name: 'Kottayam', type: 'Town', district: 'Kottayam', state: 'Kerala', stateType: 'State', administrativeBody: 'Kottayam Municipality', lat: 9.5916, lng: 76.5222, zoom: 13, defaultNeighborhood: 'KK Road / Kanjikuzhy', defaultPincode: '686001', populationTier: 'Semi-Urban' },
      { id: 'kl-palakkad', name: 'Palakkad', type: 'Town', district: 'Palakkad', state: 'Kerala', stateType: 'State', administrativeBody: 'Palakkad Municipality', lat: 10.7867, lng: 76.6548, zoom: 13, defaultNeighborhood: 'Fort Maidan / GB Road', defaultPincode: '678001', populationTier: 'Semi-Urban' },
      { id: 'kl-munnar', name: 'Munnar', type: 'Town', district: 'Idukki', state: 'Kerala', stateType: 'State', administrativeBody: 'Munnar Town & Gram Panchayat', lat: 10.0889, lng: 77.0595, zoom: 13, defaultNeighborhood: 'Old Munnar / Mattupetty Road', defaultPincode: '685612', populationTier: 'Semi-Urban' },
      { id: 'kl-kalpetta', name: 'Kalpetta (Wayanad HQ)', type: 'Town', district: 'Wayanad', state: 'Kerala', stateType: 'State', administrativeBody: 'Kalpetta Municipality', lat: 11.6103, lng: 76.0827, zoom: 13, defaultNeighborhood: 'Main Road / Pinangode Road', defaultPincode: '673121', populationTier: 'Semi-Urban' },
      { id: 'kl-varkala', name: 'Varkala', type: 'Town', district: 'Thiruvananthapuram', state: 'Kerala', stateType: 'State', administrativeBody: 'Varkala Municipality', lat: 8.7379, lng: 76.7163, zoom: 14, defaultNeighborhood: 'North Cliff / Papanasam Beach', defaultPincode: '695141', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'kl-kumarakom', name: 'Kumarakom Backwater Village', type: 'Village', district: 'Kottayam', state: 'Kerala', stateType: 'State', administrativeBody: 'Kumarakom Gram Panchayat', lat: 9.6175, lng: 76.4301, zoom: 14, defaultNeighborhood: 'Bird Sanctuary Road / Kavanattinkara', defaultPincode: '686563', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Kottayam Taluk' },
      { id: 'kl-kuttanad', name: 'Kuttanad (Sub-Sea Level Farming Village)', type: 'Village', district: 'Alappuzha', state: 'Kerala', stateType: 'State', administrativeBody: 'Nedumudi & Champakulam Gram Panchayat', lat: 9.4357, lng: 76.4022, zoom: 14, defaultNeighborhood: 'Pamba River Bank / Champakulam Jetty', defaultPincode: '688505', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Kuttanad Taluk' },
      { id: 'kl-mararikulam', name: 'Mararikulam Coastal Village', type: 'Village', district: 'Alappuzha', state: 'Kerala', stateType: 'State', administrativeBody: 'Mararikulam North Gram Panchayat', lat: 9.6012, lng: 76.2990, zoom: 14, defaultNeighborhood: 'Beach Road / Fisherman Colony', defaultPincode: '688523', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Cherthala Taluk' },
      { id: 'kl-athirappilly', name: 'Athirappilly Forest Village', type: 'Village', district: 'Thrissur', state: 'Kerala', stateType: 'State', administrativeBody: 'Athirappilly Gram Panchayat', lat: 10.3167, lng: 76.5417, zoom: 14, defaultNeighborhood: 'Falls View Road / Chalakudy River Bank', defaultPincode: '680721', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Chalakudy Taluk' },
    ],
    cities: [],
  },

  {
    state: 'Andhra Pradesh',
    type: 'State',
    capital: 'Amaravati',
    districts: ['Visakhapatnam', 'Krishna', 'Guntur', 'Tirupati', 'NTR', 'Nellore', 'Kurnool', 'Kakinada', 'East Godavari', 'West Godavari', 'Ananthapuramu', 'YSR Kadapa', 'Prakasam', 'Srikakulam', 'Vizianagaram', 'Chittoor', 'Nandyal', 'Eluru', 'Bapatla', 'Palnadu'],
    settlements: [
      // CITIES
      { id: 'ap-visakhapatnam', name: 'Visakhapatnam', type: 'City', district: 'Visakhapatnam', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'GVMC (Greater Visakhapatnam Municipal Corp)', lat: 17.6868, lng: 83.2185, zoom: 13, defaultNeighborhood: 'Siripuram / Beach Road / MVP Colony', defaultPincode: '530003', populationTier: 'Metropolitan' },
      { id: 'ap-vijayawada', name: 'Vijayawada', type: 'City', district: 'NTR', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'VMC (Vijayawada Municipal Corp)', lat: 16.5062, lng: 80.6480, zoom: 13, defaultNeighborhood: 'MG Road / Governorpet / Benz Circle', defaultPincode: '520002', populationTier: 'Major Urban' },
      { id: 'ap-guntur', name: 'Guntur', type: 'City', district: 'Guntur', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'GMC (Guntur Municipal Corp)', lat: 16.3067, lng: 80.4365, zoom: 13, defaultNeighborhood: 'Arundelpet / Brodipet / Lakshmipuram', defaultPincode: '522002', populationTier: 'Major Urban' },
      { id: 'ap-tirupati', name: 'Tirupati', type: 'City', district: 'Tirupati', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'MCT (Municipal Corp of Tirupati)', lat: 13.6288, lng: 79.4192, zoom: 13, defaultNeighborhood: 'Alipiri Road / KT Road / Korlagunta', defaultPincode: '517501', populationTier: 'Major Urban' },
      { id: 'ap-nellore', name: 'Nellore', type: 'City', district: 'Nellore', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'NMC (Nellore Municipal Corp)', lat: 14.4426, lng: 79.9865, zoom: 13, defaultNeighborhood: 'Trunk Road / Gandhi Nagar / Magunta Layout', defaultPincode: '524001', populationTier: 'Major Urban' },
      { id: 'ap-kurnool', name: 'Kurnool', type: 'City', district: 'Kurnool', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'KMC (Kurnool Municipal Corp)', lat: 15.8281, lng: 78.0373, zoom: 13, defaultNeighborhood: 'Nandyal Checkpost / Park Road', defaultPincode: '518002', populationTier: 'Major Urban' },
      { id: 'ap-kakinada', name: 'Kakinada', type: 'City', district: 'Kakinada', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'KMC (Kakinada Municipal Corp)', lat: 16.9891, lng: 82.2475, zoom: 13, defaultNeighborhood: 'Main Road / Bhanugudi / Cinema Road', defaultPincode: '533001', populationTier: 'Major Urban' },
      { id: 'ap-rajahmundry', name: 'Rajahmundry', type: 'City', district: 'East Godavari', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'RMC (Rajahmundry Municipal Corp)', lat: 17.0005, lng: 81.8040, zoom: 13, defaultNeighborhood: 'Danavaipeta / Kotagummam / Godavari Bund', defaultPincode: '533101', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'ap-anantapur', name: 'Anantapur', type: 'Town', district: 'Ananthapuramu', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'Anantapur Municipal Corporation', lat: 14.6819, lng: 77.6006, zoom: 13, defaultNeighborhood: 'Subhash Road / Clock Tower', defaultPincode: '515001', populationTier: 'Semi-Urban' },
      { id: 'ap-kadapa', name: 'Kadapa (Cuddapah)', type: 'Town', district: 'YSR Kadapa', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'Kadapa Municipal Corporation', lat: 14.4673, lng: 78.8242, zoom: 13, defaultNeighborhood: 'Seven Roads Junction / Nagarajupet', defaultPincode: '516001', populationTier: 'Semi-Urban' },
      { id: 'ap-bhimavaram', name: 'Bhimavaram', type: 'Town', district: 'West Godavari', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'Bhimavaram Municipality', lat: 16.5449, lng: 81.5212, zoom: 13, defaultNeighborhood: 'PP Road / Balusumoodi', defaultPincode: '534201', populationTier: 'Semi-Urban' },
      { id: 'ap-srikakulam', name: 'Srikakulam', type: 'Town', district: 'Srikakulam', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'Srikakulam Municipal Corporation', lat: 18.2949, lng: 83.8938, zoom: 13, defaultNeighborhood: 'Palakonda Road / GT Road', defaultPincode: '532001', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'ap-araku-valley', name: 'Araku Valley Tribal Village', type: 'Village', district: 'Alluri Sitharama Raju', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'Araku Gram Panchayat & ITDA', lat: 18.3273, lng: 82.8775, zoom: 14, defaultNeighborhood: 'Padmapuram Gardens Road / Tribal Museum Zone', defaultPincode: '531149', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Araku Mandal' },
      { id: 'ap-lepakshi', name: 'Lepakshi Heritage Village', type: 'Village', district: 'Sri Sathya Sai', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'Lepakshi Gram Panchayat', lat: 13.8053, lng: 77.6080, zoom: 14, defaultNeighborhood: 'Veerabhadra Temple Road / Monolithic Bull Area', defaultPincode: '515331', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Lepakshi Mandal' },
      { id: 'ap-gandikota', name: 'Gandikota (Grand Canyon of India Village)', type: 'Village', district: 'YSR Kadapa', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'Gandikota Gram Panchayat', lat: 14.8148, lng: 78.2862, zoom: 14, defaultNeighborhood: 'Fort Entrance Road / Pennar Gorge View', defaultPincode: '516434', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Jammalamadugu Mandal' },
      { id: 'ap-srisailam-rural', name: 'Srisailam Temple Panchayat', type: 'Village', district: 'Nandyal', state: 'Andhra Pradesh', stateType: 'State', administrativeBody: 'Srisailam Devasthanam & Gram Panchayat', lat: 16.0748, lng: 78.8687, zoom: 14, defaultNeighborhood: 'Car Street / Pathala Ganga Road', defaultPincode: '518101', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Srisailam Mandal' },
    ],
    cities: [],
  },

  {
    state: 'Telangana',
    type: 'State',
    capital: 'Hyderabad',
    districts: ['Hyderabad', 'Medchal-Malkajgiri', 'Rangareddy', 'Warangal', 'Hanamkonda', 'Nizamabad', 'Khammam', 'Karimnagar', 'Ramagundam', 'Mahbubnagar', 'Nalgonda', 'Siddipet', 'Suryapet', 'Mancherial', 'Jagtial', 'Bhadradri Kothagudem', 'Yadadri Bhuvanagiri'],
    settlements: [
      // CITIES
      { id: 'tg-hyderabad', name: 'Hyderabad', type: 'City', district: 'Hyderabad', state: 'Telangana', stateType: 'State', administrativeBody: 'GHMC (Greater Hyderabad Municipal Corp)', lat: 17.3850, lng: 78.4867, zoom: 14, defaultNeighborhood: 'Banjara Hills / HITEC City / Charminar', defaultPincode: '500001', populationTier: 'Metropolitan' },
      { id: 'tg-warangal', name: 'Warangal (Greater Warangal)', type: 'City', district: 'Warangal', state: 'Telangana', stateType: 'State', administrativeBody: 'GWMC (Greater Warangal Municipal Corp)', lat: 17.9689, lng: 79.5941, zoom: 13, defaultNeighborhood: 'Hanamkonda / Kazipet / Naimnagar', defaultPincode: '506001', populationTier: 'Major Urban' },
      { id: 'tg-nizamabad', name: 'Nizamabad', type: 'City', district: 'Nizamabad', state: 'Telangana', stateType: 'State', administrativeBody: 'Nizamabad Municipal Corporation', lat: 18.6725, lng: 78.0941, zoom: 13, defaultNeighborhood: 'Khaleelwadi / Bodhan Road / Station Road', defaultPincode: '503001', populationTier: 'Major Urban' },
      { id: 'tg-khammam', name: 'Khammam', type: 'City', district: 'Khammam', state: 'Telangana', stateType: 'State', administrativeBody: 'Khammam Municipal Corporation', lat: 17.2473, lng: 80.1514, zoom: 13, defaultNeighborhood: 'Wyra Road / Mamillagudem / Rotary Nagar', defaultPincode: '507001', populationTier: 'Major Urban' },
      { id: 'tg-karimnagar', name: 'Karimnagar', type: 'City', district: 'Karimnagar', state: 'Telangana', stateType: 'State', administrativeBody: 'Karimnagar Municipal Corporation', lat: 18.4386, lng: 79.1288, zoom: 13, defaultNeighborhood: 'Tower Circle / Mukarampura / Collectorate Road', defaultPincode: '505001', populationTier: 'Major Urban' },
      { id: 'tg-ramagundam', name: 'Ramagundam', type: 'City', district: 'Peddapalli', state: 'Telangana', stateType: 'State', administrativeBody: 'Ramagundam Municipal Corporation', lat: 18.7557, lng: 79.5126, zoom: 13, defaultNeighborhood: 'NTPC Township / Godavarikhani', defaultPincode: '505208', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'tg-mahbubnagar', name: 'Mahbubnagar', type: 'Town', district: 'Mahbubnagar', state: 'Telangana', stateType: 'State', administrativeBody: 'Mahbubnagar Municipality', lat: 16.7488, lng: 77.9868, zoom: 13, defaultNeighborhood: 'Clock Tower / Raichur Road', defaultPincode: '509001', populationTier: 'Semi-Urban' },
      { id: 'tg-nalgonda', name: 'Nalgonda', type: 'Town', district: 'Nalgonda', state: 'Telangana', stateType: 'State', administrativeBody: 'Nalgonda Municipality', lat: 17.0575, lng: 79.2684, zoom: 13, defaultNeighborhood: 'Clock Tower / Hyderabad Road', defaultPincode: '508001', populationTier: 'Semi-Urban' },
      { id: 'tg-siddipet', name: 'Siddipet', type: 'Town', district: 'Siddipet', state: 'Telangana', stateType: 'State', administrativeBody: 'Siddipet Municipality', lat: 18.1018, lng: 78.8520, zoom: 13, defaultNeighborhood: 'Komati Cheruvu / Mustabad Road', defaultPincode: '502103', populationTier: 'Semi-Urban' },
      { id: 'tg-bhadrachalam', name: 'Bhadrachalam', type: 'Town', district: 'Bhadradri Kothagudem', state: 'Telangana', stateType: 'State', administrativeBody: 'Bhadrachalam Gram / Town Panchayat', lat: 17.6689, lng: 80.8936, zoom: 14, defaultNeighborhood: 'Temple Car Street / Godavari Bund', defaultPincode: '507111', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'tg-pochampally', name: 'Pochampally (UNWTO Best Tourism Weaving Village)', type: 'Village', district: 'Yadadri Bhuvanagiri', state: 'Telangana', stateType: 'State', administrativeBody: 'Bhoodan Pochampally Gram Panchayat', lat: 17.3486, lng: 78.8152, zoom: 14, defaultNeighborhood: 'Weavers Street / Silk Park Road', defaultPincode: '508284', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Pochampally Mandal' },
      { id: 'tg-pembarthi', name: 'Pembarthi Metal Craft Village', type: 'Village', district: 'Jangaon', state: 'Telangana', stateType: 'State', administrativeBody: 'Pembarthi Gram Panchayat', lat: 17.7083, lng: 79.1028, zoom: 14, defaultNeighborhood: 'Brass Artisans Lane / Warangal Highway', defaultPincode: '506201', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Jangaon Mandal' },
      { id: 'tg-laknavaram', name: 'Laknavaram Forest Hamlet', type: 'Village', district: 'Mulugu', state: 'Telangana', stateType: 'State', administrativeBody: 'Govindaraopet Gram Panchayat', lat: 18.1752, lng: 80.0545, zoom: 14, defaultNeighborhood: 'Lake Suspension Bridge Area', defaultPincode: '506344', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Govindaraopet Mandal' },
    ],
    cities: [],
  },

  {
    state: 'Puducherry',
    type: 'Union Territory',
    capital: 'Puducherry',
    districts: ['Puducherry', 'Karaikal', 'Mahe', 'Yanam'],
    settlements: [
      // CITIES / MAJOR TOWNS
      { id: 'py-puducherry', name: 'Puducherry City (Pondicherry)', type: 'City', district: 'Puducherry', state: 'Puducherry', stateType: 'Union Territory', administrativeBody: 'Puducherry Municipality', lat: 11.9416, lng: 79.8083, zoom: 14, defaultNeighborhood: 'White Town / Goubert Avenue / MG Road', defaultPincode: '605001', populationTier: 'Major Urban' },
      { id: 'py-ozhukarai', name: 'Ozhukarai', type: 'City', district: 'Puducherry', state: 'Puducherry', stateType: 'Union Territory', administrativeBody: 'Ozhukarai Municipality', lat: 11.9547, lng: 79.7733, zoom: 13, defaultNeighborhood: 'Lawspet / Saram / Reddiarpalayam', defaultPincode: '605008', populationTier: 'Major Urban' },

      // ENCLAVES / TOWNS
      { id: 'py-karaikal', name: 'Karaikal', type: 'Town', district: 'Karaikal', state: 'Puducherry', stateType: 'Union Territory', administrativeBody: 'Karaikal Municipality', lat: 10.9254, lng: 79.8380, zoom: 13, defaultNeighborhood: 'Church Street / Beach Road', defaultPincode: '609602', populationTier: 'Semi-Urban' },
      { id: 'py-mahe', name: 'Mahe', type: 'Town', district: 'Mahe', state: 'Puducherry', stateType: 'Union Territory', administrativeBody: 'Mahe Municipality', lat: 11.7002, lng: 75.5342, zoom: 13, defaultNeighborhood: 'Walkway / River Road / Main Street', defaultPincode: '673310', populationTier: 'Semi-Urban' },
      { id: 'py-yanam', name: 'Yanam', type: 'Town', district: 'Yanam', state: 'Puducherry', stateType: 'Union Territory', administrativeBody: 'Yanam Municipality', lat: 16.7333, lng: 82.2167, zoom: 13, defaultNeighborhood: 'Godavari Bund Road / Pillar of Liberty Area', defaultPincode: '533464', populationTier: 'Semi-Urban' },

      // VILLAGES & RURAL COMMUNE PANCHAYATS
      { id: 'py-bahour', name: 'Bahour Lake Village', type: 'Village', district: 'Puducherry', state: 'Puducherry', stateType: 'Union Territory', administrativeBody: 'Bahour Commune Panchayat', lat: 11.8020, lng: 79.7420, zoom: 14, defaultNeighborhood: 'Mulanathar Temple Street / Lake Bund', defaultPincode: '607402', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Bahour Taluk' },
      { id: 'py-villianur', name: 'Villianur Heritage Village', type: 'Village', district: 'Puducherry', state: 'Puducherry', stateType: 'Union Territory', administrativeBody: 'Villianur Commune Panchayat', lat: 11.9167, lng: 79.7667, zoom: 14, defaultNeighborhood: 'Temple Car Street / Railway Feeder Road', defaultPincode: '605110', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Villianur Taluk' },
      { id: 'py-nettapakkam', name: 'Nettapakkam Rural Commune', type: 'Village', district: 'Puducherry', state: 'Puducherry', stateType: 'Union Territory', administrativeBody: 'Nettapakkam Commune Panchayat', lat: 11.8672, lng: 79.6333, zoom: 14, defaultNeighborhood: 'Main Road / Village Square', defaultPincode: '605106', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Nettapakkam Taluk' },
    ],
    cities: [],
  },

  {
    state: 'Andaman and Nicobar Islands',
    type: 'Union Territory',
    capital: 'Port Blair',
    districts: ['South Andaman', 'North and Middle Andaman', 'Nicobar'],
    settlements: [
      { id: 'an-port-blair', name: 'Port Blair (Sri Vijaya Puram)', type: 'City', district: 'South Andaman', state: 'Andaman and Nicobar Islands', stateType: 'Union Territory', administrativeBody: 'PBMC (Port Blair Municipal Council)', lat: 11.6234, lng: 92.7265, zoom: 13, defaultNeighborhood: 'Aberdeen Bazaar / Marine Hill / Haddo', defaultPincode: '744101', populationTier: 'Major Urban' },
      { id: 'an-garacharma', name: 'Garacharma', type: 'Town', district: 'South Andaman', state: 'Andaman and Nicobar Islands', stateType: 'Union Territory', administrativeBody: 'Garacharma Town Panchayat', lat: 11.6111, lng: 92.7092, zoom: 13, defaultNeighborhood: 'Bhatu Basti / Dollygunj', defaultPincode: '744105', populationTier: 'Semi-Urban' },
      { id: 'an-diglipur', name: 'Diglipur', type: 'Town', district: 'North and Middle Andaman', state: 'Andaman and Nicobar Islands', stateType: 'Union Territory', administrativeBody: 'Diglipur Tehsil Panchayat', lat: 13.2667, lng: 93.0000, zoom: 13, defaultNeighborhood: 'Subhash Gram / Aerial Bay Road', defaultPincode: '744202', populationTier: 'Semi-Urban' },
      { id: 'an-havelock-village', name: 'Swaraj Dweep (Havelock Village)', type: 'Village', district: 'South Andaman', state: 'Andaman and Nicobar Islands', stateType: 'Union Territory', administrativeBody: 'Govind Nagar Gram Panchayat', lat: 11.9840, lng: 92.9876, zoom: 14, defaultNeighborhood: 'Radhanagar Beach Road / Jetty No 1', defaultPincode: '744211', populationTier: 'Rural / Gram Panchayat' },
      { id: 'an-campbell-bay', name: 'Campbell Bay (Southernmost Village)', type: 'Village', district: 'Nicobar', state: 'Andaman and Nicobar Islands', stateType: 'Union Territory', administrativeBody: 'Great Nicobar Tribal Council & Panchayat', lat: 7.0000, lng: 93.9167, zoom: 13, defaultNeighborhood: 'Indira Point Access Road / Zero Point', defaultPincode: '744302', populationTier: 'Rural / Gram Panchayat' },
    ],
    cities: [],
  },

  {
    state: 'Lakshadweep',
    type: 'Union Territory',
    capital: 'Kavaratti',
    districts: ['Lakshadweep'],
    settlements: [
      { id: 'ld-kavaratti', name: 'Kavaratti Island Capital', type: 'Town', district: 'Lakshadweep', state: 'Lakshadweep', stateType: 'Union Territory', administrativeBody: 'Kavaratti Village Dweep Panchayat', lat: 10.5667, lng: 72.6417, zoom: 14, defaultNeighborhood: 'Secretariat Road / Ujra Mosque Lane', defaultPincode: '682555', populationTier: 'Semi-Urban' },
      { id: 'ld-agatti', name: 'Agatti Island', type: 'Town', district: 'Lakshadweep', state: 'Lakshadweep', stateType: 'Union Territory', administrativeBody: 'Agatti Dweep Panchayat', lat: 10.8533, lng: 72.1917, zoom: 14, defaultNeighborhood: 'Airport Road / Jetty Area', defaultPincode: '682553', populationTier: 'Semi-Urban' },
      { id: 'ld-minicoy', name: 'Minicoy (Maliku Atoll Village)', type: 'Village', district: 'Lakshadweep', state: 'Lakshadweep', stateType: 'Union Territory', administrativeBody: 'Minicoy Dweep Panchayat', lat: 8.2833, lng: 73.0500, zoom: 14, defaultNeighborhood: 'Lighthouse Village / Aoumagu Village', defaultPincode: '682559', populationTier: 'Rural / Gram Panchayat' },
      { id: 'ld-kalpeni', name: 'Kalpeni Coral Lagoon Village', type: 'Village', district: 'Lakshadweep', state: 'Lakshadweep', stateType: 'Union Territory', administrativeBody: 'Kalpeni Dweep Panchayat', lat: 10.0833, lng: 73.6500, zoom: 14, defaultNeighborhood: 'Lagoon Beach Road / Main Settlement', defaultPincode: '682557', populationTier: 'Rural / Gram Panchayat' },
    ],
    cities: [],
  },
];
