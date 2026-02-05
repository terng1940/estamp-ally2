import { makeAutoObservable } from 'mobx';

export class SelectParkingStateStore {
    authParkingList = [];

    constructor() {
        makeAutoObservable(this);
    }

    updateAuthParkingList(list) {
        this.authParkingList = list;
    }
}
