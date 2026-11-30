import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateAddressDto } from './dtos/create-address.dto.js';
import { UpdateAddressDto } from './dtos/update-address.dto.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';

@Injectable()
export class AddressesService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(createAddressDto: CreateAddressDto, userId: string) {
    const {
      label,
      fullname,
      phoneNumber,
      addressLine1,
      addressLine2,
      region,
      city,
      postalCode,
      countryCode,
    } = createAddressDto;

    const address = await this.prismaService.address.create({
      data: {
        label,
        fullname,
        phoneNumber,
        addressLine1,
        addressLine2,
        region,
        city,
        postalCode,
        countryCode,
        userId,
      },
    });

    return { message: 'Address created successfully', address };
  }

  async findAll(userId: string) {
    return await this.prismaService.address.findMany({ where: { userId } });
  }

  async findOne(id: string, userId: string) {
    const address = await this.prismaService.address.findFirst({
      where: { id, userId },
    });

    if (!address) throw new NotFoundException('Address not found');

    return { message: 'Address fetched successfully', address };
  }

  async update(id: string, updateAddressDto: UpdateAddressDto, userId: string) {
    const {
      label,
      fullname,
      phoneNumber,
      addressLine1,
      addressLine2,
      region,
      city,
      postalCode,
      countryCode,
    } = updateAddressDto;
    const { address } = await this.findOne(id, userId);

    const updatedAddress = await this.prismaService.address.update({
      where: { id, userId: address.userId },
      data: {
        label,
        fullname,
        phoneNumber,
        addressLine1,
        addressLine2,
        region,
        city,
        postalCode,
        countryCode,
      },
    });

    return {
      message: 'Address updated successfully',
      address: updatedAddress,
    };
  }

  async remove(id: string, userId: string) {
    await this.findOne(id, userId);
    await this.prismaService.address.delete({
      where: {
        id,
        userId,
      },
    });
  }

  async setDefaultAddress(id: string, userId: string) {
    return await this.prismaService.$transaction(async (tx) => {
      const address = await tx.address.findFirst({ where: { id, userId } });

      if (!address) throw new NotFoundException('Address not found');

      // unset default address
      await tx.address.updateMany({
        where: { userId, isDefault: true },
        data: { isDefault: false },
      });

      // set default address
      return await tx.address.update({
        where: { id, userId },
        data: {
          isDefault: true,
        },
      });
    });
  }
}
