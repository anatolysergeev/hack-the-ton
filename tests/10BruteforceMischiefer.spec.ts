import { Blockchain, printTransactionFees, SandboxContract, TreasuryContract } from '@ton/sandbox';
import { Address, Cell, toNano } from '@ton/core';
import '@ton/test-utils';
import { compile } from '@ton/blueprint';
import { Deploy, MischiefManager } from '../build/10BruteforceMischiefer/tact_MischiefManager';

describe('10BruteForce', () => {
    let code: Cell;
    let blockchain: Blockchain;
    let deployer: SandboxContract<TreasuryContract>;
    let mischiefManager: SandboxContract<MischiefManager>;

    beforeAll(async () => {
        code = await compile('10BruteforceMischiefer');

        blockchain = await Blockchain.create();
        const hackContract = Address.parse('EQBNI7aWCy8-q_Tt2HJ4AH1e8FJqo3GQ0L_QTWmhAw7OEd-C');
        const mischiefManagerContract = await MischiefManager.fromInit(hackContract);
        mischiefManager = blockchain.openContract(mischiefManagerContract);
        deployer = await blockchain.treasury('deployer');

        const deployMsg: Deploy = { $$type: 'Deploy', queryId: BigInt(1) };
        const deployResult = await mischiefManager.send(deployer.getSender(), { value: toNano('0.01') }, deployMsg);

        expect(deployResult.transactions).toHaveTransaction({
            from: deployer.address,
            deploy: true,
            success: true,
        });
    });

    it('should send messages', async () => {
        const res = await mischiefManager.send(deployer.getSender(), { value: toNano('2.015') }, null);

        printTransactionFees(res.transactions);
        // expect(res.transactions).toHaveTransaction({
        //     to: proposal.address,
        //     exitCode: 0
        // });
        console.log(res.externals.map(t => t.body.asSlice().loadStringTail().substring(4)));
        console.log("x", await mischiefManager.getX())
        console.log("y", await mischiefManager.getY())
    });
});
