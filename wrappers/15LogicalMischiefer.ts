import { Address, beginCell, Cell, Contract, contractAddress, ContractProvider, Sender, SendMode, TupleBuilder } from '@ton/core';

export class LogicalMischieferConfig {

    constructor(readonly hackContract: Address) {
    }

    toCell(): Cell {
        return beginCell().storeAddress(this.hackContract).endCell();
    }
}

export class LogicalMischieferContract implements Contract {
    constructor(readonly address: Address, readonly init?: { code: Cell; data: Cell }) {}

    static createFromAddress(address: Address) {
        return new LogicalMischieferContract(address);
    }

    static createFromConfig(config: LogicalMischieferConfig, code: Cell, workchain = 0) {
        const data = config.toCell();
        const init = { code, data };
        return new LogicalMischieferContract(contractAddress(workchain, init), init);
    }

    async send(provider: ContractProvider, via: Sender, value: bigint, body: Cell) {
        await provider.internal(via, {
            value,
            sendMode: SendMode.PAY_GAS_SEPARATELY,
            body: body,
        });
    }

    async getHackContract(provider: ContractProvider) : Promise<Address> {
        const result = await provider.get('hackContract', []);
        return result.stack.readAddress();
    }
}