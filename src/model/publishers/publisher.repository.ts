import { Injectable } from '@nestjs/common';
import PublisherModelInterface from './interface/publisher-model.interface';
import { Publisher } from './publisher.entity'; 
@Injectable()
export class PublisherRepository {
  async create(publisher: Partial<PublisherModelInterface>): Promise<PublisherModelInterface> {
    try {
      const newPublisher = await Publisher.create(publisher);
      return newPublisher;
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async findAll(): Promise<PublisherModelInterface[]> {
    try {
      const publishers = await Publisher.findAll();
      return publishers;
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async findByReference(reference: string): Promise<PublisherModelInterface | null> {
    try {
      const publisher = await Publisher.findOne({ where: { reference } });
      return publisher;
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async update(publisher: Partial<PublisherModelInterface>, id: number): Promise<boolean> {
    try {
      const [affectedRows] = await Publisher.update(publisher, { where: { id } });
      return affectedRows > 0;
    } catch (error: any) {
      throw new Error(error);
    }
  }
}