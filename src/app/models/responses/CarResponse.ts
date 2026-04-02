export interface CarResponse {
  createDate: string
  updateDate: string
  active: boolean
  id: number
  name: string
  color: string
  image: string
  price: number
  model: Model
  convenient: any[]
  receiptDetails: any[]
}

export interface Model {
  createDate: string
  updateDate: string
  active: boolean
  id: number
  name: string
  provider: string
  series: string
  types: Type[]
  convenient: Convenient[]
  "modelYear": string
}

export interface Type {
  createDate: string
  updateDate: string
  active: boolean
  id: number
  name: string
}

export interface Convenient {
  id: Id
  convenient: ConvenientDetail
  amount: number
}

export interface Id {
  carModelId: number
  carConvenientId: number
}

export interface ConvenientDetail {
  createDate: string
  updateDate: string
  active: boolean
  id: number
  name: string
  provider: string
  receiptDetails: any[]
}
