import { Address, beginCell, Cell, Contract, contractAddress, ContractProvider, Sender, SendMode, TupleBuilder } from '@ton/core';

export class UpgradeContractConfig {

    constructor() {
    }

    toCell(): Cell {
        return beginCell().endCell();
    }
}

export class UpgradeContract implements Contract {
    constructor(readonly address: Address, readonly init?: { code: Cell; data: Cell }) {}

    static createFromAddress(address: Address) {
        return new UpgradeContract(address);
    }

    static createFromConfig(config: UpgradeContractConfig, code: Cell, workchain = 0) {
        const data = config.toCell();
        const init = { code, data };
        return new UpgradeContract(contractAddress(workchain, init), init);
    }

    async sendDeploy(provider: ContractProvider, via: Sender, value: bigint) {
        await provider.internal(via, {
            value,
            sendMode: SendMode.PAY_GAS_SEPARATELY,
            body: beginCell().endCell(),
        });
    }

    async getLocked(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('locked', builder.build())).stack;
        return source.readBoolean();
    }
}