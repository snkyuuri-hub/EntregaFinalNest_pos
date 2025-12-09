export default interface PublisherModelInterface {
  id: number;
  name: string;
  country: string;
  foundedYear: number;
  website: string;
  createdAt?: Date;
  updatedAt?: Date;
}