export interface IMessage {
  _id: string;
  senderId: string;
  receiverId: string;
  text: string;
  image: string;
  seen: boolean;
  createdAt: Date;
  updatedAt: Date;
}
