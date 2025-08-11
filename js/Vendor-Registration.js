$(function () {
    $('body').on('click', "#btn_Vendor_submit", function () {
        $("#btn_Vendor_submit").val("Please Wait..");
        var fileData = new FormData();
        var chkVal = true;

        var fileUpload = $("#Translateddocument").get(0);
        var files0 = fileUpload.files;
        for (var i = 0; i < files0.length; i++) {
            fileData.append('Translateddocument', files0[i]);
        }

        var fileUpload1 = $("#GovId").get(0);
        var files = fileUpload1.files;
        for (var i = 0; i < files.length; i++) {
            fileData.append('GovId', files[i]);
        }
        
        var fileUpload2 = $("#PanDoc").get(0);
        var files1 = fileUpload2.files;
        for (var i = 0; i < files1.length; i++) {
            fileData.append('PanDoc', files1[i]);
        }
     
        var fileUpload3 = $("#TranslatorCertificate").get(0);
        var files3 = fileUpload3.files;
        for (var i = 0; i < files3.length; i++) {
            fileData.append('TranslatorCertificate', files3[i]);
        }
      
        var fileUpload4 = $("#QualificationDoc").get(0);
        var files4 = fileUpload4.files;
        for (var i = 0; i < files4.length; i++) {
            fileData.append('QualificationDoc', files4[i]);
        }
      
        var fileUpload5 = $("#Resume").get(0);
        var files5 = fileUpload5.files;
        for (var i = 0; i < files5.length; i++) {
            fileData.append('Resume', files5[i]);
        }

       
        var FirstName = $("#FirstName").val();
        var MiddleName = $("#MiddleName").val();
        var LastName = $("#LastName").val();
        var Email = $("#Email").val();
        var Phone = $("#Phone").val();
        var SkypeId = $("#SkypeId").val();
        var QualificationId = $("#QualificationId").val();
        var Experience = $("#Experience").val();
        var Nationality = $("#Nationality").val();
        var Address = $("#Address").val();
        var TradosLive = $("#TradosLive").val();
        var LanguageId = $("#LanguageId").val();
        var SkillService = $("#SkillService").val();
        var SkillDomain = $("#SkillDomain").val();
        var Remarks = $("#Remarks").val();

        if (FirstName == undefined || FirstName == null || FirstName.length <= 0) {
            $("#FirstName").css({ "border": "1px solid red" });
            $("#btn_Vendor_submit").prop('disabled', false);
            $("#btn_Vendor_submit").val('Submit');
            chkVal = false;
        }
        else {
            $("#FirstName").css('border', '1px solid #ced4da');
        }
        if (Email == undefined || Email == null || Email.length <= 0) {
            $("#Email").css({ "border": "1px solid red" });
            $("#btn_Vendor_submit").prop('disabled', false);
            $("#btn_Vendor_submit").val('Submit');
            chkVal = false;
        }
        else {
            $("#Email").css('border', '1px solid #ced4da');
        }
        if (Phone == undefined || Phone == null || Phone.length <= 0) {
            $("#Phone").css({ "border": "1px solid red" });
            $("#btn_Vendor_submit").prop('disabled', false);
            $("#btn_Vendor_submit").val('Submit');
            chkVal = false;
        }
        else {
            $("#Phone").css('border', '1px solid #ced4da');
        }
        if (QualificationId == undefined || QualificationId == null || QualificationId.length <= 0) {
            $("#QualificationId").css({ "border": "1px solid red" });
            $("#btn_Vendor_submit").prop('disabled', false);
            $("#btn_Vendor_submit").val('Submit');
            chkVal = false;
        }
        else {
            $("#QualificationId").css('border', '1px solid #ced4da');
        }
        if (Experience == undefined || Experience == null || Experience.length <= 0) {
            $("#Experience").css({ "border": "1px solid red" });
            $("#btn_Vendor_submit").prop('disabled', false);
            $("#btn_Vendor_submit").val('Submit');
            chkVal = false;
        }
        else {
            $("#Experience").css('border', '1px solid #ced4da');
        }
        if (Nationality == undefined || Nationality == null || Nationality.length <= 0) {
            $("#Nationality").css({ "border": "1px solid red" });
            $("#btn_Vendor_submit").prop('disabled', false);
            $("#btn_Vendor_submit").val('Submit');
            chkVal = false;
        }
        else {
            $("#Nationality").css('border', '1px solid #ced4da');
        }
        if (Address == undefined || Address == null || Address.length <= 0) {
            $("#Address").css({ "border": "1px solid red" });
            $("#btn_Vendor_submit").prop('disabled', false);
            $("#btn_Vendor_submit").val('Submit');
            chkVal = false;
        }
        else {
            $("#Address").css('border', '1px solid #ced4da');
        }
        if (TradosLive == undefined || TradosLive == null || TradosLive.length <= 0) {
            $("#TradosLive").css({ "border": "1px solid red" });
            $("#btn_Vendor_submit").prop('disabled', false);
            $("#btn_Vendor_submit").val('Submit');
            chkVal = false;
        }
        else {
            $("#TradosLive").css('border', '1px solid #ced4da');
        }
        if (LanguageId == undefined || LanguageId == null || LanguageId.length <= 0) {
            $("#LanguageId").css({ "border": "1px solid red" });
            $("#btn_Vendor_submit").prop('disabled', false);
            $("#btn_Vendor_submit").val('Submit');
            chkVal = false;
        }
        else {
            $("#LanguageId").css('border', '1px solid #ced4da');
        }
        if (SkillService == undefined || SkillService == null || SkillService.length <= 0) {
            $("#SkillService").css({ "border": "1px solid red" });
            $("#btn_Vendor_submit").prop('disabled', false);
            $("#btn_Vendor_submit").val('Submit');
            chkVal = false;
        }
        else {
            $("#SkillService").css('border', '1px solid #ced4da');
        }
        if (SkillDomain == undefined || SkillDomain == null || SkillDomain.length <= 0) {
            $("#SkillDomain").css({ "border": "1px solid red" });
            $("#btn_Vendor_submit").prop('disabled', false);
            $("#btn_Vendor_submit").val('Submit');
            chkVal = false;
        }
        else {
            $("#SkillDomain").css('border', '1px solid #ced4da');
        }
        if (chkVal) {
            fileData.append("FirstName", FirstName);
            fileData.append("MiddleName", MiddleName);
            fileData.append("LastName", LastName);
            fileData.append("Email", Email);
            fileData.append("Phone", Phone);
            fileData.append("SkypeId", SkypeId);
            fileData.append("QualificationId", QualificationId);
            fileData.append("Experience", Experience);
            fileData.append("Address", Address);

            fileData.append("TradosLive", TradosLive);
            fileData.append("LanguageId", LanguageId);
            fileData.append("SkillService", SkillService);
            fileData.append("SkillDomain", SkillDomain);
            fileData.append("Nationality", Nationality);
            fileData.append("Remarks", Remarks);

            $.ajax({
                type: "Post",
                url: "/Vendor/RegisterVendor",
                data: fileData,
                contentType: false,
                processData: false,
                success: function (data) {
                    if (data) {
                        window.location.href = '/vendorregistration/thank-you.asp'
                        //  $('#vendor_success_model').modal('show');
                    }
                    else {
                        alert('ERRROR : Try Again Later..!!');
                    }
                    $("#FirstName").val('');
                    $("#MiddleName").val('');
                    $("#LastName").val('');
                    $("#Email").val('');
                    $("#Phone").val('');
                    $("#SkypeId").val('');
                    $("#QualificationId").val('');
                    $("#Experience").val('');
                    $("#Nationality").val('');
                    $("#Address").val('');
                    $("#ServiceId").val('');
                    $("#DomainId").val('');
                    $("#TradosLive").val('');
                    $("#LanguageId").val('');
                    $("#SkillService").val('');
                    $("#SkillDomain").val('');
                    $("#Remarks").val('');
                    $("#btn_Vendor_submit").attr('disabled', false);
                    $("#btn_Vendor_submit").val("Submit");
                },
                error: function (xhr, ajaxOptions, thrownError) {
                    alert('ERRROR : Try Again Later..!!');
                    $("#btn_Vendor_submit").attr('disabled', false);
                    $("#btn_Vendor_submit").val("Submit");
                }
            })
        }
        else {
            alert('Please fill all the required details')
        }
        
    })


    $('body').on('change', "#SkillDomain", function () {

        var $this = $(this).val();
        if ($this == 2) {
            $('#domain_2').css('display', 'block');
            $('#domain_3').css('display', 'none');
            $('#domain_5').css('display', 'none');
            $('#domain_6').css('display', 'none');
            $('#domain_8').css('display', 'none');
            $('#demotext').css('display', 'none');
            $('#domain_9').css('display', 'none');
            $('#domain_10').css('display', 'none');
            $('#domain_11').css('display', 'none');

        }
        else if ($this == 3) {
            $('#domain_2').css('display', 'none');
            $('#domain_3').css('display', 'block');
            $('#domain_5').css('display', 'none');
            $('#domain_6').css('display', 'none');
            $('#domain_8').css('display', 'none');
            $('#demotext').css('display', 'none');
            $('#domain_9').css('display', 'none');
            $('#domain_10').css('display', 'none');
            $('#domain_11').css('display', 'none');
        }
        else if ($this == 5) {
            $('#domain_2').css('display', 'none');
            $('#domain_3').css('display', 'none');
            $('#domain_5').css('display', 'block');
            $('#domain_6').css('display', 'none');
            $('#domain_8').css('display', 'none');
            $('#demotext').css('display', 'none');
            $('#domain_9').css('display', 'none');
            $('#domain_10').css('display', 'none');
            $('#domain_11').css('display', 'none');
        }
        else if ($this == 6) {
            $('#domain_2').css('display', 'none');
            $('#domain_3').css('display', 'none');
            $('#domain_5').css('display', 'none');
            $('#domain_6').css('display', 'block');
            $('#domain_8').css('display', 'none');
            $('#demotext').css('display', 'none');
            $('#domain_9').css('display', 'none');
            $('#domain_10').css('display', 'none');
            $('#domain_11').css('display', 'none');
        }
        else if ($this == 8) {
            $('#domain_2').css('display', 'none');
            $('#domain_3').css('display', 'none');
            $('#domain_5').css('display', 'none');
            $('#domain_6').css('display', 'none');
            $('#domain_8').css('display', 'block');
            $('#demotext').css('display', 'none');
            $('#domain_9').css('display', 'none');
            $('#domain_10').css('display', 'none');
            $('#domain_11').css('display', 'none');
        }
       
        else if ($this == 9) {
            $('#domain_2').css('display', 'none');
            $('#domain_3').css('display', 'none');
            $('#domain_5').css('display', 'none');
            $('#domain_6').css('display', 'none');
            $('#domain_8').css('display', 'none');
            $('#domain_9').css('display', 'block');
            $('#domain_10').css('display', 'none');
            $('#domain_11').css('display', 'none');
            $('#demotext').css('display', 'none');
        }
       
        else if ($this == 10) {
            $('#domain_2').css('display', 'none');
            $('#domain_3').css('display', 'none');
            $('#domain_5').css('display', 'none');
            $('#domain_6').css('display', 'none');
            $('#domain_8').css('display', 'none');
            $('#demotext').css('display', 'none');
            $('#domain_9').css('display', 'none');
            $('#domain_10').css('display', 'block');
            $('#domain_11').css('display', 'none');
        }
        
        else if ($this == 11) {
            $('#domain_2').css('display', 'none');
            $('#domain_3').css('display', 'none');
            $('#domain_5').css('display', 'none');
            $('#domain_6').css('display', 'none');
            $('#domain_8').css('display', 'none');
            $('#demotext').css('display', 'none');
            $('#domain_9').css('display', 'none');
            $('#domain_10').css('display', 'none');
            $('#domain_11').css('display', 'block');
        }
        else {
            $('#domain_2').css('display', 'none');
            $('#domain_3').css('display', 'none');
            $('#domain_5').css('display', 'none');
            $('#domain_6').css('display', 'none');
            $('#domain_8').css('display', 'none');
            $('#demotext').css('display', 'block');
            $('#domain_9').css('display', 'none');
            $('#domain_10').css('display', 'none');
            $('#domain_11').css('display', 'none');
        }
    })

})