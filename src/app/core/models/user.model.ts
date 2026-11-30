export interface User {
  id?: string;
  username: string;
  password: string;
  first_name: string;
  last_name: string;
  email: string;
  country_code: string;
  phone_number: string;
  gender: string;
  date_of_birth?: string;
  profilePicture?: string;
  country: string;
  privilege?: 'user' | 'moderator' | 'admin';
}

export interface UpdateUser {
  username?: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  country_code?: string;
  phone_number?: string;
  gender?: string;
  date_of_birth?: string;
  country?: string;
}