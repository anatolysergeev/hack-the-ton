import { toNano } from '@ton/core';
import { HellowWorld } from '../wrappers/HellowWorld';
import { compile, NetworkProvider } from '@ton/blueprint';

export async function run(provider: NetworkProvider) {
    const hellowWorld = provider.open(HellowWorld.createFromConfig({}, await compile('HellowWorld')));

    await hellowWorld.sendDeploy(provider.sender(), toNano('0.05'));

    await provider.waitForDeploy(hellowWorld.address);

    // run methods on `hellowWorld`
}
