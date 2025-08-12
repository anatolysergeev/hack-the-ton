import "@stdlib/deploy";

message Unlock {
    a: Int;
    b: Int;
}

contract MischiefManager with Deployable {
    sendTo: Address;

    init(sendTo: Address) {
        self.sendTo = sendTo;
    }

    receive() {
        let senderHash = myAddress().asSlice().asCell().hash();
        let contractHash = self.sendTo.asSlice().asCell().hash();
        let bHash = senderHash ^ contractHash;
        let msg = Unlock{a: 0, b: bHash};
        require((senderHash ^ ((msg.a << 2) + msg.b)) == contractHash, "Check failed.");
        send(SendParameters {
            to: self.sendTo,
            value: ton("0.01"),
            bounce: false,
//             mode: SendDefaultMode,
            body: msg.toCell()
        });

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