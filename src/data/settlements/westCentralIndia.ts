import { IndiaStateInfo } from '../../types';

export const WEST_CENTRAL_INDIA_STATES: IndiaStateInfo[] = [
  {
    state: 'Maharashtra',
    type: 'State',
    capital: 'Mumbai',
    districts: ['Mumbai City', 'Mumbai Suburban', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Chhatrapati Sambhajinagar', 'Solapur', 'Kolhapur', 'Amravati', 'Nanded', 'Sangli', 'Jalgaon', 'Akola', 'Latur', 'Dhule', 'Ahilyanagar', 'Chandrapur', 'Raigad', 'Ratnagiri', 'Sindhudurg', 'Satara'],
    settlements: [
      // CITIES
      { id: 'mh-mumbai', name: 'Mumbai', type: 'City', district: 'Mumbai City', state: 'Maharashtra', stateType: 'State', administrativeBody: 'BMC (Brihanmumbai Municipal Corporation)', lat: 18.9220, lng: 72.8347, zoom: 14, defaultNeighborhood: 'Fort / Nariman Point / Bandra / Andheri', defaultPincode: '400001', populationTier: 'Metropolitan' },
      { id: 'mh-pune', name: 'Pune', type: 'City', district: 'Pune', state: 'Maharashtra', stateType: 'State', administrativeBody: 'PMC (Pune Municipal Corporation)', lat: 18.5204, lng: 73.8567, zoom: 14, defaultNeighborhood: 'FC Road / Kothrud / Baner / Viman Nagar', defaultPincode: '411001', populationTier: 'Metropolitan' },
      { id: 'mh-nagpur', name: 'Nagpur (Orange City)', type: 'City', district: 'Nagpur', state: 'Maharashtra', stateType: 'State', administrativeBody: 'NMC (Nagpur Municipal Corporation)', lat: 21.1458, lng: 79.0882, zoom: 13, defaultNeighborhood: 'Sitabuldi / Dharampeth / Civil Lines', defaultPincode: '440001', populationTier: 'Metropolitan' },
      { id: 'mh-thane', name: 'Thane', type: 'City', district: 'Thane', state: 'Maharashtra', stateType: 'State', administrativeBody: 'TMC (Thane Municipal Corporation)', lat: 19.2183, lng: 72.9781, zoom: 13, defaultNeighborhood: 'Naupada / Ghodbunder Road / Majiwada', defaultPincode: '400601', populationTier: 'Metropolitan' },
      { id: 'mh-pimpri-chinchwad', name: 'Pimpri-Chinchwad', type: 'City', district: 'Pune', state: 'Maharashtra', stateType: 'State', administrativeBody: 'PCMC (Pimpri Chinchwad Municipal Corp)', lat: 18.6298, lng: 73.7997, zoom: 13, defaultNeighborhood: 'Akurdi / Wakad / Hinjawadi Link / Nigdi', defaultPincode: '411018', populationTier: 'Metropolitan' },
      { id: 'mh-nashik', name: 'Nashik', type: 'City', district: 'Nashik', state: 'Maharashtra', stateType: 'State', administrativeBody: 'NMC (Nashik Municipal Corporation)', lat: 19.9975, lng: 73.7898, zoom: 13, defaultNeighborhood: 'College Road / Gangapur Road / Panchavati', defaultPincode: '422001', populationTier: 'Major Urban' },
      { id: 'mh-aurangabad', name: 'Chhatrapati Sambhajinagar (Aurangabad)', type: 'City', district: 'Chhatrapati Sambhajinagar', state: 'Maharashtra', stateType: 'State', administrativeBody: 'CSMC (Chhatrapati Sambhajinagar Municipal Corp)', lat: 19.8762, lng: 75.3433, zoom: 13, defaultNeighborhood: 'CIDCO / Jalna Road / Kranti Chowk', defaultPincode: '431001', populationTier: 'Major Urban' },
      { id: 'mh-solapur', name: 'Solapur', type: 'City', district: 'Solapur', state: 'Maharashtra', stateType: 'State', administrativeBody: 'SMC (Solapur Municipal Corporation)', lat: 17.6599, lng: 75.9064, zoom: 13, defaultNeighborhood: 'Saat Rasta / Navi Peth / Railway Lines', defaultPincode: '413001', populationTier: 'Major Urban' },
      { id: 'mh-kolhapur', name: 'Kolhapur', type: 'City', district: 'Kolhapur', state: 'Maharashtra', stateType: 'State', administrativeBody: 'KMC (Kolhapur Municipal Corporation)', lat: 16.7050, lng: 74.2433, zoom: 13, defaultNeighborhood: 'Mahalaxmi Temple Zone / Tarabai Park / Rajarampuri', defaultPincode: '416001', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'mh-shirdi', name: 'Shirdi Holy Town', type: 'Town', district: 'Ahilyanagar', state: 'Maharashtra', stateType: 'State', administrativeBody: 'Shirdi Nagar Panchayat', lat: 19.7667, lng: 74.4764, zoom: 14, defaultNeighborhood: 'Temple Road / Pimpalwadi Road', defaultPincode: '423109', populationTier: 'Semi-Urban' },
      { id: 'mh-lonavala', name: 'Lonavala-Khandala', type: 'Town', district: 'Pune', state: 'Maharashtra', stateType: 'State', administrativeBody: 'Lonavala Municipal Council', lat: 18.7557, lng: 73.4091, zoom: 13, defaultNeighborhood: 'MG Road / Ryewood Park / Bushi Dam Road', defaultPincode: '410401', populationTier: 'Semi-Urban' },
      { id: 'mh-mahabaleshwar', name: 'Mahabaleshwar', type: 'Town', district: 'Satara', state: 'Maharashtra', stateType: 'State', administrativeBody: 'Mahabaleshwar Municipal Council', lat: 17.9237, lng: 73.6586, zoom: 13, defaultNeighborhood: 'Main Market / Venna Lake Road', defaultPincode: '412806', populationTier: 'Semi-Urban' },
      { id: 'mh-alibaug', name: 'Alibaug Coastal Town', type: 'Town', district: 'Raigad', state: 'Maharashtra', stateType: 'State', administrativeBody: 'Alibaug Municipal Council', lat: 18.6584, lng: 72.8773, zoom: 13, defaultNeighborhood: 'Varsoli Beach Road / Main Market', defaultPincode: '402201', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'mh-hiware-bazar', name: 'Hiware Bazar (Model Water Conservation Village)', type: 'Village', district: 'Ahilyanagar', state: 'Maharashtra', stateType: 'State', administrativeBody: 'Hiware Bazar Gram Panchayat', lat: 19.0600, lng: 74.5800, zoom: 14, defaultNeighborhood: 'Yashwant Krishi Gram Panchayat Bhavan Road', defaultPincode: '414103', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Ahmednagar Tehsil' },
      { id: 'mh-ralegan-siddhi', name: 'Ralegan Siddhi (Pioneer Eco-Village)', type: 'Village', district: 'Ahilyanagar', state: 'Maharashtra', stateType: 'State', administrativeBody: 'Ralegan Siddhi Gram Panchayat', lat: 18.9167, lng: 74.4167, zoom: 14, defaultNeighborhood: 'Padmavati Temple Chowk / Anna Hazare Ashram', defaultPincode: '414302', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Parner Tehsil' },
      { id: 'mh-shani-shingnapur', name: 'Shani Shingnapur (Doorless Village)', type: 'Village', district: 'Ahilyanagar', state: 'Maharashtra', stateType: 'State', administrativeBody: 'Shani Shingnapur Gram Panchayat', lat: 19.4000, lng: 74.8167, zoom: 14, defaultNeighborhood: 'Shani Temple Complex / Village Main Road', defaultPincode: '414105', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Nevasa Tehsil' },
      { id: 'mh-velas-village', name: 'Velas (Olive Ridley Turtle Conservation Village)', type: 'Village', district: 'Ratnagiri', state: 'Maharashtra', stateType: 'State', administrativeBody: 'Velas Gram Panchayat', lat: 17.9625, lng: 73.0319, zoom: 14, defaultNeighborhood: 'Velas Beach Trail / Kaasav Mitra Mandal Office', defaultPincode: '415714', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Mandangad Tehsil' },
    ],
    cities: [],
  },

  {
    state: 'Gujarat',
    type: 'State',
    capital: 'Gandhinagar',
    districts: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Junagadh', 'Gandhinagar', 'Anand', 'Kutch', 'Bharuch', 'Morbi', 'Porbandar', 'Valsad', 'Mehsana', 'Patan', 'Panchmahal', 'Dang'],
    settlements: [
      // CITIES
      { id: 'gj-ahmedabad', name: 'Ahmedabad', type: 'City', district: 'Ahmedabad', state: 'Gujarat', stateType: 'State', administrativeBody: 'AMC (Ahmedabad Municipal Corporation)', lat: 23.0225, lng: 72.5714, zoom: 14, defaultNeighborhood: 'SG Highway / Navrangpura / Bodakdev / Sabarmati Riverfront', defaultPincode: '380009', populationTier: 'Metropolitan' },
      { id: 'gj-surat', name: 'Surat (Diamond City)', type: 'City', district: 'Surat', state: 'Gujarat', stateType: 'State', administrativeBody: 'SMC (Surat Municipal Corporation)', lat: 21.1702, lng: 72.8311, zoom: 14, defaultNeighborhood: 'Ring Road / Adajan / Vesu / Varachha', defaultPincode: '395003', populationTier: 'Metropolitan' },
      { id: 'gj-vadodara', name: 'Vadodara (Baroda)', type: 'City', district: 'Vadodara', state: 'Gujarat', stateType: 'State', administrativeBody: 'VMC (Vadodara Municipal Corporation)', lat: 22.3072, lng: 73.1812, zoom: 13, defaultNeighborhood: 'Alkapuri / Sayajigunj / Akota / Old Padra Road', defaultPincode: '390007', populationTier: 'Major Urban' },
      { id: 'gj-rajkot', name: 'Rajkot', type: 'City', district: 'Rajkot', state: 'Gujarat', stateType: 'State', administrativeBody: 'RMC (Rajkot Municipal Corporation)', lat: 22.3039, lng: 70.8022, zoom: 13, defaultNeighborhood: 'Yagnik Road / Kalawad Road / Dharmendra Road', defaultPincode: '360001', populationTier: 'Major Urban' },
      { id: 'gj-gandhinagar', name: 'Gandhinagar', type: 'City', district: 'Gandhinagar', state: 'Gujarat', stateType: 'State', administrativeBody: 'GMC (Gandhinagar Municipal Corporation)', lat: 23.2156, lng: 72.6369, zoom: 13, defaultNeighborhood: 'Sector 11 / Infocity / CH Road / GIFT City', defaultPincode: '382010', populationTier: 'Major Urban' },
      { id: 'gj-bhavnagar', name: 'Bhavnagar', type: 'City', district: 'Bhavnagar', state: 'Gujarat', stateType: 'State', administrativeBody: 'BMC (Bhavnagar Municipal Corporation)', lat: 21.7645, lng: 72.1519, zoom: 13, defaultNeighborhood: 'Waghawadi Road / Crescent / Nilambag', defaultPincode: '364001', populationTier: 'Major Urban' },
      { id: 'gj-jamnagar', name: 'Jamnagar', type: 'City', district: 'Jamnagar', state: 'Gujarat', stateType: 'State', administrativeBody: 'JMC (Jamnagar Municipal Corporation)', lat: 22.4707, lng: 70.0577, zoom: 13, defaultNeighborhood: 'Digvijay Plot / Patel Colony / Bedi Road', defaultPincode: '361008', populationTier: 'Major Urban' },
      { id: 'gj-junagadh', name: 'Junagadh', type: 'City', district: 'Junagadh', state: 'Gujarat', stateType: 'State', administrativeBody: 'JMC (Junagadh Municipal Corporation)', lat: 21.5222, lng: 70.4579, zoom: 13, defaultNeighborhood: 'Moti Baug / Kalwa Chowk / Girnar Taleti', defaultPincode: '362001', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'gj-bhuj', name: 'Bhuj (Kutch HQ)', type: 'Town', district: 'Kutch', state: 'Gujarat', stateType: 'State', administrativeBody: 'Bhuj Municipality', lat: 23.2420, lng: 69.6669, zoom: 13, defaultNeighborhood: 'Station Road / Hamirsar Lake / Jubilee Ground', defaultPincode: '370001', populationTier: 'Semi-Urban' },
      { id: 'gj-somnath', name: 'Somnath-Veraval', type: 'Town', district: 'Gir Somnath', state: 'Gujarat', stateType: 'State', administrativeBody: 'Veraval-Patan Joint Municipality', lat: 20.8880, lng: 70.4012, zoom: 14, defaultNeighborhood: 'Somnath Temple Promenade / Beach Road', defaultPincode: '362268', populationTier: 'Semi-Urban' },
      { id: 'gj-dwarka', name: 'Dwarka Holy City', type: 'Town', district: 'Devbhumi Dwarka', state: 'Gujarat', stateType: 'State', administrativeBody: 'Dwarka Municipality', lat: 22.2442, lng: 68.9685, zoom: 14, defaultNeighborhood: 'Dwarkadhish Temple Road / Gomti Ghat', defaultPincode: '361335', populationTier: 'Semi-Urban' },
      { id: 'gj-porbandar', name: 'Porbandar', type: 'Town', district: 'Porbandar', state: 'Gujarat', stateType: 'State', administrativeBody: 'Porbandar Municipality', lat: 21.6417, lng: 69.6293, zoom: 13, defaultNeighborhood: 'Kirti Mandir Road / Chowpati Beach', defaultPincode: '360575', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'gj-punsari', name: 'Punsari (India’s Top Smart Model Village)', type: 'Village', district: 'Sabarkantha', state: 'Gujarat', stateType: 'State', administrativeBody: 'Punsari Gram Panchayat', lat: 23.5167, lng: 73.1167, zoom: 14, defaultNeighborhood: 'Smart Panchayat Bhavan / WiFi Village Square', defaultPincode: '383305', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Talod Taluka' },
      { id: 'gj-dholavira', name: 'Dholavira (Harappan UNESCO World Heritage Village)', type: 'Village', district: 'Kutch', state: 'Gujarat', stateType: 'State', administrativeBody: 'Dholavira Gram Panchayat', lat: 23.8867, lng: 70.2167, zoom: 14, defaultNeighborhood: 'Khadir Bet / Harappan Citadel Archaeological Road', defaultPincode: '370165', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Bhachau Taluka' },
      { id: 'gj-modhera', name: 'Modhera (India’s 1st 24x7 Solar-Powered Village)', type: 'Village', district: 'Mehsana', state: 'Gujarat', stateType: 'State', administrativeBody: 'Modhera Gram Panchayat', lat: 23.5833, lng: 72.1333, zoom: 14, defaultNeighborhood: 'Sun Temple Road / Solar Microgrid Station', defaultPincode: '384212', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Becharaji Taluka' },
    ],
    cities: [],
  },

  {
    state: 'Madhya Pradesh',
    type: 'State',
    capital: 'Bhopal',
    districts: ['Indore', 'Bhopal', 'Jabalpur', 'Gwalior', 'Ujjain', 'Sagar', 'Dewas', 'Satna', 'Ratlam', 'Rewa', 'Singrauli', 'Chhindwara', 'Hoshangabad', 'Khargone', 'Chhatarpur', 'Vidisha', 'Dhar'],
    settlements: [
      // CITIES
      { id: 'mp-indore', name: 'Indore (Cleanest City in India)', type: 'City', district: 'Indore', state: 'Madhya Pradesh', stateType: 'State', administrativeBody: 'IMC (Indore Municipal Corporation)', lat: 22.7196, lng: 75.8577, zoom: 14, defaultNeighborhood: 'MG Road / Vijay Nagar / Chappan Dukan / Rajwada', defaultPincode: '452001', populationTier: 'Metropolitan' },
      { id: 'mp-bhopal', name: 'Bhopal (City of Lakes)', type: 'City', district: 'Bhopal', state: 'Madhya Pradesh', stateType: 'State', administrativeBody: 'BMC (Bhopal Municipal Corporation)', lat: 23.2599, lng: 77.4126, zoom: 14, defaultNeighborhood: 'MP Nagar / Arera Colony / Upper Lake Promenade', defaultPincode: '462001', populationTier: 'Metropolitan' },
      { id: 'mp-jabalpur', name: 'Jabalpur', type: 'City', district: 'Jabalpur', state: 'Madhya Pradesh', stateType: 'State', administrativeBody: 'JMC (Jabalpur Municipal Corporation)', lat: 23.1815, lng: 79.9864, zoom: 13, defaultNeighborhood: 'Civil Lines / Wright Town / Napier Town', defaultPincode: '482001', populationTier: 'Major Urban' },
      { id: 'mp-gwalior', name: 'Gwalior', type: 'City', district: 'Gwalior', state: 'Madhya Pradesh', stateType: 'State', administrativeBody: 'GMC (Gwalior Municipal Corporation)', lat: 26.2183, lng: 78.1828, zoom: 13, defaultNeighborhood: 'Lashkar / City Centre / Maharaj Bada', defaultPincode: '474001', populationTier: 'Major Urban' },
      { id: 'mp-ujjain', name: 'Ujjain (Mahakal City)', type: 'City', district: 'Ujjain', state: 'Madhya Pradesh', stateType: 'State', administrativeBody: 'UMC (Ujjain Municipal Corporation)', lat: 23.1765, lng: 75.7885, zoom: 14, defaultNeighborhood: 'Mahakaleshwar Temple Corridor / Freeganj', defaultPincode: '456001', populationTier: 'Major Urban' },
      { id: 'mp-sagar', name: 'Sagar', type: 'City', district: 'Sagar', state: 'Madhya Pradesh', stateType: 'State', administrativeBody: 'Sagar Municipal Corporation', lat: 23.8388, lng: 78.7378, zoom: 13, defaultNeighborhood: 'Civil Lines / Katra Bazar / Lakha Banjara Lake', defaultPincode: '470001', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'mp-khajuraho', name: 'Khajuraho Heritage Town', type: 'Town', district: 'Chhatarpur', state: 'Madhya Pradesh', stateType: 'State', administrativeBody: 'Khajuraho Nagar Parishad', lat: 24.8318, lng: 79.9199, zoom: 14, defaultNeighborhood: 'Western Group Temples Road / Airport Road', defaultPincode: '471606', populationTier: 'Semi-Urban' },
      { id: 'mp-orchha', name: 'Orchha Heritage Town', type: 'Town', district: 'Niwari', state: 'Madhya Pradesh', stateType: 'State', administrativeBody: 'Orchha Nagar Parishad', lat: 25.3516, lng: 78.6433, zoom: 14, defaultNeighborhood: 'Ram Raja Temple Square / Betwa River Ghats', defaultPincode: '472246', populationTier: 'Semi-Urban' },
      { id: 'mp-mandu', name: 'Mandu (City of Joy)', type: 'Town', district: 'Dhar', state: 'Madhya Pradesh', stateType: 'State', administrativeBody: 'Mandu Nagar Parishad', lat: 22.3667, lng: 75.4000, zoom: 13, defaultNeighborhood: 'Jahaz Mahal Area / Roopmati Pavilion Road', defaultPincode: '454010', populationTier: 'Semi-Urban' },
      { id: 'mp-pachmarhi', name: 'Pachmarhi (Queen of Satpura)', type: 'Town', district: 'Narmadapuram', state: 'Madhya Pradesh', stateType: 'State', administrativeBody: 'Pachmarhi Cantonment Board', lat: 22.4674, lng: 78.4346, zoom: 13, defaultNeighborhood: 'Subhash Park / Bee Fall Road / Pipariya Road', defaultPincode: '461881', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'mp-amarkantak-village', name: 'Amarkantak (Source of Narmada River Village)', type: 'Village', district: 'Anuppur', state: 'Madhya Pradesh', stateType: 'State', administrativeBody: 'Amarkantak Nagar & Gram Parishad', lat: 22.6738, lng: 81.7583, zoom: 14, defaultNeighborhood: 'Narmada Udgam Temple Road / Mai Ki Bagiya', defaultPincode: '484886', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Pushprajgarh Tehsil' },
      { id: 'mp-maheshwar-rural', name: 'Maheshwar Handloom Weaving Village', type: 'Village', district: 'Khargone', state: 'Madhya Pradesh', stateType: 'State', administrativeBody: 'Maheshwar Gram & Nagar Panchayat', lat: 22.1764, lng: 75.5861, zoom: 14, defaultNeighborhood: 'Ahilyabai Fort Ghats / Weavers Colony', defaultPincode: '451224', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Maheshwar Tehsil' },
      { id: 'mp-bhedaghat-village', name: 'Bhedaghat Marble Rocks Hamlet', type: 'Village', district: 'Jabalpur', state: 'Madhya Pradesh', stateType: 'State', administrativeBody: 'Bhedaghat Gram Panchayat', lat: 23.1311, lng: 79.8000, zoom: 14, defaultNeighborhood: 'Dhuandhar Falls Road / Chausath Yogini Temple Lane', defaultPincode: '482003', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Jabalpur Tehsil' },
    ],
    cities: [],
  },

  {
    state: 'Goa',
    type: 'State',
    capital: 'Panaji',
    districts: ['North Goa', 'South Goa'],
    settlements: [
      // CITIES / URBAN COUNCILS
      { id: 'ga-panaji', name: 'Panaji (Pangim)', type: 'City', district: 'North Goa', state: 'Goa', stateType: 'State', administrativeBody: 'CCP (Corporation of the City of Panaji)', lat: 15.4909, lng: 73.8278, zoom: 14, defaultNeighborhood: 'Fontainhas (Latin Quarter) / Miramar / Campal', defaultPincode: '403001', populationTier: 'Major Urban' },
      { id: 'ga-margao', name: 'Margao (Madgaon)', type: 'City', district: 'South Goa', state: 'Goa', stateType: 'State', administrativeBody: 'MMC (Margao Municipal Council)', lat: 15.2832, lng: 73.9862, zoom: 13, defaultNeighborhood: 'Gogol / Pajifond / Comba / Station Road', defaultPincode: '403601', populationTier: 'Major Urban' },
      { id: 'ga-vasco', name: 'Vasco da Gama', type: 'City', district: 'South Goa', state: 'Goa', stateType: 'State', administrativeBody: 'Mormugao Municipal Council', lat: 15.3982, lng: 73.8113, zoom: 13, defaultNeighborhood: 'Swatantra Path / Baina / Airport Road', defaultPincode: '403802', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'ga-mapusa', name: 'Mapusa', type: 'Town', district: 'North Goa', state: 'Goa', stateType: 'State', administrativeBody: 'Mapusa Municipal Council', lat: 15.5937, lng: 73.8143, zoom: 13, defaultNeighborhood: 'Municipal Friday Market / Morod / Feira Alta', defaultPincode: '403507', populationTier: 'Semi-Urban' },
      { id: 'ga-ponda', name: 'Ponda', type: 'Town', district: 'South Goa', state: 'Goa', stateType: 'State', administrativeBody: 'Ponda Municipal Council', lat: 15.4026, lng: 74.0086, zoom: 13, defaultNeighborhood: 'Upper Bazar / Tisk / Safa Masjid Road', defaultPincode: '403401', populationTier: 'Semi-Urban' },
      { id: 'ga-calangute', name: 'Calangute Town', type: 'Town', district: 'North Goa', state: 'Goa', stateType: 'State', administrativeBody: 'Calangute Village Panchayat', lat: 15.5439, lng: 73.7553, zoom: 14, defaultNeighborhood: 'Tito Lane / Beach Road / Gauravaddo', defaultPincode: '403516', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'ga-aldona', name: 'Aldona Scenic Riverine Village', type: 'Village', district: 'North Goa', state: 'Goa', stateType: 'State', administrativeBody: 'Aldona Village Panchayat', lat: 15.5892, lng: 73.8767, zoom: 14, defaultNeighborhood: 'Cable Stayed Bridge Road / St. Thomas Church Square', defaultPincode: '403508', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Bardez Taluka' },
      { id: 'ga-anjuna', name: 'Anjuna Coastal Village', type: 'Village', district: 'North Goa', state: 'Goa', stateType: 'State', administrativeBody: 'Anjuna-Caisua Village Panchayat', lat: 15.5833, lng: 73.7417, zoom: 14, defaultNeighborhood: 'Flea Market Road / Curlies Trail', defaultPincode: '403509', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Bardez Taluka' },
      { id: 'ga-curtorim', name: 'Curtorim (Paddy Heritage Village)', type: 'Village', district: 'South Goa', state: 'Goa', stateType: 'State', administrativeBody: 'Curtorim Village Panchayat', lat: 15.2894, lng: 74.0322, zoom: 14, defaultNeighborhood: 'Maina Lake Trail / St. Alex Church Square', defaultPincode: '403709', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Salcete Taluka' },
      { id: 'ga-palolem', name: 'Palolem Coastal Village', type: 'Village', district: 'South Goa', state: 'Goa', stateType: 'State', administrativeBody: 'Canacona & Palolem Panchayat', lat: 15.0100, lng: 74.0233, zoom: 14, defaultNeighborhood: 'Beach Crescent Trail / Main Road', defaultPincode: '403702', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Canacona Taluka' },
    ],
    cities: [],
  },

  {
    state: 'Chhattisgarh',
    type: 'State',
    capital: 'Raipur',
    districts: ['Raipur', 'Durg', 'Bilaspur', 'Korba', 'Rajnandgaon', 'Bastar', 'Surguja', 'Raigarh', 'Dhamtari', 'Mahasamund', 'Kanker', 'Janjgir-Champa', 'Dantewada'],
    settlements: [
      // CITIES
      { id: 'cg-raipur', name: 'Raipur', type: 'City', district: 'Raipur', state: 'Chhattisgarh', stateType: 'State', administrativeBody: 'RMC (Raipur Municipal Corporation)', lat: 21.2514, lng: 81.6296, zoom: 13, defaultNeighborhood: 'Pandri / Telibandha / Shankar Nagar / VIP Road', defaultPincode: '492001', populationTier: 'Major Urban' },
      { id: 'cg-bhilai', name: 'Bhilai', type: 'City', district: 'Durg', state: 'Chhattisgarh', stateType: 'State', administrativeBody: 'BMC (Bhilai Municipal Corporation)', lat: 21.1938, lng: 81.3509, zoom: 13, defaultNeighborhood: 'Sector 6 / Civic Center / Nehru Nagar', defaultPincode: '490006', populationTier: 'Major Urban' },
      { id: 'cg-bilaspur', name: 'Bilaspur', type: 'City', district: 'Bilaspur', state: 'Chhattisgarh', stateType: 'State', administrativeBody: 'BMC (Bilaspur Municipal Corporation)', lat: 22.0797, lng: 82.1409, zoom: 13, defaultNeighborhood: 'Vyapar Vihar / Link Road / Telipara', defaultPincode: '495001', populationTier: 'Major Urban' },
      { id: 'cg-korba', name: 'Korba (Power Capital)', type: 'City', district: 'Korba', state: 'Chhattisgarh', stateType: 'State', administrativeBody: 'KMC (Korba Municipal Corporation)', lat: 22.3595, lng: 82.7501, zoom: 13, defaultNeighborhood: 'TP Nagar / Transport Nagar / Kosabadi', defaultPincode: '495677', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'cg-jagdalpur', name: 'Jagdalpur (Bastar HQ)', type: 'Town', district: 'Bastar', state: 'Chhattisgarh', stateType: 'State', administrativeBody: 'Jagdalpur Municipal Corporation', lat: 19.0733, lng: 82.0083, zoom: 13, defaultNeighborhood: 'Bastar Palace Road / Sanjay Market', defaultPincode: '494001', populationTier: 'Semi-Urban' },
      { id: 'cg-rajnandgaon', name: 'Rajnandgaon', type: 'Town', district: 'Rajnandgaon', state: 'Chhattisgarh', stateType: 'State', administrativeBody: 'Rajnandgaon Municipal Corporation', lat: 21.0969, lng: 81.0336, zoom: 13, defaultNeighborhood: 'Cinema Line / Station Road', defaultPincode: '491441', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'cg-chitrakote', name: 'Chitrakote (Niagara of India Waterfall Village)', type: 'Village', district: 'Bastar', state: 'Chhattisgarh', stateType: 'State', administrativeBody: 'Chitrakote Gram Panchayat', lat: 19.2014, lng: 81.7011, zoom: 14, defaultNeighborhood: 'Indravati River Viewpoint / Tribal Market', defaultPincode: '494010', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Lohandiguda Tehsil' },
      { id: 'cg-mainpat', name: 'Mainpat (Shimla of Chhattisgarh Tibetan Village)', type: 'Village', district: 'Surguja', state: 'Chhattisgarh', stateType: 'State', administrativeBody: 'Mainpat Gram Panchayat', lat: 22.8167, lng: 83.2833, zoom: 14, defaultNeighborhood: 'Dhakpo Monastery Road / Tiger Point', defaultPincode: '497111', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Mainpat Tehsil' },
      { id: 'cg-sirpur', name: 'Sirpur (Historical Archaeological Village)', type: 'Village', district: 'Mahasamund', state: 'Chhattisgarh', stateType: 'State', administrativeBody: 'Sirpur Gram Panchayat', lat: 21.3431, lng: 82.1764, zoom: 14, defaultNeighborhood: 'Laxman Temple Complex / Mahanadi Ghat', defaultPincode: '493445', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Mahasamund Tehsil' },
    ],
    cities: [],
  },

  {
    state: 'Dadra and Nagar Haveli and Daman and Diu',
    type: 'Union Territory',
    capital: 'Daman',
    districts: ['Daman', 'Diu', 'Dadra and Nagar Haveli'],
    settlements: [
      { id: 'dd-silvassa', name: 'Silvassa City', type: 'City', district: 'Dadra and Nagar Haveli', state: 'Dadra and Nagar Haveli and Daman and Diu', stateType: 'Union Territory', administrativeBody: 'Silvassa Municipal Council', lat: 20.2763, lng: 73.0083, zoom: 13, defaultNeighborhood: 'Kilwani Road / Naroli Road / Tokarkhada', defaultPincode: '396230', populationTier: 'Major Urban' },
      { id: 'dd-daman', name: 'Daman (Nani & Moti Daman)', type: 'Town', district: 'Daman', state: 'Dadra and Nagar Haveli and Daman and Diu', stateType: 'Union Territory', administrativeBody: 'Daman Municipal Council', lat: 20.4283, lng: 72.8397, zoom: 13, defaultNeighborhood: 'Devka Beach Road / Seaface Road', defaultPincode: '396210', populationTier: 'Semi-Urban' },
      { id: 'dd-diu', name: 'Diu Town & Fort', type: 'Town', district: 'Diu', state: 'Dadra and Nagar Haveli and Daman and Diu', stateType: 'Union Territory', administrativeBody: 'Diu Municipal Committee', lat: 20.7144, lng: 70.9874, zoom: 14, defaultNeighborhood: 'Fort Road / Bunder Chowk / Nagoa Beach Road', defaultPincode: '362520', populationTier: 'Semi-Urban' },
      { id: 'dd-khanvel', name: 'Khanvel Tribal Village', type: 'Village', district: 'Dadra and Nagar Haveli', state: 'Dadra and Nagar Haveli and Daman and Diu', stateType: 'Union Territory', administrativeBody: 'Khanvel Gram Panchayat', lat: 20.1417, lng: 73.0667, zoom: 14, defaultNeighborhood: 'Sakartod River Bank / Forest Rest House Road', defaultPincode: '396230', populationTier: 'Rural / Gram Panchayat' },
      { id: 'dd-ghoghla', name: 'Ghoghla Coastal Fishing Village', type: 'Village', district: 'Diu', state: 'Dadra and Nagar Haveli and Daman and Diu', stateType: 'Union Territory', administrativeBody: 'Ghoghla Gram Panchayat', lat: 20.7225, lng: 70.9500, zoom: 14, defaultNeighborhood: 'Ghoghla Golden Beach / Marine Drive', defaultPincode: '362540', populationTier: 'Rural / Gram Panchayat' },
    ],
    cities: [],
  },
];
