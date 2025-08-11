

$(function () {
    $(document).ready(function () {

        var IPAddress ="";                                                                           
        $.getJSON("https://api.ipify.org?format=json", function (data) {
            IPAddress = data.ip;
            
        })
        var location = "";
        $.getJSON("https://ipinfo.io/" + IPAddress + "/json", function (locationData) {
            location = locationData.region;
            /*console.log("IP Address: " + IPAddress);
            console.log("State: " + location);*/
        });
    $('body').on('click', "#btn_instantQuote", function () {
        const UserAgent = navigator.userAgent;
        const device = {
            iPad: /iPad/.test(UserAgent),
            iPhone: /iPhone/.test(UserAgent),
            Android: /Android/.test(UserAgent),
            windows: /Windows/.test(UserAgent)
        }
        var deviceName = '';
        for (dev in device) {
            if (device[dev])
                deviceName = dev;
        }
        
        $("#btn_instantQuote").val("Please Wait..");
       /* var ipaddress = "@System.Web.HttpContext.Current.Request.ServerVariables["REMOTE_ADDR"]";*/

        var fileData = new FormData();
        var chkVal = true;
     
        var FullName = $("#FullName").val();;
        var Email = $("#Email").val();
        var Phone = $("#Phone").val();
        var DomainId = $("#DomainId").val();
        var WordCount = $("#WordCount").val();
        var DestinationLanId = $("#DestinationLanId").val();
        var SourceLanId = $("#SourceLanId").val();
        var ServiceId = $("#ServiceId").val();
       
        var deviceName= deviceName;

        fileData.append("FullName", FullName);
        fileData.append("Email", Email);
        fileData.append("Phone", Phone);
        fileData.append("DomainId", DomainId);
        fileData.append("WordCount", WordCount);
        fileData.append("DestinationLanId", DestinationLanId);
        fileData.append("SourceLanId", SourceLanId);
        fileData.append("ServiceId", ServiceId);
        fileData.append("LocationByIpAddress", IPAddress);
        fileData.append("IpAddress", location);
        fileData.append("deviceName", deviceName);

        if (FullName == undefined || FullName == null || FullName.length <= 0) {
            $("#FullName").css({ "border": "1px solid red" });
            $("#btn_instantQuote").prop('disabled', false);
            $("#btn_instantQuote").val('Submit');
            chkVal = false;
        }
        if (Email == undefined || Email == null || Email.length <= 0) {
            $("#Email").css({ "border": "1px solid red" });
            $("#btn_instantQuote").prop('disabled', false);
            $("#btn_instantQuote").val('Submit');
            chkVal = false;

        }
        if (Phone == undefined || Phone == null || Phone.length <= 0) {
            $("#Phone").css({ "border": "1px solid red" });
            $("#btn_instantQuote").prop('disabled', false);
            $("#btn_instantQuote").val('Submit');
            chkVal = false;

        }
        if (DomainId == undefined || DomainId == null || DomainId.length <= 0) {
            $("#DomainId").css({ "border": "1px solid red" });
            $("#btn_instantQuote").prop('disabled', false);
            $("#btn_instantQuote").val('Submit');
            chkVal = false;

        }
        if (WordCount == undefined || WordCount == null || WordCount.length <= 0) {
            $("#WordCount").css({ "border": "1px solid red" });
            $("#btn_instantQuote").prop('disabled', false);
            $("#btn_instantQuote").val('Submit');
            chkVal = false;

        }
        if (DestinationLanId == undefined || DestinationLanId == null || DestinationLanId.length <= 0) {
            $("#DestinationLanId").css({ "border": "1px solid red" });
            $("#btn_instantQuote").prop('disabled', false);
            $("#btn_instantQuote").val('Submit');
            chkVal = false;

        }
        if (SourceLanId == undefined || SourceLanId == null || SourceLanId.length <= 0) {
            $("#SourceLanId").css({ "border": "1px solid red" });
            $("#btn_instantQuote").prop('disabled', false);
            $("#btn_instantQuote").val('Submit');
            chkVal = false;

        }
        if (ServiceId == undefined || ServiceId == null || ServiceId.length <= 0) {
            $("#ServiceId").css({ "border": "1px solid red" });
            $("#btn_instantQuote").prop('disabled', false);
            $("#btn_instantQuote").val('Submit');
            chkVal = false;

        }
        if (ServiceId == DestinationLanId) {
            $("#ServiceId").css({ "border": "1px solid red" });
            $("#DestinationLanId").css({ "border": "1px solid red" });
            $("#btn_instantQuote").prop('disabled', false);
            $("#btn_instantQuote").val('Submit');
            chkVal = false;
        }
    
        if (chkVal) {
            var token = $("input[name=__RequestVerificationToken]").val();
            fileData.append("__RequestVerificationToken", token);
            $.ajax({
                type: "Post",
                url: "/InstantQuote/GetInstantQuote",
                data: fileData,
                contentType: false,
                processData: false,
                success: function (data) {
                    if (data.IsValid) {
                       // debugger;
                        //$('#service_m').text()
                        //$('#domain_m').text()
                        //$('#sourceLang_m').text()
                        //$('#destinationLang_m').text()
                        //$('#wordCount_m').text()
                       // $('#amount_m').text(data.Amount)
                       // $('#instantQuote_Model').modal('show')
                        window.location.href = '/instant-quote/thank-you.asp'
                    }
                    else if (!data.IsValid) {
                        alert('ERRROR : Try Again Later..!!');
                    }
                    $("#Name").val('');
                    $("#Email").val('');
                    $("#Phone").val('');
                    $("#Email").val('');
                    $("#WordCount").val('');

                    $("#btn_instantQuote").attr('disabled', false);
                    $("#btn_instantQuote").val("Submit");
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert('ERRROR : Try Again Later..!!');
                    $("#btn_instantQuote").attr('disabled', false);
                    $("#btn_instantQuote").val("Submit");
                }
            })
        } else {

            $("#btn_instantQuote").attr('disabled', false);
            $("#btn_instantQuote").val("Submit");
        }
    })
        });
   
});