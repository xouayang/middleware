export interface SignType {
  onClose: () => void;
  isOpen: boolean;
}
export interface signInType {
  email: string;
  password: string;
}
export interface SignUpType {
  name: string;
  password: string;
  email: string;
}

export interface signUp_In_TypeProps {
  setSelected: (key: string) => void;
}

export interface queryUserType {
  id: string;
  name: string;
  email: string;
  role: string;
  status: number;
  createdAt: string | Date;
  updatedAt: string | Date;
}
