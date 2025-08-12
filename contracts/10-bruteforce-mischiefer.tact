import "@stdlib/deploy";

message Unlock {
    a: Int;
    b: Int;
    c: Int;
    d: Int;
}

contract MischiefManager with Deployable {
    sendTo: Address;
    x: Int as uint8 = 0;
    y: Int as uint8 = 0;

    init(sendTo: Address) {
        self.sendTo = sendTo;
    }

    receive() {
        let countA: Int = 510;
        let countB: Int = 2;
        let countC = -255;
        let countD = -255;
        emit("Start of loops".asComment());

        self.x = countA + countB;
        self.y = (countC + countD);
        dump(self.x);
        dump(self.y);
        dump((self.x + self.y));
        require((self.x + self.y) == 2, "First check failed.");

//
//         while (countA < 11) {
//             while (countB < 11) {
//                 while (countC < 11) {
//                     while (countD < 11) {
//                         let msg = Unlock { a: countA, b: countB, c: countC, d: countD };
//                         let cmt = beginString()
//                             .concat(countA.toString())
//                             .concat(countB.toString())
//                             .concat(countC.toString())
//                             .concat(countD.toString())
//                             .toString();
//                         dump(cmt);
//                         emit(cmt.asComment());
// //                         send(SendParameters {
// //                             to: self.sendTo,
// //                             value: ton("0.01"),
// //                             bounce: false,
// //                             mode: SendIgnoreErrors,
// //                             body: msg.toCell(),
// //                         });
//                         countD += 1;
//                     }
//                     countC += 1;
//                 }
//                 countB += 1;
//             }
//             countA += 1;
//         }
    }

    receive("withdraw") {
        send(SendParameters {
            to: sender(),
            bounce: true,
            value: 0,
            mode: SendRemainingBalance + SendIgnoreErrors,
        });
    }

    get fun balance(): Int {
        return myBalance();
    }

    get fun x(): Int {
        return self.x;
    }

    get fun y(): Int {
        return self.y;
    }
}
