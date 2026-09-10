$(document).ready(function() {
    
    if ($('body').data('testMode') === true) {
        console.log("Test mode");
        $('header').css("margin-top", "52px");
    }

    var pageTitle = $("body").data("pageName");
    var titleBlock = $('#dynamic-page-name');
    var titleBlockParent = titleBlock.parent();
    titleBlock.detach().insertBefore(titleBlockParent);
    var pageUrl = window.location.pathname;
    var pageUrlParts = pageUrl.split("/");
    var pageSlug = pageUrlParts[pageUrlParts.length - 1];
    if (pageTitle == "Private") {
        if (pageSlug == "login") {
            pageTitle = "Login";
        } else {
            pageTitle = "";
        }
    }
    if (pageTitle == "Dynamic node template" || pageTitle == "Dynamic node template (cloned)") {
        pageTitle = "";
    }
    if (pageTitle.substr(0, 9) == "newsitem-" || pageSlug.substr(0, 9) == "newsitem-") {
        $('#dynamic-header').css("display", "none");
        $('#newsitem-spacer').css("display", "block");
    }
    var exhibitorProfile = $('.ev-exhibitor-profile');
    if (exhibitorProfile.length){
        var standBlock = $('#dynamic-exhibitor-stand');
        titleBlock.text(exhibitorProfile.data('exhibitorName'));
        standBlock.text('STAND ' + exhibitorProfile.data('standNumber'));
    }
    else if (titleBlock && pageTitle){
        titleBlock.text(pageTitle);
    }

    // menu home icon
    var homeIcon = $('<a href="../page/home" id="menu-home-ico"><i class="fa fa-home fa-2x" aria-hidden="true"></i></a>');
    $('.menu-with-icon .ev-menu.off-canvas .navbar-header').prepend(homeIcon);
    
    // login page
    var loginCbox = $('#event-members-area #page-login-register #col-register #register-form .checkbox');
    var dpHTML = `<div class="login-custom-dp-text"><p style="font-size:12px"><b>Data Protection</b><br>The data we collect 
    from you will be processed in accordance with our <a href="http://www.rapidnews.com/privacy-policy" target="_blank">Privacy 
    Policy</a>. In summary, we will use your information to send you your registration details. We will also use it to send you 
    information about the event, event partners, newsletters, a physical copy of the magazine if selected and approved, updates 
    about any subscription, and information relating to other relevant products and services. 
    <a href="mailto:subscriptionchanges@rapidnews.com" target="_blank">You can opt-out at any time here<a/>.</p></div>`;
    
    if (loginCbox.length) {
        loginCbox.prepend(dpHTML);
        var confirm = loginCbox.find('label #confirm-tnc').parent();
        var confirmHTMLArr = confirm.html().split('&');
        confirm.html(confirmHTMLArr[0]);
    }
    
    
    /*
        Hide voting not enabled text
        *this also breaks the voting button if voting is enabled and in-date*
    */
    /*
    $('.ev-awards-shortlist .shortlist-categories .category .nomination-list .nomination.list .voting-container').html(function(_, html) {
        return html.replace(/Voting is not enabled or out of date!/gi, '');
    });    
    */
});

$(window).load(function() {
    
    // refresh judge grid
    setTimeout(function(){
        //$('.isotope-judge-grid').each(function() {
            //$(this).isotope('layout');
        //});
        var $grid = $('.isotope-judge-grid').imagesLoaded( function() {
            //$grid.isotope('layout');
        });
    }, 1000);
    
});

