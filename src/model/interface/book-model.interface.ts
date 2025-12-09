export default interface BookModelInterface {
  id: number;
  title: string;
  author: string;
  year?: number;
  isbn?: string;
  publisherId?: number;
  reference?: string; 
  status?: string;    
  createdAt?: Date;
  updatedAt?: Date;
}