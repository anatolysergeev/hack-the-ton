import "@stdlib/deploy";

message Flip {
    side: Bool;
}

message Flips {
    start: Int;
    count: Int;
}

// TODO: should be compiled by tact version 1.4.4 and blueprint version 0.22.0
contract Contract {
    nonce: Int;
    init(nonce: Int){
        self.nonce = nonce;
    }
}

contract MischiefManager with Deployable {
    sendTo: Address;

    init(sendTo: Address) {
        self.sendTo = sendTo;
    }

    receive(flips: Flips) {
        let flipsCount = flips.start;
        while ((flipsCount - flips.start) < flips.count) {
            let init: StateInit = initOf Contract(flipsCount);
            let contractAddress: Address = contractAddress(init);
            let sideHash = contractAddress.asSlice().asCell().hash();
            let sideBool = sideHash % 2 == 0;
            send(SendParameters {
                to: self.sendTo,
                value: ton("0.01"),
                mode: SendIgnoreErrors,
                body: Flip{side: sideBool}.toCell()
            });
            flipsCount += 1;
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