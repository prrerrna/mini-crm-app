import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Role, TaskStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { RequestUser } from '../common/types/request-user';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTaskDto) {
    const assignedUser = await this.prisma.user.findUnique({
      where: { id: dto.assignedTo },
    });

    if (!assignedUser) {
      throw new NotFoundException('Assigned user not found');
    }

    if (assignedUser.role !== Role.EMPLOYEE) {
      throw new BadRequestException('Task can only be assigned to EMPLOYEE');
    }

    const customer = await this.prisma.customer.findUnique({
      where: { id: dto.customerId },
    });

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return this.prisma.task.create({
      data: {
        title: dto.title,
        description: dto.description,
        status: dto.status ?? TaskStatus.PENDING,
        assignedToId: dto.assignedTo,
        customerId: dto.customerId,
      },
      include: {
        assignedTo: { select: { id: true, name: true, email: true } },
        customer: { select: { id: true, name: true, email: true, phone: true } },
      },
    });
  }

  async findAll(user: RequestUser) {
    const where =
      user.role === Role.ADMIN
        ? {}
        : {
            assignedToId: user.userId,
          };

    return this.prisma.task.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        assignedTo: { select: { id: true, name: true, email: true } },
        customer: { select: { id: true, name: true, email: true, phone: true } },
      },
    });
  }

  async updateStatus(id: string, dto: UpdateTaskStatusDto, user: RequestUser) {
    const task = await this.prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    if (user.role === Role.EMPLOYEE && task.assignedToId !== user.userId) {
      throw new ForbiddenException('Cannot update someone else’s task');
    }

    return this.prisma.task.update({
      where: { id },
      data: { status: dto.status },
      include: {
        assignedTo: { select: { id: true, name: true, email: true } },
        customer: { select: { id: true, name: true, email: true, phone: true } },
      },
    });
  }
}
