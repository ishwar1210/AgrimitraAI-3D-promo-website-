/** Cut-outs prepared from public/AgriMitra_AI_Website_Assets (raster crops of the asset board). */
import branch from '../assets/agrimitra/branch.webp'
import consultant from '../assets/agrimitra/consultant.webp'
import ecosystem from '../assets/agrimitra/ecosystem.webp'
import farmer from '../assets/agrimitra/farmer.webp'
import farmhouse from '../assets/agrimitra/farmhouse.webp'
import greenhouse from '../assets/agrimitra/greenhouse.webp'
import landscape from '../assets/agrimitra/landscape.webp'
import nursery from '../assets/agrimitra/nursery.webp'
import moduleShelf from '../assets/agrimitra/Empty AgriMitra Module Shelf.webp'
import tractorCut from '../assets/agrimitra/tractor.webp'
import type { IconName } from './modules'

export const ART = { landscape, ecosystem, farmer, consultant, nursery, tractorCut, greenhouse, farmhouse, branch, moduleShelf }

const files = import.meta.glob<string>('../assets/agrimitra/icon-*.png', { eager: true, import: 'default' })

export const icon = (name: IconName) => files[`../assets/agrimitra/icon-${name}.png`]
