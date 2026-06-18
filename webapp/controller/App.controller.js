sap.ui.define([

    "sap/ui/core/mvc/Controller"

], (Controller) => {

    "use strict"

    return class App extends Controller
        {
            klickShowHello() {
                alert("Hi Razi!");
            }
        }

})