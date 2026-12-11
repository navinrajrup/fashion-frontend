import { Injectable, inject } from "@angular/core";
import { NavController } from "@ionic/angular";

@Injectable({
    providedIn: 'root'
})
export class HandleRouting {

    private navCtrl = inject(NavController);

    handleRouter(router: string) {
        this.navCtrl.navigateForward(router);
    }
}