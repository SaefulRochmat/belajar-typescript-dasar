
// Enum untuk mendefinisikan nilai konstan dari CustomerType
export enum CustomerType {
    REGULAR = 'REGULAR',
    PREMIUM = 'PREMIUM',
    VIP = 'VIP',
}

export type Customer = {
    id: number | string,
    name: string,
    type: CustomerType,
}