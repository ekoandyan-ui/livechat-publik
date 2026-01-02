export interface Message {
  id: number;
  sessionId: string;
  sender: string;
  message: string;
  fileUrl?: string;
  fileType?: string;
  published: boolean;
  roomPublished: boolean;
  createdAt: Date;
}

export interface SessionInfo {
  sessionId: string;
  patientName: string;
  address: string;
  phone: string;
  hospital: string;
  doctor: string;
  createdAt: Date;
  roomPublished: boolean;
  lastMessage?: string;
  lastMessageTime?: Date;
}

export interface PublishedMessage {
  id: number;
  sender: string;
  message: string;
  fileUrl?: string;
  fileType?: string;
  createdAt: Date;
}

export interface PublishedRoom {
  sessionId: string;
  patientName: string;
  hospital: string;
  doctor: string;
  createdAt: Date;
  messages: PublishedMessage[];
}
