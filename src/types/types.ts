
export interface Geo {
  lat: string;
  lng: string;
}

export interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
}

export interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
}

export interface UsersState {
  users: User[];
  isLoading: boolean;
  error: string | null;
}

export type RootState = {
  users: UsersState;
};

// Navigation Types
export type RootStackParamList = {
  UserList: undefined;
  UserDetail: { userId: number };
};

export type UserListScreenProps = {
  navigation: any;
};

export type UserDetailScreenProps = {
  route: {
    params: {
      userId: number;
    };
  };
  navigation: any;
};