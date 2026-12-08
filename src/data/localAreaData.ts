import { PageId } from '../types';
import commercialSolarImg from '../assets/images/hero_commercial_solar_building_1794233345442.webp';

export type LocalAreaId = 'local-poole' | 'local-bournemouth' | 'local-dorset' | 'local-hampshire';

export interface LocalAreaConfig {
  id: LocalAreaId;
  path: string;
  areaName: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  intro: string;
  postcodes: string;
  townsCovered: string[];
  dnoNote: string;
  heroImage: string;
  heroImageAlt: string;
  localAdvantages: {
    title: string;
    detail: string;
  }[];
  featuredCaseStudies: {
    pageId: PageId;
    title: string;
    location: string;
    highlight: string;
  }[];
}

export const LOCAL_AREA_LIST: LocalAreaConfig[] = [
  {
    id: 'local-poole',
    path: '/solar-panels-poole',
    areaName: 'Poole',
    eyebrow: 'Poole Centre of Excellence · 441 Poole Road (BH12)',
    h1: 'Solar Panels & Battery Storage Installers in Poole',
    subtitle:
      'Headquartered at 441 Poole Road, Branksome (BH12 1DH), Sustechs delivers domestic renewables in Poole—MCS-certified solar panels, hybrid solar inverters, battery storage, heat pumps, and OZEV EV chargers.',
    intro:
      'As trusted solar panel and battery storage installers in Poole, our in-house engineers serve Sandbanks, Canford Cliffs, Broadstone, Creekmoor, and Nuffield & Mannings Heath estates—managing 3D LiDAR surveys, SSEN G98/G99 approvals, solar inverters, and NICEIC commissioning.',
    postcodes: 'BH12, BH13, BH14, BH15, BH16, BH17, BH18',
    townsCovered: [
      'Branksome',
      'Sandbanks',
      'Canford Cliffs',
      'Lilliput',
      'Broadstone',
      'Parkstone',
      'Creekmoor',
      'Hamworthy',
      'Upton & Lytchett',
      'Poole Town & Harbour',
    ],
    dnoNote:
      'Direct Scottish & Southern Electricity Networks (SSEN) G98, G99, and G100 export-limitation applications handled in-house for Poole properties.',
    heroImage: '/assets/aistudio/SusTechS_841fafa9.webp',
    heroImageAlt: 'Sustechs Sustainable Technology and Solutions Showroom at 441 Poole Road, Branksome, Poole',
    localAdvantages: [
      {
        title: 'Solar Inverters, Batteries & Domestic Renewables Showroom',
        detail:
          'Compare working Fox ESS & GivEnergy battery walls, hybrid solar inverters, and EV charge points in person at our Poole Road showroom before choosing.',
      },
      {
        title: 'Coastal Wind-Load & Marine-Grade Mounting',
        detail:
          'Exposed Sandbanks, Lilliput, and Poole Harbour roofs require coastal-rated hooks, slate flashing, aerodynamic flat-roof ballasted consoles, and perimeter bird proofing.',
      },
      {
        title: '0% VAT Domestic & 100% Commercial Tax Relief',
        detail:
          'Homeowners benefit from 0% VAT on solar PV and battery storage (including outage backup EPS), while Poole businesses qualify for 100% First-Year Full Expensing.',
      },
    ],
    featuredCaseStudies: [
      {
        pageId: 'case-study-solar-pergola',
        title: 'Architectural Poolside Solar Pergola & GivEnergy Storage',
        location: 'Dorset Coast',
        highlight: '10-panel all-black solar pergola canopy powering home & heated pool',
      },
      {
        pageId: 'case-study-complete-solar-battery-ev',
        title: 'Slate Roof Solar PV, Twin GivEnergy Batteries & EV DB',
        location: 'Dorset',
        highlight: 'Full whole-home solar + dual battery + Harvi EV ecosystem',
      },
      {
        pageId: 'case-study-flat-roof-solar',
        title: 'Non-Penetrating Ballasted Flat Roof Solar Array',
        location: 'Dorset',
        highlight: 'Zero drilling felt protection with 9 weighted JA Solar panels',
      },
    ],
  },
  {
    id: 'local-bournemouth',
    path: '/solar-panels-bournemouth',
    areaName: 'Bournemouth',
    eyebrow: 'Bournemouth, Christchurch & Surrounding BH Postcodes',
    h1: 'Solar Panels & Battery Installers in Bournemouth & Christchurch',
    subtitle:
      'Just minutes from Westbourne and Bournemouth town centre, our MCS-certified engineering team delivers residential and commercial solar panel installation across Bournemouth, battery backup, and EV charging.',
    intro:
      'From Victorian slate rooftops in Westbourne and Southbourne to commercial clinics, hotels, and aerospace warehouses near Bournemouth Airport and Christchurch, Sustechs provides bespoke solar panel installation in Bournemouth with hybrid solar inverters and zero subcontracted sales teams.',
    postcodes: 'BH1, BH2, BH3, BH4, BH5, BH6, BH7, BH8, BH9, BH10, BH11, BH22, BH23',
    townsCovered: [
      'Bournemouth',
      'Westbourne',
      'Southbourne',
      'Winton & Charminster',
      'Boscombe',
      'Talbot Woods',
      'Christchurch',
      'Highcliffe',
      'Ferndown',
      'Hurn & Airport Business Park',
    ],
    dnoNote:
      'Full SSEN Southern Electric G98 & G99 grid applications, export limitation design, and Smart Export Guarantee (SEG) registration across Bournemouth & Christchurch.',
    heroImage: '/assets/aistudio/IMG_3221_2IoGDUS_4d16fe8b.png',
    heroImageAlt: 'Bespoke all-black residential solar panel pergola installation serving Bournemouth and Dorset',
    localAdvantages: [
      {
        title: 'Slate, Flat Extension & In-Roof Aesthetics',
        detail:
          'Tailored mounting for Bournemouth town-house slate roofs, flush in-built solar PV arrays for renovations, and ballasted trays for flat garage or dormer extensions.',
      },
      {
        title: 'Proven Local Commercial Installations',
        detail:
          'Delivered major projects nearby including Beagle Aircraft in Christchurch (580+ LED upgrade) and commercial healthcare practices.',
      },
      {
        title: 'Zero-Subcontractor NICEIC & MCS Quality',
        detail:
          'Installed directly by Sustechs engineers (MCS NIC-600637, RECC Member) with our 10-year workmanship guarantee.',
      },
    ],
    featuredCaseStudies: [
      {
        pageId: 'case-study-beagle-aircraft-led',
        title: 'Beagle Aircraft Commercial LED Upgrade',
        location: 'Christchurch (BH23)',
        highlight: '580+ factory fluorescent fittings upgraded to high-efficacy LED',
      },
      {
        pageId: 'case-study-residential-inbuilt-solar-pv',
        title: 'Flush In-Built Slate Solar PV & GivEnergy Storage',
        location: 'South Coast',
        highlight: 'Recessed slate-integrated array with GivEnergy hybrid battery',
      },
      {
        pageId: 'case-study-givenergy-all-in-one',
        title: '13.5kWh GivEnergy All-In-One Whole-Home Backup',
        location: 'Dorset',
        highlight: 'Automatic Gateway power-cut protection & off-peak tariff cycling',
      },
    ],
  },
  {
    id: 'local-dorset',
    path: '/solar-panels-dorset',
    areaName: 'Dorset',
    eyebrow: 'County-Wide Commercial & Domestic Renewables Across Dorset',
    h1: 'MCS Solar Panel & Heat Pump Installers Across Dorset',
    subtitle:
      'MCS solar panel, air source heat pump, and ground source heat pump installers serving homes, clinics, farms, and factories throughout Dorset—Wimborne, Verwood, Dorchester, Blandford, and Weymouth.',
    intro:
      'As an established Poole contractor trading since June 2006 (Air-Site Ltd t/a Sustechs), we engineer complete energy autonomy across rural and urban Dorset: rooftop & ground-mount solar panels, high-capacity BESS batteries, air & ground source heat pumps (£7,500 BUS grant), and infrared heating.',
    postcodes: 'BH12–BH21, BH31, DT1–DT11, SP7, SP8',
    townsCovered: [
      'Wimborne Minster',
      'Verwood',
      'Wareham & Purbeck',
      'Blandford Forum',
      'Dorchester',
      'Weymouth & Portland',
      'Swanage',
      'Shaftesbury & Gillingham',
      'Bridport',
      'Sherborne',
    ],
    dnoNote:
      'We handle G98/G99 capacity checks across rural and urban Dorset SSEN & National Grid Distribution feeders—critical before sizing commercial arrays or 3-phase heat pumps.',
    heroImage: '/assets/aistudio/Verwood_Surgery_2_a1110934.webp',
    heroImageAlt: 'Rooftop solar PV and MVHR clinical installation completed in Verwood, Dorset by Sustechs',
    localAdvantages: [
      {
        title: 'Air & Ground Source Heat Pump Installers in Dorset',
        detail:
          'Combine £7,500 Boiler Upgrade Scheme (BUS) air source or ground source heat pumps with solar & battery storage to replace oil or LPG heating in Dorset.',
      },
      {
        title: 'Full Multi-Technology Commercial Engineering',
        detail:
          'Verwood Dental Surgery and Dorset industrial facilities rely on us for integrated solar PV, MVHR heat recovery, LED lighting, and zoned infrared heating.',
      },
      {
        title: 'Battery Outage Backup for Storm-Prone Areas',
        detail:
          'GivEnergy Gateway and Fox ESS EPS systems automatically keep essentials running during rural overhead-line power cuts.',
      },
    ],
    featuredCaseStudies: [
      {
        pageId: 'case-study-verwood-dental',
        title: 'Verwood Dental · Solar PV, MVHR & LED Upgrade',
        location: 'Verwood, Dorset (BH31)',
        highlight: 'Up to 45% energy cost reduction combining solar, ventilation & LED',
      },
      {
        pageId: 'case-study-residential-fox-ep12',
        title: 'Dual-Elevation Solar PV & Fox ESS EP12 Battery',
        location: 'Dorset',
        highlight: 'All-black array with bird mesh & fire-rated cement board switchgear',
      },
      {
        pageId: 'case-study-factory-infrared-heating',
        title: 'Zoned Industrial Infrared Heating & Load Telemetry',
        location: 'UK Manufacturing',
        highlight: 'Targeted workshop radiant heating with circuit-level monitoring',
      },
    ],
  },
  {
    id: 'local-hampshire',
    path: '/solar-panels-hampshire',
    areaName: 'Hampshire',
    eyebrow: 'New Forest, Southampton, Eastleigh & Hampshire Coverage',
    h1: 'Solar Panels, Battery Storage & Commercial Renewables in Hampshire',
    subtitle:
      'Extending east from our Poole Road engineering centre, Sustechs delivers turnkey commercial and residential solar PV, EV fleet hubs, and low-energy HVAC systems across Hampshire.',
    intro:
      'From New Forest and Lymington homes to Southampton, Romsey, Eastleigh, Fareham, and Winchester business parks, our engineers provide transparent ROI modelling, SSEN grid management, and clean MCS & NICEIC installations.',
    postcodes: 'SO14–SO53, BH24, BH25, SP6, PO1–PO17',
    townsCovered: [
      'Ringwood & Fordingbridge',
      'Lymington & New Forest',
      'Southampton',
      'Totton & Hythe',
      'Romsey',
      'Eastleigh',
      'Winchester',
      'Fareham & Gosport',
      'Portsmouth',
      'Basingstoke (Commercial)',
    ],
    dnoNote:
      'Seamless SSEN (Scottish & Southern Electricity Networks) G99 grid applications across all Hampshire commercial industrial estates and residential supplies.',
    heroImage: commercialSolarImg,
    heroImageAlt: 'Commercial rooftop solar PV array installed across Hampshire and the South Coast by Sustechs',
    localAdvantages: [
      {
        title: 'Commercial Solar PV & 100% Full Expensing',
        detail:
          'Half-hourly kWh load audits and PV*SOL shading models built for Hampshire logistics depots, offices, dental practices, and manufacturers.',
      },
      {
        title: 'OZEV Workplace EV Charging (£14,000 Grant)',
        detail:
          'Dynamic load-balanced workplace and fleet EV charge points claiming up to £350 per socket (up to 40 sockets) without overloading site supply.',
      },
      {
        title: 'Air-Site Free Cooling & Server Room Efficiency',
        detail:
          'Cut data centre and comms-room mechanical chiller electricity by up to 97% using DeltaMaster ambient free cooling technology.',
      },
    ],
    featuredCaseStudies: [
      {
        pageId: 'case-study-deltamaster-server-building-4',
        title: 'DeltaMaster Free Cooling · Server Building 4',
        location: 'Enterprise Facility',
        highlight: '97% cooling electricity cut (378 MWh to 8 MWh/yr)',
      },
      {
        pageId: 'case-study-givenergy-gen3',
        title: 'Pitched Roof Solar PV & GivEnergy Gen 3 System',
        location: 'South Coast',
        highlight: 'High-efficiency hybrid inverter & battery storage installation',
      },
      {
        pageId: 'case-study-complete-solar-battery-ev',
        title: 'Complete Solar, Twin Battery & EV Charger Install',
        location: 'South Coast',
        highlight: 'Integrated residential solar PV, dual batteries & EV protection DB',
      },
    ],
  },
];

export const LOCAL_AREAS_BY_ID: Record<LocalAreaId, LocalAreaConfig> = {
  'local-poole': LOCAL_AREA_LIST[0],
  'local-bournemouth': LOCAL_AREA_LIST[1],
  'local-dorset': LOCAL_AREA_LIST[2],
  'local-hampshire': LOCAL_AREA_LIST[3],
};
