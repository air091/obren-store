import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateEventDto } from './dtos/create-event.dto.js';
import { UpdateEventDto } from './dtos/update-event.dto.js';

@Injectable()
export class EventsService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(createEventDto: CreateEventDto) {
    const { name } = createEventDto;
    return await this.prismaService.event.create({ data: { name } });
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
