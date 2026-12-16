/** All module copy lives here, so the painted pages and the HTML text stay in step. */

export type ModuleId = 'farmer' | 'consultant' | 'nursery'

export type IconName =
  | 'crop' | 'disease' | 'weather' | 'planning' | 'income' | 'expense' | 'activity' | 'consult' | 'case'
  | 'recommend' | 'knowledge' | 'followup' | 'catalog' | 'stock' | 'orders' | 'sales' | 'reports'

export type PhotoName =
  | 'womenFarmers' | 'farmerCattle' | 'consultation' | 'seedlings' | 'pottedPlants' | 'wheat' | 'grapes' | 'tractor'

export interface ModulePage {
  title: string
  text: string
  points: string[]
  icon: IconName
  photo: PhotoName
  /** Illustrative screen drawn on the page. */
  mockup?: 'phone' | 'tablet' | 'laptop'
}

export interface Module {
  id: ModuleId
  /** Book title, e.g. "Farmer". */
  name: string
  plural: string
  /** Leather colour, its darker shade, and the page accent. */
  cover: string
  coverDeep: string
  accent: string
  pages: ModulePage[]
}

const page = (
  title: string,
  icon: IconName,
  photo: PhotoName,
  text: string,
  points: string[],
  mockup?: ModulePage['mockup'],
): ModulePage => ({ title, icon, photo, text, points, mockup })

export const MODULES: Module[] = [
  {
    id: 'farmer',
    name: 'Farmer',
    plural: 'Farmers',
    cover: '#17603A',
    coverDeep: '#0B3A22',
    accent: '#2F7D3F',
    pages: [
      page('Empowering Farmers', 'crop', 'womenFarmers', 'Make smarter farming decisions with intelligent tools and digital agriculture solutions.', ['Advice and alerts', 'Planning and records', 'Expert consultation']),
      page('Crop Advisory', 'crop', 'wheat', 'Guidance for your crop, close at hand when it is time to act.', ['Advice around the crop season', 'Support for everyday field decisions']),
      page('AI Disease Detection', 'disease', 'farmerCattle', 'AI-based crop disease detection helps you look closer at a worrying leaf.', ['Start from a view of the crop', 'Take concerns to a consultant'], 'phone'),
      page('Weather Alerts', 'weather', 'tractor', 'Weather information and alerts to help you plan the work ahead.', ['Weather information', 'Alerts for your planning']),
      page('Crop Planning', 'planning', 'seedlings', 'Plan what to grow and organise the season in one place.', ['Plan the season', 'Keep crop plans together']),
      page('Income Management', 'income', 'womenFarmers', 'Keep a clear digital record of what the farm earns.', ['Record farm income', 'Review it when you need it']),
      page('Expense Tracking', 'expense', 'wheat', 'Note farming costs as they happen, with less paper to manage.', ['Record farm expenses', 'Clearer farm records']),
      page('Farming Activities', 'activity', 'tractor', 'Manage day-to-day farming activities and keep their history.', ['Track field activities', 'Records kept in one place']),
      page('Farmer Consultation', 'consult', 'consultation', 'Bring your crop questions to agriculture consultants.', ['Ask for expert guidance', 'Follow recommendations']),
    ],
  },
  {
    id: 'consultant',
    name: 'Consultant',
    plural: 'Consultants',
    cover: '#14508C',
    coverDeep: '#0A2C52',
    accent: '#1F5F99',
    pages: [
      page('Knowledge That Helps Agriculture Grow', 'consult', 'consultation', 'Connect with farmers, provide expert guidance and manage agricultural consultations digitally.', ['Consultations and cases', 'Recommendations and follow-ups']),
      page('Farmer Consultation', 'consult', 'farmerCattle', 'Connect with farmers and respond to their agricultural questions.', ['Hear the concern', 'Share expert guidance']),
      page('Consultation Management', 'planning', 'consultation', 'Organise your consultations digitally.', ['Keep consultations in order', 'See what needs attention'], 'tablet'),
      page('Case Management', 'case', 'wheat', 'Keep the details of each farmer case together.', ['One place for each case', 'Observations stay with the case']),
      page('Expert Recommendations', 'recommend', 'womenFarmers', 'Give recommendations that farmers can refer back to.', ['Advice that is easy to follow', 'Linked to the consultation']),
      page('Knowledge Sharing', 'knowledge', 'seedlings', 'Share agricultural knowledge with the farming community.', ['Pass on field experience', 'Help more growers']),
      page('Follow-up Management', 'followup', 'tractor', 'Stay in touch after the first advice and manage follow-ups.', ['Plan the next check', 'Keep track of progress']),
      page('Consultation History', 'activity', 'grapes', 'Look back at earlier consultations when a question returns.', ['Past consultations', 'Context for new advice']),
    ],
  },
  {
    id: 'nursery',
    name: 'Nursery',
    plural: 'Nurseries',
    cover: '#7A4A22',
    coverDeep: '#472812',
    accent: '#5B6B2A',
    pages: [
      page('Grow Your Nursery. Reach More Farmers.', 'catalog', 'pottedPlants', 'Digitally manage nursery operations, showcase plants and connect with more customers.', ['Catalog and stock', 'Orders, sales and reports']),
      page('Plant and Seed Catalog', 'catalog', 'seedlings', 'Showcase your plants and seeds so growers can discover them.', ['Present plant material', 'Share plant information'], 'laptop'),
      page('Nursery Management', 'crop', 'pottedPlants', 'Manage nursery operations digitally.', ['Daily nursery work', 'Details kept together']),
      page('Stock Management', 'stock', 'seedlings', 'Keep track of the plants and seeds you hold.', ['Know your stock', 'Keep the catalog current']),
      page('Online Orders', 'orders', 'grapes', 'Receive orders for your nursery online.', ['Reach farmers beyond your gate', 'Manage incoming orders']),
      page('Nursery Promotion', 'knowledge', 'pottedPlants', 'Make your nursery visible to more farmers.', ['Promote your nursery', 'Highlight what you grow']),
      page('Sales Management', 'sales', 'seedlings', 'Keep nursery sales organised.', ['Record sales', 'Review them in one place']),
      page('Reports and Analytics', 'reports', 'grapes', 'See reports that help you understand your nursery.', ['Nursery reports', 'Insight for planning']),
    ],
  },
]

export const moduleById = (id: ModuleId) => MODULES.find((m) => m.id === id)!

export type BenefitGlyph = 'sprout' | 'chip' | 'chart' | 'experts' | 'pot'

export const BENEFITS: { title: string; text: string; glyph: BenefitGlyph }[] = [
  { title: 'Smart Agriculture', text: 'Data-driven farming decisions', glyph: 'sprout' },
  { title: 'AI-Powered Assistance', text: 'Crop, disease and advisory support', glyph: 'chip' },
  { title: 'Digital Farm Management', text: 'Plan, track and manage farm activities', glyph: 'chart' },
  { title: 'Expert Consultation', text: 'Connect with agriculture experts', glyph: 'experts' },
  { title: 'Connected Nursery Services', text: 'Discover, order and manage nurseries', glyph: 'pot' },
]

/** Community figures shown under About, as given in the About mockup. Check them before launch. */
export const STATS: { value: string; label: string; glyph: BenefitGlyph }[] = [
  { value: '10K+', label: 'Farmers', glyph: 'experts' },
  { value: '500+', label: 'Consultants', glyph: 'sprout' },
  { value: '200+', label: 'Nurseries', glyph: 'pot' },
]

export const TAGLINE = 'Smart Farming. Better Decisions. A Greener Future.'
