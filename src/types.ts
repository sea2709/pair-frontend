export type Step = 'upload' | 'analyzing' | 'match' | 'lookbook'

export interface SourceItem {
  id: string
  type: string
  name: string
  desc: string
  tone: string
  swatches: string[]
  imageUrl?: string
}

export interface ClothingAnalysis {
  appropriate: boolean
  rejectionReason?: string
  category: 'tops' | 'bottoms' | 'shoes' | 'accessories'
  gender: 'male' | 'female' | 'unisex' | 'kids'
  name: string
  style: string[]
  colors: string[]
  material?: string
  tone: string
  desc: string
}

export interface ResultItem {
  id: string
  kind: string
  brand: string
  name: string
  desc: string
  price: string
  tone: string
  match: number
  category: 'tops' | 'bottoms' | 'shoes' | 'accessories'
  note?: string
  imageUrl?: string
  productUrl?: string
}

export interface Store {
  id: string
  name: string
  tag: string
}

export interface RecentItem {
  id: string
  tone: string
  label: string
}

export interface Category {
  id: string
  label: string
}
