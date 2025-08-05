import { Blockchain, SandboxContract, TreasuryContract } from '@ton/sandbox';
import { Cell, toNano } from '@ton/core';
import { HellowWorld } from '../wrappers/HellowWorld';
import '@ton/test-utils';
import { compile } from '@ton/blueprint';

describe('HellowWorld', () => {
    let code: Cell;

    beforeAll(async () => {
        code = await compile('HellowWorld');
    });

    let blockchain: Blockchain;
    let deployer: SandboxContract<TreasuryContract>;
    let hellowWorld: SandboxContract<HellowWorld>;

    beforeEach(async () => {
        blockchain = await Blockchain.create();

        hellowWorld = blockchain.openContract(HellowWorld.createFromConfig({}, code));

        deployer = await blockchain.treasury('deployer');

        const deployResult = await hellowWorld.sendDeploy(deployer.getSender(), toNano('0.05'));

        expect(deployResult.transactions).toHaveTransaction({
            from: deployer.address,
            to: hellowWorld.address,
            deploy: true,
            success: true,
        });
    });

    it('should deploy', async () => {
        // the check is done inside beforeEach
        // blockchain and hellowWorld are ready to use
    });
});
