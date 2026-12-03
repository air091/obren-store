import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateEventDto } from './dtos/create-event.dto.js';
import { UpdateEventDto } from './dtos/update-event.dto.js';
import { Prisma } from '../generated/prisma/client.js';

@Injectable()
export class EventsService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(createEventDto: CreateEventDto) {
    const { name } = createEventDto;
    return await this.prismaService.event.create({ data: { name } });
  }

  async addProductEvent(productId: string, eventId: string) {
    return await this.prismaService.$transaction(async (tx) => {
      const product = await tx.product.findUnique({
        where: {
          id: productId,
          deletedAt: null,
        },
        select: { id: true },
      });
      if (!product) throw new NotFoundException('Product not found');

      const event = await tx.event.findUnique({
        where: { id: eventId, deletedAt: null },
        select: { id: true },
      });
      if (!event) throw new NotFoundException('Event not found');

      try {
        return await tx.productEvent.create({
          data: {
            productId: product.id,
            eventId: event.id,
          },
        });
      } catch (error) {
        if (
          error instanceof Prisma.PrismaClientKnownRequestError &&
          error.code === 'P2002'
        )
          throw new ConflictException(
            'Product is already assigned to this event',
          );

        throw error;
      }
    });
  }

  async findAll() {
    return await this.prismaService.event.findMany();
  }

  async findOne(eventId: string) {
    const event = await this.prismaService.event.findUnique({
      where: { id: eventId },
    });

    if (!event) throw new NotFoundException('Event not found');

    return event;
  }

  async update(eventId: string, updateEventDto: UpdateEventDto) {
    const { name } = updateEventDto;
    await this.findOne(eventId);
    return await this.prismaService.event.update({
      where: { id: eventId },
      data: { name },
    });
  }

  async remove(eventId: string) {
    await this.findOne(eventId);
    return await this.prismaService.event.delete({ where: { id: eventId } });
  }
}
