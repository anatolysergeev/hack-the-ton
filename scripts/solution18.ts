import '@ton/test-utils';
import {
    Address,
    beginCell,
    Contract,
    ContractProvider,
    fromNano,
    SendMode,
    Slice,
    toNano,
    TupleBuilder,
} from '@ton/core';
import { NetworkProvider } from '@ton/blueprint';

export async function run(provider: NetworkProvider) {
    const sender = provider.sender();
    if (!sender.address) throw new Error('Sender address is required');

    const hackAddress = Address.parse('EQAZxRP7Zg1t-b6eeNOW_bGgiIUSftmjp5A1a2R8pPOz8zHx');
    const hackContract = provider.open(HackContract.fromAddress(hackAddress));


    // const deposit = beginCell().storeUint(0, 32).endCell();
    // await sender.send({ value: toNano('0.050379088'), to: hackAddress, body: deposit });

    // const withdraw = beginCell().storeUint(1, 32).storeCoins(toNano("0.045750444")).endCell();
    // await sender.send({ value: toNano('0.05'), to: hackAddress, body: withdraw, sendMode: SendMode.PAY_GAS_SEPARATELY });

    // const check = beginCell().storeUint(1, 32).storeStringTail("check").endCell();
    // await sender.send({ value: toNano('0.005'), to: hackAddress, body: check });

    // await new Promise(resolve => setTimeout(resolve, 1000));
    // const owner = await hackContract.getOwner();

    console.log("fee", fromNano(10000000));
    console.log('player balance', fromNano(await hackContract.getBalanceOf(beginCell().storeAddress(sender.address).endCell().asSlice())));
    const stranger1 = Address.parse("0QD_N0hrgbiQzAh72500KZbYU76VOOEg5RxIu4unxZGhATON");
    console.log('stranger1 balance', fromNano(await hackContract.getBalanceOf(beginCell().storeAddress(stranger1).endCell().asSlice())));
    const stranger2 = Address.parse("0QAyni3YDAhs7c-7imWvPyEbMEeVPMX8eWDLQ5GUe-B-Bl9Z");
    console.log('stranger2 balance', fromNano(await hackContract.getBalanceOf(beginCell().storeAddress(stranger2).endCell().asSlice())));
    const stranger3 = Address.parse("0QCxEal2I247XpkKJQQGCYvmDqfBokLNQFWndLEG2rlo58GG")
    console.log('stranger3 balance', fromNano(await hackContract.getBalanceOf(beginCell().storeAddress(stranger3).endCell().asSlice())));
    console.log('total balance', fromNano(await hackContract.getBalance()));
}

export class HackContract implements Contract {
    static fromAddress(address: Address) {
        return new HackContract(address);
    }

    readonly address: Address;

    private constructor(address: Address) {
        this.address = address;
    }

    async getBalanceOf(provider: ContractProvider, account: Slice) {
        let builder = new TupleBuilder();
        builder.writeSlice(account);
        let source = (await provider.get('balance_of', builder.build())).stack;
        return source.readBigNumber();
    }

    async getBalance(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('balance', builder.build())).stack;
        return source.readBigNumber();
    }
}
