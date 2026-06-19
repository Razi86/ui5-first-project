sap.ui.define([

    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"

], (Controller,MessageToast) => {

    "use strict"

    return class App extends Controller
        {
            klickShowHello() {
                MessageToast.show("Hi Razi!");
            }
        }

})