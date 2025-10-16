export class noHavePetsAvailableInThisCityError extends Error {
    constructor() {
        super('No pets available in this city!')
    }
}