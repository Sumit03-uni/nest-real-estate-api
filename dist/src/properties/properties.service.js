"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PropertiesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let PropertiesService = class PropertiesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(query) {
        const page = Number(query.page || 1);
        const pageSize = Number(query.pageSize || 10);
        const skip = (page - 1) * pageSize;
        const where = {};
        if (query.city)
            where.city = { contains: query.city, mode: 'insensitive' };
        if (query.status)
            where.status = query.status;
        if (query.beds)
            where.bedrooms = { gte: Number(query.beds) };
        if (query.baths)
            where.bathrooms = { gte: Number(query.baths) };
        if (query.minPrice || query.maxPrice) {
            where.price = {
                ...(query.minPrice ? { gte: Number(query.minPrice) } : {}),
                ...(query.maxPrice ? { lte: Number(query.maxPrice) } : {}),
            };
        }
        if (query.search) {
            where.OR = [
                { title: { contains: query.search, mode: 'insensitive' } },
                { address: { contains: query.search, mode: 'insensitive' } },
                { city: { contains: query.search, mode: 'insensitive' } },
            ];
        }
        const orderBy = this.getOrderBy(query.sort);
        const [data, total] = await Promise.all([
            this.prisma.property.findMany({ where, skip, take: pageSize, orderBy }),
            this.prisma.property.count({ where }),
        ]);
        return { data, meta: { total, page, pageSize, totalPages: Math.ceil(total / pageSize) } };
    }
    async findOne(id) {
        const property = await this.prisma.property.findUnique({ where: { id } });
        if (!property)
            throw new common_1.NotFoundException('Property not found');
        return property;
    }
    create(dto) {
        return this.prisma.property.create({ data: dto });
    }
    async update(id, dto) {
        await this.findOne(id);
        return this.prisma.property.update({ where: { id }, data: dto });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.property.delete({ where: { id } });
    }
    mapBounds(query) {
        const zoom = Number(query.zoom || 10);
        let take = 300;
        if (zoom >= 15)
            take = 1000;
        if (zoom >= 17)
            take = 2000;
        return this.prisma.property.findMany({
            where: {
                latitude: { gte: query.south, lte: query.north },
                longitude: { gte: query.west, lte: query.east },
            },
            take,
            orderBy: { updatedAt: 'desc' },
            select: {
                id: true,
                title: true,
                address: true,
                city: true,
                price: true,
                bedrooms: true,
                bathrooms: true,
                latitude: true,
                longitude: true,
                status: true,
                imageUrl: true,
            },
        });
    }
    async similar(id) {
        const current = await this.findOne(id);
        if (!current.latitude || !current.longitude)
            return [];
        const latDelta = 5 / 111;
        const lngDelta = 5 / (111 * Math.cos((current.latitude * Math.PI) / 180));
        return this.prisma.property.findMany({
            where: {
                id: { not: id },
                latitude: { gte: current.latitude - latDelta, lte: current.latitude + latDelta },
                longitude: { gte: current.longitude - lngDelta, lte: current.longitude + lngDelta },
                ...(current.bedrooms ? { bedrooms: { gte: current.bedrooms - 1, lte: current.bedrooms + 1 } } : {}),
            },
            take: 12,
            orderBy: { updatedAt: 'desc' },
        });
    }
    getOrderBy(sort) {
        if (sort === 'oldest')
            return { createdAt: 'asc' };
        if (sort === 'priceAsc')
            return { price: 'asc' };
        if (sort === 'priceDesc')
            return { price: 'desc' };
        return { createdAt: 'desc' };
    }
};
exports.PropertiesService = PropertiesService;
exports.PropertiesService = PropertiesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PropertiesService);
//# sourceMappingURL=properties.service.js.map