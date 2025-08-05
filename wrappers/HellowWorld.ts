import { Address, beginCell, Cell, Contract, contractAddress, ContractProvider, Sender, SendMode } from '@ton/core';

export type HellowWorldConfig = {};

export function hellowWorldConfigToCell(config: HellowWorldConfig): Cell {
    return beginCell().endCell();
}

export class HellowWorld implements Contract {
    constructor(readonly address: Address, readonly init?: { code: Cell; data: Cell }) {}

    static createFromAddress(address: Address) {
        return new HellowWorld(address);
    }

    static createFromConfig(config: HellowWorldConfig, code: Cell, workchain = 0) {
        const data = hellowWorldConfigToCell(config);
        const init = { code, data };
        return new HellowWorld(contractAddress(workchain, init), init);
    }

    async sendDeploy(provider: ContractProvider, via: Sender, value: bigint) {
        await provider.internal(via, {
            value,
            sendMode: SendMode.PAY_GAS_SEPARATELY,
            body: beginCell().endCell(),
        });
    }
}
