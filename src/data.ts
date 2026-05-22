import type { SourceItem, ResultItem, RecentItem, Category } from './types'

export const SOURCE_ITEM: SourceItem = {
  id: 'src-01',
  type: 'overshirt',
  name: 'Linen overshirt',
  desc: 'Boxy fit · sand · raw hem',
  tone: '#d8c9b6',
  swatches: ['#d8c9b6', '#b4a187', '#e7dcc8'],
}

export const PAIR_RESULTS: ResultItem[] = [
  { id: 'p1', kind: 'Trousers',  brand: 'Arket',           name: 'Pleated wool',      desc: 'Taupe · straight',      price: '€145', tone: '#a8a08e', match: 96, category: 'bottoms' },
  { id: 'p2', kind: 'Trousers',  brand: 'COS',             name: 'Wide denim',        desc: 'Washed indigo',         price: '€95',  tone: '#7b8aa0', match: 92, category: 'bottoms' },
  { id: 'p3', kind: 'Loafer',    brand: "Drake's",         name: 'Penny loafer',      desc: 'Espresso leather',      price: '€420', tone: '#5a3826', match: 91, category: 'shoes'   },
  { id: 'p4', kind: 'Tote',      brand: 'Toast',           name: 'Canvas tote',       desc: 'Ecru · webbed strap',   price: '€78',  tone: '#e3dcc4', match: 88, category: 'accessories' },
  { id: 'p5', kind: 'Belt',      brand: 'Margaret Howell', name: 'Woven belt',        desc: 'Tan · brass buckle',    price: '€110', tone: '#b08755', match: 85, category: 'accessories' },
  { id: 'p6', kind: 'Cap',       brand: 'NN.07',           name: 'Corduroy cap',      desc: 'Walnut · 6-panel',      price: '€55',  tone: '#7a5a3a', match: 82, category: 'accessories' },
  { id: 'p7', kind: 'Knit',      brand: 'Uniqlo U',        name: 'Merino crew',       desc: 'Cream · fine gauge',    price: '€59',  tone: '#e9e1cf', match: 81, category: 'tops'    },
  { id: 'p8', kind: 'Trousers',  brand: 'Frame',           name: 'Linen drawstring',  desc: 'Putty · cropped',       price: '€185', tone: '#cbbfa5', match: 79, category: 'bottoms' },
  { id: 'p9', kind: 'Scarf',     brand: "Drake's",         name: 'Silk neckerchief',  desc: 'Forest · printed',      price: '€95',  tone: '#3e4c36', match: 74, category: 'accessories' },
]

export const SIMILAR_RESULTS: ResultItem[] = [
  { id: 's1', kind: 'Overshirt',  brand: 'Margaret Howell', name: 'Cotton drill',      desc: 'Bone · 2-pocket',       price: '€340', tone: '#e8dec8', match: 97, category: 'tops' },
  { id: 's2', kind: 'Camp shirt', brand: 'COS',             name: 'Linen camp',        desc: 'Putty · short sleeve',  price: '€89',  tone: '#cdbfa3', match: 94, category: 'tops' },
  { id: 's3', kind: 'Overshirt',  brand: 'Arket',           name: 'Heavy linen',       desc: 'Driftwood · oversized', price: '€135', tone: '#b9a98a', match: 93, category: 'tops' },
  { id: 's4', kind: 'Chore',      brand: 'Toast',           name: 'French chore coat', desc: 'Sand · pigment dye',    price: '€235', tone: '#c7b696', match: 90, category: 'tops' },
  { id: 's5', kind: 'Overshirt',  brand: 'Uniqlo U',        name: 'Open collar',       desc: 'Ecru · boxy',           price: '€59',  tone: '#dfd3bb', match: 87, category: 'tops' },
  { id: 's6', kind: 'Cardigan',   brand: 'NN.07',           name: 'Linen cardigan',    desc: 'Wheat · 4-button',      price: '€175', tone: '#d5c39c', match: 84, category: 'tops' },
]

export const RECENT: RecentItem[] = [
  { id: 'r1', tone: '#3b3027', label: 'navy crewneck'  },
  { id: 'r2', tone: '#7b8aa0', label: 'washed denim'   },
  { id: 'r3', tone: '#cdbfa3', label: 'linen trousers' },
]

export const CATEGORIES: Category[] = [
  { id: 'all',         label: 'All'         },
  { id: 'bottoms',     label: 'Bottoms'     },
  { id: 'tops',        label: 'Tops'        },
  { id: 'shoes',       label: 'Shoes'       },
  { id: 'accessories', label: 'Accessories' },
]

export const MATCH_NOTES: Record<string, string> = {
  p1: 'Pleated wool in taupe sits a shade darker than the linen — same warm family, more structure on the bottom half.',
  p2: 'A washed indigo balances the sand linen; the cool denim quiets the warmth without flattening it.',
  p3: 'Espresso leather grounds the cream palette. One deep punctuation mark — the rest reads softer for it.',
  p4: 'Ecru canvas keeps the tonal story going. Webbed strap adds workwear texture against the polished linen.',
  p5: 'Tan woven leather cinches the boxy fit. Brass buckle nods to the linen\'s natural undertone.',
  p6: 'Walnut corduroy adds depth in winter; the ribbed texture is the only structure in an otherwise drape-heavy look.',
  p7: 'Cream merino layered under reads quiet and considered — for cooler evenings or transitional weeks.',
  p8: 'Linen-on-linen, cropped. The putty tone is a half-step lighter so it never matches exactly.',
  p9: 'Forest silk at the throat — a small risk that earns the rest of the neutrals.',
  s1: 'Cotton drill in bone; same boxy silhouette, slightly heavier hand. A more polished cousin.',
  s2: 'Short sleeve, same putty palette — for warmer climates or layered under a chore coat.',
  s3: 'Heavier weight linen, oversized cut. The driftwood tone reads more weathered, less new.',
  s4: 'French chore coat in pigment-dyed sand. Workwear DNA, similar weight, four pockets instead of two.',
  s5: 'Open collar in ecru — Uniqlo\'s take on the same boxy fit at a third of the price.',
  s6: 'Cardigan in wheat. Same family, different silhouette — buttoned, lighter, more shoulder.',
}
