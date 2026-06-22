"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function main() {
    const password = await bcrypt.hash('password123', 10);
    await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            name: 'Admin User',
            email: 'admin@example.com',
            password,
            role: client_1.Role.ADMIN,
        },
    });
    await prisma.property.createMany({
        skipDuplicates: true,
        data: [
            {
                title: 'Modern Vancouver Condo',
                address: '100 Main St',
                city: 'Vancouver',
                price: 799000,
                bedrooms: 2,
                bathrooms: 2,
                livingArea: 860,
                latitude: 49.2827,
                longitude: -123.1207,
                status: client_1.PropertyStatus.ACTIVE,
            },
            {
                title: 'Surrey Family Home',
                address: '200 King Rd',
                city: 'Surrey',
                price: 1199000,
                bedrooms: 4,
                bathrooms: 3,
                livingArea: 2200,
                latitude: 49.1913,
                longitude: -122.849,
                status: client_1.PropertyStatus.ACTIVE,
            },
            {
                title: 'Sold Burnaby Townhouse',
                address: '50 Lake Ave',
                city: 'Burnaby',
                price: 980000,
                bedrooms: 3,
                bathrooms: 2.5,
                livingArea: 1450,
                latitude: 49.2488,
                longitude: -122.9805,
                status: client_1.PropertyStatus.SOLD,
                soldDate: new Date('2025-01-10'),
            },
        ],
    });
}
main()
    .then(async () => prisma.$disconnect())
    .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
});
//# sourceMappingURL=seed.js.map