type TPromiseResolve<T> = (value: T) => void; 
type TPromiseReject<K> = (reason: K) => void; 

type TPromiseThenCallBack<T> = (value: T | null) => void;
type TPromiseCatchCallBack<K> = (reason: K | null) => void;

type TPromiseExecutor<T, K> = (resolve: TPromiseResolve<T>, reject: TPromiseReject<K>) => void;

enum PromiseStates {
    PENDING = 'pending',
    RESOLVED = 'resolved',
    REJECTED = 'rejected',
}

export class CustomPromise<T, K> {
    private state : PromiseStates = PromiseStates.PENDING;
    private promiseResolveCallBacks: any = [];
    private promiseRejectCallBacks: any = [];

    private value: T | null = null;
    private reason: K | null = null;

    constructor(exector: TPromiseExecutor<T, K>) {
        exector(
            this.promiseResolver, 
            this.promiseRejector
        );
    }

    public then(handlerFn: TPromiseThenCallBack<T>) {
        if(this.state === PromiseStates.RESOLVED) {
            handlerFn(this.value);
        }
    }

    public catch(handlerFn: TPromiseCatchCallBack<K>) {
        if(this.state === PromiseStates.RESOLVED) {
            handlerFn(this.reason);
        }
    }

    private promiseResolver (value: T) {
        if(this.state === PromiseStates.PENDING) {
            this.value = value;
            this.promiseResolveCallBacks.push(value);
            this.state = PromiseStates.RESOLVED;
        }
    }

    private promiseRejector (reason: K) {
        if(this.state === PromiseStates.PENDING) {
            this.reason = reason;
            this.promiseRejectCallBacks.push(reason);
            this.state = PromiseStates.REJECTED;
        }
    }
}

function myPromise () {
    return new Promise((resolve, reject) => {
        resolve(1);
    })
}

const a = myPromise();
a.then((data) => {
    console.log(data);
    
}).catch((err) => {

});