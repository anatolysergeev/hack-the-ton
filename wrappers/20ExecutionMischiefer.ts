import { Address, beginCell, Cell, Contract, contractAddress, ContractProvider, Sender, SendMode, TupleBuilder } from '@ton/core';

export class ExecutionMischieferInitData {

    constructor(readonly hackContract: Address, readonly sendAddress: Address) {
    }

    toCell(): Cell {
        return beginCell().storeAddress(this.hackContract).storeAddress(this.sendAddress).endCell();
    }
}

export class ExecutionMischieferContract implements Contract {
    constructor(readonly address: Address, readonly init?: { code: Cell; data: Cell }) {}

    static fromAddress(address: Address) {
        return new ExecutionMischieferContract(address);
    }

    static fromInit(initData: ExecutionMischieferInitData, code: Cell, workchain = 0) {
        const data = initData.toCell();
        const init = { code, data };
        return new ExecutionMischieferContract(contractAddress(workchain, init), init);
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

    async getSendContract(provider: ContractProvider) : Promise<Address> {
        const result = await provider.get('sendContract', []);
        return result.stack.readAddress();
    }
}