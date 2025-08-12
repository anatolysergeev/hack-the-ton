import '@ton/test-utils';

function nthRootBigInt(value: bigint, n: number): bigint {
    if (value < 0n) throw new Error('Cannot compute root of negative number');
    if (value === 0n) return 0n;
    if (value === 1n) return 1n;

    let low: bigint = 0n;
    let high: bigint = value;
    let mid: bigint;

    while (low <= high) {
        mid = (low + high) / 2n;
        const power = mid ** BigInt(n);
        if (power === value) return mid;
        if (power < value) low = mid + 1n;
        else high = mid - 1n;
    }
    return high; // Floor of the nth root
}

it('solutions10', async () => {
    const endpoint = 'https://testnet.toncenter.com/api/v2/jsonRPC';

    // const client = new TonClient({endpoint});
    // const address = Address.parse('kQBvQ6viw1QS62rN7zjgOaDMTtRAoYOxmHqKXzVtYjVP3JUk');
    // const contractState = await client.getContractState(address);
    // const tokenBalance = await client.runMethod(address, "balance")

    console.log('launch to space');
    const unicorn = 1968172103452999492963878188028555943794336458502883276710491621054698698752n;

    // console.log("test", nthRootBigInt(8n, 4));

    outer: for (let a = 0; a <= 2000; a++)
        for (let b = 0; b <= 2000; b++)
            for (let i = 0; i <= 2; i++) {
                let c = i - a;
                let d = 2 - a - c - b;

                const magic = BigInt(a) ** 25n + BigInt(b) ** 25n + BigInt(c) ** 25n + BigInt(d) ** 25n;
                if (magic === unicorn) {
                    console.log('result - ', a + ' ' + b + ' ' + c + ' ' + d);
                    break outer;
                }
            }

    // outer: for (let a = 1000; a >= 0; a--) {
    //     const bigA = BigInt(a) ** 25n;
    //     for (let b = 1000; b >= 0; b--) {
    //         const bigB = BigInt(b) ** 25n;
    //         if (bigA + bigB > unicorn) break;
    //         for (let c = 1000; c >= 0; c--) {
    //             const bigC = BigInt(c) ** 25n;
    //             if (bigA + bigB + bigC > unicorn) break;
    //             const shouldBigD = unicorn - (bigA + bigB + bigC);
    //             const d = nthRootBigInt(shouldBigD, 25);
    //             const bigD = d ** 25n;
    //             const magic = bigA + bigB + bigC + bigD;
    //             if (magic === unicorn) {
    //                 console.log('result - ', a + ' ' + b + ' ' + c + ' ' + d);
    //                 break outer;
    //             }
    //             if (magic > unicorn) {
    //                 break;
    //             }
    //         }
    //     }
    // }

    // const addressMain = Address.parse('kQAz8F-QwtzeDV2OoLnNUqU5GFePG3GOiSTRoddpbSbjbXX0');
    // const contractStateMain = await client.getContractState(addressMain);
    // console.log("main balance " + fromNano(contractStateMain.balance))
    // console.log("main last\n" + contractStateMain.lastTransaction?.hash + "\n" + contractStateMain.lastTransaction?.lt)
    // 10000000000000000000000000n
});
