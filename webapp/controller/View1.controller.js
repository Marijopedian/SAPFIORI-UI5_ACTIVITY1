sap.ui.define([
    "sap/m/MessageToast",
    "sap/ui/core/mvc/Controller"
    
], (MessageToast, Controller) => {
    "use strict";

    return Controller.extend("com.ui5.train.project1.controller.View1", {
        onInit() {
        },
        
        onClearForm: function () {
            this.byId("input0").setValue("");
            this.byId("input1").setValue("");
            this.byId("input2").setValue("");
            this.byId("input3").setValue("");
            this.byId("input4").setValue("");
            this.byId("select0").setSelectedKey(""); 
        },

		handleMessageToastPress: function(oEvent) {
            this.byId("input0").setValue("");
            this.byId("input1").setValue("");
            this.byId("input2").setValue("");
            this.byId("input3").setValue("");
            this.byId("input4").setValue("");
            this.byId("select0").setSelectedKey(""); 
			var msg = 'Saved Successfully!';
			MessageToast.show(msg);
		}

        
    });



    
});

