sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.akshay.zfileuploader.controller.Page", {
        onInit() {
        },

        handleUploadComplete: function(oEvent){

            var sResponse ="File upload Successuly, status code:200",
            iHttpStatusCode = parseInt(/\d{3}/.exec(sResponse)[0]),
            sMessage;

            if (sResponse) {
				sMessage = iHttpStatusCode === 200 ? sResponse + " (Upload Success)" : sResponse + " (Upload Error)";
				MessageToast.show(sMessage);
			}   

        },

        handleUploadPress: function() {
			var oFileUploader = this.byId("fileUploader");
			oFileUploader.checkFileReadable().then(function() {
				oFileUploader.upload();
			}, function(error) {
				MessageToast.show("The file cannot be read. It may have changed.");
			}).then(function() {
				oFileUploader.clear();
			});
        }

    });
});