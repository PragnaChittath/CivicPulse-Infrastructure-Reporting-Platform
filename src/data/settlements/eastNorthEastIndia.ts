import { IndiaStateInfo } from '../../types';

export const EAST_NORTHEAST_INDIA_STATES: IndiaStateInfo[] = [
  {
    state: 'West Bengal',
    type: 'State',
    capital: 'Kolkata',
    districts: ['Kolkata', 'Howrah', 'North 24 Parganas', 'South 24 Parganas', 'Paschim Bardhaman', 'Purba Bardhaman', 'Darjeeling', 'Jalpaiguri', 'Kalimpong', 'Malda', 'Murshidabad', 'Nadia', 'Purba Medinipur', 'Paschim Medinipur', 'Birbhum', 'Bankura', 'Purulia', 'Alipurduar', 'Cooch Behar'],
    settlements: [
      // CITIES
      { id: 'wb-kolkata', name: 'Kolkata (City of Joy)', type: 'City', district: 'Kolkata', state: 'West Bengal', stateType: 'State', administrativeBody: 'KMC (Kolkata Municipal Corporation)', lat: 22.5726, lng: 88.3639, zoom: 14, defaultNeighborhood: 'Park Street / Salt Lake / Esplanade / Ballygunge', defaultPincode: '700001', populationTier: 'Metropolitan' },
      { id: 'wb-howrah', name: 'Howrah', type: 'City', district: 'Howrah', state: 'West Bengal', stateType: 'State', administrativeBody: 'HMC (Howrah Municipal Corporation)', lat: 22.5958, lng: 88.2636, zoom: 13, defaultNeighborhood: 'Howrah Station Area / Shibpur / Mandirtala', defaultPincode: '711101', populationTier: 'Metropolitan' },
      { id: 'wb-siliguri', name: 'Siliguri (Gateway to North East)', type: 'City', district: 'Darjeeling', state: 'West Bengal', stateType: 'State', administrativeBody: 'SMC (Siliguri Municipal Corporation)', lat: 26.7271, lng: 88.3953, zoom: 13, defaultNeighborhood: 'Sevoke Road / Hill Cart Road / Pradhan Nagar', defaultPincode: '734001', populationTier: 'Major Urban' },
      { id: 'wb-asansol', name: 'Asansol', type: 'City', district: 'Paschim Bardhaman', state: 'West Bengal', stateType: 'State', administrativeBody: 'AMC (Asansol Municipal Corporation)', lat: 23.6889, lng: 86.9661, zoom: 13, defaultNeighborhood: 'GT Road / Court Road / Burnpur', defaultPincode: '713301', populationTier: 'Major Urban' },
      { id: 'wb-durgapur', name: 'Durgapur (Steel City)', type: 'City', district: 'Paschim Bardhaman', state: 'West Bengal', stateType: 'State', administrativeBody: 'DMC (Durgapur Municipal Corporation)', lat: 23.5204, lng: 87.3119, zoom: 13, defaultNeighborhood: 'City Centre / Benachity / B-Zone', defaultPincode: '713216', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'wb-darjeeling', name: 'Darjeeling (Queen of the Hills)', type: 'Town', district: 'Darjeeling', state: 'West Bengal', stateType: 'State', administrativeBody: 'Darjeeling Municipality', lat: 27.0410, lng: 88.2663, zoom: 14, defaultNeighborhood: 'Mall Road / Chowrasta / Gandhi Road', defaultPincode: '734101', populationTier: 'Semi-Urban' },
      { id: 'wb-shantiniketan', name: 'Shantiniketan-Bolpur (Tagore Cultural Town)', type: 'Town', district: 'Birbhum', state: 'West Bengal', stateType: 'State', administrativeBody: 'Bolpur Municipality', lat: 23.6800, lng: 87.6800, zoom: 14, defaultNeighborhood: 'Visva Bharati Campus / Ratan Pally / Sonajhurir Haat', defaultPincode: '731235', populationTier: 'Semi-Urban' },
      { id: 'wb-digha', name: 'Digha Coastal Town', type: 'Town', district: 'Purba Medinipur', state: 'West Bengal', stateType: 'State', administrativeBody: 'Digha-Shankarpur Development Authority', lat: 21.6266, lng: 87.5074, zoom: 13, defaultNeighborhood: 'Old Digha Sea Beach / New Digha Sea Beach', defaultPincode: '721428', populationTier: 'Semi-Urban' },
      { id: 'wb-kalimpong', name: 'Kalimpong', type: 'Town', district: 'Kalimpong', state: 'West Bengal', stateType: 'State', administrativeBody: 'Kalimpong Municipality', lat: 27.0667, lng: 88.4667, zoom: 13, defaultNeighborhood: 'Main Bazar / Dambar Chowk / Ringkingpong Road', defaultPincode: '734301', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'wb-gosaba-sundarbans', name: 'Gosaba (Sundarbans Delta Island Village)', type: 'Village', district: 'South 24 Parganas', state: 'West Bengal', stateType: 'State', administrativeBody: 'Gosaba Gram Panchayat', lat: 22.1667, lng: 88.8000, zoom: 14, defaultNeighborhood: 'Hamilton Heritage Bungalow / Ferry Ghat Road', defaultPincode: '743370', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Gosaba Block' },
      { id: 'wb-bishnupur-rural', name: 'Bishnupur (Terracotta Artisan Village)', type: 'Village', district: 'Bankura', state: 'West Bengal', stateType: 'State', administrativeBody: 'Bishnupur Rural & Gram Panchayat', lat: 23.0750, lng: 87.3167, zoom: 14, defaultNeighborhood: 'Rasmancha Road / Pottery & Baluchari Weavers Lane', defaultPincode: '722122', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Bishnupur Block' },
      { id: 'wb-mayapur', name: 'Mayapur (Global Spiritual Village)', type: 'Village', district: 'Nadia', state: 'West Bengal', stateType: 'State', administrativeBody: 'Mayapur Bamanpukur Gram Panchayat', lat: 23.4244, lng: 88.3900, zoom: 14, defaultNeighborhood: 'ISKCON Temple Complex Road / Jalangi River Bank', defaultPincode: '741313', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Nabadwip Block' },
    ],
    cities: [],
  },

  {
    state: 'Bihar',
    type: 'State',
    capital: 'Patna',
    districts: ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga', 'Purnia', 'Nalanda', 'Begusarai', 'Katihar', 'Chhapra', 'Vaishali', 'Rohtas', 'Bhojpur', 'Samastipur'],
    settlements: [
      // CITIES
      { id: 'br-patna', name: 'Patna', type: 'City', district: 'Patna', state: 'Bihar', stateType: 'State', administrativeBody: 'PMC (Patna Municipal Corporation)', lat: 25.5941, lng: 85.1376, zoom: 14, defaultNeighborhood: 'Bailey Road / Boring Road / Kankarbagh / Fraser Road', defaultPincode: '800001', populationTier: 'Metropolitan' },
      { id: 'br-gaya', name: 'Gaya', type: 'City', district: 'Gaya', state: 'Bihar', stateType: 'State', administrativeBody: 'GMC (Gaya Municipal Corporation)', lat: 24.7914, lng: 85.0002, zoom: 13, defaultNeighborhood: 'GB Road / Civil Lines / Vishnupad Temple Area', defaultPincode: '823001', populationTier: 'Major Urban' },
      { id: 'br-bhagalpur', name: 'Bhagalpur (Silk City)', type: 'City', district: 'Bhagalpur', state: 'Bihar', stateType: 'State', administrativeBody: 'BMC (Bhagalpur Municipal Corporation)', lat: 25.2425, lng: 86.9842, zoom: 13, defaultNeighborhood: 'Tilka Manjhi / Station Road / Sujaganj', defaultPincode: '812001', populationTier: 'Major Urban' },
      { id: 'br-muzaffarpur', name: 'Muzaffarpur', type: 'City', district: 'Muzaffarpur', state: 'Bihar', stateType: 'State', administrativeBody: 'MMC (Muzaffarpur Municipal Corporation)', lat: 26.1209, lng: 85.3647, zoom: 13, defaultNeighborhood: 'Motijheel / Mithanpura / Aghoria Bazar', defaultPincode: '842001', populationTier: 'Major Urban' },
      { id: 'br-darbhanga', name: 'Darbhanga', type: 'City', district: 'Darbhanga', state: 'Bihar', stateType: 'State', administrativeBody: 'DMC (Darbhanga Municipal Corporation)', lat: 26.1542, lng: 85.8918, zoom: 13, defaultNeighborhood: 'Laheriasarai / Tower Chowk / Raj Compound', defaultPincode: '846004', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'br-bodh-gaya', name: 'Bodh Gaya (Enlightenment Town)', type: 'Town', district: 'Gaya', state: 'Bihar', stateType: 'State', administrativeBody: 'Bodh Gaya Nagar Parishad', lat: 24.6951, lng: 84.9913, zoom: 14, defaultNeighborhood: 'Mahabodhi Temple Road / International Monasteries Zone', defaultPincode: '824231', populationTier: 'Semi-Urban' },
      { id: 'br-rajgir', name: 'Rajgir Heritage Town', type: 'Town', district: 'Nalanda', state: 'Bihar', stateType: 'State', administrativeBody: 'Rajgir Nagar Parishad', lat: 25.0300, lng: 85.4200, zoom: 14, defaultNeighborhood: 'Hot Springs Kund Area / Ropeway Shanti Stupa Road', defaultPincode: '803116', populationTier: 'Semi-Urban' },
      { id: 'br-sasaram', name: 'Sasaram', type: 'Town', district: 'Rohtas', state: 'Bihar', stateType: 'State', administrativeBody: 'Sasaram Municipal Corporation', lat: 24.9500, lng: 84.0300, zoom: 13, defaultNeighborhood: 'Sher Shah Suri Tomb Area / GT Road', defaultPincode: '821115', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'br-vaishali-rural', name: 'Vaishali (Ancient Republic Heritage Village)', type: 'Village', district: 'Vaishali', state: 'Bihar', stateType: 'State', administrativeBody: 'Vaishali Gram Panchayat', lat: 25.9900, lng: 85.1300, zoom: 14, defaultNeighborhood: 'Ashokan Pillar Road / Relic Stupa Square', defaultPincode: '844128', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Vaishali Block' },
      { id: 'br-nalanda-village', name: 'Nalanda (Ancient University Village)', type: 'Village', district: 'Nalanda', state: 'Bihar', stateType: 'State', administrativeBody: 'Bargaon & Nalanda Gram Panchayat', lat: 25.1357, lng: 85.4439, zoom: 14, defaultNeighborhood: 'Excavated University Ruins Road / Kundalpur', defaultPincode: '803111', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Silao Block' },
    ],
    cities: [],
  },

  {
    state: 'Odisha',
    type: 'State',
    capital: 'Bhubaneswar',
    districts: ['Khordha', 'Cuttack', 'Sundargarh', 'Ganjam', 'Sambalpur', 'Puri', 'Balasore', 'Bhadrak', 'Mayurbhanj', 'Koraput', 'Kalahandi', 'Angul', 'Jharsuguda', 'Jagatsinghpur'],
    settlements: [
      // CITIES
      { id: 'od-bhubaneswar', name: 'Bhubaneswar (Temple City)', type: 'City', district: 'Khordha', state: 'Odisha', stateType: 'State', administrativeBody: 'BMC (Bhubaneswar Municipal Corporation)', lat: 20.2961, lng: 85.8245, zoom: 14, defaultNeighborhood: 'Janpath / Saheed Nagar / Patia / Khandagiri', defaultPincode: '751001', populationTier: 'Major Urban' },
      { id: 'od-cuttack', name: 'Cuttack (Silver City)', type: 'City', district: 'Cuttack', state: 'Odisha', stateType: 'State', administrativeBody: 'CMC (Cuttack Municipal Corporation)', lat: 20.4625, lng: 85.8828, zoom: 13, defaultNeighborhood: 'Badambadi / Choudhury Bazar / Cantonment Road', defaultPincode: '753001', populationTier: 'Major Urban' },
      { id: 'od-rourkela', name: 'Rourkela (Steel City)', type: 'City', district: 'Sundargarh', state: 'Odisha', stateType: 'State', administrativeBody: 'RMC (Rourkela Municipal Corporation)', lat: 22.2604, lng: 84.8536, zoom: 13, defaultNeighborhood: 'Sector 5 / Panposh / Civil Township', defaultPincode: '769001', populationTier: 'Major Urban' },
      { id: 'od-sambalpur', name: 'Sambalpur', type: 'City', district: 'Sambalpur', state: 'Odisha', stateType: 'State', administrativeBody: 'SMC (Sambalpur Municipal Corporation)', lat: 21.4669, lng: 83.9812, zoom: 13, defaultNeighborhood: 'VSS Marg / Budharaja / Farm Road', defaultPincode: '768001', populationTier: 'Major Urban' },
      { id: 'od-berhampur', name: 'Berhampur (Silk City)', type: 'City', district: 'Ganjam', state: 'Odisha', stateType: 'State', administrativeBody: 'BeMC (Berhampur Municipal Corporation)', lat: 19.3150, lng: 84.7941, zoom: 13, defaultNeighborhood: 'Giri Market / Gandhinagar / Engineering School Road', defaultPincode: '760001', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'od-puri', name: 'Puri (Sri Jagannath Dham)', type: 'Town', district: 'Puri', state: 'Odisha', stateType: 'State', administrativeBody: 'Puri Municipality', lat: 19.8135, lng: 85.8312, zoom: 14, defaultNeighborhood: 'Grand Road (Bada Danda) / Golden Beach Promenade / Swargadwar', defaultPincode: '752001', populationTier: 'Semi-Urban' },
      { id: 'od-konark', name: 'Konark (Sun Temple Town)', type: 'Town', district: 'Puri', state: 'Odisha', stateType: 'State', administrativeBody: 'Konark Notified Area Council (NAC)', lat: 19.8876, lng: 86.0945, zoom: 14, defaultNeighborhood: 'Sun Temple Complex Road / Chandrabhaga Beach Road', defaultPincode: '752111', populationTier: 'Semi-Urban' },
      { id: 'od-paradip', name: 'Paradip Port Town', type: 'Town', district: 'Jagatsinghpur', state: 'Odisha', stateType: 'State', administrativeBody: 'Paradip Municipality', lat: 20.3167, lng: 86.6100, zoom: 13, defaultNeighborhood: 'Port Township / Nehru Bangla / Madhuban', defaultPincode: '754142', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'od-raghurajpur', name: 'Raghurajpur (Pattachitra Heritage Crafts Village)', type: 'Village', district: 'Puri', state: 'Odisha', stateType: 'State', administrativeBody: 'Raghurajpur Gram Panchayat', lat: 19.8944, lng: 85.8153, zoom: 14, defaultNeighborhood: 'Main Artists Street / Bhargavi River Bank', defaultPincode: '752012', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Puri Sadar Block' },
      { id: 'od-pipli', name: 'Pipli (Applique Craft Village)', type: 'Village', district: 'Puri', state: 'Odisha', stateType: 'State', administrativeBody: 'Pipli NAC & Gram Panchayat', lat: 20.1167, lng: 85.8333, zoom: 14, defaultNeighborhood: 'Applique Artisans Bazar / Bhubaneswar-Puri Highway', defaultPincode: '752104', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Pipli Block' },
      { id: 'od-satapada-chilika', name: 'Satapada (Chilika Lagoon Dolphin Village)', type: 'Village', district: 'Puri', state: 'Odisha', stateType: 'State', administrativeBody: 'Satapada Gram Panchayat', lat: 19.6700, lng: 85.4300, zoom: 14, defaultNeighborhood: 'OTDC Jetty Road / Irrawaddy Dolphin View Point', defaultPincode: '752011', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Krushnaprasad Block' },
    ],
    cities: [],
  },

  {
    state: 'Jharkhand',
    type: 'State',
    capital: 'Ranchi',
    districts: ['Ranchi', 'East Singhbhum', 'Dhanbad', 'Bokaro', 'Deoghar', 'Hazaribagh', 'Giridih', 'Palamu', 'Ramgarh', 'Dumka', 'Latehar', 'West Singhbhum'],
    settlements: [
      // CITIES
      { id: 'jh-ranchi', name: 'Ranchi', type: 'City', district: 'Ranchi', state: 'Jharkhand', stateType: 'State', administrativeBody: 'RMC (Ranchi Municipal Corporation)', lat: 23.3441, lng: 85.3096, zoom: 14, defaultNeighborhood: 'Main Road / Lalpur / Kanke Road / Morabadi', defaultPincode: '834001', populationTier: 'Major Urban' },
      { id: 'jh-jamshedpur', name: 'Jamshedpur (Tatanagar)', type: 'City', district: 'East Singhbhum', state: 'Jharkhand', stateType: 'State', administrativeBody: 'JNAC (Jamshedpur Notified Area Committee)', lat: 22.8046, lng: 86.2029, zoom: 14, defaultNeighborhood: 'Bistupur / Sakchi / Kadma / Jubilee Park Road', defaultPincode: '831001', populationTier: 'Metropolitan' },
      { id: 'jh-dhanbad', name: 'Dhanbad (Coal Capital)', type: 'City', district: 'Dhanbad', state: 'Jharkhand', stateType: 'State', administrativeBody: 'DMC (Dhanbad Municipal Corporation)', lat: 23.7957, lng: 86.4304, zoom: 13, defaultNeighborhood: 'Bank More / Saraidhela / Hirapur / ISM Gate', defaultPincode: '826001', populationTier: 'Major Urban' },
      { id: 'jh-bokaro', name: 'Bokaro Steel City', type: 'City', district: 'Bokaro', state: 'Jharkhand', stateType: 'State', administrativeBody: 'BSL Township / Chas Municipal Corp', lat: 23.6693, lng: 86.1511, zoom: 13, defaultNeighborhood: 'Sector 4 / City Centre / Chas', defaultPincode: '827004', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'jh-deoghar', name: 'Deoghar (Baba Baidyanath Dham)', type: 'Town', district: 'Deoghar', state: 'Jharkhand', stateType: 'State', administrativeBody: 'Deoghar Municipal Corporation', lat: 24.4826, lng: 86.7000, zoom: 14, defaultNeighborhood: 'Tower Chowk / Baidyanath Temple Road / Castairs Town', defaultPincode: '814112', populationTier: 'Semi-Urban' },
      { id: 'jh-netarhat', name: 'Netarhat (Queen of Chotanagpur)', type: 'Town', district: 'Latehar', state: 'Jharkhand', stateType: 'State', administrativeBody: 'Netarhat Gram & Tourism Panchayat', lat: 23.4833, lng: 84.2667, zoom: 13, defaultNeighborhood: 'Magnolia Sunset Point / Pine Forest Trail', defaultPincode: '822123', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'jh-mccluskieganj', name: 'McCluskieganj (Anglo-Indian Colonial Village)', type: 'Village', district: 'Ranchi', state: 'Jharkhand', stateType: 'State', administrativeBody: 'McCluskieganj Gram Panchayat', lat: 23.6500, lng: 85.0167, zoom: 14, defaultNeighborhood: 'Old Bungalows Trail / Dega Degi River Bridge', defaultPincode: '829208', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Lapung Block' },
      { id: 'jh-saranda-forest-village', name: 'Saranda Forest Tribal Village', type: 'Village', district: 'West Singhbhum', state: 'Jharkhand', stateType: 'State', administrativeBody: 'Kiriburu & Saranda Gram Panchayat', lat: 22.1500, lng: 85.3000, zoom: 13, defaultNeighborhood: 'Sal Forest Trail / Tribal Settlement Square', defaultPincode: '833222', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Noamundi Block' },
    ],
    cities: [],
  },

  {
    state: 'Assam',
    type: 'State',
    capital: 'Dispur',
    districts: ['Kamrup Metropolitan', 'Kamrup', 'Dibrugarh', 'Silchar', 'Jorhat', 'Nagaon', 'Sonitpur', 'Tinsukia', 'Sivasagar', 'Golaghat', 'Majuli', 'Darrang', 'Cachar'],
    settlements: [
      // CITIES
      { id: 'as-guwahati', name: 'Guwahati', type: 'City', district: 'Kamrup Metropolitan', state: 'Assam', stateType: 'State', administrativeBody: 'GMC (Guwahati Municipal Corporation)', lat: 26.1445, lng: 91.7362, zoom: 14, defaultNeighborhood: 'GS Road / Panbazar / Dispur / Ganeshguri', defaultPincode: '781005', populationTier: 'Metropolitan' },
      { id: 'as-silchar', name: 'Silchar', type: 'City', district: 'Cachar', state: 'Assam', stateType: 'State', administrativeBody: 'SMB (Silchar Municipal Board)', lat: 24.8333, lng: 92.7789, zoom: 13, defaultNeighborhood: 'Central Road / Tarapur / Premtala', defaultPincode: '788001', populationTier: 'Major Urban' },
      { id: 'as-dibrugarh', name: 'Dibrugarh (Tea City of India)', type: 'City', district: 'Dibrugarh', state: 'Assam', stateType: 'State', administrativeBody: 'DMB (Dibrugarh Municipal Board)', lat: 27.4728, lng: 94.9120, zoom: 13, defaultNeighborhood: 'Thana Chariali / Graham Bazar / Brahmaputra Riverfront', defaultPincode: '786001', populationTier: 'Major Urban' },
      { id: 'as-jorhat', name: 'Jorhat (Cultural Capital)', type: 'City', district: 'Jorhat', state: 'Assam', stateType: 'State', administrativeBody: 'JMB (Jorhat Municipal Board)', lat: 26.7509, lng: 94.2037, zoom: 13, defaultNeighborhood: 'Gar-Ali / AT Road / Nirmal Chariali', defaultPincode: '785001', populationTier: 'Major Urban' },

      // TOWNS
      { id: 'as-tezpur', name: 'Tezpur (City of Eternal Romance)', type: 'Town', district: 'Sonitpur', state: 'Assam', stateType: 'State', administrativeBody: 'Tezpur Municipal Board', lat: 26.6338, lng: 92.7926, zoom: 13, defaultNeighborhood: 'Tribeni / Mahabhairab / Agnigarh Road', defaultPincode: '784001', populationTier: 'Semi-Urban' },
      { id: 'as-digboi', name: 'Digboi (First Oil Town of Asia)', type: 'Town', district: 'Tinsukia', state: 'Assam', stateType: 'State', administrativeBody: 'Digboi Town Committee', lat: 27.3833, lng: 95.6167, zoom: 13, defaultNeighborhood: 'Oil Refinery Road / Centenary Park Area', defaultPincode: '786171', populationTier: 'Semi-Urban' },

      // VILLAGES / GRAM PANCHAYATS
      { id: 'as-majuli-village', name: 'Majuli (World’s Largest River Island Village Hub)', type: 'Village', district: 'Majuli', state: 'Assam', stateType: 'State', administrativeBody: 'Kamalabari & Garmur Gram Panchayat', lat: 26.9500, lng: 94.2167, zoom: 14, defaultNeighborhood: 'Auniati Satra Road / Kamalabari Ghat', defaultPincode: '785106', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Majuli Sub-Division' },
      { id: 'as-sualkuchi', name: 'Sualkuchi (Manchester of Assam Silk Village)', type: 'Village', district: 'Kamrup', state: 'Assam', stateType: 'State', administrativeBody: 'Sualkuchi Gram Panchayat', lat: 26.1700, lng: 91.5700, zoom: 14, defaultNeighborhood: 'Muga Silk Weavers Colony / Brahmaputra Ghat', defaultPincode: '781103', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Sualkuchi Block' },
      { id: 'as-kohora-kaziranga', name: 'Kohora (Kaziranga Gateway Village)', type: 'Village', district: 'Golaghat', state: 'Assam', stateType: 'State', administrativeBody: 'Kohora Gram Panchayat', lat: 26.5833, lng: 93.4167, zoom: 14, defaultNeighborhood: 'Central Range Rhino Safari Gate / NH 37', defaultPincode: '785609', populationTier: 'Rural / Gram Panchayat', talukOrBlock: 'Bokakhat Sub-Division' },
    ],
    cities: [],
  },

  {
    state: 'Arunachal Pradesh',
    type: 'State',
    capital: 'Itanagar',
    districts: ['Papum Pare', 'West Kameng', 'Tawang', 'East Siang', 'Lower Subansiri', 'Changlang', 'Dibang Valley', 'Anjaw'],
    settlements: [
      { id: 'ar-itanagar', name: 'Itanagar', type: 'City', district: 'Papum Pare', state: 'Arunachal Pradesh', stateType: 'State', administrativeBody: 'IMC (Itanagar Municipal Corporation)', lat: 27.0844, lng: 93.6053, zoom: 13, defaultNeighborhood: 'Ganga Market / Bank Tinali / E-Sector', defaultPincode: '791111', populationTier: 'Major Urban' },
      { id: 'ar-naharlagun', name: 'Naharlagun', type: 'Town', district: 'Papum Pare', state: 'Arunachal Pradesh', stateType: 'State', administrativeBody: 'Naharlagun Municipal Council', lat: 27.1062, lng: 93.6934, zoom: 13, defaultNeighborhood: 'Model Village / Daily Market / Helipad Road', defaultPincode: '791110', populationTier: 'Semi-Urban' },
      { id: 'ar-pasighat', name: 'Pasighat', type: 'Town', district: 'East Siang', state: 'Arunachal Pradesh', stateType: 'State', administrativeBody: 'PMC (Pasighat Municipal Council)', lat: 28.0667, lng: 95.3333, zoom: 13, defaultNeighborhood: 'Main Bazar / Siang Riverfront', defaultPincode: '791102', populationTier: 'Semi-Urban' },
      { id: 'ar-tawang', name: 'Tawang Monastery Town', type: 'Town', district: 'Tawang', state: 'Arunachal Pradesh', stateType: 'State', administrativeBody: 'Tawang Town Board', lat: 27.5861, lng: 91.8594, zoom: 14, defaultNeighborhood: 'Old Market / Tawang Monastery Road', defaultPincode: '790104', populationTier: 'Semi-Urban' },
      { id: 'ar-ziro', name: 'Ziro (Apatani Cultural Valley Village)', type: 'Village', district: 'Lower Subansiri', state: 'Arunachal Pradesh', stateType: 'State', administrativeBody: 'Hapoli & Hong Gram Panchayat', lat: 27.5450, lng: 93.8340, zoom: 14, defaultNeighborhood: 'Hong Village / Pine Grove / Hapoli', defaultPincode: '791120', populationTier: 'Rural / Gram Panchayat' },
      { id: 'ar-kibithoo', name: 'Kibithoo (Easternmost Border Village of India)', type: 'Village', district: 'Anjaw', state: 'Arunachal Pradesh', stateType: 'State', administrativeBody: 'Kibithoo Gram Panchayat', lat: 28.2833, lng: 97.0167, zoom: 14, defaultNeighborhood: 'Lohit River Bank / Walong Border Trail', defaultPincode: '792104', populationTier: 'Rural / Gram Panchayat' },
    ],
    cities: [],
  },

  {
    state: 'Meghalaya',
    type: 'State',
    capital: 'Shillong',
    districts: ['East Khasi Hills', 'West Garo Hills', 'West Jaintia Hills', 'Ri Bhoi', 'South West Khasi Hills'],
    settlements: [
      { id: 'ml-shillong', name: 'Shillong (Scotland of the East)', type: 'City', district: 'East Khasi Hills', state: 'Meghalaya', stateType: 'State', administrativeBody: 'SMB (Shillong Municipal Board)', lat: 25.5788, lng: 91.8933, zoom: 14, defaultNeighborhood: 'Police Bazar / Laitumkhrah / Ward’s Lake Road', defaultPincode: '793001', populationTier: 'Major Urban' },
      { id: 'ml-tura', name: 'Tura (Garo Hills HQ)', type: 'Town', district: 'West Garo Hills', state: 'Meghalaya', stateType: 'State', administrativeBody: 'Tura Municipal Board', lat: 25.5138, lng: 90.2202, zoom: 13, defaultNeighborhood: 'Tura Bazar / Chandmary / Ringrey', defaultPincode: '794001', populationTier: 'Semi-Urban' },
      { id: 'ml-cherrapunji', name: 'Sohra (Cherrapunji)', type: 'Town', district: 'East Khasi Hills', state: 'Meghalaya', stateType: 'State', administrativeBody: 'Sohra Town & Syiemship Council', lat: 25.2700, lng: 91.7300, zoom: 14, defaultNeighborhood: 'Nohkalikai Falls Road / Mawsmai Cave Trail', defaultPincode: '793108', populationTier: 'Semi-Urban' },
      { id: 'ml-mawlynnong', name: 'Mawlynnong (Asia’s Cleanest Village)', type: 'Village', district: 'East Khasi Hills', state: 'Meghalaya', stateType: 'State', administrativeBody: 'Mawlynnong Village Dorbar & Panchayat', lat: 25.2014, lng: 91.9167, zoom: 14, defaultNeighborhood: 'Floral Pathways / Tree House Skywalk Lane', defaultPincode: '793110', populationTier: 'Rural / Gram Panchayat' },
      { id: 'ml-nongriat', name: 'Nongriat (Double Decker Living Root Bridges Village)', type: 'Village', district: 'East Khasi Hills', state: 'Meghalaya', stateType: 'State', administrativeBody: 'Nongriat Village Dorbar', lat: 25.2500, lng: 91.6833, zoom: 14, defaultNeighborhood: 'Living Root Bridge Trail / Umshiang River Bank', defaultPincode: '793108', populationTier: 'Rural / Gram Panchayat' },
      { id: 'ml-kongthong', name: 'Kongthong (Whistling Village - UNWTO Best Tourism Village)', type: 'Village', district: 'East Khasi Hills', state: 'Meghalaya', stateType: 'State', administrativeBody: 'Kongthong Village Dorbar', lat: 25.3500, lng: 91.8000, zoom: 14, defaultNeighborhood: 'Khatarshnong Valley View / Jingrwai Iawbei Trail', defaultPincode: '793111', populationTier: 'Rural / Gram Panchayat' },
    ],
    cities: [],
  },

  {
    state: 'Manipur',
    type: 'State',
    capital: 'Imphal',
    districts: ['Imphal West', 'Imphal East', 'Bishnupur', 'Thoubal', 'Churachandpur', 'Ukhrul'],
    settlements: [
      { id: 'mn-imphal', name: 'Imphal', type: 'City', district: 'Imphal West', state: 'Manipur', stateType: 'State', administrativeBody: 'IMC (Imphal Municipal Corporation)', lat: 24.8170, lng: 93.9368, zoom: 14, defaultNeighborhood: 'Ima Keithel (All-Women Market) / Kangla Fort / Thangal Bazar', defaultPincode: '795001', populationTier: 'Major Urban' },
      { id: 'mn-churachandpur', name: 'Churachandpur (Lamka)', type: 'Town', district: 'Churachandpur', state: 'Manipur', stateType: 'State', administrativeBody: 'Churachandpur Autonomous District Council', lat: 24.3333, lng: 93.6667, zoom: 13, defaultNeighborhood: 'Tedim Road / New Bazar / Tipaimukh Road', defaultPincode: '795128', populationTier: 'Semi-Urban' },
      { id: 'mn-moirang', name: 'Moirang Town & INA Memorial', type: 'Town', district: 'Bishnupur', state: 'Manipur', stateType: 'State', administrativeBody: 'Moirang Municipal Council', lat: 24.5000, lng: 93.7667, zoom: 13, defaultNeighborhood: 'INA Martyr Memorial Road / Loktak Lake Gate', defaultPincode: '795133', populationTier: 'Semi-Urban' },
      { id: 'mn-sendra-loktak', name: 'Sendra (Loktak Lake Phumdi Village)', type: 'Village', district: 'Bishnupur', state: 'Manipur', stateType: 'State', administrativeBody: 'Sendra & Thanga Gram Panchayat', lat: 24.5167, lng: 93.8000, zoom: 14, defaultNeighborhood: 'Keibul Lamjao Floating National Park Trail', defaultPincode: '795133', populationTier: 'Rural / Gram Panchayat' },
      { id: 'mn-andro', name: 'Andro Ancient Pottery Village', type: 'Village', district: 'Imphal East', state: 'Manipur', stateType: 'State', administrativeBody: 'Andro Gram Panchayat', lat: 24.7667, lng: 94.0333, zoom: 14, defaultNeighborhood: 'Santhei Natural Park / Mutua Cultural Heritage Complex', defaultPincode: '795149', populationTier: 'Rural / Gram Panchayat' },
    ],
    cities: [],
  },

  {
    state: 'Mizoram',
    type: 'State',
    capital: 'Aizawl',
    districts: ['Aizawl', 'Lunglei', 'Champhai', 'Kolasib', 'Serchhip', 'Mamit'],
    settlements: [
      { id: 'mz-aizawl', name: 'Aizawl', type: 'City', district: 'Aizawl', state: 'Mizoram', stateType: 'State', administrativeBody: 'AMC (Aizawl Municipal Corporation)', lat: 23.7271, lng: 92.7176, zoom: 14, defaultNeighborhood: 'Bara Bazar / Zarkawt / Chanmari / Khatla', defaultPincode: '796001', populationTier: 'Major Urban' },
      { id: 'mz-lunglei', name: 'Lunglei', type: 'Town', district: 'Lunglei', state: 'Mizoram', stateType: 'State', administrativeBody: 'Lunglei Municipal Council', lat: 22.8833, lng: 92.7333, zoom: 13, defaultNeighborhood: 'Venglai / Bazar Veng / Chanmari', defaultPincode: '796701', populationTier: 'Semi-Urban' },
      { id: 'mz-champhai', name: 'Champhai (Rice Bowl of Mizoram)', type: 'Town', district: 'Champhai', state: 'Mizoram', stateType: 'State', administrativeBody: 'Champhai Town Committee', lat: 23.4667, lng: 93.3167, zoom: 13, defaultNeighborhood: 'Kahrawt / Vengsang / Indo-Myanmar Border Link', defaultPincode: '796321', populationTier: 'Semi-Urban' },
      { id: 'mz-reiek', name: 'Reiek Heritage Mountain Village', type: 'Village', district: 'Mamit', state: 'Mizoram', stateType: 'State', administrativeBody: 'Reiek Village Council', lat: 23.6833, lng: 92.6000, zoom: 14, defaultNeighborhood: 'Mizo Model Village Complex / Peak Trek Trail', defaultPincode: '796501', populationTier: 'Rural / Gram Panchayat' },
      { id: 'mz-thenzawl', name: 'Thenzawl Handloom Weaving Village', type: 'Village', district: 'Serchhip', state: 'Mizoram', stateType: 'State', administrativeBody: 'Thenzawl Village Council', lat: 23.3167, lng: 92.7500, zoom: 14, defaultNeighborhood: 'Vantawng Falls Road / Handloom Centre Square', defaultPincode: '796186', populationTier: 'Rural / Gram Panchayat' },
    ],
    cities: [],
  },

  {
    state: 'Nagaland',
    type: 'State',
    capital: 'Kohima',
    districts: ['Kohima', 'Dimapur', 'Mokokchung', 'Wokha', 'Mon', 'Phek', 'Tuensang', 'Chumoukedima'],
    settlements: [
      { id: 'nl-kohima', name: 'Kohima', type: 'City', district: 'Kohima', state: 'Nagaland', stateType: 'State', administrativeBody: 'KMC (Kohima Municipal Council)', lat: 25.6751, lng: 94.1086, zoom: 14, defaultNeighborhood: 'Razhu Point / PR Hill / War Cemetery Road', defaultPincode: '797001', populationTier: 'Major Urban' },
      { id: 'nl-dimapur', name: 'Dimapur (Commercial Hub)', type: 'City', district: 'Dimapur', state: 'Nagaland', stateType: 'State', administrativeBody: 'DMC (Dimapur Municipal Council)', lat: 25.9096, lng: 93.7266, zoom: 13, defaultNeighborhood: 'Clock Tower / Nyamo Lotha Road / Circular Road', defaultPincode: '797112', populationTier: 'Major Urban' },
      { id: 'nl-mokokchung', name: 'Mokokchung (Ao Cultural Capital)', type: 'Town', district: 'Mokokchung', state: 'Nagaland', stateType: 'State', administrativeBody: 'Mokokchung Municipal Council', lat: 26.3256, lng: 94.5294, zoom: 13, defaultNeighborhood: 'Main Market / Ungma Link Road', defaultPincode: '798601', populationTier: 'Semi-Urban' },
      { id: 'nl-khonoma', name: 'Khonoma (India’s 1st Green Eco-Village)', type: 'Village', district: 'Kohima', state: 'Nagaland', stateType: 'State', administrativeBody: 'Khonoma Village Council', lat: 25.6500, lng: 94.0167, zoom: 14, defaultNeighborhood: 'Terraced Paddy Fields Trail / Angami Fort Road', defaultPincode: '797002', populationTier: 'Rural / Gram Panchayat' },
      { id: 'nl-longwa', name: 'Longwa (Indo-Myanmar Chief Angh Border Village)', type: 'Village', district: 'Mon', state: 'Nagaland', stateType: 'State', administrativeBody: 'Longwa Village Council', lat: 26.8333, lng: 95.1667, zoom: 14, defaultNeighborhood: 'Chief Angh Palace (Half in India, Half in Myanmar)', defaultPincode: '798621', populationTier: 'Rural / Gram Panchayat' },
    ],
    cities: [],
  },

  {
    state: 'Sikkim',
    type: 'State',
    capital: 'Gangtok',
    districts: ['East Sikkim', 'West Sikkim', 'North Sikkim', 'South Sikkim', 'Pakyong', 'Soreng'],
    settlements: [
      { id: 'sk-gangtok', name: 'Gangtok', type: 'City', district: 'East Sikkim', state: 'Sikkim', stateType: 'State', administrativeBody: 'GMC (Gangtok Municipal Corporation)', lat: 27.3389, lng: 88.6065, zoom: 14, defaultNeighborhood: 'MG Marg / Deorali / Development Area', defaultPincode: '737101', populationTier: 'Major Urban' },
      { id: 'sk-namchi', name: 'Namchi (South Sikkim HQ)', type: 'Town', district: 'South Sikkim', state: 'Sikkim', stateType: 'State', administrativeBody: 'Namchi Municipal Council', lat: 27.1667, lng: 88.3667, zoom: 13, defaultNeighborhood: 'Central Park / Char Dham Road / Samdruptse', defaultPincode: '737126', populationTier: 'Semi-Urban' },
      { id: 'sk-pelling', name: 'Pelling Heritage Town', type: 'Town', district: 'West Sikkim', state: 'Sikkim', stateType: 'State', administrativeBody: 'Geyzing & Pelling Municipal Council', lat: 27.3167, lng: 88.2333, zoom: 14, defaultNeighborhood: 'Skywalk Road / Pemayangtse Monastery Area', defaultPincode: '737113', populationTier: 'Semi-Urban' },
      { id: 'sk-lachung', name: 'Lachung Himalayan Valley Village', type: 'Village', district: 'North Sikkim', state: 'Sikkim', stateType: 'State', administrativeBody: 'Lachung Dzumsa & Village Panchayat', lat: 27.6892, lng: 88.7431, zoom: 14, defaultNeighborhood: 'Yumthang Valley Access Road / Lachung Monastery', defaultPincode: '737120', populationTier: 'Rural / Gram Panchayat' },
      { id: 'sk-zuluk', name: 'Zuluk (Old Silk Route Hamlet)', type: 'Village', district: 'Pakyong', state: 'Sikkim', stateType: 'State', administrativeBody: 'Zuluk Gram Panchayat', lat: 27.2500, lng: 88.7833, zoom: 14, defaultNeighborhood: 'Zig-Zag Road Trail / Thambi Viewpoint', defaultPincode: '737131', populationTier: 'Rural / Gram Panchayat' },
    ],
    cities: [],
  },

  {
    state: 'Tripura',
    type: 'State',
    capital: 'Agartala',
    districts: ['West Tripura', 'Gomati', 'North Tripura', 'Unakoti', 'South Tripura', 'Dhalai'],
    settlements: [
      { id: 'tr-agartala', name: 'Agartala', type: 'City', district: 'West Tripura', state: 'Tripura', stateType: 'State', administrativeBody: 'AMC (Agartala Municipal Corporation)', lat: 23.8315, lng: 91.2868, zoom: 14, defaultNeighborhood: 'Ujjayanta Palace Road / Akhaura Road / Banamalipur', defaultPincode: '799001', populationTier: 'Major Urban' },
      { id: 'tr-udaipur', name: 'Udaipur (City of Lakes)', type: 'Town', district: 'Gomati', state: 'Tripura', stateType: 'State', administrativeBody: 'Udaipur Municipal Council', lat: 23.5333, lng: 91.4833, zoom: 13, defaultNeighborhood: 'Tripura Sundari Temple Road / Jagannath Dighi', defaultPincode: '799120', populationTier: 'Semi-Urban' },
      { id: 'tr-dharmanagar', name: 'Dharmanagar', type: 'Town', district: 'North Tripura', state: 'Tripura', stateType: 'State', administrativeBody: 'Dharmanagar Municipal Council', lat: 24.3833, lng: 92.1667, zoom: 13, defaultNeighborhood: 'Station Road / DNV Road / Baruakandi', defaultPincode: '799250', populationTier: 'Semi-Urban' },
      { id: 'tr-unakoti-village', name: 'Unakoti (Ancient Rock Carving Heritage Village)', type: 'Village', district: 'Unakoti', state: 'Tripura', stateType: 'State', administrativeBody: 'Unakoti Gram Panchayat', lat: 24.3200, lng: 92.0500, zoom: 14, defaultNeighborhood: 'Unakotiswara Kal Bhairav Rock Sculptures Trail', defaultPincode: '799277', populationTier: 'Rural / Gram Panchayat' },
      { id: 'tr-jampui-hills', name: 'Jampui Hills Orange Valley Village', type: 'Village', district: 'North Tripura', state: 'Tripura', stateType: 'State', administrativeBody: 'Vanghmun Gram Panchayat', lat: 23.9667, lng: 92.2833, zoom: 14, defaultNeighborhood: 'Eden Tourist Lodge Road / Betlingchhip Peak View', defaultPincode: '799269', populationTier: 'Rural / Gram Panchayat' },
    ],
    cities: [],
  },
];
