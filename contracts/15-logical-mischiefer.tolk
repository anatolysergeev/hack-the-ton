
struct Storage {
    hackContract: address
}

fun Storage.load() {
    return Storage.fromCell(contract.getData())

}

fun Storage.save(self) {
    contract.setData(self.toCell())
}

struct (0b11) SomeMessage {
}

fun onInternalMessage(in: InMessage) {
    val msg = in.body;
    val storage = lazy Storage.load();

    if (msg.isEmpty()) {
        return;
    }
    if (msg.bitsEqual("mischief")) {
        val body = beginCell().storeUint(stringCrc32("op:any"), 32).endCell();
        var cnt: uint8 = 0;
        while (cnt < 5) {
            val reply = createMessage({
                bounce: false,
                value: ton("0.01"),
                dest: storage.hackContract,
                body: body
            });
            reply.send(SEND_MODE_IGNORE_ERRORS);
            val emit = createExternalLogMessage({
                dest: ExtOutLogBucket {topic: 1},
                body: cnt.toCell()
            });
            emit.send(SEND_MODE_IGNORE_ERRORS);
            cnt += 1;
        }
        return;
    }

    throw (404, "Unknown message");
}

get fun hackContract() {
    var storage = lazy Storage.load();
    return storage.hackContract;
}
