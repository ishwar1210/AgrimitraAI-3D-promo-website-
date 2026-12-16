import womenFarmers from '../assets/images/women-farmers.jpg'
import farmerCattle from '../assets/images/farmer-cattle.jpg'
import consultation from '../assets/images/field-consultation.jpg'
import seedlings from '../assets/images/seedling-nursery.jpg'
import pottedPlants from '../assets/images/potted-plants.jpg'
import wheat from '../assets/images/wheat-field.jpg'
import grapes from '../assets/images/vineyard-grapes.jpg'
import tractor from '../assets/images/tractor-field.jpg'

/** Brand logos live in /public and are served from the site root. */
export const logoPrimary = '/Primary%20Logo.webp'
/** The submark: the small emblem used on the loader and the book covers. */
export const logoMark = '/Submark%20Logo.webp'

/**
 * Placeholder photography from Wikimedia Commons. Swap a file here (and its credit)
 * to use your own shoots. CC BY images must keep their credit while in use.
 */
/** Images painted onto the book pages. */
export const PAGE_PHOTOS = {
  womenFarmers,
  farmerCattle,
  consultation,
  seedlings,
  pottedPlants,
  wheat,
  grapes,
  tractor,
  logoMark,
}

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`

export const MODEL_CREDITS = [
  { title: 'Drone For agriculture (Low Poly)', author: 'Bharat Nagar', license: 'CC BY 4.0', url: 'https://sketchfab.com/3d-models/drone-for-agriculturelow-poly-b6220a9a99d349d5aa64c8e7edef3758' },
]

export const CREDITS = [
  { title: 'Women farmers, Karnataka', author: 'Asian Development Bank', license: 'CC BY 2.0', url: commons('A_group_of_Indian_women_farmers_Karnataka_Spice_Value_Chain_Development_2015.jpg') },
  { title: 'Farmer in Tamil Nadu, 1993', author: 'Michael Gäbler', license: 'CC BY 3.0', url: commons('Farmer_in_Tamil_Nadu_1993.JPG') },
  { title: 'Field consultation, Cambodia, 2010', author: 'Department of Foreign Affairs and Trade (Australia)', license: 'CC BY 2.0', url: commons('Australian_volunteer_Professor_Bob_Martin_and_agronomist_Stephanie_Belfield_talk_to_farmers_about_the_difference_between_%27good%27_bugs_and_%27bad%27_bugs_in_the_fields._Cambodia_2010._Photo-_AusAID_(10675788415).jpg') },
  { title: 'Seedling facility, Philippines', author: 'Judgefloro', license: 'CC0', url: commons('5904Farm_Ready_Seedling_Facility_East_West_Seed_Philippines_21.jpg') },
  { title: 'Plants at a nursery, Kolkata', author: 'Billjones94', license: 'CC0', url: commons('Plants_and_cacti_photographed_at_a_nursery_in_Karunamoyee,_Kolkata,_West_Bengal,_India,_January_30,_2024.jpg') },
  { title: 'Golden wheat field', author: 'Nupur Dasgupta', license: 'CC BY 2.0', url: commons('Golden_wheat_field_2.jpg') },
  { title: 'Vineyard, Narayangaon', author: 'Ipshita Bhattacharya', license: 'CC BY 2.0', url: commons('Chateau_Indage_Vineyards,_Narayangaon.jpg') },
  { title: 'Tractor in the field', author: 'Gillsaab1998', license: 'CC0', url: commons('Farmer_working_in_the_field_with_their_tractor.jpg') },
]
