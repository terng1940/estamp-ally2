import { makeAutoObservable } from 'mobx';

export class LoginStateStore {
    isOpenLoginFailedDialog = false;
    contentLoginFailedDialog = '';
    isOpenLockoutDialog = false;
    contentLockoutDialog = '';

    constructor() {
        makeAutoObservable(this);
    }

    updateIsOpenLoginFailedDialog(isOpen) {
        this.isOpenLoginFailedDialog = isOpen;
    }

    updateContentLoginFailedDialog(content) {
        this.contentLoginFailedDialog = content;
    }

    updateIsOpenLockoutDialog(isOpen) {
        this.isOpenLockoutDialog = isOpen;
    }

    updateContentLockoutDialog(content) {
        this.contentLockoutDialog = content;
    }
}
