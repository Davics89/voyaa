
export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
}

export enum TravelCategory {
  DESTINATIONS = 'Destinos',
  DOCUMENTS = 'Documentos',
  CURRENCY = 'Moeda & Custos',
  TIMING = 'Melhor Época',
  TIPS = 'Dicas & Cuidados'
}
