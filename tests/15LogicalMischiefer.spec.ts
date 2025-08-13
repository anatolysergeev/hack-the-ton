import { Blockchain, printTransactionFees, SandboxContract, TreasuryContract } from '@ton/sandbox';
import { beginCell, Cell, toNano } from '@ton/core';
import '@ton/test-utils';
import { compile } from '@ton/blueprint';
import { LogicalMischieferConfig, LogicalMischieferContract } from '../wrappers/15LogicalMischiefer';

describe('15LogicalMischiefer', () => {
    let code: Cell;
    let blockchain: Blockchain;
    let deployer: SandboxContract<TreasuryContract>;
    let hackContract: SandboxContract<TreasuryContract>;
    let logicalMischiefer: SandboxContract<LogicalMischieferContract>;

    beforeAll(async () => {
        code = await compile('15LogicalMischiefer');
        blockchain = await Blockchain.create();
        deployer = await blockchain.treasury('deployer');
        hackContract = await blockchain.treasury("hack contract")
        const initData = new LogicalMischieferConfig(hackContract.address)
        logicalMischiefer = blockchain.openContract(LogicalMischieferContract.createFromConfig(initData, code));

        const deployResult = await logicalMischiefer.send(deployer.getSender(), toNano('0.01'), beginCell().endCell());

        expect(deployResult.transactions).toHaveTransaction({
            from: deployer.address,
            to: logicalMischiefer.address,
            deploy: true,
            success: true,
        });
    });

    it('should send messages', async () => {
        const body = beginCell().storeStringTail("mischief").endCell();
        const res = await logicalMischiefer.send(deployer.getSender(), toNano('2.015'), body);

        printTransactionFees(res.transactions);

        console.log(res.externals.map(out => out.body.asSlice().loadUint(8)));
        console.log("hack contract", await logicalMischiefer.getHackContract())

        expect(res.transactions).toHaveTransaction({
            to: hackContract.address,
            exitCode: 0
        });
    });
});
