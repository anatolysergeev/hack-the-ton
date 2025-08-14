struct Storage {
    hackContract: address
    lastSeed: uint256 = 0
}

fun Storage.load() {
    return Storage.fromCell(contract.getData())

}

fun Storage.save(self) {
    contract.setData(self.toCell())
}

struct (0x0000003f) PredictSeeds {
    initSeed: uint256
}

type AllowedMessage = PredictSeeds

fun onInternalMessage(in: InMessage) {
    if (in.body.isEmpty()) {
        return;
    }
    if (in.body.bitsEqual("mischief")) {
        val emit = createExternalLogMessage({
            dest: ExtOutLogBucket {
                topic: 1
            },
            body: "mischief".toCell()
        });
        emit.send(SEND_MODE_IGNORE_ERRORS);
        return;
    }

    val msg = lazy AllowedMessage.fromSlice(in.body);
    val storage = lazy Storage.load();
    match (msg) {
        PredictSeeds => {
            var cnt = 0;
            var curSeed = msg.initSeed;
            while (cnt < 5) {
                random.setSeed(curSeed);
                val guees = random.uint256();
                val emit = createExternalLogMessage({
                    dest: ExtOutLogBucket {
                        topic: 1
                    },
                    body: guees.toCell()
                });
                emit.send(SEND_MODE_IGNORE_ERRORS);
                curSeed = guees;
                cnt += 1;
            }

            val newStorage = Storage {
                hackContract: storage.hackContract, lastSeed: curSeed
            };
            newStorage.save();
            return;
        }
        else => {
            throw (404, "Unknown message");
        }
    }

}

get fun hackContract(): address {
    val storage = lazy Storage.load();
    return storage.hackContract;
}

get fun lastSeed(): uint256 {
    val storage = lazy Storage.load();
    return storage.lastSeed;
}
