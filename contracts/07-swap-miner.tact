import "@stdlib/deploy";

contract SwapMiner with Deployable {
    swap: Address;

    init(swap: Address) {
        self.swap = swap;
    }

    receive("mine") {
        let count = 0;
        while (count < 100) {
            send(SendParameters {
                to: self.swap,
                value: ton("0.001"),
                bounce: false,
                mode: SendRemainingValue + SendIgnoreErrors,
                body: "swap ton to tokens".asComment(),
            });
        }
    }

    receive("withdraw"){
        send(SendParameters{
            to: sender(),
            bounce: true,
            value: 0,
            mode: SendRemainingBalance + SendIgnoreErrors
        });
    }

    get fun balance(): Int {
        return myBalance();
    }
}
