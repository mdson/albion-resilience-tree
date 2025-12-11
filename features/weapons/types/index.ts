export type DamageType = 'Physical' | 'Magic'

export interface WeaponVariant {
  id: string
  name: string
  penetration: number
  tier: number
  damageType: DamageType
  imageUrl: string
}

export interface WeaponCategory {
  id: string
  name: string
  variants: WeaponVariant[]
}
