export interface CheckoutResponse {
  status: string
  session: Session
}

export interface Session {
  url: string
  success_url: string
  cancel_url: string
}


export interface ShippingAddressInterface {
  city: string,
  details: string,
  phone: string
}