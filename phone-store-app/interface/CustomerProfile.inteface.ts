export interface CustomerProfileData {
  _id?: string;
  image?: string;
  address?: string;
  mobileNumber?: string;
  pincode?: string;
  currentLocation?: string;
  createdAt?: string;
  userId?: {
    _id?: string;
    fullname?: string;
    email?: string;
    role?: string;
  };
}
