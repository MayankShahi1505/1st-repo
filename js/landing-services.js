$(function () {

    function IsValid(frm) {
      
        var IsValid = true;
        $('#' + frm).find('input,select,textarea').each(function () {
            var $this = $(this);
            if ($this.val() == '') {
                $this.css('border', '3px solid red');
                IsValid = false;
            } else {
                $this.css('border', '');
            }
            
        });
      
        return IsValid;
    }


    $(document).ready(function () {
        $("#btn_instant_quote").click(function ()  {
            debugger;
            var ipaddress = "";
            var location = "";

            // Function to get the IP address
            function getIpAddress() {
                return $.getJSON("https://api.ipify.org?format=json");
            }
            function getLocation(ip) {
                return $.getJSON("https://ipinfo.io/" + ip + "/json");
            }

            // Fetch IP address and location, then handle form submission
            getIpAddress()
                .then(function (data) {
                    ipaddress = data.ip;
                    return getLocation(ipaddress);
                }).then(function (locationData) {
                    location = locationData.region;
        
            var txtFName = $("#txtFName").val();
            var txtFEmail = $("#txtFEmail").val();
            var txtFPhone = $("#txtFPhone").val();
            var ddlFServices = $("#ddlFServices").val();
            var ddlFLocation = $("#cityDropdown").val();
            var txtFMessage = $("#txtFMessage").val();
            var emailReg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
            var chkVal = true;
          
            if (txtFName == undefined || txtFName == null || txtFName.length <= 0) {
                $("#txtFName").attr("placeholder", "Please Enter Name");
                $("#txtFName").css({ "border": "1px solid red" });
                $("#btn_instant_quote").prop('disabled', false);
                $("#btn_instant_quote").val('GET INSTANT QUOTE');
                chkVal = false;
            }

            if (txtFEmail == undefined || txtFEmail == null || txtFEmail.length <= 0) {
                $("#txtFEmail").attr("placeholder", "Please Enter Email");
                $("#txtFEmail").css({ "border": "1px solid red" });
                $("#btn_instant_quote").prop('disabled', false);
                $("#btn_instant_quote").val('GET INSTANT QUOTE');
                chkVal = false;
            }
            else if (!emailReg.test(txtFEmail)) {
                alert("Please enter valid email address");
                $("#txtFEmail").attr("placeholder", "Please Enter Valid Email Address");
                $("#txtFEmail").css({ "border": "1px solid red" });
                $("#btn_instant_quote").prop('disabled', false);
                $("#btn_instant_quote").val('GET INSTANT QUOTE');
                chkVal = false;
            }

            if (ddlFServices == "0") {
                $("#ddlFServices").css({ "border": "1px solid red" });
                $("#btn_instant_quote").prop('disabled', false);
                $("#btn_instant_quote").val('GET INSTANT QUOTE');
                chkVal = false;
            }
            if (ddlFLocation == "0") {
                $("#cityDropdown").css({ "border": "1px solid red" });
                $("#btn_instant_quote").prop('disabled', false);
                $("#btn_instant_quote").val('GET INSTANT QUOTE');
                chkVal = false;
            }

            if (txtFPhone == undefined || txtFPhone == null || txtFPhone.length <= 0 || txtFPhone == 0) {
                $("#txtFPhone").attr("placeholder", "Enter Contact Number");
                $("#txtFPhone").css({ "border": "1px solid red" });
                $("#btn_instant_quote").prop('disabled', false);
                $("#btn_instant_quote").val('GET INSTANT QUOTE');
                chkVal = false;
            }

            else {
               
                var phonePattern = /^(\+?\d{1,3}\s?)?\d{10}$/;

                if (!phonePattern.test(txtFPhone)) {
                    alert("Please enter a valid mobile number");
                    $("#txtFPhone").css({ "border": "1px solid red" });
                    $("#btn_instant_quote").prop('disabled', false);
                    $("#btn_instant_quote").val('GET INSTANT QUOTE');
                    chkVal = false;
                }
            }
            if (txtFMessage == undefined || txtFMessage == null || txtFMessage.length <= 0) {
                $("#txtFMessage").attr("placeholder", "Please Enter Message");
                $("#txtFMessage").css({ "border": "1px solid red" });
                $("#btn_instant_quote").prop('disabled', false);
                $("#btn_instant_quote").val('GET INSTANT QUOTE');
                chkVal = false;
            }
            var url = window.location.href;
            if (chkVal) {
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
                $("#btn_instant_quote").val("Please Wait...");
                $("#btnInstantQueryf").prop('disabled', true);
                $.ajax({

                    type: "POST",
                    url: '/Home/InstantquoteQuery',
                    data: { "Name": txtFName, "Email": txtFEmail, "Contact": txtFPhone, "Services": ddlFServices, "Location": ddlFLocation, "Messsage": txtFMessage, "PageUrl": url, IpAddress: ipaddress, DeviceName: deviceName, "LocationByIpAddress": location},

                    success: function (data) {
                        if (data) {
                            
                            $("#btn_instant_quote").prop('disabled', false);
                         
                            $('#frminstantQuote').find("input,select,textarea").val("");
                            window.location.href = '/contact-us/thank-you.asp'
                        }
                        else {
                            alert("Something went wrong!");
                        }
                    }
                })
                  
            }
                
            else {
                $("#btn_instant_quote").prop('disabled', false);
             
                    }
                })
            return false;
        });

        $("#btnInstantQueryf").click(function () {
            var txtQName = $("#txtQName").val();
            var txtQEmail = $("#txtQEmail").val();
            var txtQPhone = $("#txtQPhone").val();
            var ddlServices = $("#ddlServices").val();
            var ddlSLanguage = $("#ddlSLanguage").val();
            var ddlDLanguage = $("#ddlDLanguage").val();
            var txtQWordCount = $("#txtQWordCount").val();
            var ddlDomain = $("#ddlDomain").val();
            var txtInMessage = $("#txtInMessage").val();
            var url = window.location.href;

            if (IsValid('frm-instantquotef')) {
                var emailPattern = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/; // Improved regex
                if (txtQEmail === '') {
                    $("#txtQEmail").css('border', '3px solid red'); // Highlight email field if empty
                    alert("Please enter your email address.");
                    return false;
                } else if (!emailPattern.test(txtQEmail)) {
                    $("#txtQEmail").css('border', '3px solid red'); // Highlight email field if invalid
                    alert("Please enter a valid email address.");
                    return false;
                } else {
                    $("#txtQEmail").css('border', ''); // Reset border if valid
                }

                $("#btnInstantQueryf").val("Please Wait...");
             
                $("#btnInstantQueryf").prop('disabled', true);
                $.ajax({

                    type: "POST",
                    url: '/Home/InstantquoteQueryWordCount',
                    data: {"Name": txtQName, "Email": txtQEmail, "Contact": txtQPhone, "WorCount": txtQWordCount, "Domain": ddlDomain, "Services": ddlServices, "SourceLanguage": ddlSLanguage, "DestinationLanguage": ddlDLanguage, "Messsage": txtInMessage, "PageUrl": url },

                    success: function (data) {
                        if (data) {
                            $("#btnInstantQueryf").prop('disabled', false);
                            $("#btnInstantQueryf").val("GET INSTANT QUOTE");
                            $('#frm-instantquotef').find("input,select,textarea").val("");
                            window.location.href = '/translation-services/thank-you.asp'
                        }
                        else {
                            alert("Something went wrong!");
                        }

                    }
                })
            }
            else {
                $("#btnInstantQueryf").prop('disabled', false);
                $("#btnInstantQueryf").val("GET INSTANT QUOTE");
            }

            return false;
        });


        $("#btnContactus").click(function () {
                $("#btnContactus").val("Please Wait...");
                var firstName = $("#txtName").val();
                var lastName = $("#txtlastName").val();
                var Email = $("#txtEmail").val();
                var Contact = $("#txtContactNo").val();
                var ddlFLocation = $("#locationDropdown").val();
                var Messsage = $("#txtMessage").val();
                var url = window.location.href;
                var Name = firstName + ' ' + lastName
            var emailReg = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
            var phonePattern = /^(\+?\d{1,3}\s?)?\d{8,16}$/;
                var chkVal = true;

            if (firstName == undefined || firstName == null || firstName.length <= 0) {
                $("#txtName").attr("placeholder", "Please Enter Name");
                $("#txtName").css({ "border": "3px solid red" });
                    $("#btnContactus").prop('disabled', false);
                    $("#btnContactus").val('GET INSTANT QUOTE');
                    chkVal = false;
            }
            if (lastName == undefined || lastName == null || lastName.length <= 0) {
                $("#txtlastName").attr("placeholder", "Please Enter Last Name");
                $("#txtlastName").css({ "border": "3px solid red" });
                    $("#btnContactus").prop('disabled', false);
                    $("#btnContactus").val('GET INSTANT QUOTE');
                    chkVal = false;
                }

            if (Email == undefined || Email == null || Email.length <= 0) {
                $("#txtEmail").attr("placeholder", "Please Enter Email");
                $("#txtEmail").css({ "border": "3px solid red" });
                    $("#btnContactus").prop('disabled', false);
                    $("#btnContactus").val('GET INSTANT QUOTE');
                    chkVal = false;
                }
                else if (!emailReg.test(Email)) {
                    alert("Please enter valid email address");
                $("#txtEmail").attr("placeholder", "Please Enter Valid Email Address");
                $("#txtEmail").css({ "border": "3px solid red" });
                    $("#btnContactus").prop('disabled', false);
                    $("#btnContactus").val('GET INSTANT QUOTE');
                    chkVal = false;
                }
                
            if (ddlFLocation == "0") {
                    $("#locationDropdown").css({ "border": "3px solid red" });
                    $("#btnContactus").prop('disabled', false);
                    $("#btnContactus").val('GET INSTANT QUOTE');
                    chkVal = false;
                }
            if (!Contact) {
                $("#txtContactNo").attr("placeholder", "Enter Contact Number").css({ "border": "3px solid red" });
                chkVal = false;
            } else if (!phonePattern.test(Contact)) {
                alert("Please enter a valid mobile number");
                $("#txtContactNo").css({ "border": "3px solid red" });
                chkVal = false;
            }
            if (Messsage == undefined || Messsage == null || Messsage.length <= 0) {
                    $("#txtMessage").attr("placeholder", "Please Enter Message");
                    $("#txtMessage").css({ "border": "3px solid red" });
                    $("#btnContactus").prop('disabled', false);
                    $("#btnContactus").val('GET INSTANT QUOTE');
                    chkVal = false;
            }
            if (chkVal) {
                $.ajax({
                    type: "POST",
                    url: '/Home/ContactUsQuery',
                    data: { "Name": Name, "Email": Email, "Contact": Contact, "Location": ddlFLocation, "Messsage": Messsage, "Subject": "Contact us Enquiry form CrystalHues", PageUrl: url },

                    success: function (data) {
                        if (data) {
                            $("#btnContactus").prop('disabled', false);
                            $("#btnContactus").val("GET INSTANT QUOTE");
                            $('#frm-contactus').find("input,select,textarea").val("");
                            window.location.href = '/contact-us/thank-you.asp'
                        }
                        else {
                            alert("Something went wrong!");
                        }
                        $("#btnContactus").prop('disabled', false);
                        $("#btnContactus").val('CLICK HERE TO SUBMIT YOUR QUERY');
                    }
                })
            }
            return false;
        });

       
    })
});