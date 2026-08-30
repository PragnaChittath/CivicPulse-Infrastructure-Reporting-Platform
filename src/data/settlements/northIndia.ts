import { IndiaStateInfo } from '../../types';

export const NORTH_INDIA_STATES: IndiaStateInfo[] = [
  {
    state: 'Delhi',
    type: 'Union Territory',
    capital: 'New Delhi',
    districts: ['New Delhi', 'Central Delhi', 'South Delhi', 'South West Delhi', 'North Delhi', 'North West Delhi', 'East Delhi', 'West Delhi', 'Shahdara', 'North East Delhi', 'South East Delhi'],
    settlements: [
      // CITIES & METRO ZONES
      { id: 'dl-new-delhi', name: 'New Delhi (Lutyens / Central)', type: 'City', district: 'New Delhi', state: 'Delhi', stateType: 'Union Territory', administrativeBody: 'NDMC (New Delhi Municipal Council)', lat: 28.6139, lng: 77.2090, zoom: 14, defaultNeighborhood: 'Connaught Place / Janpath / Khan Market', defaultPincode: '110001', populationTier: 'Metropolitan' },
      { id: 'dl-south-delhi', name: 'South Delhi (Hauz Khas & Saket)', type: 'City', district: 'South Delhi', state: 'Delhi', stateType: 'Union Territory', administrativeBody: 'MCD (Municipal Corp of Delhi - South Zone)', lat: 28.5355, lng: 77.2100, zoom: 14, defaultNeighborhood: 'Hauz Khas / Saket / Greater Kailash', defaultPincode: '110017', populationTier: 'Metropolitan' },
      { id: 'dl-dwarka', name: 'Dwarka Sub-City', type: 'City', district: 'South West Delhi', state: 'Delhi', stateType: 'Union Territory', administrativeBody: 'MCD (Municipal Corp of Delhi - Najafgarh Zone)', lat: 28.5921, lng: 77.0460, zoom: 14, defaultNeighborhood: 'Sector 6 / Sector 10 / Sector 21', defaultPincode: '110075', populationTier: 'Metropolitan' },
      { id: 'dl-rohini', name: 'Rohini Sub-City', type: 'City', district: 'North West Delhi', state: 'Delhi', stateType: 'Union Territory', administrativeBody: 'MCD (Municipal Corp of Delhi - Rohini Zone)', lat: 28.7166, lng: 77.1189, zoom: 14, defaultNeighborhood: 'Sector 9 / Sector 14 / Deepali Chowk', defaultPincode: '110085', populationTier: 'Metropolitan' },
      { id: 'dl-east-delhi', name: 'East Delhi (Laxmi Nagar & Mayur Vihar)', type: 'City', district: 'East Delhi', state: 'Delhi', stateType: 'Union Territory', administrativeBody: 'MCD (Municipal Corp of Delhi - Shahdara South)', lat: 28.6304, lng: 77.2777, zoom: 14, defaultNeighborhood: 'Laxmi Nagar / Mayur Vihar Phase 1 / Preet Vihar', defaultPincode: '110092', populationTier: 'Metropolitan' },

      // TOWNS / URBAN VILLAGES
      { id: 'dl-najafgarh', name: 'Najafgarh Town', type: 'Town', district: 'South West Delhi', state: 'Delhi', stateType: 'Union Territory', administrativeBody: 'MCD Najafgarh Ward Committee', lat: 28.6090, lng: 76.9798, zoom: 13, defaultNeighborhood: 'Main Market / Nangloi Road / Tura Mandi', defaultPincode: '110043', populationTier: 'Semi-Urban' },
      { id: 'dl-narela', name: 'Narela Sub-City Town', type: 'Town', district: 'North Delhi', state: 'Delhi', stateType: 'Union Territory', administrativeBody: 'MCD Narela Zone', lat: 28.8527, lng: 77.0931, zoom: 13, defaultNeighborhood: 'Anaj Mandi / Tikri Khurd Road', defaultPincode: '110040', populationTier: 'Semi-Urban' },
      { id: 'dl-mehrauli', name: 'Mehrauli Heritage Town', type: 'Town', district: 'South Delhi', state: 'Delhi', stateType: 'Union Territory', administrativeBody: 'MCD South Zone', lat: 28.5177, lng: 77.1856, zoom: 14, defaultNeighborhood: 'Qutub Complex / Kalka Das Marg', defaultPincode: '110030', populationTier: 'Semi-Urban' },

      // RURAL VILLAGES / GRAM PANCHAYATS
      { id: 'dl-daryapur-kalan', name: 'Daryapur Kalan Model Village', type: 'Village', district: 'North West Delhi', state: 'Delhi', stateType: 'Union Territory', administrativeBody: 'Daryapur Kalan Rural Development Board', lat: 28.8475, lng: 77.0125, zoom: 14, defaultNeighborhood: 'Main Village Chaupal / Bawana Link Road', defaultPincode: '110039', populationTier: 'Rural / Gram Panchayat' },
      { id: 'dl-chhawla', name: 'Chhawla Rural Village', type: 'Village', district: 'South West Delhi', state: 'Delhi', stateType: 'Union Territory', administrativeBody: 'Chhawla Rural Panchayat Council', lat: 28.5639, lng: 76.9936, zoom: 14, defaultNeighborhood: 'BSF Camp Road / Najafgarh Drain Bund', defaultPincode: '110071', populationTier: 'Rural / Gram Panchayat' },
      { id: 'dl-bhati-mines', name: 'Bhati Mines Rural Village', type: 'Village', district: 'South Delhi', state: 'Delhi', stateType: 'Union Territory', administrativeBody: 'Bhati Village Committee', lat: 28.4682, lng: 77.2023, zoom: 14, defaultNeighborhood: 'Sanjay Colony / Asola Sanctuary Border', defaultPincode: '110074', populationTier: 'Rural / Gram Panchayat' },
    ],
    cities: [],
  },

  {
    state: 'Uttar Pradesh',
    type: 'State',
    capital: 'Lucknow',
    districts: ['Lucknow', 'Kanpur Nagar', 'Gautam Buddha Nagar', 'Ghaziabad', 'Varanasi', 'Agra', 'Prayagraj', 'Meerut', 'Bareilly', 'Aligarh', 'Moradabad', 'Gorakhpur', 'Jhansi', 'Mathura', 'Ayodhya', 'Saharanpur', 'Muzaffarnagar', 'Firozabad'],
    settlements: [
      // CITIES
      { id: 'up-lucknow', name: 'Lucknow', type: 'City', district: 'Lucknow', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'LMC (Lucknow Municipal Corporation)', lat: 26.8467, lng: 80.9462, zoom: 14, defaultNeighborhood: 'Hazratganj / Gomti Nagar / Alambagh', defaultPincode: '226001', populationTier: 'Metropolitan' },
      { id: 'up-kanpur', name: 'Kanpur', type: 'City', district: 'Kanpur Nagar', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'KMC (Kanpur Municipal Corporation)', lat: 26.4499, lng: 80.3319, zoom: 13, defaultNeighborhood: 'Civil Lines / Swaroop Nagar / Mall Road', defaultPincode: '208001', populationTier: 'Metropolitan' },
      { id: 'up-varanasi', name: 'Varanasi (Kashi)', type: 'City', district: 'Varanasi', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'VNN (Varanasi Nagar Nigam)', lat: 25.3176, lng: 82.9739, zoom: 14, defaultNeighborhood: 'Godowlia / Dashashwamedh Ghat / Sigra', defaultPincode: '221001', populationTier: 'Major Urban' },
      { id: 'up-noida', name: 'Noida (Gautam Buddha Nagar)', type: 'City', district: 'Gautam Buddha Nagar', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'NOIDA Authority', lat: 28.5355, lng: 77.3910, zoom: 14, defaultNeighborhood: 'Sector 18 / Sector 62 / Sector 137', defaultPincode: '201301', populationTier: 'Metropolitan' },
      { id: 'up-greater-noida', name: 'Greater Noida', type: 'City', district: 'Gautam Buddha Nagar', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'GNIDA (Greater Noida Industrial Dev Auth)', lat: 28.4744, lng: 77.5040, zoom: 13, defaultNeighborhood: 'Pari Chowk / Alpha 1 / Knowledge Park', defaultPincode: '201310', populationTier: 'Major Urban' },
      { id: 'up-ghaziabad', name: 'Ghaziabad', type: 'City', district: 'Ghaziabad', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'GMC (Ghaziabad Municipal Corporation)', lat: 28.6692, lng: 77.4538, zoom: 13, defaultNeighborhood: 'Indirapuram / Raj Nagar / Vaishali', defaultPincode: '201001', populationTier: 'Metropolitan' },
      { id: 'up-agra', name: 'Agra', type: 'City', district: 'Agra', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'AMC (Agra Municipal Corporation)', lat: 27.1767, lng: 78.0081, zoom: 13, defaultNeighborhood: 'Tajganj / Sanjay Place / MG Road', defaultPincode: '282001', populationTier: 'Major Urban' },
      { id: 'up-prayagraj', name: 'Prayagraj (Allahabad)', type: 'City', district: 'Prayagraj', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'PMC (Prayagraj Municipal Corporation)', lat: 25.4358, lng: 81.8463, zoom: 13, defaultNeighborhood: 'Civil Lines / Sangam Area / Katra', defaultPincode: '211001', populationTier: 'Major Urban' },
      { id: 'up-meerut', name: 'Meerut', type: 'City', district: 'Meerut', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'MMC (Meerut Municipal Corporation)', lat: 28.9845, lng: 77.7064, zoom: 13, defaultNeighborhood: 'Begum Bridge / Shastri Nagar', defaultPincode: '250001', populationTier: 'Major Urban' },
      { id: 'up-gorakhpur', name: 'Gorakhpur', type: 'City', district: 'Gorakhpur', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'GMC (Gorakhpur Municipal Corporation)', lat: 26.7606, lng: 83.3732, zoom: 13, defaultNeighborhood: 'Golghar / Mohaddipur / Gorakhnath', defaultPincode: '273001', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'up-mathura', name: 'Mathura', type: 'Town', district: 'Mathura', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'Mathura-Vrindavan Municipal Corp', lat: 27.4924, lng: 77.6737, zoom: 13, defaultNeighborhood: 'Krishna Janmabhoomi / Dampier Nagar', defaultPincode: '281001', populationTier: 'Semi-Urban' },
      { id: 'up-vrindavan', name: 'Vrindavan Holy Town', type: 'Town', district: 'Mathura', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'Vrindavan Nagar Palika', lat: 27.5806, lng: 77.7006, zoom: 14, defaultNeighborhood: 'Bankey Bihari Marg / ISKCON Road', defaultPincode: '281121', populationTier: 'Semi-Urban' },
      { id: 'up-ayodhya', name: 'Ayodhya Dham', type: 'Town', district: 'Ayodhya', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'Ayodhya Municipal Corporation', lat: 26.7922, lng: 82.1998, zoom: 14, defaultNeighborhood: 'Ram Janmabhoomi Path / Hanuman Garhi / Naya Ghat', defaultPincode: '224123', populationTier: 'Semi-Urban' },
      { id: 'up-jhansi', name: 'Jhansi', type: 'Town', district: 'Jhansi', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'Jhansi Nagar Nigam', lat: 25.4484, lng: 78.5685, zoom: 13, defaultNeighborhood: 'Sadar Bazar / Fort Road / Elite Chowk', defaultPincode: '284001', populationTier: 'Semi-Urban' },
      { id: 'up-sarnath', name: 'Sarnath Heritage Town', type: 'Town', district: 'Varanasi', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'Sarnath Nagar Panchayat', lat: 25.3811, lng: 83.0214, zoom: 14, defaultNeighborhood: 'Dhamekh Stupa Road / Museum Lane', defaultPincode: '221007', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'up-barsana', name: 'Barsana Holy Village', type: 'Village', district: 'Mathura', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'Barsana Gram Panchayat', lat: 27.6475, lng: 77.3750, zoom: 14, defaultNeighborhood: 'Radharani Mandir Marg / Rangili Mahal Road', defaultPincode: '281405', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Chhata Tehsil' },
      { id: 'up-shravasti-rural', name: 'Shravasti Ancient Buddhist Village', type: 'Village', district: 'Shravasti', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'Sahet-Mahet Gram Panchayat', lat: 27.5167, lng: 82.0500, zoom: 14, defaultNeighborhood: 'Jetavana Monastery Area / Balrampur Link', defaultPincode: '271831', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Ikauna Tehsil' },
      { id: 'up-dudhwa-village', name: 'Dudhwa Forest Village', type: 'Village', district: 'Lakhimpur Kheri', state: 'Uttar Pradesh', stateType: 'State', administrativeBody: 'Palia Kalan Rural Panchayat', lat: 28.4900, lng: 80.6500, zoom: 13, defaultNeighborhood: 'Tiger Reserve Gate Road / Tharu Tribal Settlement', defaultPincode: '262902', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Palia Tehsil' },
    ],
    cities: [],
  },

  {
    state: 'Haryana',
    type: 'State',
    capital: 'Chandigarh',
    districts: ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Karnal', 'Panchkula', 'Rohtak', 'Hisar', 'Sonipat', 'Yamunanagar', 'Kurukshetra', 'Rewari', 'Bhiwani', 'Sirsa', 'Jind'],
    settlements: [
      // CITIES
      { id: 'hr-gurugram', name: 'Gurugram (Gurgaon)', type: 'City', district: 'Gurugram', state: 'Haryana', stateType: 'State', administrativeBody: 'MCG (Municipal Corp of Gurugram)', lat: 28.4595, lng: 77.0266, zoom: 14, defaultNeighborhood: 'Cyber City / Golf Course Road / Sector 29', defaultPincode: '122001', populationTier: 'Metropolitan' },
      { id: 'hr-faridabad', name: 'Faridabad', type: 'City', district: 'Faridabad', state: 'Haryana', stateType: 'State', administrativeBody: 'MCF (Municipal Corp of Faridabad)', lat: 28.4089, lng: 77.3178, zoom: 13, defaultNeighborhood: 'NIT / Sector 15 / Mathura Road', defaultPincode: '121001', populationTier: 'Metropolitan' },
      { id: 'hr-panipat', name: 'Panipat', type: 'City', district: 'Panipat', state: 'Haryana', stateType: 'State', administrativeBody: 'MCP (Municipal Corp of Panipat)', lat: 29.3909, lng: 76.9635, zoom: 13, defaultNeighborhood: 'Model Town / GT Road / Sector 12', defaultPincode: '132103', populationTier: 'Major Urban' },
      { id: 'hr-ambala', name: 'Ambala', type: 'City', district: 'Ambala', state: 'Haryana', stateType: 'State', administrativeBody: 'Municipal Corp of Ambala', lat: 30.3782, lng: 76.7767, zoom: 13, defaultNeighborhood: 'Ambala Cantt / Sadar Bazar', defaultPincode: '133001', populationTier: 'Major Urban' },
      { id: 'hr-karnal', name: 'Karnal', type: 'City', district: 'Karnal', state: 'Haryana', stateType: 'State', administrativeBody: 'Municipal Corp of Karnal', lat: 29.6857, lng: 76.9905, zoom: 13, defaultNeighborhood: 'Sector 12 / Model Town / Kunjpura Road', defaultPincode: '132001', populationTier: 'Major Urban' },
      { id: 'hr-panchkula', name: 'Panchkula', type: 'City', district: 'Panchkula', state: 'Haryana', stateType: 'State', administrativeBody: 'Municipal Corp of Panchkula', lat: 30.6942, lng: 76.8606, zoom: 13, defaultNeighborhood: 'Sector 5 / Sector 20 / Mansa Devi Complex', defaultPincode: '134109', populationTier: 'Major Urban' },
      { id: 'hr-rohtak', name: 'Rohtak', type: 'City', district: 'Rohtak', state: 'Haryana', stateType: 'State', administrativeBody: 'Municipal Corp of Rohtak', lat: 28.8955, lng: 76.6066, zoom: 13, defaultNeighborhood: 'Model Town / Delhi Road / Mansarovar Park', defaultPincode: '124001', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'hr-kurukshetra', name: 'Thanesar / Kurukshetra', type: 'Town', district: 'Kurukshetra', state: 'Haryana', stateType: 'State', administrativeBody: 'Thanesar Municipal Council', lat: 29.9695, lng: 76.8783, zoom: 13, defaultNeighborhood: 'Brahma Sarovar Marg / University Road', defaultPincode: '136118', populationTier: 'Semi-Urban' },
      { id: 'hr-sohna', name: 'Sohna', type: 'Town', district: 'Gurugram', state: 'Haryana', stateType: 'State', administrativeBody: 'Sohna Municipal Committee', lat: 28.2467, lng: 77.0673, zoom: 13, defaultNeighborhood: 'Sohna Hot Springs / Alwar Road', defaultPincode: '122103', populationTier: 'Semi-Urban' },
      { id: 'hr-pinjore', name: 'Pinjore', type: 'Town', district: 'Panchkula', state: 'Haryana', stateType: 'State', administrativeBody: 'Pinjore-Kalka Municipal Committee', lat: 30.7972, lng: 76.9167, zoom: 13, defaultNeighborhood: 'Yadavindra Gardens Road / NH 22', defaultPincode: '134102', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'hr-rakhigarhi', name: 'Rakhigarhi (Indus Valley Archaeological Village)', type: 'Village', district: 'Hisar', state: 'Haryana', stateType: 'State', administrativeBody: 'Rakhigarhi Gram Panchayat', lat: 29.2833, lng: 76.1167, zoom: 14, defaultNeighborhood: 'Mound 4 Museum Area / Village Chaupal', defaultPincode: '125039', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Narnaund Tehsil' },
      { id: 'hr-bibipur', name: 'Bibipur Model Digital Village', type: 'Village', district: 'Jind', state: 'Haryana', stateType: 'State', administrativeBody: 'Bibipur Gram Panchayat', lat: 29.3500, lng: 76.3833, zoom: 14, defaultNeighborhood: 'Panchayat Bhavan Road / Women Empowerment Center', defaultPincode: '126102', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Jind Tehsil' },
      { id: 'hr-morni-village', name: 'Morni Hills Village', type: 'Village', district: 'Panchkula', state: 'Haryana', stateType: 'State', administrativeBody: 'Morni Gram Panchayat', lat: 30.6900, lng: 77.0800, zoom: 13, defaultNeighborhood: 'Tikkar Taal Road / Morni Fort Area', defaultPincode: '134205', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Morni Sub-Tehsil' },
    ],
    cities: [],
  },

  {
    state: 'Punjab',
    type: 'State',
    capital: 'Chandigarh',
    districts: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'SAS Nagar Mohali', 'Hoshiarpur', 'Pathankot', 'Moga', 'Firozpur', 'Kapurthala', 'Sangrur', 'Gurdaspur', 'Rupnagar'],
    settlements: [
      // CITIES
      { id: 'pb-ludhiana', name: 'Ludhiana', type: 'City', district: 'Ludhiana', state: 'Punjab', stateType: 'State', administrativeBody: 'MCL (Municipal Corp of Ludhiana)', lat: 30.9010, lng: 75.8573, zoom: 13, defaultNeighborhood: 'Model Town / Sarabha Nagar / Ferozepur Road', defaultPincode: '141001', populationTier: 'Major Urban' },
      { id: 'pb-amritsar', name: 'Amritsar', type: 'City', district: 'Amritsar', state: 'Punjab', stateType: 'State', administrativeBody: 'MCA (Municipal Corp of Amritsar)', lat: 31.6340, lng: 74.8723, zoom: 14, defaultNeighborhood: 'Golden Temple Heritage Street / Mall Road / Lawrence Road', defaultPincode: '143001', populationTier: 'Major Urban' },
      { id: 'pb-jalandhar', name: 'Jalandhar', type: 'City', district: 'Jalandhar', state: 'Punjab', stateType: 'State', administrativeBody: 'MCJ (Municipal Corp of Jalandhar)', lat: 31.3260, lng: 75.5762, zoom: 13, defaultNeighborhood: 'Model Town / GT Road / Cantt Road', defaultPincode: '144001', populationTier: 'Major Urban' },
      { id: 'pb-mohali', name: 'SAS Nagar (Mohali)', type: 'City', district: 'SAS Nagar Mohali', state: 'Punjab', stateType: 'State', administrativeBody: 'Municipal Corp of SAS Nagar Mohali', lat: 30.7046, lng: 76.7179, zoom: 14, defaultNeighborhood: 'Phase 7 / Phase 3B2 / Sector 70', defaultPincode: '160055', populationTier: 'Major Urban' },
      { id: 'pb-patiala', name: 'Patiala', type: 'City', district: 'Patiala', state: 'Punjab', stateType: 'State', administrativeBody: 'Municipal Corp of Patiala', lat: 30.3398, lng: 76.3869, zoom: 13, defaultNeighborhood: 'Leela Bhawan / Bhupindra Road / Qila Mubarak', defaultPincode: '147001', populationTier: 'Major Urban' },
      { id: 'pb-bathinda', name: 'Bathinda', type: 'City', district: 'Bathinda', state: 'Punjab', stateType: 'State', administrativeBody: 'Municipal Corp of Bathinda', lat: 30.2110, lng: 74.9455, zoom: 13, defaultNeighborhood: 'Mall Road / GT Road / Model Town', defaultPincode: '151001', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'pb-anandpur-sahib', name: 'Sri Anandpur Sahib', type: 'Town', district: 'Rupnagar', state: 'Punjab', stateType: 'State', administrativeBody: 'Anandpur Sahib Municipal Council', lat: 31.2359, lng: 76.4984, zoom: 14, defaultNeighborhood: 'Takht Sri Kesgarh Sahib Road / Virasat-e-Khalsa', defaultPincode: '140118', populationTier: 'Semi-Urban' },
      { id: 'pb-phagwara', name: 'Phagwara', type: 'Town', district: 'Kapurthala', state: 'Punjab', stateType: 'State', administrativeBody: 'Phagwara Municipal Corporation', lat: 31.2240, lng: 75.7708, zoom: 13, defaultNeighborhood: 'GT Road / Model Town / Banga Road', defaultPincode: '144401', populationTier: 'Semi-Urban' },
      { id: 'pb-pathankot', name: 'Pathankot', type: 'Town', district: 'Pathankot', state: 'Punjab', stateType: 'State', administrativeBody: 'Pathankot Municipal Corporation', lat: 32.2684, lng: 75.6499, zoom: 13, defaultNeighborhood: 'Mission Road / Dhangu Road', defaultPincode: '145001', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'pb-khatkar-kalan', name: 'Khatkar Kalan (Shaheed Bhagat Singh Memorial Village)', type: 'Village', district: 'Shahid Bhagat Singh Nagar', state: 'Punjab', stateType: 'State', administrativeBody: 'Khatkar Kalan Gram Panchayat', lat: 31.1417, lng: 76.0125, zoom: 14, defaultNeighborhood: 'Bhagat Singh Memorial Road / Village Square', defaultPincode: '144514', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Banga Tehsil' },
      { id: 'pb-kila-raipur', name: 'Kila Raipur (Rural Olympics Village)', type: 'Village', district: 'Ludhiana', state: 'Punjab', stateType: 'State', administrativeBody: 'Kila Raipur Gram Panchayat', lat: 30.7600, lng: 75.8200, zoom: 14, defaultNeighborhood: 'Grewal Sports Stadium Road', defaultPincode: '141201', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Dehlon Block' },
    ],
    cities: [],
  },

  {
    state: 'Himachal Pradesh',
    type: 'State',
    capital: 'Shimla',
    districts: ['Shimla', 'Kangra', 'Kullu', 'Solan', 'Mandi', 'Chamba', 'Sirmaur', 'Una', 'Hamirpur', 'Bilaspur', 'Kinnaur', 'Lahaul and Spiti'],
    settlements: [
      // CITIES / MAJOR URBAN
      { id: 'hp-shimla', name: 'Shimla', type: 'City', district: 'Shimla', state: 'Himachal Pradesh', stateType: 'State', administrativeBody: 'SMC (Shimla Municipal Corporation)', lat: 31.1048, lng: 77.1734, zoom: 14, defaultNeighborhood: 'The Mall / Ridge / Sanjauli / Chotta Shimla', defaultPincode: '171001', populationTier: 'Major Urban' },
      { id: 'hp-dharamshala', name: 'Dharamshala', type: 'City', district: 'Kangra', state: 'Himachal Pradesh', stateType: 'State', administrativeBody: 'DMC (Dharamshala Municipal Corporation)', lat: 32.2190, lng: 76.3234, zoom: 14, defaultNeighborhood: 'Kotwali Bazar / McLeod Ganj / Bhagsunag', defaultPincode: '176215', populationTier: 'Major Urban' },
      { id: 'hp-solan', name: 'Solan', type: 'City', district: 'Solan', state: 'Himachal Pradesh', stateType: 'State', administrativeBody: 'Solan Municipal Corporation', lat: 30.9045, lng: 77.0967, zoom: 13, defaultNeighborhood: 'Mall Road / Rajgarh Road / Chambaghat', defaultPincode: '173212', populationTier: 'Major Urban' },
      { id: 'hp-mandi', name: 'Mandi (Chhoti Kashi)', type: 'City', district: 'Mandi', state: 'Himachal Pradesh', stateType: 'State', administrativeBody: 'Mandi Municipal Corporation', lat: 31.7087, lng: 76.9320, zoom: 13, defaultNeighborhood: 'Seri Manch / Indira Market / Bhootnath Area', defaultPincode: '175001', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'hp-manali', name: 'Manali', type: 'Town', district: 'Kullu', state: 'Himachal Pradesh', stateType: 'State', administrativeBody: 'Manali Municipal Council', lat: 32.2432, lng: 77.1892, zoom: 14, defaultNeighborhood: 'Mall Road / Old Manali / Hadimba Temple Road', defaultPincode: '175131', populationTier: 'Semi-Urban' },
      { id: 'hp-kullu', name: 'Kullu', type: 'Town', district: 'Kullu', state: 'Himachal Pradesh', stateType: 'State', administrativeBody: 'Kullu Municipal Council', lat: 31.9579, lng: 77.1095, zoom: 13, defaultNeighborhood: 'Dhalpur Ground / Akhara Bazar', defaultPincode: '175101', populationTier: 'Semi-Urban' },
      { id: 'hp-dalhousie', name: 'Dalhousie', type: 'Town', district: 'Chamba', state: 'Himachal Pradesh', stateType: 'State', administrativeBody: 'Dalhousie Municipal Council', lat: 32.5387, lng: 75.9710, zoom: 14, defaultNeighborhood: 'Gandhi Chowk / Subhash Chowk / Bakrota', defaultPincode: '176304', populationTier: 'Semi-Urban' },
      { id: 'hp-palampur', name: 'Palampur', type: 'Town', district: 'Kangra', state: 'Himachal Pradesh', stateType: 'State', administrativeBody: 'Palampur Municipal Corporation', lat: 32.1109, lng: 76.5363, zoom: 13, defaultNeighborhood: 'Main Market / Bundla Tea Estate Road', defaultPincode: '176061', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'hp-chitkul', name: 'Chitkul (Last Indian Village on Indo-Tibet Border)', type: 'Village', district: 'Kinnaur', state: 'Himachal Pradesh', stateType: 'State', administrativeBody: 'Chitkul Gram Panchayat', lat: 31.3500, lng: 78.4333, zoom: 14, defaultNeighborhood: 'Baspa River Bank / Mathi Temple Square', defaultPincode: '172109', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Sangla Tehsil' },
      { id: 'hp-kaza-spiti', name: 'Kaza (Spiti Valley High-Altitude Village)', type: 'Village', district: 'Lahaul and Spiti', state: 'Himachal Pradesh', stateType: 'State', administrativeBody: 'Kaza Gram Panchayat & ADC Office', lat: 32.2256, lng: 78.0717, zoom: 14, defaultNeighborhood: 'Spiti River Bank / Monastery Road', defaultPincode: '172114', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Spiti Sub-Division' },
      { id: 'hp-malana', name: 'Malana Ancient Village', type: 'Village', district: 'Kullu', state: 'Himachal Pradesh', stateType: 'State', administrativeBody: 'Malana Village Council & Panchayat', lat: 32.0628, lng: 77.2644, zoom: 14, defaultNeighborhood: 'Jamlu Devta Temple Chowk', defaultPincode: '175105', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Kullu Tehsil' },
      { id: 'hp-kasol', name: 'Kasol (Parvati Valley Village)', type: 'Village', district: 'Kullu', state: 'Himachal Pradesh', stateType: 'State', administrativeBody: 'Kasol Gram Panchayat', lat: 32.0100, lng: 77.3150, zoom: 14, defaultNeighborhood: 'Parvati River Trail / Main Market', defaultPincode: '175105', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Bhuntar Tehsil' },
    ],
    cities: [],
  },

  {
    state: 'Uttarakhand',
    type: 'State',
    capital: 'Dehradun',
    districts: ['Dehradun', 'Haridwar', 'Nainital', 'Udham Singh Nagar', 'Pauri Garhwal', 'Tehri Garhwal', 'Almora', 'Pithoragarh', 'Chamoli', 'Rudraprayag', 'Uttarkashi', 'Bageshwar', 'Champawat'],
    settlements: [
      // CITIES
      { id: 'uk-dehradun', name: 'Dehradun', type: 'City', district: 'Dehradun', state: 'Uttarakhand', stateType: 'State', administrativeBody: 'DMC (Dehradun Municipal Corporation)', lat: 30.3165, lng: 78.0322, zoom: 14, defaultNeighborhood: 'Rajpur Road / Clock Tower / Paltan Bazar', defaultPincode: '248001', populationTier: 'Major Urban' },
      { id: 'uk-haridwar', name: 'Haridwar', type: 'City', district: 'Haridwar', state: 'Uttarakhand', stateType: 'State', administrativeBody: 'HMC (Haridwar Municipal Corporation)', lat: 29.9457, lng: 78.1642, zoom: 14, defaultNeighborhood: 'Har Ki Pauri / Upper Road / Ranipur More', defaultPincode: '249401', populationTier: 'Major Urban' },
      { id: 'uk-roorkee', name: 'Roorkee', type: 'City', district: 'Haridwar', state: 'Uttarakhand', stateType: 'State', administrativeBody: 'RMC (Roorkee Municipal Corporation)', lat: 29.8543, lng: 77.8880, zoom: 13, defaultNeighborhood: 'Civil Lines / IIT Campus Road', defaultPincode: '247667', populationTier: 'Major Urban' },
      { id: 'uk-haldwani', name: 'Haldwani-Kathgodam', type: 'City', district: 'Nainital', state: 'Uttarakhand', stateType: 'State', administrativeBody: 'Haldwani Municipal Corporation', lat: 29.2183, lng: 79.5130, zoom: 13, defaultNeighborhood: 'Tikonia / Nainital Road / Kaladhungi Road', defaultPincode: '263139', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'uk-rishikesh', name: 'Rishikesh (Yoga Capital)', type: 'Town', district: 'Dehradun', state: 'Uttarakhand', stateType: 'State', administrativeBody: 'Rishikesh Municipal Corporation', lat: 30.0869, lng: 78.2676, zoom: 14, defaultNeighborhood: 'Ram Jhula / Laxman Jhula / Triveni Ghat', defaultPincode: '249201', populationTier: 'Semi-Urban' },
      { id: 'uk-mussoorie', name: 'Mussoorie (Queen of Hills)', type: 'Town', district: 'Dehradun', state: 'Uttarakhand', stateType: 'State', administrativeBody: 'Mussoorie Municipal Council', lat: 30.4598, lng: 78.0644, zoom: 14, defaultNeighborhood: 'Mall Road / Kulri Bazaar / Library Chowk', defaultPincode: '248179', populationTier: 'Semi-Urban' },
      { id: 'uk-nainital', name: 'Nainital (Lake City)', type: 'Town', district: 'Nainital', state: 'Uttarakhand', stateType: 'State', administrativeBody: 'Nainital Municipal Council', lat: 29.3919, lng: 79.4542, zoom: 14, defaultNeighborhood: 'Mallital / Tallital / Naini Lake Promenade', defaultPincode: '263001', populationTier: 'Semi-Urban' },
      { id: 'uk-joshimath', name: 'Joshimath (Jyotirmath)', type: 'Town', district: 'Chamoli', state: 'Uttarakhand', stateType: 'State', administrativeBody: 'Joshimath Municipal Board', lat: 30.5564, lng: 79.5667, zoom: 13, defaultNeighborhood: 'Main Market / Badrinath Road / Auli Ropeway Station', defaultPincode: '246443', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'uk-mana-village', name: 'Mana (First Indian Village on Indo-China Border)', type: 'Village', district: 'Chamoli', state: 'Uttarakhand', stateType: 'State', administrativeBody: 'Mana Gram Panchayat', lat: 30.7681, lng: 79.4958, zoom: 14, defaultNeighborhood: 'Saraswati River Bank / Bhim Pul / Vyas Gufa', defaultPincode: '246422', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Joshimath Tehsil' },
      { id: 'uk-kedarnath-village', name: 'Kedarnath Dham Pilgrimage Hamlet', type: 'Village', district: 'Rudraprayag', state: 'Uttarakhand', stateType: 'State', administrativeBody: 'Kedarnath Nagar / Village Panchayat & BKTC', lat: 30.7346, lng: 79.0669, zoom: 14, defaultNeighborhood: 'Kedarnath Temple Path / Mandakini River Bank', defaultPincode: '246445', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Ukhimath Tehsil' },
      { id: 'uk-auli', name: 'Auli Himalayan Ski Hamlet', type: 'Village', district: 'Chamoli', state: 'Uttarakhand', stateType: 'State', administrativeBody: 'Auli Rural Development Panchayat', lat: 30.5283, lng: 79.5694, zoom: 14, defaultNeighborhood: 'Ski Slopes Trail / Artificial Lake Area', defaultPincode: '246443', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Joshimath Tehsil' },
    ],
    cities: [],
  },

  {
    state: 'Rajasthan',
    type: 'State',
    capital: 'Jaipur',
    districts: ['Jaipur', 'Jodhpur', 'Kota', 'Bikaner', 'Ajmer', 'Udaipur', 'Bhilwara', 'Alwar', 'Bharatpur', 'Sikar', 'Sri Ganganagar', 'Pali', 'Chittorgarh', 'Jaisalmer', 'Barmer', 'Nagaur', 'Jhunjhunu', 'Sawai Madhopur'],
    settlements: [
      // CITIES
      { id: 'rj-jaipur', name: 'Jaipur (Pink City)', type: 'City', district: 'Jaipur', state: 'Rajasthan', stateType: 'State', administrativeBody: 'JMC (Jaipur Municipal Corp Heritage & Greater)', lat: 26.9124, lng: 75.7873, zoom: 14, defaultNeighborhood: 'MI Road / C-Scheme / Johari Bazar / Mansarovar', defaultPincode: '302001', populationTier: 'Metropolitan' },
      { id: 'rj-jodhpur', name: 'Jodhpur (Blue City)', type: 'City', district: 'Jodhpur', state: 'Rajasthan', stateType: 'State', administrativeBody: 'JMC (Jodhpur Municipal Corporation)', lat: 26.2389, lng: 73.0243, zoom: 13, defaultNeighborhood: 'Sardarpura / Ratanada / Clock Tower', defaultPincode: '342001', populationTier: 'Major Urban' },
      { id: 'rj-kota', name: 'Kota', type: 'City', district: 'Kota', state: 'Rajasthan', stateType: 'State', administrativeBody: 'KMC (Kota Municipal Corporation)', lat: 25.2138, lng: 75.8648, zoom: 13, defaultNeighborhood: 'Vigyan Nagar / Talwandi / Chambal Riverfront', defaultPincode: '324005', populationTier: 'Major Urban' },
      { id: 'rj-bikaner', name: 'Bikaner', type: 'City', district: 'Bikaner', state: 'Rajasthan', stateType: 'State', administrativeBody: 'BMC (Bikaner Municipal Corporation)', lat: 28.0229, lng: 73.3119, zoom: 13, defaultNeighborhood: 'Kote Gate / Junagarh Road / Station Road', defaultPincode: '334001', populationTier: 'Major Urban' },
      { id: 'rj-ajmer', name: 'Ajmer', type: 'City', district: 'Ajmer', state: 'Rajasthan', stateType: 'State', administrativeBody: 'AMC (Ajmer Municipal Corporation)', lat: 26.4499, lng: 74.6399, zoom: 13, defaultNeighborhood: 'Dargah Bazar / Ana Sagar Circular Road', defaultPincode: '305001', populationTier: 'Major Urban' },
      { id: 'rj-udaipur', name: 'Udaipur (City of Lakes)', type: 'City', district: 'Udaipur', state: 'Rajasthan', stateType: 'State', administrativeBody: 'UMC (Udaipur Municipal Corporation)', lat: 24.5854, lng: 73.7125, zoom: 14, defaultNeighborhood: 'Panchwati / Lake Pichola Road / Fatehsagar', defaultPincode: '313001', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'rj-jaisalmer', name: 'Jaisalmer (Golden City)', type: 'Town', district: 'Jaisalmer', state: 'Rajasthan', stateType: 'State', administrativeBody: 'Jaisalmer Municipal Council', lat: 26.9157, lng: 70.9083, zoom: 14, defaultNeighborhood: 'Fort Road / Gadisar Lake / Hanuman Circle', defaultPincode: '345001', populationTier: 'Semi-Urban' },
      { id: 'rj-pushkar', name: 'Pushkar Holy Town', type: 'Town', district: 'Ajmer', state: 'Rajasthan', stateType: 'State', administrativeBody: 'Pushkar Municipal Board', lat: 26.4897, lng: 74.5511, zoom: 14, defaultNeighborhood: 'Brahma Temple Road / Pushkar Lake Ghats', defaultPincode: '305022', populationTier: 'Semi-Urban' },
      { id: 'rj-mount-abu', name: 'Mount Abu (Hill Station)', type: 'Town', district: 'Sirohi', state: 'Rajasthan', stateType: 'State', administrativeBody: 'Mount Abu Municipality', lat: 24.5925, lng: 72.7156, zoom: 14, defaultNeighborhood: 'Nakki Lake Road / Dilwara Road', defaultPincode: '307501', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'rj-piplantri', name: 'Piplantri (Eco-Model Village - 111 Trees per Girl Child)', type: 'Village', district: 'Rajsamand', state: 'Rajasthan', stateType: 'State', administrativeBody: 'Piplantri Gram Panchayat', lat: 25.0750, lng: 73.8417, zoom: 14, defaultNeighborhood: 'Panchayat Bhavan Road / Marble Mine Green Belt', defaultPincode: '313324', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Rajsamand Tehsil' },
      { id: 'rj-kuldhara', name: 'Kuldhara Heritage Desert Village', type: 'Village', district: 'Jaisalmer', state: 'Rajasthan', stateType: 'State', administrativeBody: 'Kuldhara Gram Panchayat & ASI', lat: 26.8711, lng: 70.7892, zoom: 14, defaultNeighborhood: 'Paliwal Brahmin Ruins / Sand Dune Track', defaultPincode: '345001', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Jaisalmer Tehsil' },
      { id: 'rj-sam-dunes', name: 'Sam Sand Dunes Rural Village', type: 'Village', district: 'Jaisalmer', state: 'Rajasthan', stateType: 'State', administrativeBody: 'Sam Gram Panchayat', lat: 26.8300, lng: 70.5100, zoom: 14, defaultNeighborhood: 'Desert Camp Route / Camel Safari Track', defaultPincode: '345001', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Sam Tehsil' },
    ],
    cities: [],
  },

  {
    state: 'Jammu and Kashmir',
    type: 'Union Territory',
    capital: 'Srinagar (Summer) / Jammu (Winter)',
    districts: ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Kathua', 'Pulwama', 'Udhampur', 'Kupwara', 'Budgam', 'Ganderbal', 'Bandipora', 'Kulgam', 'Shopian', 'Poonch', 'Rajouri', 'Reasi'],
    settlements: [
      // CITIES
      { id: 'jk-srinagar', name: 'Srinagar', type: 'City', district: 'Srinagar', state: 'Jammu and Kashmir', stateType: 'Union Territory', administrativeBody: 'SMC (Srinagar Municipal Corporation)', lat: 34.0837, lng: 74.7973, zoom: 14, defaultNeighborhood: 'Lal Chowk / Dal Lake Boulevard / Rajbagh', defaultPincode: '190001', populationTier: 'Major Urban' },
      { id: 'jk-jammu', name: 'Jammu', type: 'City', district: 'Jammu', state: 'Jammu and Kashmir', stateType: 'Union Territory', administrativeBody: 'JMC (Jammu Municipal Corporation)', lat: 32.7266, lng: 74.8570, zoom: 13, defaultNeighborhood: 'Gandhi Nagar / Raghunath Bazar / Bahu Fort', defaultPincode: '180001', populationTier: 'Major Urban' },
      { id: 'jk-anantnag', name: 'Anantnag (Islamabad)', type: 'City', district: 'Anantnag', state: 'Jammu and Kashmir', stateType: 'Union Territory', administrativeBody: 'Anantnag Municipal Council', lat: 33.7311, lng: 75.1522, zoom: 13, defaultNeighborhood: 'Lal Chowk / KP Road / Reshi Bazar', defaultPincode: '192101', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'jk-gulmarg', name: 'Gulmarg Meadow Town', type: 'Town', district: 'Baramulla', state: 'Jammu and Kashmir', stateType: 'Union Territory', administrativeBody: 'Gulmarg Development Authority', lat: 34.0484, lng: 74.3805, zoom: 14, defaultNeighborhood: 'Gondola Station / Golf Club Road', defaultPincode: '193403', populationTier: 'Semi-Urban' },
      { id: 'jk-pahalgam', name: 'Pahalgam Valley Town', type: 'Town', district: 'Anantnag', state: 'Jammu and Kashmir', stateType: 'Union Territory', administrativeBody: 'Pahalgam Municipal Committee', lat: 34.0167, lng: 75.3167, zoom: 14, defaultNeighborhood: 'Main Market / Lidder River Promenade / Betaab Valley Road', defaultPincode: '192126', populationTier: 'Semi-Urban' },
      { id: 'jk-katra', name: 'Katra (Vaishno Devi Base)', type: 'Town', district: 'Reasi', state: 'Jammu and Kashmir', stateType: 'Union Territory', administrativeBody: 'Katra Municipal Committee', lat: 32.9934, lng: 74.9318, zoom: 14, defaultNeighborhood: 'Yatra Parchi Counter / Railway Road', defaultPincode: '182301', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'jk-drung-village', name: 'Drung Frozen Waterfall Village', type: 'Village', district: 'Baramulla', state: 'Jammu and Kashmir', stateType: 'Union Territory', administrativeBody: 'Drung Gram Panchayat', lat: 34.0417, lng: 74.4583, zoom: 14, defaultNeighborhood: 'Ferozepora Nallah / Hydro Project Trail', defaultPincode: '193402', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Tangmarg Tehsil' },
      { id: 'jk-yousmarg', name: 'Yousmarg Alpine Meadow Village', type: 'Village', district: 'Budgam', state: 'Jammu and Kashmir', stateType: 'Union Territory', administrativeBody: 'Yousmarg Gram Panchayat', lat: 33.8333, lng: 74.6667, zoom: 14, defaultNeighborhood: 'Doodh Ganga River Bank / Meadow Trail', defaultPincode: '191112', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Chadoora Tehsil' },
    ],
    cities: [],
  },

  {
    state: 'Ladakh',
    type: 'Union Territory',
    capital: 'Leh',
    districts: ['Leh', 'Kargil'],
    settlements: [
      { id: 'la-leh', name: 'Leh (Capital of Ladakh)', type: 'City', district: 'Leh', state: 'Ladakh', stateType: 'Union Territory', administrativeBody: 'MCL (Municipal Committee Leh) & LAHDC', lat: 34.1526, lng: 77.5771, zoom: 14, defaultNeighborhood: 'Main Bazaar / Changspa / Fort Road', defaultPincode: '194101', populationTier: 'Major Urban' },
      { id: 'la-kargil', name: 'Kargil', type: 'Town', district: 'Kargil', state: 'Ladakh', stateType: 'Union Territory', administrativeBody: 'Municipal Committee Kargil & LAHDC', lat: 34.5539, lng: 76.1310, zoom: 13, defaultNeighborhood: 'Main Market / Suru River Walk / Biamathang', defaultPincode: '194103', populationTier: 'Semi-Urban' },
      { id: 'la-diskit', name: 'Diskit (Nubra Valley Town)', type: 'Town', district: 'Leh', state: 'Ladakh', stateType: 'Union Territory', administrativeBody: 'Diskit Block Panchayat', lat: 34.5450, lng: 77.5583, zoom: 14, defaultNeighborhood: 'Diskit Monastery Road / Nubra River Bank', defaultPincode: '194401', populationTier: 'Semi-Urban' },
      { id: 'la-dras', name: 'Dras (Second Coldest Inhabited Place on Earth)', type: 'Town', district: 'Kargil', state: 'Ladakh', stateType: 'Union Territory', administrativeBody: 'Dras Tehsil & Panchayat', lat: 34.4294, lng: 75.7600, zoom: 13, defaultNeighborhood: 'War Memorial Road / Main Market', defaultPincode: '194102', populationTier: 'Semi-Urban' },
      { id: 'la-hanle', name: 'Hanle (Dark Sky Sanctuary Village)', type: 'Village', district: 'Leh', state: 'Ladakh', stateType: 'Union Territory', administrativeBody: 'Hanle Gram Panchayat', lat: 32.7833, lng: 78.9667, zoom: 14, defaultNeighborhood: 'Indian Astronomical Observatory Road / Village Square', defaultPincode: '194201', populationTier: 'Rural / Gram Panchayat' },
      { id: 'la-turtuk', name: 'Turtuk (Balti Border Village)', type: 'Village', district: 'Leh', state: 'Ladakh', stateType: 'Union Territory', administrativeBody: 'Turtuk Gram Panchayat', lat: 34.8450, lng: 76.8310, zoom: 14, defaultNeighborhood: 'Youl Village / Farol Village / Apricot Orchards', defaultPincode: '194401', populationTier: 'Rural / Gram Panchayat' },
      { id: 'la-spangmik', name: 'Spangmik (Pangong Tso Lake Village)', type: 'Village', district: 'Leh', state: 'Ladakh', stateType: 'Union Territory', administrativeBody: 'Spangmik Panchayat', lat: 33.9167, lng: 78.4500, zoom: 14, defaultNeighborhood: 'Pangong Lake Shore Trail', defaultPincode: '194201', populationTier: 'Rural / Gram Panchayat' },
    ],
    cities: [],
  },

  {
    state: 'Chandigarh',
    type: 'Union Territory',
    capital: 'Chandigarh',
    districts: ['Chandigarh'],
    settlements: [
      { id: 'ch-chandigarh-city', name: 'Chandigarh City (The City Beautiful)', type: 'City', district: 'Chandigarh', state: 'Chandigarh', stateType: 'Union Territory', administrativeBody: 'MCC (Municipal Corp of Chandigarh)', lat: 30.7333, lng: 76.7794, zoom: 14, defaultNeighborhood: 'Sector 17 / Sector 35 / Sector 22 / Capitol Complex', defaultPincode: '160017', populationTier: 'Metropolitan' },
      { id: 'ch-manimajra', name: 'Manimajra Urban Town', type: 'Town', district: 'Chandigarh', state: 'Chandigarh', stateType: 'Union Territory', administrativeBody: 'MCC Manimajra Zone', lat: 30.7167, lng: 76.8417, zoom: 14, defaultNeighborhood: 'Modern Housing Complex / Old Manimajra Fort', defaultPincode: '160101', populationTier: 'Semi-Urban' },
      { id: 'ch-burail', name: 'Burail Village', type: 'Village', district: 'Chandigarh', state: 'Chandigarh', stateType: 'Union Territory', administrativeBody: 'Burail Ward Committee', lat: 30.7100, lng: 76.7600, zoom: 14, defaultNeighborhood: 'Burail Jail Road / Village Market', defaultPincode: '160047', populationTier: 'Rural / Gram Panchayat' },
      { id: 'ch-dhanas', name: 'Dhanas Model Village', type: 'Village', district: 'Chandigarh', state: 'Chandigarh', stateType: 'Union Territory', administrativeBody: 'Dhanas Village Development Council', lat: 30.7600, lng: 76.7400, zoom: 14, defaultNeighborhood: 'Lake Road / Rehabilitation Colony', defaultPincode: '160014', populationTier: 'Rural / Gram Panchayat' },
      { id: 'ch-khuda-alisher', name: 'Khuda Alisher Rural Village', type: 'Village', district: 'Chandigarh', state: 'Chandigarh', stateType: 'Union Territory', administrativeBody: 'Khuda Alisher Gram Panchayat', lat: 30.7750, lng: 76.7900, zoom: 14, defaultNeighborhood: 'Sukhna Catchment Road / Village Square', defaultPincode: '160012', populationTier: 'Rural / Gram Panchayat' },
    ],
    cities: [],
  },
];
